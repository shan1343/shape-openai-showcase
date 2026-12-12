"""v4 kit: builds on a copy of the official SHAPE presentation template.

Template chrome (logo, eyebrow label, page number, footer rule and texts, grid) is copied from the
template's own slides; content is added on top. Colors come from the template: ink 111111, gray 696D76,
primary blue 2855F3, navy 173878 / 0C245E, tint D8E3FA / F2F6FF, rule E1E4E9.
Semantic use: blue = Codex did it; ink (black pill) = a person decided it.
"""
import copy
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.oxml.ns import qn
from lxml import etree
import v3kit
from v3kit import tx, box, line, _wid, _run, note  # noqa: F401
from deckkit import picture, animate, transition, movie  # noqa: F401

TPL = Path(__file__).parent / 'tpl' / 'SHAPE_공식_프레젠테이션_템플릿.pptx'
INK = (0x11, 0x11, 0x11); MUTE = (0x69, 0x6D, 0x76); RULE = (0xE1, 0xE4, 0xE9); SOFT = (0xF0, 0xF2, 0xF6)
BLUE = (0x28, 0x55, 0xF3); NAVY = (0x17, 0x38, 0x78); DEEP = (0x0C, 0x24, 0x5E); BLUE_T = (0xD8, 0xE3, 0xFA)
TINT = (0xF2, 0xF6, 0xFF); SKY = (0x90, 0xAF, 0xFF); WHITE = (0xFF, 0xFF, 0xFF)
FONT = 'Pretendard'

# v3kit helpers read these module globals at call time: re-point them to the template palette.
v3kit.INK = INK; v3kit.MUTE = MUTE; v3kit.LINE = RULE; v3kit.CARD = WHITE
v3kit.AI = BLUE; v3kit.AI_T = BLUE_T; v3kit.STU = INK; v3kit.STU_T = SOFT; v3kit.DIM = BLUE_T

# template slide number -> (number of chrome shapes at the start of its shape tree, background)
CHROME = {'light': (5, 6, WHITE), 'tint': (10, 6, TINT), 'navy': (4, 31, DEEP), 'cover': (1, 26, WHITE), 'grid': (18, 26, WHITE)}
SECTION = {0: 'WIN · 우승', 1: 'SHAPE', 2: 'WEB · 웹', 3: 'EDUCATION · 교육', 4: 'COMPETITION · 대회', 5: 'G1 RESEARCH · 연구', 6: 'NEXT · 이어받기'}


class Deck:
    def __init__(self):
        self.prs = Presentation(str(TPL))
        self.tpl = list(self.prs.slides)
        self.layout = self.prs.slide_layouts[0]
        self.slides = []
        # the template theme leaves Korean to Calibri fallback; set Pretendard for latin and east-asian text
        th = [p for p in self.prs.part.package.iter_parts() if p.partname.endswith('theme1.xml')][0]
        x = etree.fromstring(th.blob)
        A = 'http://schemas.openxmlformats.org/drawingml/2006/main'
        for tag in ('latin', 'ea'):
            for el in x.iter('{%s}%s' % (A, tag)):
                el.set('typeface', FONT)
        th._blob = etree.tostring(x, xml_declaration=True, encoding='UTF-8', standalone=True)

    def new(self, kind='light', section=None, label=None):
        tn, nchrome, bg = CHROME[kind]
        src = self.tpl[tn - 1]
        s = self.prs.slides.add_slide(self.layout)
        s.background.fill.solid(); s.background.fill.fore_color.rgb = RGBColor(*bg)
        tree = s.shapes._spTree
        for el in list(src.shapes._spTree)[2:2 + nchrome]:
            e = copy.deepcopy(el)
            for blip in e.iter(qn('a:blip')):
                old = blip.get(qn('r:embed'))
                blip.set(qn('r:embed'), s.part.relate_to(src.part.related_part(old), RT.IMAGE))
            tree.append(e)
        n = len(self.slides) + 1
        s._n = n; s._kind = kind
        self.slides.append(s)
        for sh in s.shapes:
            if not sh.has_text_frame: continue
            t = sh.text_frame.text
            if not t.strip(): continue
            if sh.left > Inches(11.5) and sh.top < Inches(0.8):
                self._set(sh, f'{n:02d}')
            elif sh.left < Inches(1.2) and sh.left > Inches(0.9) and sh.top < Inches(0.8):
                self._set(sh, label or SECTION.get(section, 'SHAPE'))
            elif '20XX' in t:
                self._set(sh, '2026 · SHAPE')
        return s

    @staticmethod
    def _set(sh, text):
        p = sh.text_frame.paragraphs[0]
        runs = p.runs
        runs[0].text = text
        for r in runs[1:]: r._r.getparent().remove(r._r)
        for r in p.runs:
            rPr = r._r.get_or_add_rPr()
            for tag in ('a:latin', 'a:ea'):
                el = rPr.find(qn(tag))
                if el is None: el = etree.SubElement(rPr, qn(tag))
                el.set('typeface', FONT)

    def save(self, out):
        lst = self.prs.slides._sldIdLst
        for s in self.tpl:
            for sid in list(lst):
                if self.prs.part.related_part(sid.rId) is s.part:
                    self.prs.part.drop_rel(sid.rId); lst.remove(sid)
        self.prs.save(out)


