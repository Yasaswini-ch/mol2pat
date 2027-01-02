"""Geometry QA without a renderer.

Fit estimate accumulates advance width PER RUN at that run's own size,
so a card whose heading is 14pt and body 12pt is not scored as if all of
it were 14pt. Still approximate: it models these faces as a fixed 0.48em
average advance, so it ranks boxes rather than proving overflow.
"""
import math, sys
from pptx import Presentation

EMU_IN = 914400.0
SLIDE_W, SLIDE_H = 13.3333, 7.5
ADV = 0.48          # average advance, em
LEAD = 1.21         # line height, multiples of font size

def fit(sh, w_in):
    """(needed_height_in, max_pt, n_lines) or None."""
    if not sh.has_text_frame or not sh.text_frame.text.strip():
        return None
    sizes = [r.font.size.pt for p in sh.text_frame.paragraphs
             for r in p.runs if r.font.size is not None]
    if not sizes:
        return None
    dflt = max(sizes)
    usable_pt = w_in * 72 * 0.94          # 6% for box padding
    if usable_pt <= 0:
        return None
    total_lines, max_pt = 0, 0.0
    for p in sh.text_frame.paragraphs:
        adv, big = 0.0, 0.0
        for r in p.runs:
            pt = r.font.size.pt if r.font.size is not None else dflt
            max_pt = max(max_pt, pt); big = max(big, pt)
            # a hard break inside a run starts a new line
            parts = r.text.split("\n")
            for j, part in enumerate(parts):
                adv += len(part) * ADV * pt
                if j < len(parts) - 1:
                    total_lines += max(1, math.ceil(adv / usable_pt)); adv = 0.0
        if big == 0.0:
            big = dflt
        total_lines += max(1, math.ceil(adv / usable_pt)) if adv else 1
    return total_lines * max_pt * LEAD / 72.0, max_pt, total_lines

prs = Presentation(sys.argv[1])
oob, tight = [], []
for i, slide in enumerate(prs.slides, 1):
    for sh in slide.shapes:
        if sh.left is None or sh.top is None:
            continue
        x, y = sh.left / EMU_IN, sh.top / EMU_IN
        w, h = (sh.width or 0) / EMU_IN, (sh.height or 0) / EMU_IN
        nm = sh.name or str(sh.shape_type)
        if x < -0.01 or y < -0.01 or x + w > SLIDE_W + 0.01 or y + h > SLIDE_H + 0.01:
            oob.append(f"  s{i:<3} {nm:<20} x={x:.2f} y={y:.2f} w={w:.2f} h={h:.2f}")
        f = fit(sh, w)
        if f and h > 0:
            need, pt, lines = f
            pct = need / h * 100
            bottom = y + need
            if pct > 100 or bottom > 6.92:     # 6.92 = top of the footer band
                tight.append((pct, f"  s{i:<3} {nm:<20} {pct:5.0f}% of {h:.2f}in  "
                                   f"ends y={bottom:.2f}  {pt:.0f}pt {lines}ln  "
                                   f"{sh.text_frame.text[:38]!r}"))

print(f"=== shapes outside the slide ({len(oob)}) ===")
print("\n".join(oob) if oob else "  none")
print(f"\n=== over 100% full, or running into the footer band ({len(tight)}) ===")
for _, line in sorted(tight, reverse=True):
    print(line)
if not tight:
    print("  none")

# --- aspect ratio: a stretched figure is invisible to a bounds check -----
from PIL import Image
import io as _io
print("\n=== image aspect ratio vs its source ===")
bad = 0
for i, slide in enumerate(Presentation(sys.argv[1]).slides, 1):
    for sh in slide.shapes:
        if sh.shape_type != 13:
            continue
        src = Image.open(_io.BytesIO(sh.image.blob))
        want = src.size[0] / src.size[1]
        got = (sh.width / EMU_IN) / (sh.height / EMU_IN)
        off = abs(got - want) / want * 100
        flag = "  <-- STRETCHED" if off > 2 else ""
        if off > 2:
            bad += 1
        print(f"  s{i:<3} {sh.name:<18} source {want:.3f}  placed {got:.3f}  "
              f"off {off:4.1f}%{flag}")
print(f"  {bad} stretched" if bad else "  none stretched")
