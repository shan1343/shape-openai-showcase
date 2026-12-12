'use strict';
const $=id=>document.getElementById(id),scenes=[...stage.children],sheet=$('sheet'),video=$('record'),robot=$('robot'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let coverFailed=false,tourLock=false,idx=-1,task=0,photoFrame,lock=false,started=0,autoQ=true,angle=0,lastSec=0,flying=[],paths=[],uiTimer,pane='',spin,drag,poseData,unavailable=false;
const parsePose=(async()=>{try{
 const b=Uint8Array.from(atob(BIN),x=>x.charCodeAt(0));
 const s=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'));
 poseData=new Int16Array(await new Response(s).arrayBuffer());
 if(poseData.length!==META.series.t.length*282)throw Error('pose data');
 }catch{unavailable=true;}})();
function drawRobot(t,robot=$('robot')){
 const sec=35+t,ts=META.series.t;
 let lo=0,hi=ts.length-1;
 while(lo<hi){let m=(lo+hi)>>1;if(ts[m]<sec)lo=m+1;else hi=m}
 let b=lo*282+72;const decode=(length,scale)=>Array.from({length:30},(_,j)=>Array.from(poseData.subarray(b+j*length,b+(j+1)*length),q=>q/scale));
 const pos=decode(3,1000);b+=90;const quat=decode(4,32767);
 window.drawG1Mesh(robot,{robot:{body_pos_w:pos,body_quat_w:quat,root_pos:pos[0]}},META.robot,angle+.5*Math.sin(.54*t-.5),.115,robot.getBoundingClientRect().height*.583,true);
 if(!robot.dataset.geometry)throw Error("3D unavailable");
}
function renderPose(t){
 if(!poseData&&!unavailable)return;
 if(!unavailable)try{drawRobot(t)}catch{unavailable=true}
 $('still3d').hidden=!unavailable;robot.hidden=unavailable;
 $('runClock').textContent=unavailable?'RUN 07   /   45.0 s  ·  정지 화면':'RUN 07   /   '+(35+t).toFixed(1)+' s';
}
function qmap(q){
 $('answer').innerHTML=q>1.99?'70.5% '+blue('→ 87.9%'):'70.5%';
 let w=[2,-1,1].map(k=>Math.exp(k*q)),s=w.reduce((a,b)=>a+b);
 w.forEach((w,i)=>{$('bar'+i).style.transform='scaleX('+w/s+')';$('pv'+i).textContent=(100*w/s).toFixed(1)+'%'});
 document.querySelectorAll('.query').forEach(b=>{const v=Number(b.dataset.q)===Math.round(q);b.classList.toggle('chosen',v);b.setAttribute('aria-pressed',v)});
}
document.querySelectorAll('.query').forEach(b=>b.onclick=()=>{autoQ=false;qmap(Number(b.dataset.q))});
const unit=u=>Math.max(0,Math.min(1,u)),ease=u=>1-Math.pow(1-unit(u),4);
function switchView(index,amount=1){
 const cameras=document.querySelectorAll('.tour');
 cameras.forEach((im,i)=>{im.style.opacity=i===index?amount:(i===index-1?1-amount:0);im.style.transform='scale('+(1+(i===index?.04*(1-amount):0))+')'});
 document.querySelectorAll('.tourChoose').forEach((b,i)=>{b.classList.toggle('on',i===index);b.setAttribute('aria-pressed',String(i===index))});
}
document.querySelectorAll('.tourChoose').forEach(b=>b.onclick=()=>{tourLock=true;switchView(+b.dataset.view)});
function paint(t){
 lastSec=t;
 for(const [el,d,k] of flying){
 const u=unit((t-d)/(k==='photo'?.92:k==='lift'?.81:.64)),a=ease(u),s=el.style;
 s.opacity=String(k==='photo'?unit(u*4):unit(u*2));
 if(k==='up')s.transform='translateY('+((1-a)*25)+'px)';
 if(k==='lift'){s.clipPath='inset(0 0 '+(1-a)*100+'% 0)';s.transform='translateY('+(1-a)*46+'px)'}
 if(k==='photo'){s.clipPath='inset(0 '+(1-a)*100+'% 0 0)';if(el.firstElementChild?.tagName==='IMG')el.firstElementChild.style.transform='scale('+(1.06-a*.06)+')'}
 if(k==='grow')s.transform='scaleX('+a+')';
 }
 for(const [p,d,l] of paths){p.style.strokeDasharray='1';p.style.strokeDashoffset=1-unit((t-d)/l)}
 if(idx===0&&poseData&&!coverFailed){
  const canvas=$('openingRobot');
  try{drawRobot(Math.min(11.99,t%12),canvas);$('openingStill').hidden=true}
  catch{coverFailed=true;canvas.hidden=true;$('openingStill').hidden=false}
 }
 if(idx===4&&!tourLock){const v=Math.max(0,t-.44)/4.2,s=Math.min(5,Math.floor(v));switchView(s,s===0?1:ease((v-s)*5.25))}
 if(idx===2){
  const phase=t;
  for(const p of scenes[2].querySelectorAll('.relayArc,.relayTip')){
   const a=unit((phase-Number(p.dataset.start))/2.03),v=a*a*(3-2*a);
   if(p.classList.contains('relayArc')){p.style.strokeDasharray='1';p.style.strokeDashoffset=1-v;p.style.opacity=String(unit(a*14))}
   else p.style.opacity=String(unit((a-.82)/.18))
  }
 }
 if(idx===6){const z=ease((t-.74)/1.58);$('confirmZoom').style.transform='scale('+(1+2.14*z)+') translateY('+(z*17.4)+'%)';}
 if(idx===10&&autoQ)qmap(1+ease((t-(lock?2.7:7.5))/1.21));
 if(idx===17)renderPose(Math.min(t,11.99));
 if(idx===18)$('reveal').setAttribute('width',1290*unit((t-.64)/2.83));
}
async function seek(t){
 lock=true;cancelAnimationFrame(task);video.pause();
 if(idx===16){
 if(video.readyState<1)await new Promise(resolve=>video.addEventListener('loadedmetadata',resolve,{once:true}));
 let v=Math.min(t,video.duration-.06);
 if(Math.abs(video.currentTime-v)>.001||video.seeking)await new Promise(resolve=>{video.addEventListener('seeked',resolve,{once:true});video.currentTime=v});
 }
 if(idx===17||idx===0)await parsePose;
 paint(t);
}
function play(clock){
 if(lock)return;let t=(clock-started)/1000;if(t<0)t=0;
 if((idx===17||idx===0)&&t>12)t=t%12;
 paint(t);
 if(t<(idx===4?23.1:idx===10?9.2:idx===2?11.2:6.25)||idx===17||idx===0)task=requestAnimationFrame(play);
}
function go(i,instant=false){
 i=Math.min(21,Math.max(0,i|0));cancelAnimationFrame(task);
 video.pause();scenes.forEach((s,n)=>s.classList.toggle('active',i===n));
 idx=i;tourLock=false;autoQ=true;angle=0;lock=instant||reduced.matches;
 $('count').textContent=pad(i+1)+' / 22';
 flying=[...scenes[i].querySelectorAll('[data-fx]')].map(el=>[el,+el.dataset.t,el.dataset.fx]);
 paths=[...scenes[i].querySelectorAll('[data-line]')].map(el=>[el,+el.dataset.line,+el.dataset.duration]);
 if(i===16){video.currentTime=lock?9.7:0;if(!lock)video.play().catch(()=>{})}
 if(i===0)parsePose.then(()=>{if(idx===0)paint(lastSec)});
 if(i===17)parsePose.then(()=>{if(idx===17)renderPose(lastSec)});
 started=performance.now();paint(lock?(i===4?23.1:i===2?11.6:9.7):0);if(!lock)task=requestAnimationFrame(play);
 if(pane==='notes'||pane==='index')panel(pane);
}
function size(){
 stage.style.transform='translate(-50%,-50%) scale('+Math.min(document.documentElement.clientWidth/1600,document.documentElement.clientHeight/900)+')';
 if(idx===17)renderPose(lastSec);
}
robot.onpointerdown=e=>{drag={x:e.clientX,a:angle};robot.setPointerCapture(e.pointerId)};
robot.onpointermove=e=>{if(!drag)return;angle=drag.a+(e.clientX-drag.x)*.012;renderPose(lastSec)};
robot.onlostpointercapture=()=>drag=null;
let touch;
addEventListener('load',size);
stage.addEventListener('touchstart',e=>{touch=e.target.closest('button,a,canvas')?null:e.changedTouches[0]},{passive:true});
stage.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX;touch=null;if(Math.abs(dx)>35){if(e.cancelable)e.preventDefault();go(idx+(dx<0?1:-1))}},{passive:false});
stage.addEventListener('click',e=>{if(pane){panel('');return}if(e.target.closest('button, a, canvas'))return;go(idx+(e.clientX<innerWidth*.22?-1:1))});
function panel(type){
 pane=type;sheet.hidden=!type;document.body.classList.toggle('panel',!!type);if(!type)return;
 let n=NOTES[idx],out='<button id="x" aria-label="닫기">×</button>';
 if(type==='index')out+='<h2>SHAPE의 한 학기</h2>'+NOTES.map((k,i)=>'<button data-page="'+i+'" class="'+(i===idx?'sel':'')+'">'+pad(i+1)+'　'+k.title+'</button>').join('');
 if(type==='notes')out+='<h3>'+pad(idx+1)+' / 22 · '+n.seconds+'초 배정</h3><h2>'+n.title+'</h2><p>'+n.script+'</p><h3>발표할 때</h3><p>'+n.cue+'</p><h3>확인 자료</h3><p>'+n.source+'</p>';
 if(type==='help')out+='<h2>발표 조작</h2><a id="saveFile" download="SHAPE.html">발표 파일 저장</a><p>← → 또는 스페이스로 한 장씩 이동합니다. 화면 왼쪽을 누르면 이전 장으로 돌아갑니다.</p><p>F 전체화면　R 다시 재생<br>N 발표 원고　M 목차　Esc 닫기<br>Home 처음　End 마지막</p><p>5장은 목록을 눌러 웹 화면을 고릅니다. 11장은 숫자를 누르면 가중치가 바뀝니다. 18장은 로봇을 좌우로 돌릴 수 있습니다. 마지막 QR은 클릭해도 열립니다.</p><p>원고를 열면 이 화면을 보는 사람에게도 보입니다.</p><h3>제작 자료와 이용 조건</h3><p>SHAPE · 서울대학교 휴머노이드 로봇 동아리<br>실험 기록과 3D 재생 코드는 <a href="https://github.com/sesepark/smartphone-g1-teleop" target="_blank" rel="noopener">연구팀 저장소</a>를 사용했습니다.</p><details><summary>라이선스 원문</summary><pre id="licenses"></pre></details>';
 sheet.innerHTML=out;sheet.scrollTop=0;$('x').onclick=()=>panel('');
 if($('licenses')){$('licenses').textContent=LICENSES;$('saveFile').href=location.href.split('#')[0];}
 sheet.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{panel('');go(+b.dataset.page)});
}
const toggle=p=>panel(pane===p?'':p);
function fs(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
$('prev').onclick=()=>go(idx-1);$('next').onclick=()=>go(idx+1);$('rerun').onclick=()=>go(idx);$('count').onclick=()=>toggle('index');$('note').onclick=()=>toggle('notes');$('help').onclick=()=>toggle('help');$('fs').onclick=fs;
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='escape')panel('');else if(k==='f')fs();else if(k==='r')go(idx);else if(k==='n')toggle('notes');else if(k==='m')toggle('index');else if(k==='?')toggle('help');
 else if(k==='home')go(0);else if(k==='end')go(21);
 else if(['arrowright','arrowdown',' ','pagedown'].includes(k))go(idx+1);
 else if(['arrowleft','arrowup','pageup','backspace'].includes(k))go(idx-1);else return;
 e.preventDefault()
});
addEventListener('resize',size);addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;document.body.classList.add('ui');clearTimeout(uiTimer);uiTimer=setTimeout(()=>document.body.classList.remove('ui'),1650)});
window.deck={go,seek,get index(){return idx}};size();go(0);
