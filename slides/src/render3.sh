#!/bin/bash
# usage: render3.sh deck.pptx prefix [dpi] -> prefix.pdf (+ PNGs, sheet). Turns off LibreOffice's
# Asian/Latin auto-spacing (PowerPoint has none) by going pptx -> odp -> patch styles -> pdf.
set -e
S=${WORK:-/tmp/shape-render}; mkdir -p $S
D=$(cd "$(dirname "$0")" && pwd)
PY=${PY:-python3}
deck="$1"; pre="$2"; dpi="${3:-40}"
W=$S/r3; rm -rf $W; mkdir -p $W
cp "$deck" $W/d.pptx
export SAL_USE_VCLPLUGIN=svp
( cd $W && soffice -env:UserInstallation=file://$S/lo2 --headless --convert-to odp d.pptx >/dev/null 2>&1 )
$PY - $W/d.odp <<'PY'
import sys, zipfile, re, shutil
src = sys.argv[1]; tmp = src + '.tmp'
zin = zipfile.ZipFile(src); zout = zipfile.ZipFile(tmp, 'w')
for it in zin.infolist():
    data = zin.read(it.filename)
    if it.filename in ('content.xml', 'styles.xml'):
        t = data.decode('utf-8')
        t = re.sub(r'style:text-autospace="[^"]*"', '', t)
        t = re.sub(r'<style:paragraph-properties(?=[\s/>])', '<style:paragraph-properties style:text-autospace="none"', t)
        # styles without paragraph-properties: add one right after the opening style tag
        def addpp(m):
            body = m.group(0)
            if '<style:paragraph-properties' in body: return body
            return re.sub(r'(<style:(?:default-)?style\b[^>]*?)(/?)>', lambda k: k.group(1) + '>' + '<style:paragraph-properties style:text-autospace="none"/>' + ('</style:style>' if k.group(2) else ''), body, count=1)
        t = re.sub(r'<style:(?:default-)?style\b[^>]*?/>|<style:(?:default-)?style\b.*?</style:(?:default-)?style>', addpp, t, flags=re.S)
        data = t.encode('utf-8')
    zout.writestr(it, data)
zout.close(); shutil.move(tmp, src)
PY
( cd $W && soffice -env:UserInstallation=file://$S/lo2 --headless --convert-to pdf d.odp >/dev/null 2>&1 )
mv $W/d.pdf "$pre.pdf"
rm -f "$pre"-[0-9]*.png
pdftoppm -r "$dpi" -png "$pre.pdf" "$pre"
$PY - "$pre" <<'PY'
import sys, glob
from PIL import Image
pre = sys.argv[1]
fs = sorted(glob.glob(pre + '-[0-9]*.png')); ims = [Image.open(f) for f in fs]
w, h = ims[0].size; c = 4 if len(ims) > 6 else 3; r = (len(ims) + c - 1) // c
S = Image.new('RGB', (w * c, h * r), 'white')
for k, im in enumerate(ims): S.paste(im, ((k % c) * w, (k // c) * h))
S.save(pre + '-sheet.png'); print(len(ims), 'pages')
PY
