"""precise_cut.py : frame-exact, waveform-checked cuts (Nick 29 Nov: cuts precise to 0.01 s, no dead air, no fades).

python3 -I precise_cut.py <cam30.mp4> <src.wav> <takes.json> <outdir> [--maxgap 0.20] [--pad-in 0.05] [--pad-out 0.08]

cam30.mp4 : CFR 30 fps proxy of the raw clip (ffmpeg fps=30), same timeline as src.wav (both start at 0).
src.wav   : the raw clip's audio, 48 kHz mono, UNPROCESSED.
takes.json: [[a, b], ...] rough take ranges in seconds (from the transcript), in reel order. An optional 3rd value is a
            linear gain in dB for that take only (e.g. a quiet aside), applied as plain volume.
Method per take: faster-whisper medium word times (WORD GUARD: no heard word is ever cut), each word edge widened to the
real speech edge in the RMS envelope (5 ms hop, floor = 10th pct, speech = floor + 10 dB); pauses between words longer
than --maxgap are cut down (pad-out after the last word, pad-in before the next). Every cut is then snapped OUTWARD to a frame
boundary and checked to lie in silence; video and audio use the identical frame range, so they never drift.
Writes: cam.mp4 (video only), voice.wav (unprocessed, 48 kHz), edl.json (segments + checks). No fades: hard cuts in silence,
with a 1.5 ms click guard (64 samples) at each join.
"""
import json, subprocess, sys, os, argparse
import numpy as np

FPS, SR, HOP = 30, 48000, 240  # 5 ms hop


def read_wav(path):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.float32)


def envelope_db(x):
    n = len(x) // HOP
    fr = x[: n * HOP].reshape(n, HOP)
    return 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)


def speech_regions(env, i0, i1, thr, hang=16, minlen=10):
    on = env[i0:i1] > thr
    regs, start, last = [], None, None
    for k, v in enumerate(on):
        if v:
            if start is None:
                start = k
            last = k
        elif start is not None and k - last > hang:
            if last - start + 1 >= minlen:
                regs.append((i0 + start, i0 + last + 1))
            start = None
    if start is not None and last - start + 1 >= minlen:
        regs.append((i0 + start, i0 + last + 1))
    return regs  # in hop units


def norm(w):
    w = w.lower().strip(" .,!?;:\"'-…")
    return {"five": "5", "four": "4", "ok": "okay"}.get(w, w)


def heard(model, y):
    ws, _ = model.transcribe(y[::3].astype(np.float32), language="en", word_timestamps=True, beam_size=5)
    return [n for sg in ws for w in (sg.words or []) for n in [norm(w.word)] if n]


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_words(n):
    n = int(n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num_words(n % 100))
    if 1100 <= n < 2100 and n % 100:  # years: 1901 -> nineteen oh one
        h, r = divmod(n, 100)
        return num_words(h) + (" oh " + ONES[r] if r < 10 else " " + num_words(r))
    return num_words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num_words(n % 1000))


