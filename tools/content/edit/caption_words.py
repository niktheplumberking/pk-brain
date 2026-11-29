"""caption_words.py : exact per-word times for captions by forced alignment of the KNOWN text (corrected by hand).

python3 -I caption_words.py <voice.wav> <text.txt> <out.json>
text.txt: the words exactly as they should appear on screen (e.g. "4.2", "bad-rated"); numbers are spoken out for the aligner.
out.json: [{"w": display word, "s": start s, "e": end s, "score": 0..1}] . Low scores (< 0.3) are printed to check by eye.
"""
import json, sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import precise_cut as pc

wav, txt, out = sys.argv[1:4]
x = pc.read_wav(wav)
words = open(txt).read().split()
import torch, torchaudio
torch.set_num_threads(os.cpu_count() or 4)
b = torchaudio.pipelines.MMS_FA
fa = (b.get_model(with_star=False).eval(), b.get_tokenizer(), b.get_aligner())
al = pc.align(fa, x[::3].astype(np.float32), [w.replace("-", " ") for w in words])
res = [{"w": w, "s": round(s, 3), "e": round(e, 3), "score": round(sc, 2)} for w, (s, e, sc) in zip(words, al)]
json.dump(res, open(out, "w"), indent=0)
print(len(res), "words; mean score", round(float(np.mean([r["score"] for r in res])), 2))
for r in res:
    if r["score"] < 0.3:
        print("LOW", r)
