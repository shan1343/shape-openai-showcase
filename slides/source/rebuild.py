"""Offline SHAPE presentation. Keep embedded assets in ../SHAPE.html, edit source here."""
from pathlib import Path
import json, re

src=Path(__file__).resolve().parent
stage=src.parent
target=stage/'SHAPE.html'
read=lambda f:(src/f).read_text(encoding='utf-8')
old=target.read_text(encoding='utf-8')
notes=json.loads(read('notes.json'))
assert len(notes)==22
start=old.index('<script>const ASSETS=')
end=old.index('</script>',old.index('window.drawG1Mesh=',start))+len('</script>')
media=old[start:end]
media=media[:media.index(',NOTES=')]+',NOTES='+json.dumps(notes,ensure_ascii=False).replace('</','<\\/')+media[media.index(',LICENSES='):]
fonts=re.findall(r'src:url\((data:font/otf;base64,[^)]+)\)',old)
assert len(fonts)==3
css=read('theme.css')
for key,font in zip(['REG','BOLD','EXTRA'],fonts):
    css=css.replace('::'+key+'::',font)
frame=read('frame.html')
html=frame[:frame.index('<script>const ASSETS=')]+media+frame[frame.index('</script>',frame.index('::MESH::'))+len('</script>'):]
html=html.replace('/*STYLE*/',css).replace('/*SHOW*/',read('show.js')).replace('/*ENGINE*/',read('engine.js')).replace('/*EDIT*/',read('edit.js'))
assert '::MESH::' not in html and len(html)>10_000_000
assets=json.JSONDecoder().raw_decode(media.split('const ASSETS=',1)[1])[0]
for name in re.findall(r'asset\("([^"]+)"\)',read('show.js')):
    if name not in assets:raise ValueError('Missing embedded image: '+name)
t=0
rows=['# SHAPE의 한 학기, Codex와 함께한 네 가지 일','','22장에 9분 20초를 배정했다. 10분 중 나머지 40초는 장면을 넘기거나 청중의 반응을 기다릴 때 쓴다. 실제 낭독 시간은 발표자에 따라 달라진다.','']
for i,n in enumerate(notes):
    def tc(s):return f'{s//60}:{s%60:02d}'
    end=t+n['seconds']
    rows.extend([f"## {i+1}장 · {n['title']}",'',tc(t)+'–'+tc(end)+'　·　'+str(n['seconds'])+'초','',n['script'],'','*'+n['cue']+'*','','근거　'+n['source'],'']);t=end
assert t==560
rows.extend(['[수업 예제](../education/) · [웹 체험판](https://shan1343.github.io/shape-openai-showcase/) · [G1 재생기](https://sesepark.github.io/smartphone-g1-teleop/) · [SHAPE 공식 사이트](https://www.snu-shape.com/)',''])
target.write_text(html,encoding='utf-8',newline='\n')
(stage/'script.md').write_text('\n'.join(rows),encoding='utf-8',newline='\n')
print('Updated',target)
