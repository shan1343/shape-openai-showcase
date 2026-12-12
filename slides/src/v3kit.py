"""v3 design kit: warm paper, ink type, two semantic accents (blue = Codex/AI, orange = student decision)."""
import re
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.oxml.ns import qn
from lxml import etree
from deckkit import picture, animate, transition, movie  # noqa: F401

PAPER = (0xF5, 0xF4, 0xEF); INK = (0x15, 0x17, 0x1C); MUTE = (0x6B, 0x6F, 0x78); LINE = (0xDE, 0xDB, 0xD2)
CARD = (0xFF, 0xFF, 0xFF); NIGHT = (0x0F, 0x12, 0x18); WHITE = (0xFF, 0xFF, 0xFF); DIM = (0xA9, 0xAE, 0xB8)
AI = (0x2F, 0x62, 0xF5); AI_T = (0xE7, 0xEE, 0xFF); STU = (0xF0, 0x5A, 0x28); STU_T = (0xFD, 0xEB, 0xE3)
FONT = 'Pretendard'
W, H = 13.333, 7.5
SECTIONS = ['우승', '웹', '교육', '대회', 'G1', '다음 학생']


def deck():
    prs = Presentation(); prs.slide_width = Inches(W); prs.slide_height = Inches(H)
    return prs, prs.slide_layouts[6]


def new_slide(prs, layout, bg=PAPER):
    s = prs.slides.add_slide(layout)
    s.background.fill.solid(); s.background.fill.fore_color.rgb = RGBColor(*bg)
    return s


_TAG = re.compile(r'\[\[(o|b|\*|m|w):(.*?)\]\]')


def _runs(p, line, size, color, bold, font):
    pos = 0
    for m in _TAG.finditer(line):
        if m.start() > pos: _run(p, line[pos:m.start()], size, color, bold, font)
        k, t = m.group(1), m.group(2)
        c = {'o': STU, 'b': AI, '*': color, 'm': MUTE, 'w': WHITE}[k]
        _run(p, t, size, c, True if k in 'ob*' else bold, font)
        pos = m.end()
    if pos < len(line): _run(p, line[pos:], size, color, bold, font)


def _run(p, t, size, color, bold, font):
    r = p.add_run(); r.text = t; f = r.font
    f.size = Pt(size); f.bold = bold; f.color.rgb = RGBColor(*color); f.name = font
    rPr = r._r.get_or_add_rPr()
    for tag in ('a:ea', 'a:cs'):
        el = rPr.find(qn(tag))
        if el is None: el = etree.SubElement(rPr, qn(tag))
        el.set('typeface', font)


def tx(s, txt, x, y, w, h, size=16, color=INK, bold=False, align='l', anchor='t', ls=None, font=FONT,
       name=None, space=None, wrap=True):
    """Text box. '\n' = new paragraph. Inline: [[o:orange]] [[b:blue]] [[*:bold]] [[m:muted]]."""
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = wrap
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = {'t': MSO_ANCHOR.TOP, 'm': MSO_ANCHOR.MIDDLE, 'b': MSO_ANCHOR.BOTTOM}[anchor]
    for i, line in enumerate(txt.split('\n')):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = {'l': PP_ALIGN.LEFT, 'c': PP_ALIGN.CENTER, 'r': PP_ALIGN.RIGHT}[align]
        if ls: p.line_spacing = ls
        if space and i: p.space_before = Pt(space)
        _runs(p, line, size, color, bold, font)
    if name: tb.name = name
    return tb


def box(s, x, y, w, h, fill=CARD, line=None, lw=1.0, radius=None, name=None, dash=False, shape=None):
    shp = shape or (MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE)
    r = s.shapes.add_shape(shp, Inches(x), Inches(y), Inches(w), Inches(h))
    if radius is not None and shp == MSO_SHAPE.ROUNDED_RECTANGLE:
        r.adjustments[0] = min(0.5, radius / min(w, h))
    if fill is None: r.fill.background()
    else: r.fill.solid(); r.fill.fore_color.rgb = RGBColor(*fill)
    if line is None: r.line.fill.background()
    else:
        r.line.color.rgb = RGBColor(*line); r.line.width = Pt(lw)
        if dash: r.line.dash_style = 4  # dash
    r.shadow.inherit = False
    if name: r.name = name
    return r


