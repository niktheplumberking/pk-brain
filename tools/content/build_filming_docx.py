"""Build the filming Doc in Nick's layout (Nick, 1 Dec 2026): page 1 = filming list; then one page per script with
Script #N + plain name, tone + where, prep, a short hook (move + 1-2 sentences + ref link), what the edit adds, the script.

python3 tools/content/build_filming_docx.py film.json out.docx
film.json: list of {n, name, tone, where, prep, move, ref (Drive file id or full URL), reflabel?, hook, edit, figma?,
script [lines], notes [Nick's own notes, printed bold, kept verbatim]}.
Script text must already be Nick's latest (read the live Doc first; never overwrite his edits).
"""
import json, re, sys
import docx
from docx.shared import Pt
from docx.enum.text import WD_BREAK
from build_scripts_docx import _link


def url(ref):
    return ref if ref.startswith("http") else f"https://drive.google.com/file/d/{ref}/view"


def split_sentences(line):
    """One spoken sentence per row: split after . ? ! when the next word starts a new sentence."""
    return [x for x in re.split(r'(?<=[.?!])\s+(?=[A-Z{"\'])', line.strip()) if x]


def _tight(p):
    f = p.paragraph_format; f.space_before = Pt(0); f.space_after = Pt(0); f.line_spacing = 1.0


def label(p, text):
    p.add_run(text).bold = True


def build(items, out):
    d = docx.Document()
    d.styles["Normal"].font.size = Pt(11)
    from docx.shared import Inches
    for sec in d.sections:
        sec.top_margin = sec.bottom_margin = Inches(1); sec.left_margin = sec.right_margin = Inches(1)  # same as the live Google Doc
    d.add_heading("Filming list", 1)
    t = d.add_table(rows=1, cols=4)
    t.style = "Table Grid"
    for c, h in zip(t.rows[0].cells, ["#", "Script", "Where", "Prep"]):
        c.text = ""; label(c.paragraphs[0], h)
    for it in items:
        r = t.add_row().cells
        for c, v in zip(r, [str(it["n"]), it["name"], it["where"], it["prep"]]):
            c.text = ""; c.paragraphs[0].add_run(v).font.size = Pt(9)
    d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
    for i, it in enumerate(items):
        d.add_heading(f'Script #{it["n"]} - {it["name"]}', 1)
        p = d.add_paragraph(); label(p, "Tone: "); p.add_run(it["tone"]); label(p, "     Where: "); p.add_run(it["where"])
        if it.get("prep") and it["prep"] != "Nothing":
            p = d.add_paragraph(); label(p, "Prep: "); p.add_run(it["prep"])
        p = d.add_paragraph(); label(p, f'Hook ({it["move"]}): '); p.add_run(it["hook"])
        if it.get("ref"):  # Nick may delete a ref line in the live Doc; keep his version
            p = d.add_paragraph(); label(p, "Hook ref: ")
            _link(p, url(it["ref"]), it.get("reflabel") or f'Watch: {it["move"].lower()}')
        if it.get("figma"):
            p = d.add_paragraph(); label(p, "Figma task: "); p.add_run(it["figma"])
        if it.get("edit"):
            p = d.add_paragraph(); label(p, "I add in the edit: "); p.add_run(it["edit"])
        p = d.add_paragraph(); label(p, "SCRIPT")
        size = it.get("size", 22)
        sents = [x for ln in it["script"] for x in split_sentences(ln)]
        for j, ln in enumerate(sents):  # Nick 1 Dec: one sentence per row, an empty row between, big italic
            q = d.add_paragraph(); _tight(q)
            r = q.add_run(ln); r.font.size = Pt(size); r.italic = True
            if j < len(sents) - 1:
                q = d.add_paragraph(); _tight(q); q.add_run(" ").font.size = Pt(size * 0.7)
        for n in it.get("notes", []):
            p = d.add_paragraph(); label(p, n)
        if i < len(items) - 1:
            d.paragraphs[-1].add_run().add_break(WD_BREAK.PAGE)
    d.save(out)
    return len(items)


if __name__ == "__main__":
    print("pages:", build(json.load(open(sys.argv[1])), sys.argv[2]) + 1)
