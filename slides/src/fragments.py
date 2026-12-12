"""Cut area fragments out of the full deck. usage: fragments.py FULL.pptx OUT.pptx first last"""
import sys, copy
from pptx import Presentation
full, out, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
p = Presentation(full)
lst = p.slides._sldIdLst
for i, sid in reversed(list(enumerate(list(lst), 1))):
    if a <= i <= b: continue
    p.part.drop_rel(sid.rId); lst.remove(sid)
p.save(out)