def align(fa, y16, words):
    """MMS forced alignment (torchaudio) of the known words on 16 kHz audio. Returns [(start_s, end_s, score)] per word."""
    import re, torch
    model, tok, aligner = fa
    spoken = []  # each heard word -> the letter words the aligner gets (4.2 -> four point two)
    for w in words:
        t = re.sub(r"(\d)\.(\d)", r"\1 point \2", w.lower())
        t = re.sub(r"\d+", lambda m: " " + num_words(m.group()) + " ", t)
        t = re.sub(r"[^a-z' ]", " ", t).split()
        spoken.append(t or ["a"])
    flat = [x for t in spoken for x in t]
    with torch.inference_mode():
        em, _ = model(torch.from_numpy(y16).unsqueeze(0))
        spans = aligner(em[0], tok(flat))
    ratio = len(y16) / 16000 / em.shape[1]
    out, k = [], 0
    for t in spoken:
        sp = [x for j in range(k, k + len(t)) for x in spans[j]]
        k += len(t)
        out.append((sp[0].start * ratio, sp[-1].end * ratio, float(np.mean([x.score for x in sp]))))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cam"); ap.add_argument("wav"); ap.add_argument("takes"); ap.add_argument("out")
    ap.add_argument("--maxgap", type=float, default=0.20)
    ap.add_argument("--pad-in", type=float, default=0.05)
    ap.add_argument("--pad-out", type=float, default=0.08)
    ap.add_argument("--margin", type=float, default=1.0, help="dB above floor+12 for speech")
    ap.add_argument("--core-guard", action="store_true", help="never split inside a word's core (off: rely on the transcript check)")
    ap.add_argument("--model", default="medium.en", help="faster-whisper model for the word guard")
    ap.add_argument("--align", action="store_true", help="word edges from MMS forced alignment (exact pauses; use on noisy audio)")
    ap.add_argument("--no-verify", action="store_true", help="skip re-transcription check of each silence cut")
    ap.add_argument("--scr", help="CFR 30 fps proxy of a silent screen recording on the same clock")
    ap.add_argument("--scr-offset", type=float, default=0.0, help="screen time = camera time - offset (s)")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    x = read_wav(a.wav)
    env = envelope_db(x)
    takes = json.load(open(a.takes))
    pieces = []  # (start_s, end_s, gain_db, take_index)
    checks = []  # one row per silence cut tried
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, compute_type="int8")
    fa = None
    if a.align:
        import torch, torchaudio
        torch.set_num_threads(os.cpu_count() or 4)
        b = torchaudio.pipelines.MMS_FA
        fa = (b.get_model(with_star=False).eval(), b.get_tokenizer(), b.get_aligner())
    long_words = []
    def sec(h):
        return h * HOP / SR
    for ti, t in enumerate(takes):
        ra, rb = t[0], t[1]; g = t[2] if len(t) > 2 else 0.0
        w0, w1 = int(max(0, ra - 0.6) * SR / HOP), int((rb + 0.6) * SR / HOP)
        floor = np.percentile(env[w0:w1], 10)
        regs = speech_regions(env, w0, w1, floor + 9 + a.margin, minlen=4)
        # word guard: every word heard by the medium model inside the take is kept whole
        c0, c1 = max(0.0, ra - 0.4), rb + 0.5
        seg = x[int(c0 * SR): int(c1 * SR)]
        a16 = (seg[::3] * (10 ** (g / 20))).astype(np.float32)  # 48k -> 16k, with the take gain (quiet asides)
        ws, _ = model.transcribe(a16, language="en", word_timestamps=True)
        wall = [w for sg in ws for w in (sg.words or [])]
        keep = [ra - 0.25 <= c0 + w.start <= rb + 0.15 for w in wall]
        wl = [w for w, k in zip(wall, keep) if k]
        if not wl:
            raise SystemExit(f"take {ti} {t}: no words heard")
        if fa:  # align every word in the window (so neighbours are not swallowed), then keep the take's words
            alall = align(fa, a16, [w.word for w in wall])  # whisper often pins a take's first word to the window start
            keep = [ra - 0.25 <= c0 + x[0] <= rb + 0.15 for x in alall]
            wl = [w for w, k in zip(wall, keep) if k]
            al = [x for x, k in zip(alall, keep) if k]
            words = [(c0 + s0, c0 + e0) for (s0, e0, _) in al]
            for w, (s0, e0, sc) in zip(wl, al):
                if e0 - s0 > 0.9 or sc < 0.2:
                    long_words.append({"take": ti, "word": w.word.strip(), "s": round(c0 + s0, 3), "dur": round(e0 - s0, 3), "score": round(sc, 2)})
        else:
            words = [(c0 + w.start, c0 + w.end) for w in wl]
        ref = []
        for (s0, e0) in ([] if fa else words):
            on = [sec(r[0]) for r in regs if sec(r[1]) > s0 - 0.15 and sec(r[0]) < s0 + 0.10]
            off = [sec(r[1]) for r in regs if sec(r[0]) < e0 + 0.05 and sec(r[1]) > e0 - 0.10]
            ref.append([min([s0] + on), max([e0] + [o for o in off if o < e0 + 0.30])])
        if fa:  # aligner edges can sit inside a held vowel or a soft onset: walk each edge out while the envelope is voiced
            thr_v = floor + 12
            ref = [list(w) for w in words]
            for k, (s0, e0) in enumerate(words):
                prev_e = ref[k - 1][1] if k else s0 - 0.3
                nxt_s = words[k + 1][0] if k + 1 < len(words) else e0 + 0.4
                h = int(s0 * SR / HOP)
                while h - 1 > max(prev_e, s0 - 0.3) * SR / HOP and env[h - 1] > thr_v:
                    h -= 1
                ref[k][0] = min(s0, h * HOP / SR)
                h = int(np.ceil(e0 * SR / HOP))
                while h < min(nxt_s, e0 + 0.4) * SR / HOP and env[h] > thr_v:
                    h += 1
                ref[k][1] = max(e0, h * HOP / SR)
        for k in range(len(ref) - 1):  # never let a word edge pass the next word's start
            ref[k][1] = min(ref[k][1], ref[k + 1][0])
        runs, cur = [], [ref[0][0], ref[0][1]]
        for (s1, e1) in ref[1:]:
            if s1 - cur[1] > a.maxgap:
                runs.append(cur); cur = [s1, e1]
            else:
                cur[1] = max(cur[1], e1)
        runs.append(cur)
        # second pass: silences the model hid inside its word spans. Split where the envelope is silent for > maxgap
        # and the silence does not touch any word core (middle 20% of its span; the transcript check after the cut proves no word was lost).
        cores = [(s0 + 0.4 * (e0 - s0), e0 - 0.4 * (e0 - s0)) for (s0, e0) in words]
        sil = []
        regs2 = speech_regions(env, w0, w1, floor + 15, hang=6, minlen=8)  # stricter: wind/room noise is not speech
        loose = floor + 9 + a.margin
        for r0, r1 in ([] if fa else zip(regs2, regs2[1:])):
            h0, h1 = r0[1], r1[0]
            while h0 < h1 and env[h0] > loose:  # give soft word tails back to the word
                h0 += 1
            while h1 > h0 and env[h1 - 1] > loose:
                h1 -= 1
            g0, g1 = sec(h0), sec(h1)
            if g1 - g0 <= a.maxgap:
                continue
            if a.core_guard and any(c0_ < g1 and c1_ > g0 for (c0_, c1_) in cores):
                continue
            if not a.no_verify:  # accept the cut only if a local re-transcription hears the same words
                L, R = g0 - 1.2, g1 + 1.2
                orig = x[int(L * SR): int(R * SR)]
                cut = np.concatenate([x[int(L * SR): int((g0 + a.pad_out) * SR)], x[int((g1 - a.pad_in) * SR): int(R * SR)]])
                wa, wb = heard(model, orig), heard(model, cut)
                ok = wa == wb and len(wa) > 0
                checks.append({"take": ti, "gap": [round(g0, 3), round(g1, 3)], "ok": ok, "orig": " ".join(wa), "cut": " ".join(wb)})
                if not ok:
                    continue
            sil.append((g0, g1))
        split = []
        for (s1, e1) in runs:
            cur0 = s1
            for (g0, g1) in sil:
                if cur0 < g0 and g1 < e1:
                    split.append([cur0, g0]); cur0 = g1
            split.append([cur0, e1])
        runs = split
        for k, (s1, e1) in enumerate(runs):
            lo = runs[k - 1][1] if k else ra - 0.5
            hi = runs[k + 1][0] if k + 1 < len(runs) else rb + 0.6
            pieces.append((max(s1 - a.pad_in, (lo + s1) / 2), min(e1 + a.pad_out, (e1 + hi) / 2), g, ti, s1, e1, lo, hi))
    # snap to frames. Each cut goes on the QUIETEST frame boundary in a short window after the last word (out) or
    # before the next word (in), so a cut never lands in a breath or a wind gust; cuts that would remove < 0.1 s are
    # dropped (the piece stays continuous). Video and audio share the frame numbers, so they never drift.
    def lvl(i0, i1):
        return float(20 * np.log10(np.sqrt((x[max(0, i0):i1] ** 2).mean()) + 1e-9))

    def at(f):  # level of the 10 ms around a frame boundary
        c = f * SR // FPS
        return lvl(c - 240, c + 240)

    def best(cands, prefer_early):
        cands = [f for f in cands]
        if not cands:
            return None
        m = min(at(f) for f in cands)
        good = [f for f in cands if at(f) <= m + 3]
        return min(good) if prefer_early else max(good)

    frames = []
    for (s, e, g, ti, s1, e1, lo, hi) in pieces:
        fa = best(range(int(np.floor((s1 - 0.12) * FPS)), int(np.floor((s1 - 0.02) * FPS)) + 1), False)
        if fa is None or fa / FPS < (lo + s1) / 2 - 1e-6:
            fa = int(np.floor(s * FPS))
        fb = best(range(int(np.ceil((e1 + 0.03) * FPS)), int(np.ceil((e1 + 0.15) * FPS)) + 1), True)
        if fb is None or fb / FPS > (e1 + hi) / 2 + 1e-6:
            fb = int(np.ceil(e * FPS))
        frames.append([fa, fb, g, ti])
    merged = []
    for f in frames:
        if merged and merged[-1][3] == f[3] and f[0] - merged[-1][1] <= 3:
            merged[-1][1] = max(merged[-1][1], f[1])
        elif merged and merged[-1][3] == f[3] and f[0] < merged[-1][1]:
            merged[-1][1] = f[1]
        else:
            merged.append(f)
    segs, out_t = [], 0.0
    for (fa, fb, g, ti) in merged:
        sa, sb = fa * SR // FPS, fb * SR // FPS
        segs.append({"take": ti, "src_s": round(fa / FPS, 4), "src_e": round(fb / FPS, 4), "fa": fa, "fb": fb,
                     "out_s": round(out_t, 4), "gain_db": g,
                     "join_in_db": round(lvl(sa, sa + 480), 1), "join_out_db": round(lvl(sb - 480, sb), 1)})
        out_t += (fb - fa) / FPS
    # audio: exact sample ranges, plain gain, 64-sample click guard
    parts = []
    for sg in segs:
        y = x[sg["fa"] * SR // FPS: sg["fb"] * SR // FPS].copy() * (10 ** (sg["gain_db"] / 20))
        r = np.linspace(0, 1, 64, dtype=np.float32); y[:64] *= r; y[-64:] *= r[::-1]
        parts.append(y)
    voice = np.concatenate(parts)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-c:a", "pcm_s24le", f"{a.out}/voice.wav"], input=voice.tobytes(), check=True)
    # video: identical frame ranges from the CFR proxy
    sel = "+".join(f"between(n,{sg['fa']},{sg['fb'] - 1})" for sg in segs)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.cam, "-vf", f"select='{sel}',setpts=N/{FPS}/TB",
                    "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-g", "30", "-pix_fmt", "yuv420p", "-an",
                    f"{a.out}/cam.mp4"], check=True)
    if a.scr:
        off = round(a.scr_offset * FPS)
        sel2 = "+".join(f"between(n,{max(0, sg['fa'] - off)},{max(0, sg['fb'] - off) - 1})" for sg in segs)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.scr, "-vf", f"select='{sel2}',setpts=N/{FPS}/TB",
                        "-c:v", "libx264", "-preset", "fast", "-crf", "14", "-g", "30", "-pix_fmt", "yuv420p", "-an",
                        f"{a.out}/scr.mp4"], check=True)
    # repeat check: whisper over a whole reel hides restarted phrases ("a research center, a research center ...").
    # Transcribe every take's output alone and flag any word pair that appears twice in a row.
    reps = []
    for ti in sorted({sg["take"] for sg in segs}):
        y = np.concatenate([x[sg["fa"] * SR // FPS: sg["fb"] * SR // FPS] for sg in segs if sg["take"] == ti])
        wt = heard(model, y)
        for n in (2, 3, 4):
            for i in range(len(wt) - 2 * n + 1):
                if wt[i:i + n] == wt[i + n:i + 2 * n]:
                    reps.append({"take": ti, "repeat": " ".join(wt[i:i + n])})
        segs_text = " ".join(wt)
        for sg in segs:
            if sg["take"] == ti:
                sg["take_text"] = segs_text
    total = sum(sg["fb"] - sg["fa"] for sg in segs)
    json.dump({"fps": FPS, "frames": total, "seconds": round(total / FPS, 3), "segments": segs, "silence_cuts": checks,
               "repeats": reps, "suspect_words": long_words},
              open(f"{a.out}/edl.json", "w"), indent=1)
    loud = [sg for sg in segs if max(sg["join_in_db"], sg["join_out_db"]) > -40]
    print(f"segments={len(segs)} seconds={total / FPS:.2f} audio_s={len(voice) / SR:.3f} joins_above_-40dB={len(loud)} cuts_ok={sum(c['ok'] for c in checks)}/{len(checks)} repeats={len(reps)}")
    for r in reps:
        print("REPEAT", r)
    for w in long_words:
        print("SUSPECT WORD (long or low score: hidden restart or pause?)", w)


if __name__ == "__main__":
    main()
