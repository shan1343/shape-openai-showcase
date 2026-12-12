"""Small helper kit for the SHAPE final deck (python-pptx + raw XML for animation/morph)."""
import copy, io
from pathlib import Path
from lxml import etree
from PIL import Image
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

NAVY = (0x13, 0x2F, 0x69); INK = (0x15, 0x28, 0x49); BLUE = (0x23, 0x47, 0xFF)
GRAY = (0x61, 0x72, 0x8C); LIGHT = (0xF1, 0xF4, 0xF9); LINE = (0xD9, 0xE1, 0xEF)
PALE = (0xC8, 0xD6, 0xF1); WHITE = (0xFF, 0xFF, 0xFF); SOFT = (0xAA, 0xBE, 0xE4)
FONT = 'Noto Sans KR'
NS = {'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
      'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}


def new_deck(template):
    prs = Presentation(template)
    sldIdLst = prs.slides._sldIdLst
    for sldId in list(sldIdLst):
        prs.part.drop_rel(sldId.rId); sldIdLst.remove(sldId)
    blank = [l for l in prs.slide_layouts if len(l.placeholders) == 0]
    return prs, blank[0]


def slide(prs, layout, bg=None):
    s = prs.slides.add_slide(layout)
    if bg:
        s.background.fill.solid(); s.background.fill.fore_color.rgb = RGBColor(*bg)
    return s


def text(s, txt, x, y, w, h, size=17, color=INK, bold=False, align=None, anchor=None, spacing=None, name=None):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    tf.margin_left = tf.margin_right = Inches(0.02); tf.margin_top = tf.margin_bottom = Inches(0.02)
    if anchor: tf.vertical_anchor = anchor
    for i, line in enumerate(txt.split('\n')):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        if spacing: p.line_spacing = spacing
        # **bold** segments
        parts = line.split('**')
        for k, seg in enumerate(parts):
            if not seg: continue
            r = p.add_run(); r.text = seg
            f = r.font; f.size = Pt(size); f.bold = bold or (k % 2 == 1); f.name = FONT
            f.color.rgb = RGBColor(*color)
        if align: p.alignment = align
    if name: tb.name = name
    return tb


def rect(s, x, y, w, h, fill=LIGHT, line=None, shape=MSO_SHAPE.RECTANGLE, name=None, radius=None):
    r = s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    r.fill.solid(); r.fill.fore_color.rgb = RGBColor(*fill)
    if line: r.line.color.rgb = RGBColor(*line); r.line.width = Pt(1)
    else: r.line.fill.background()
    r.shadow.inherit = False
    if radius is not None and shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        r.adjustments[0] = radius
    if name: r.name = name
    r.text_frame.text = ''
    return r


def arrow(s, x1, y1, x2, y2, color=BLUE, width=2.5, name=None):
    c = s.shapes.add_connector(1, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.rgb = RGBColor(*color); c.line.width = Pt(width)
    ln = c.line._get_or_add_ln()
    tail = etree.SubElement(ln, '{%s}tailEnd' % NS['a']); tail.set('type', 'triangle'); tail.set('w', 'med'); tail.set('len', 'med')
    if name: c.name = name
    return c


def picture(s, img, x, y, w=None, h=None, crop=None, fill_box=False, name=None, max_px=1800, quality=88):
    """img: path or PIL image. crop=(l,t,r,b) fractions. fill_box: cover box (w,h) by centre crop."""
    im = Image.open(img) if not isinstance(img, Image.Image) else img
    im = im.convert('RGB')
    if crop:
        W, H = im.size; im = im.crop((int(crop[0] * W), int(crop[1] * H), int(crop[2] * W), int(crop[3] * H)))
    if fill_box and w and h:
        tr = w / h; ar = im.width / im.height
        if ar > tr:
            nw = int(im.height * tr); x0 = (im.width - nw) // 2; im = im.crop((x0, 0, x0 + nw, im.height))
        else:
            nh = int(im.width / tr); y0 = (im.height - nh) // 2; im = im.crop((0, y0, im.width, y0 + nh))
    if im.width > max_px: im = im.resize((max_px, round(im.height * max_px / im.width)), Image.LANCZOS)
    ar = im.width / im.height
    if w and h and not fill_box:
        if ar > w / h: h = w / ar
        else: w = h * ar
    elif w and not h: h = w / ar
    elif h and not w: w = h * ar
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=quality); buf.seek(0)
    p = s.shapes.add_picture(buf, Inches(x), Inches(y), Inches(w), Inches(h))
    if name: p.name = name
    return p


def footer(s, section, n, dark=False):
    c = SOFT if dark else (0x8A, 0x94, 0xA6)
    text(s, f'SHAPE  /  {section}', 0.67, 7.07, 8.5, 0.25, size=9, color=c)
    text(s, f'{n:02d}', 12.08, 7.03, 0.57, 0.26, size=9, color=c, align=PP_ALIGN.RIGHT)


def title(s, t, sub=None, dark=False, y=0.5):
    text(s, t, 0.67, y, 12.0, 0.7, size=30, color=WHITE if dark else INK, bold=True)
    if sub: text(s, sub, 0.67, y + 0.72, 12.0, 0.5, size=15, color=SOFT if dark else GRAY)


def notes(s, n, body):
    s.notes_slide.notes_text_frame.text = f'v2-{n:02d}\n{body}'


# ---------------------------------------------------------------- animation
def _el(tag, **attrs):
    pfx, name = tag.split(':')
    e = etree.Element('{%s}%s' % (NS[pfx], name))
    for k, v in attrs.items(): e.set(k, str(v))
    return e


def animate(s, steps, effect='fade', dur=450, effects=None):
    """steps: list of lists of shapes; each inner list appears together on one click (entrance fade)."""
    import os
    st = os.environ.get('STORY')          # 'slide:k' -> keep only the first k click steps (storyboard render)
    if st and getattr(s, '_n', None) == int(st.split(':')[0]):
        k = int(st.split(':')[1])
        for si, step in enumerate(steps):
            eff = (effects[si] if effects and si < len(effects) and effects[si] else effect)
            if eff.startswith('move:'):
                if si < k:
                    dx, dy = (float(v) for v in eff[5:].split(','))
                    for shp in step: shp.left = int(shp.left + dx * 12192000); shp.top = int(shp.top + dy * 6858000)
            elif si >= k:
                for shp in step: shp._element.getparent().remove(shp._element)
        return
    ids = iter(range(3, 10000))
    timing = _el('p:timing'); tnLst = etree.SubElement(timing, '{%s}tnLst' % NS['p'])
    par = etree.SubElement(tnLst, '{%s}par' % NS['p'])
    root = etree.SubElement(par, '{%s}cTn' % NS['p'], id='1', dur='indefinite', restart='never', nodeType='tmRoot')
    rc = etree.SubElement(root, '{%s}childTnLst' % NS['p'])
    seq = etree.SubElement(rc, '{%s}seq' % NS['p'], concurrent='1', nextAc='seek')
    main = etree.SubElement(seq, '{%s}cTn' % NS['p'], id='2', dur='indefinite', nodeType='mainSeq')
    mc = etree.SubElement(main, '{%s}childTnLst' % NS['p'])
    grp = 0
    for si, step in enumerate(steps):
        eff = (effects[si] if effects and si < len(effects) and effects[si] else effect)
        p1 = etree.SubElement(mc, '{%s}par' % NS['p'])
        c1 = etree.SubElement(p1, '{%s}cTn' % NS['p'], id=str(next(ids)), fill='hold')
        sc = etree.SubElement(c1, '{%s}stCondLst' % NS['p']); etree.SubElement(sc, '{%s}cond' % NS['p'], delay='indefinite')
        cl = etree.SubElement(c1, '{%s}childTnLst' % NS['p'])
        p2 = etree.SubElement(cl, '{%s}par' % NS['p'])
        c2 = etree.SubElement(p2, '{%s}cTn' % NS['p'], id=str(next(ids)), fill='hold')
        sc2 = etree.SubElement(c2, '{%s}stCondLst' % NS['p']); etree.SubElement(sc2, '{%s}cond' % NS['p'], delay='0')
        cl2 = etree.SubElement(c2, '{%s}childTnLst' % NS['p'])
        for k, shp in enumerate(step):
            spid = str(shp.shape_id)
            p3 = etree.SubElement(cl2, '{%s}par' % NS['p'])
            if eff.startswith('move:'):
                dx, dy = (float(v) for v in eff[5:].split(','))
                c3 = etree.SubElement(p3, '{%s}cTn' % NS['p'], id=str(next(ids)), presetID='0', presetClass='path', presetSubtype='0',
                                      accel='40000', decel='40000', fill='hold', grpId='0', nodeType='clickEffect' if k == 0 else 'withEffect')
                sc3 = etree.SubElement(c3, '{%s}stCondLst' % NS['p']); etree.SubElement(sc3, '{%s}cond' % NS['p'], delay='0')
                cl3 = etree.SubElement(c3, '{%s}childTnLst' % NS['p'])
                am = etree.SubElement(cl3, '{%s}animMotion' % NS['p'], origin='layout', path=f'M 0 0 L {dx:.4f} {dy:.4f} E',
                                      pathEditMode='relative', ptsTypes='AA')
                cbm = etree.SubElement(am, '{%s}cBhvr' % NS['p'])
                etree.SubElement(cbm, '{%s}cTn' % NS['p'], id=str(next(ids)), dur='900', fill='hold')
                tm = etree.SubElement(cbm, '{%s}tgtEl' % NS['p']); etree.SubElement(tm, '{%s}spTgt' % NS['p'], spid=spid)
                al = etree.SubElement(cbm, '{%s}attrNameLst' % NS['p'])
                for nm in ('ppt_x', 'ppt_y'):
                    x = etree.SubElement(al, '{%s}attrName' % NS['p']); x.text = nm
                continue
            if eff == 'play':
                c3 = etree.SubElement(p3, '{%s}cTn' % NS['p'], id=str(next(ids)), presetID='1', presetClass='mediacall', presetSubtype='0',
                                      fill='hold', nodeType='clickEffect' if k == 0 else 'withEffect')
                sc3 = etree.SubElement(c3, '{%s}stCondLst' % NS['p']); etree.SubElement(sc3, '{%s}cond' % NS['p'], delay='0')
                cl3 = etree.SubElement(c3, '{%s}childTnLst' % NS['p'])
                cm = etree.SubElement(cl3, '{%s}cmd' % NS['p'], type='call', cmd='playFrom(0.0)')
                cbm = etree.SubElement(cm, '{%s}cBhvr' % NS['p'])
                etree.SubElement(cbm, '{%s}cTn' % NS['p'], id=str(next(ids)), dur='12000', fill='hold')
                tm = etree.SubElement(cbm, '{%s}tgtEl' % NS['p']); etree.SubElement(tm, '{%s}spTgt' % NS['p'], spid=spid)
                continue
            pid, sub = {'fade': ('10', '0'), 'wipe': ('22', '8'), 'wipe_r': ('22', '2'), 'wipe_d': ('22', '1'), 'wipe_u': ('22', '4'),
                        'rise': ('42', '0'), 'zoom': ('53', '16')}[eff]
            c3 = etree.SubElement(p3, '{%s}cTn' % NS['p'], id=str(next(ids)), presetID=pid, presetClass='entr',
                                  presetSubtype=sub, fill='hold', grpId='0', nodeType='clickEffect' if k == 0 else 'withEffect')
            sc3 = etree.SubElement(c3, '{%s}stCondLst' % NS['p']); etree.SubElement(sc3, '{%s}cond' % NS['p'], delay='0')
            cl3 = etree.SubElement(c3, '{%s}childTnLst' % NS['p'])
            st = etree.SubElement(cl3, '{%s}set' % NS['p'])
            cb = etree.SubElement(st, '{%s}cBhvr' % NS['p'])
            ct = etree.SubElement(cb, '{%s}cTn' % NS['p'], id=str(next(ids)), dur='1', fill='hold')
            sc4 = etree.SubElement(ct, '{%s}stCondLst' % NS['p']); etree.SubElement(sc4, '{%s}cond' % NS['p'], delay='0')
            te = etree.SubElement(cb, '{%s}tgtEl' % NS['p']); etree.SubElement(te, '{%s}spTgt' % NS['p'], spid=spid)
            an = etree.SubElement(cb, '{%s}attrNameLst' % NS['p']); a = etree.SubElement(an, '{%s}attrName' % NS['p']); a.text = 'style.visibility'
            to = etree.SubElement(st, '{%s}to' % NS['p']); etree.SubElement(to, '{%s}strVal' % NS['p'], val='visible')
            d = {'fade': dur, 'rise': 550, 'zoom': 500}.get(eff, 650)
            filt = {'wipe': 'wipe(left)', 'wipe_r': 'wipe(right)', 'wipe_d': 'wipe(down)', 'wipe_u': 'wipe(up)'}.get(eff, 'fade')
            ae = etree.SubElement(cl3, '{%s}animEffect' % NS['p'], transition='in', filter=filt)
            cb2 = etree.SubElement(ae, '{%s}cBhvr' % NS['p'])
            etree.SubElement(cb2, '{%s}cTn' % NS['p'], id=str(next(ids)), dur=str(d))
            te2 = etree.SubElement(cb2, '{%s}tgtEl' % NS['p']); etree.SubElement(te2, '{%s}spTgt' % NS['p'], spid=spid)
            moves = {'rise': [('ppt_x', '#ppt_x', '#ppt_x'), ('ppt_y', '#ppt_y+.06', '#ppt_y')],
                     'zoom': [('ppt_w', '0', '#ppt_w'), ('ppt_h', '0', '#ppt_h')]}.get(eff, [])
            for attr, v0, v1 in moves:
                an_ = etree.SubElement(cl3, '{%s}anim' % NS['p'], calcmode='lin', valueType='num')
                cbm = etree.SubElement(an_, '{%s}cBhvr' % NS['p'])
                etree.SubElement(cbm, '{%s}cTn' % NS['p'], id=str(next(ids)), dur=str(d), fill='hold')
                tm = etree.SubElement(cbm, '{%s}tgtEl' % NS['p']); etree.SubElement(tm, '{%s}spTgt' % NS['p'], spid=spid)
                al = etree.SubElement(cbm, '{%s}attrNameLst' % NS['p']); x = etree.SubElement(al, '{%s}attrName' % NS['p']); x.text = attr
                tl = etree.SubElement(an_, '{%s}tavLst' % NS['p'])
                for tmv, vv in (('0', v0), ('100000', v1)):
                    tav = etree.SubElement(tl, '{%s}tav' % NS['p'], tm=tmv); vl = etree.SubElement(tav, '{%s}val' % NS['p'])
                    etree.SubElement(vl, '{%s}strVal' % NS['p'], val=vv)
    pc = etree.SubElement(seq, '{%s}prevCondLst' % NS['p']); cnd = etree.SubElement(pc, '{%s}cond' % NS['p'], evt='onPrev', delay='0')
    tg = etree.SubElement(cnd, '{%s}tgtEl' % NS['p']); etree.SubElement(tg, '{%s}sldTgt' % NS['p'])
    nc = etree.SubElement(seq, '{%s}nextCondLst' % NS['p']); cnd = etree.SubElement(nc, '{%s}cond' % NS['p'], evt='onNext', delay='0')
    tg = etree.SubElement(cnd, '{%s}tgtEl' % NS['p']); etree.SubElement(tg, '{%s}sldTgt' % NS['p'])
    bld = etree.SubElement(timing, '{%s}bldLst' % NS['p'])
    seen = set()
    for si, step in enumerate(steps):
        eff = (effects[si] if effects and si < len(effects) and effects[si] else effect)
        if eff.startswith('move:') or eff == 'play': continue
        for shp in step:
            if shp.shape_id in seen: continue
            seen.add(shp.shape_id)
            etree.SubElement(bld, '{%s}bldP' % NS['p'], spid=str(shp.shape_id), grpId='0', animBg='1')
    sld = s._element
    old = sld.find('{%s}timing' % NS['p'])
    if old is not None:
        # keep media nodes (python-pptx add_movie puts p:video + an interactive seq here)
        ortc = old.find('.//{%s}cTn[@nodeType="tmRoot"]/{%s}childTnLst' % (NS['p'], NS['p']))
        if ortc is not None:
            for ch in list(ortc):
                if ch.find('{%s}cTn[@nodeType="mainSeq"]' % NS['p']) is not None: continue
                rc.append(ch)
        sld.remove(old)
        for i, ctn in enumerate(timing.iter('{%s}cTn' % NS['p']), 1): ctn.set('id', str(i))
    ext = sld.find('{%s}extLst' % NS['p'])
    if ext is not None: ext.addprevious(timing)
    else: sld.append(timing)
    s._anim_steps = steps


def transition(s, kind='cut', morph=False):
    sld = s._element
    for old in sld.findall('{%s}transition' % NS['p']): sld.remove(old)
    MC = 'http://schemas.openxmlformats.org/markup-compatibility/2006'
    if morph:
        xml = (f'<mc:AlternateContent xmlns:mc="{MC}"><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">'
               f'<p:transition xmlns:p="{NS["p"]}" spd="slow"><p159:morph option="byObject"/></p:transition></mc:Choice>'
               f'<mc:Fallback><p:transition xmlns:p="{NS["p"]}" spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')
    elif kind == 'cut':
        return  # no transition: a plain cut between slides
    else:
        xml = f'<p:transition xmlns:p="{NS["p"]}" spd="med"><p:fade/></p:transition>'
    el = etree.fromstring(xml)
    anchor = sld.find('{%s}timing' % NS['p'])
    if anchor is None: anchor = sld.find('{%s}extLst' % NS['p'])
    if anchor is not None: anchor.addprevious(el)
    else: sld.append(el)

def movie(s, mp4, poster, x, y, w, h, name=None):
    """Embed an mp4 with a poster frame (LibreOffice/PDF shows the poster)."""
    m = s.shapes.add_movie(str(mp4), Inches(x), Inches(y), Inches(w), Inches(h),
                           poster_frame_image=str(poster), mime_type='video/mp4')
    if name: m.name = name
    return m