def line(s, x1, y1, x2, y2, color=LINE, w=1.25, dash=False, head=False, name=None):
    c = s.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.rgb = RGBColor(*color); c.line.width = Pt(w)
    ln = c.line._get_or_add_ln()
    if dash:
        pd = etree.SubElement(ln, qn('a:prstDash')); pd.set('val', 'dash')
    if head:
        te = etree.SubElement(ln, qn('a:tailEnd')); te.set('type', 'triangle'); te.set('w', 'med'); te.set('len', 'med')
    if name: c.name = name
    return c


def chip(s, label, x, y, kind='ai', size=11, name=None, h=0.3):
    fill, fg = {'ai': (AI, WHITE), 'stu': (STU, WHITE), 'ink': (INK, WHITE), 'line': (None, MUTE),
                'ai_t': (AI_T, AI), 'stu_t': (STU_T, STU)}[kind]
    w = 0.3 + size / 72 * 1.02 * _wid(label)
    b = box(s, x, y, w, h, fill=fill, line=(MUTE if kind == 'line' else None), radius=h / 2, name=name)
    tf = b.text_frame; tf.margin_left = tf.margin_right = Inches(0.06); tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER; _run(p, label, size, fg, True, FONT)
    return b, w


def _wid(t):
    return sum(1.0 if ord(c) > 0x2E80 else (0.62 if c.isupper() or c.isdigit() else 0.52) for c in t)


def tracker(s, cur, dark=False):
    """Section tracker, top-left. The pill is named so Morph glides it between sections."""
    x = 0.6; y = 0.3
    col_off = DIM if dark else MUTE
    for i, name in enumerate(SECTIONS):
        w = 0.2 + 0.16 * _wid(name)
        if i == cur:
            box(s, x - 0.08, y - 0.03, w + 0.16, 0.32, fill=(STU if not dark else STU), radius=0.16, name='!!trk')
            tx(s, name, x, y, w, 0.26, size=11, color=WHITE, bold=True, align='c', anchor='m', name=f'trk{i}')
        else:
            tx(s, name, x, y, w, 0.26, size=11, color=col_off, align='c', anchor='m', name=f'trk{i}')
        x += w + 0.22


def head(s, title, sub=None, cur=None, dark=False, y=0.82, size=30):
    if cur is not None: tracker(s, cur, dark)
    tx(s, title, 0.6, y, 12.1, 0.62, size=size, color=WHITE if dark else INK, bold=True, name='title')
    if sub: tx(s, sub, 0.6, y + 0.66, 12.1, 0.4, size=15, color=DIM if dark else MUTE, name='sub')


def foot(s, n, src=None, dark=False):
    c = DIM if dark else MUTE
    if src: tx(s, src, 0.6, 7.02, 10.9, 0.28, size=9.5, color=c, anchor='b')
    tx(s, f'{n:02d}', 12.2, 7.02, 0.53, 0.28, size=10, color=c, align='r', anchor='b', bold=True)


def baton(s, text_, x=None, y=6.28, dark=False):
    """'다음 학생이 받는 것' card, bottom right — the relay motif (named for Morph)."""
    w = 0.5 + 0.13 * _wid(text_) + 1.55
    x = x if x is not None else W - 0.6 - w
    b = box(s, x, y, w, 0.5, fill=INK if not dark else WHITE, radius=0.25, name='!!baton')
    tf = b.text_frame; tf.margin_left = Inches(0.2); tf.margin_right = Inches(0.16); tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    _run(p, '다음 학생에게 →  ', 11, STU, True, FONT)
    _run(p, text_, 12, WHITE if not dark else INK, True, FONT)
    return b


def note(s, body):
    s.notes_slide.notes_text_frame.text = body