def head(s, eyebrow, title, sub=None, dark=False, y=1.12, size=30, w=12.0):
    tx(s, eyebrow, 0.67, y, 10, 0.26, size=10, color=SKY if dark else BLUE, bold=True, name='eyebrow')
    tx(s, title, 0.67, y + 0.34, w, 1.2, size=size, color=WHITE if dark else INK, name='title', ls=1.05)
    if sub:
        nl = title.count('\n') + 1
        tx(s, sub, 0.67, y + 0.34 + nl * size / 72 * 1.28 + 0.12, w, 0.4, size=15, color=BLUE_T if dark else MUTE, name='sub')


def src(s, text, dark=False):
    """Source line, just above the template footer rule."""
    return tx(s, text, 0.67, 6.66, 12.0, 0.3, size=9.5, color=BLUE_T if dark else MUTE, anchor='b')


def chip(s, label, x, y, kind='ai', size=11, h=0.3, name=None):
    fill, fg, ln = {'ai': (BLUE, WHITE, None), 'person': (INK, WHITE, None), 'navy': (NAVY, WHITE, None),
                    'tint': (BLUE_T, NAVY, None), 'line': (WHITE, MUTE, RULE), 'white': (WHITE, INK, None)}[kind]
    w = 0.32 + size / 72 * 1.02 * _wid(label)
    b = box(s, x, y, w, h, fill=fill, line=ln, radius=h / 2, name=name)
    tf = b.text_frame; tf.margin_left = tf.margin_right = Inches(0.06); tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER; _run(p, label, size, fg, True, FONT)
    return b, w


def handoff(s, text_, y=6.08, x=None, dark=False):
    """The relay motif: what the next person opens. Navy pill, named so Morph carries it."""
    w = 0.45 + 0.125 * _wid(text_) + 1.45
    x = x if x is not None else 13.333 - 0.47 - w
    b = box(s, x, y, w, 0.46, fill=WHITE if dark else NAVY, radius=0.23, name='!!handoff')
    tf = b.text_frame; tf.margin_left = Inches(0.2); tf.margin_right = Inches(0.14); tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    _run(p, '다음 사람이 여는 것  ', 10.5, BLUE if dark else SKY, True, FONT)
    _run(p, text_, 12, NAVY if dark else WHITE, True, FONT)
    return b


def frame(s, img, x, y, w, h, crop=None, name=None, line_=RULE, radius=None):
    """One consistent screenshot frame: hairline rule, no shadow."""
    bg = box(s, x, y, w, h, fill=WHITE, line=line_, lw=0.75, radius=radius)
    p = picture(s, img, x + 0.04, y + 0.04, w - 0.08, h - 0.08, crop=crop, fill_box=True, name=name)
    return bg, p


def link(shape, url):
    shape.click_action.hyperlink.address = url
    return shape
