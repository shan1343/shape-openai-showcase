// The audience view stays static unless the presenter explicitly opens this editor.
(()=>{
const by=id=>document.getElementById(id);
const data=JSON.parse(by('draftText').textContent||'{}');
const fields=new Map(), onSlide=scenes.map(()=>[]);
let active=false,current=null;
scenes.forEach((page,i)=>{
 const parts=page.querySelectorAll('[data-check="copy"],.slot,.tourChoose,.brand em,.qr');
 let j=0;
 for(const group of parts){
  if(group.closest('#runClock')||group.querySelector('#runClock'))continue;
  const walker=document.createTreeWalker(group,NodeFilter.SHOW_TEXT);
  let node;
  while(node=walker.nextNode()){
   if(!node.data.trim()||node.parentElement.closest('small')?.closest('.num'))continue;
   const id=(i+1)+'-'+ (++j), original=node.data;
   const wrap=document.createElement('shape-copy');wrap.dataset.part=id;
   // An intentionally blank edited field still needs a text node for the walker.
   wrap.append(document.createTextNode(typeof data[id]==='string'?data[id]:original));
   node.replaceWith(wrap);node=wrap.firstChild;walker.currentNode=node;
   fields.set(id,{wrap,original,slide:i});onSlide[i].push(id);
  }
 }
});
const drawer=by('editDrawer'),input=by('editInput'),label=by('editInfo'),pick=by('pickText');
const state=()=>Object.fromEntries([...fields].filter(([,x])=>x.original!==x.wrap.textContent).map(([id,x])=>[id,x.wrap.textContent]));
function report(msg=''){
 let field=current&&fields.get(current),n=Object.keys(state()).length;
 let warn='';
 if(field){
  const group=field.wrap.closest('.abs')||field.wrap.parentNode;
  const b=group.getBoundingClientRect(),s=stage.getBoundingClientRect();
  if(b.right>s.right+1||b.bottom>s.bottom+1||group.scrollWidth>group.clientWidth+2)warn='글이 길어요. 짧게 줄여 주세요.';
 }
 label.textContent=msg||warn||('수정 '+n+'곳 · 원본은 그대로 유지');
}
function choose(id,focus=false){
 if(!fields.has(id))return;
 if(current)fields.get(current).wrap.classList.remove('editingText');
 current=id;pick.value=id;
 const el=fields.get(id).wrap;el.classList.add('editingText');
 input.value=el.textContent;
 if(focus){input.focus();input.select()}
 report()
}
function fit(){
 if(!active)return;
 const h=Math.max(100,innerHeight-drawer.offsetHeight-6);
 stage.style.top=h/2+'px';stage.style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1600,h/900)+')'
}
function openPage(i){
 go(i,true);fit();pick.replaceChildren();
 by('editPage').textContent=(idx+1)+' / '+scenes.length;
 for(const id of onSlide[idx]){
  const o=document.createElement('option');o.value=id;o.textContent=fields.get(id).wrap.textContent.slice(0,55);pick.append(o)
 }
 choose(onSlide[idx].find(id=>fields.get(id).wrap.closest('[data-check]'))||onSlide[idx][0])
}
function toggleEditor(){
 if(document.fullscreenElement&&!active){document.exitFullscreen().then(toggleEditor);return}
 active=!active;panel('');drawer.hidden=!active;document.body.classList.toggle('editing',active);
 if(active){openPage(idx);return}
 if(current)fields.get(current).wrap.classList.remove('editingText');
 stage.style.removeProperty('top');size();go(idx)
}
function update(v){
 if(!current)return;
 fields.get(current).wrap.textContent=v;
 pick.selectedOptions[0].textContent=v.slice(0,55)||'빈 문구';
 report()
}
input.oninput=()=>update(input.value);
pick.onchange=()=>choose(pick.value,true);
by('restoreText').onclick=()=>{input.value=fields.get(current).original;update(input.value)};
by('editPrev').onclick=()=>openPage(idx-1);
by('editNext').onclick=()=>openPage(idx+1);
by('editMode').onclick=by('editDone').onclick=toggleEditor;
stage.addEventListener('click',ev=>{
 if(!active)return;
 ev.preventDefault();ev.stopImmediatePropagation();
 const el=ev.target.closest('[data-part]')||ev.target.closest('[data-check],.slot,.tourChoose,.qr')?.querySelector('[data-part]');
 if(el)choose(el.dataset.part,true)
},true);
stage.addEventListener('touchstart',ev=>{if(active)ev.stopImmediatePropagation()},true);
addEventListener('keydown',ev=>{
 if(ev.isComposing){if(active)ev.stopImmediatePropagation();return}
 const typing=ev.target.matches('input,textarea,select');
 if(active){ev.stopImmediatePropagation();
  if(ev.key==='Escape'){ev.preventDefault();toggleEditor()}
  else if(!typing&&ev.key==='ArrowRight')openPage(idx+1);
  else if(!typing&&ev.key==='ArrowLeft')openPage(idx-1);
  else if(!typing&&ev.key.toLowerCase()==='e')toggleEditor();
  return
 }
 if(!typing&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey&&ev.key.toLowerCase()==='e'){ev.stopImmediatePropagation();ev.preventDefault();toggleEditor()}
},true);
addEventListener('resize',fit);
function download(parts,type,name){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob(parts,{type}));
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
by('editSave').onclick=()=>{
 // Rebuild from the static shell, avoiding duplication of base64 data in generated scenes.
 const root=document.documentElement.cloneNode(false);root.append(document.head.cloneNode(true));
 const body=document.createElement('body');root.append(body);
 for(const child of document.body.children){
  const bare=['stage','sheet'].includes(child.id),copy=child.cloneNode(!bare);
  if(bare)copy.removeAttribute('style');
  if(copy.id==='sheet'||copy.id==='editDrawer')copy.hidden=true;
  if(copy.id==='draftText')copy.textContent=JSON.stringify(state()).replaceAll('<','\\u003c');
  body.append(copy)
 }
 const menu=root.querySelector('#pickText');menu.replaceChildren();
 root.querySelector('#editInput').textContent='';
 download(['<!doctype html>\n',root.outerHTML],'text/html;charset=utf-8','SHAPE-edited.html');
 report('수정본 다운로드 요청 완료')
};
by('editShare').onclick=async()=>{
 const changes=Object.entries(state()).map(([k,v])=>fields.get(k).slide+1+'장 ['+k+'] '+JSON.stringify(fields.get(k).original)+' → '+JSON.stringify(v)).join('\n');
 if(!changes){report('바뀐 문구가 없어요.');return}
 try{await navigator.clipboard.writeText(changes);report('변경 내용을 복사했어요. 채팅에 붙여 넣으세요.')}
 catch{download([changes],'text/plain;charset=utf-8','SHAPE-changes.txt');report('변경 목록을 텍스트 파일로 저장했어요.')}
};
})();