"""Build the weekly scripts .docx: one page per script (real page breaks), layout = pka-video-scripts section 9.

python3 tools/content/build_scripts_docx.py cards.json out.docx
Cards use the check_script.py fields plus: number, title (company or topic), website (optional), figma_task (B-roll only), hook_ref (link to the hook reference clip, pka-video-scripts s4),
nick_script (list of lines: Nick's own edited script text, printed instead of the card beats) and nick_notes
(Nick's filming notes). Before any rebuild, read the live Doc and copy Nick's edits into these fields (never overwrite them).
Every card must pass check_script first; this script refuses to build otherwise.
"""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import docx
from docx.enum.text import WD_BREAK
from check_script import check_script

LABEL = {"broll": "B-ROLL", "before_after": "BEFORE/AFTER", "steal_this": "STEAL THIS", "money_math": "MONEY MATH",
         "build_in_public": "BUILD IN PUBLIC", "remake": "VIRAL RE-MAKE"}


def _link(paragraph, url, text):
    """Clickable hyperlink run (python-docx has no API for it)."""
    from docx.oxml.shared import OxmlElement, qn
    rid = paragraph.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
                                   is_external=True)
    h = OxmlElement("w:hyperlink"); h.set(qn("r:id"), rid)
    r = OxmlElement("w:r"); rpr = OxmlElement("w:rPr")
    u = OxmlElement("w:u"); u.set(qn("w:val"), "single"); rpr.append(u)
    col = OxmlElement("w:color"); col.set(qn("w:val"), "1155CC"); rpr.append(col)
    r.append(rpr); t = OxmlElement("w:t"); t.text = text; r.append(t); h.append(r)
    paragraph._p.append(h)


def build(cards, out):
    # Pages Nick edited himself (nick_script set) are his words: they win over the checker (pka-video-scripts: Nick > skill).
    bad = {c.get("number", i + 1): check_script(c) for i, c in enumerate(cards)
           if not c.get("nick_script") and check_script(c)}
    if bad:
        raise ValueError(f"cards fail check_script: {bad}")
    d = docx.Document()
    for i, c in enumerate(cards):
        fmt = LABEL.get(c["format"], c["format"].upper())
        head = f'{c.get("number", i + 1)} - {fmt} - {c.get("title", "")}'
        if c.get("website"):
            head += f' - {c["website"]}'
        d.add_heading(head, 1)
        p = d.add_paragraph(); p.add_run("HOOK").bold = True
        for ln in c["hook_visual"].split("\n"):
            d.add_paragraph(ln if ln.startswith(("CAMERA", "YOU", "SCREEN", "MOUSE")) else f'Visual: {ln}')
        d.add_paragraph(f'Spoken: {c["hook_line"]}')
        if c.get("hook_ref"):
            p = d.add_paragraph(); p.add_run("HOOK REF: ").bold = True
            label, _, url = c["hook_ref"].rpartition(": ")
            if url.startswith("http"):
                _link(p, url, (label or "Watch the hook") + " (tap to watch)")
            else:
                p.add_run(c["hook_ref"])
        p = d.add_paragraph(); p.add_run(f'JOB: {c["job"]} - TONE: {c["tone"]}').bold = True
        p = d.add_paragraph(); p.add_run("DELIVERY: ").bold = True; p.add_run(c["delivery_note"])
        if c["format"] == "broll" and c.get("figma_task"):
            p = d.add_paragraph(); p.add_run("FIGMA TASK: ").bold = True; p.add_run(c["figma_task"])
        p = d.add_paragraph(); p.add_run("SCRIPT").bold = True
        beats = [c["hook_line"], c["lock_in"]]
        bodies, rehooks = list(c["bodies"]), list(c["rehooks"])
        if c.get("structure") == 7:  # Nick 30 Nov: question, follow-up, question, follow-up
            for r, b in zip(rehooks, bodies):
                beats += [r, b]
        else:
            for j, b in enumerate(bodies):
                beats.append(b)
                if j < len(rehooks) and j < len(bodies) - 1:
                    beats.append(rehooks[j])
        beats.append(c["payoff"])
        if c.get("cta"):
            beats.append(c["cta"])
        for b in (c.get("nick_script") or beats):
            d.add_paragraph(b)
        for n in c.get("nick_notes", []):  # Nick's own filming notes, kept verbatim on every rebuild
            d.add_paragraph(""); p = d.add_paragraph(); p.add_run(n).bold = True
        if i < len(cards) - 1:
            d.paragraphs[-1].add_run().add_break(WD_BREAK.PAGE)
    d.save(out)
    return len(cards)


if __name__ == "__main__":
    data = json.load(open(sys.argv[1]))
    print("pages:", build(data if isinstance(data, list) else [data], sys.argv[2]))
