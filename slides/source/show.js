'use strict';
const stage=document.getElementById('stage'),asset=name=>ASSETS[name],logo=asset("30.png"),award=asset("award-podium-20261114.jpg"),basket=asset("match-basket-20261113.jpg"),shelf=asset("match-shelf-20261113.jpg"),arm=asset("398.jpeg"),sim=asset("400.png"),hero=asset("hero-g1-lab-20261102.jpg"),real=asset("858.jpeg"),home=asset("demo-home-20261211.png"),mobile=asset("demo-mobile-menu-20261211.png"),reserved=asset("demo-booking-confirmed-20261211.png"),movie=asset("run7.mp4"),still=asset("861.png"),market=asset("challenge-env-taskc-20261211.jpg");
const onephone=asset("1020.png"),teach=asset("w4-attention-20261130.png"),backward=asset("w3-backward-before-after.png"),replayImage=asset("teleop-web-replay-20261122.jpg");
const shots=[asset("capture-02-join.jpg"),asset("capture-03-education.jpg"),asset("capture-06-project.jpg"),asset("capture-05-competition-detail.jpg"),asset("capture-07-reservation.jpg"),asset("capture-08-mypage.jpg")];
const pages=[],links=['https://github.com/shan1343/shape-openai-showcase','https://shan1343.github.io/shape-openai-showcase/','https://sesepark.github.io/smartphone-g1-teleop/'];
const blue=s=>'<span class="accent">'+s+'</span>',small=s=>'<span class="caption">'+s+'</span>',pad=i=>String(i).padStart(2,'0');
const box=(x,y,w,s,c='',st='',d=0,e='up')=>'<div class="abs '+c+'" '+(e?'data-fx="'+e+'" data-t="'+d+'"':'')+' style="left:'+x+'px;top:'+y+'px;width:'+w+'px;'+st+'">'+s+'</div>';
const txt=(x,y,w,s,z=34,d=.28,c='',st='',e='up')=>box(x,y,w,'<div data-check="copy">'+s+'</div>',c,'font-size:'+z+'px;'+st,d,e);
const head=(s,y=133,z=67,w=1450)=>txt(76,y,w,'<h2 style="font-size:'+z+'px">'+s+'</h2>',z,.04,'','','lift');
const line=(x,y,w,d=.1)=>box(x,y,w,'','hair','',d,'grow');
const photo=(x,y,w,h,src,alt,d=.1,position='50% 50%',c='',st='')=>box(x,y,w,'<img src="'+src+'" draggable="false" alt="'+alt+'" style="object-position:'+position+'">','frame '+c,'height:'+h+'px;'+st,d,'photo');
const svg=(s,d=0)=>box(0,0,1600,'<svg viewBox="0 0 1600 900" width="1600" height="900" aria-hidden="true">'+s+'</svg>','','pointer-events:none',d,'fade');
const draw=(d,t,color='#2456fb',width=4,duration=.8)=>'<path data-line="'+t+'" data-duration="'+duration+'" pathLength="1" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" fill="none" d="'+d+'"/>';
const urlBar=url=>'<div class="browser"><i></i><i></i><i></i><b>'+url+'</b></div>';
const web=(x,y,w,h,src,url,d=.1)=>box(x,y,w,urlBar(url)+'<img src="'+src+'" style="display:block;width:100%" alt="'+url+'">','screen','height:'+h+'px',d,'photo');
function scene(chapter,c,s,foot='',hide=false){
 const n=pages.length+1;
 pages.push('<section class="scene '+c+'" aria-label="'+n+' '+NOTES[n-1].title+'"><div class="brand"><img src="'+logo+'" alt="">SHAPE<em>'+chapter+'</em></div>'+(hide?'':'<div class="serial">'+pad(n)+' / 22</div>')+s+(foot?'<footer class="foot"><span>'+foot+'</span><div class="rail">'+Array.from({length:22},(_,i)=>'<i class="'+(i+1===n?'current':i+1<n?'past':'')+'"></i>').join('')+'</div></footer>':'')+'</section>');
}
const block=(x,y,w,h,color,d=.1)=>box(x,y,w,'','','height:'+h+'px;background:'+color+';',d,'fade');
const giant=(x,y,w,s,z=135,d=.22,c='')=>txt(x,y,w,s,z,d,'num '+c,'','lift');
const right=(x,y,w,s,z=34,d=.28,c='')=>txt(x,y,w,s,z,d,c,'text-align:right');
const row=(x,y,w,k,v,d)=>line(x,y,w,d)+txt(x,y+17,200,'<b>'+blue(k)+'</b>',26,d+.1)+txt(x+172,y+15,w-172,'<b>'+v+'</b>',32,d+.2);
scene('서울대학교 휴머노이드 로봇 동아리','dark grid',
 photo(769,0,831,900,award,'국제로봇콘테스트 시상대에 선 SHAPE 팀',0,'50% 61%')+
 block(720,0,240,900,'linear-gradient(90deg,#081329 20%,transparent)',0)+
 '<div class="heroLine"></div>'+txt(76,180,850,'<h1 style="font-size:97px">SHAPE의 한 학기,</h1>',96,.13,'','','lift')+
 txt(75,308,840,'<h1 style="font-size:90px">'+blue('Codex')+'와 함께한</h1>',90,.32,'','','lift')+
 txt(75,417,800,'<h1 style="font-size:90px">네 가지 일</h1>',90,.5,'','','lift')+
 txt(81,551,738,'웹 운영　　 교육　　 대회　　 G1 연구',30,.78,'accent','font-weight:700;letter-spacing:.04em')+line(78,614,640,.91)+
 txt(78,641,722,'<b>국제로봇콘테스트 휴머노이드 경진대회 종합 우승</b>',30,1.02)+
 txt(78,697,706,'학부생 8명　·　시뮬레이션 293.8 / 300점　·　실물 1위',26,1.25,'muted')+
 txt(76,817,695,'OpenAI Student Collective   /   Final Showcase   ·   2026.12.22',19,1.22,'muted','letter-spacing:.018em'),'',true);
scene('동아리','grid',head('서울대 휴머노이드 로봇 동아리 SHAPE')+
 giant(70,293,370,'70<small> 명</small>',130,.27,'accent')+giant(412,293,355,'14<small> 종류</small>',130,.41)+
 txt(79,439,294,'2기 부원',30,.45,'muted')+txt(421,439,304,'공용 장비',30,.55,'muted')+
 line(77,532,652,.69)+txt(76,566,670,'<b>신입 부원은 로봇 팔을 배우고,<br>준회원도 정회원과 대회에 나갑니다.</b>',39,.72,'','line-height:1.48')+
 txt(78,727,666,'수업부터 장비 관리까지 부원이 직접 맡습니다.',30,.96,'muted')+
 photo(785,277,367,517,basket,'대회 중 바구니를 옮기는 로봇',.17,'52% 52%')+photo(1167,277,358,228,arm,'부원이 조립한 SO-101 로봇 팔',.41)+photo(1167,520,358,274,hero,'웹캠으로 동작을 따라 하는 G1',.58),
 'SHAPE   /   2026년 4월 창립');
scene('협업','azure grid',head('SHAPE에서 작업을 이어 가는 방식')+
 svg(draw('M278 490 H599',.74,'#bedcff',3)+draw('M1000 490 H1326',2.08,'#bedcff',3)+draw('M1324 553 C1324 725 278 725 278 553',3.28,'#b8dafe',3,1.42)+
 '<path d="M265 572 L278 551 L291 572 M571 477 L593 490 L571 503 M1299 477 L1320 490 L1299 503" stroke="#fff" fill="none" stroke-width="3"/>'+
 '<circle data-flow="a" cy="490" cx="300" r="9" fill="#fff"/><circle data-flow="b" cy="490" cx="1030" r="9" fill="#fff"/>')+
 txt(55,329,449,'<b>부원과 Codex</b>',43,.25,'','text-align:center')+txt(61,398,435,'실험하고 코드를 수정',28,.43,'muted','text-align:center')+
 box(594,311,412,'<div class="file"><b>GitHub</b><br><small>코드와 바꾼 이유</small><hr><b>Notion · Drive</b><br><small>권한에 따라 공유한 원자료</small></div>','','',1.27,'photo')+
 txt(1100,329,448,'<b>다음 부원</b>',43,2.44,'','text-align:center')+txt(1100,398,448,'웹에서 찾고 Slack으로 확인',27,2.75,'muted','text-align:center')+
 txt(271,731,1060,'다음 목표는 새 부원이 ChatGPT Edu로 지난 학기 자료를 이어 쓰는 겁니다.',32,4.24,'','text-align:center'),
 'SHAPE   /   활동 기록을 공유하는 방법');
scene('01　웹 운영','grid',head('모집부터 연구 기록까지, SHAPE 웹사이트')+
 txt(78,287,522,'<b>처음 온 사람</b>',35,.22)+txt(78,343,480,'동아리 소개와 모집 공지',29,.35,'muted')+line(78,417,423,.46)+
 txt(78,458,492,'<b>활동 중인 부원</b>',35,.51)+txt(78,514,493,'수업 자료와 장비 예약',29,.61,'muted')+line(78,588,423,.69)+
 txt(78,629,500,'<b>운영진과 프로젝트 팀</b>',35,.75)+txt(78,685,498,'장비 관리와 대회·연구 기록',29,.85,'muted')+
 web(554,263,918,487,home,'snu-shape.com',.19)+
 photo(1285,331,240,458,mobile,'모바일에서 연 동아리 활동 메뉴',.75,'50% 0%','screen','border:6px solid #0b1737;border-radius:30px'),
 'SHAPE   /   공개 체험판 화면');
scene('01　웹 운영','dark grid',
 head('Codex가 직접 확인한 웹 화면')+
 txt(79,239,1440,'브라우저 제어 도구(MCP)로 관리자와 부원의 화면을 각각 열어 봤습니다.',32,.22,'muted')+
 box(74,327,929,shots.map((u,i)=>'<img class="tour" src="'+u+'" alt="'+['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','예약 시간','마이페이지'][i]+' 화면">').join(''),'screen','height:466px;',.32,'photo')+
 box(1052,326,486,['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','예약 시간','마이페이지'].map((s,i)=>'<button class="tourChoose" data-view="'+i+'"><span>0'+(i+1)+'</span>'+s+'</button>').join(''),'','','.41')+
 txt(1053,740,507,'<b>11월 3일 브라우저 조작 267회</b>',26,.83,'accent'),
 'SHAPE   /   공개 체험판의 예시 화면  ·  267회는 당시 로컬 사이트에서 직접 조작한 횟수');
scene('01　웹 운영','grid',head('부원 70명의 장비 예약')+
 txt(78,240,1450,'외부 팀이 공유 캘린더에 팀 이름을 적으면, 로봇 팔 두 대 중 2호기만 예약됩니다.',32,.25,'muted')+
 [13,14,15,16,17,18].map((n,i)=>txt(375+i*215,344,124,n+'시',25,.44+i*.05,'muted')+box(378+i*215,395,1,'','','background:#c3d0eb;height:245px',.5,'fade')).join('')+
 [0,1].map(i=>txt(76,422+124*i,306,'<b>OMY '+(1+i)+'호기</b>',36,.59+i*.18)).join('')+
 line(77,392,1449,.4)+line(77,518,1449,.56)+line(77,643,1449,.62)+
 box(593,534,430,'외부 팀 사용','slot','background:#114bfa;color:#fff',1.18,'grow')+
 box(593,408,430,'부원 예약 가능','slot','background:#e7f4ff;color:#114bfa;border:2px dashed #326bff',2.53,'grow')+
 txt(77,702,1470,'<b>웹 담당 부원이 네 번에 걸쳐 다듬은 규칙</b>　1호기는 비워 두고, 팀 이름에 오타가 나도 일정을 읽습니다.',31,3.55)+
 txt(78,762,1430,'Codex는 기존 캘린더 코드를 찾아 이 규칙을 구현하고 테스트한 뒤 배포했습니다.',26,4.25,'muted'),
 'OMY   /   11월 12~14일 적용한 규칙을 예시 시간으로 재구성');
scene('01　웹 운영','ice',head('예약을 확정하고 슬랙에 알리기까지')+
 box(78,264,711,urlBar('SHAPE  /  장비 예약')+'<div class="confirmPicture"><img id="confirmZoom" src="'+reserved+'" alt="예약이 확정되었습니다. 사용 전과 사용 후 사진을 요청하는 안내"></div>','screen','height:456px',.21,'photo')+
 svg(draw('M793 486 C931 486 871 351 1014 351',1.13)+draw('M793 486 C931 486 871 620 1014 620',1.66)+
 '<circle cx="793" cy="486" r="8" fill="#154eff"/><circle cx="1015" cy="351" r="7" fill="#154eff"/><circle cx="1015" cy="620" r="7" fill="#154eff"/>')+
 txt(1053,289,497,'<b>'+blue('Slack')+'</b>',46,1.58)+txt(1053,362,473,'예약마다 알림 한 건<br>상태가 바뀌면 같은 글을 수정',28,1.95)+
 txt(1053,552,487,'<b>'+blue('Google Calendar')+'</b>',46,2.14)+txt(1053,625,485,'확정하면 일정 등록<br>취소하면 해당 일정 삭제',28,2.51)+
 txt(78,758,1471,'사용 자격이 있고 시간이 비면 바로 확정됩니다. 운영진은 사용 사진이 빠진 예약을 확인합니다.',31,3.33),
 'SHAPE   /   왼쪽은 체험판입니다. 실제 알림과 일정은 운영 사이트에서만 전송됩니다.');

scene('02　교육','grid',head('로봇 팔로 종이컵을 집기까지')+
 photo(77,266,762,325,arm,'SO-101 로봇 팔의 관절을 조립하는 모습',.2)+photo(77,603,370,188,sim,'로봇 팔 시뮬레이션',.4)+
 txt(472,638,398,'<b>SO-101 × LeRobot</b>',29,.55)+txt(472,692,398,'관절을 돌리면 손끝은<br>어디로 움직일까?',28,.6,'muted')+
 [['2주','운동학','일리노이대 로봇공학 자료'],['3–4주','신경망','MIT 6.S191과 실습 노트북'],['5–6주','강화학습','보상으로 동작을 학습'],['7–8주','모방학습','시범을 따라 물체 집기']].map(([a,b,c],i)=>line(915,267+i*132,609,.29+(3-i)*.21)+txt(915,291+i*132,139,blue('<b>'+a+'</b>'),31,.38+(3-i)*.21)+txt(1065,285+i*132,451,'<b>'+b+'</b>',36,.41+(3-i)*.21)+txt(1066,337+i*132,462,c,25,.46+(3-i)*.21,'muted')).join(''),
 'SHAPE   /   교육팀이 실습 목표를 정하고 Codex와 공개 강의를 비교해 수업을 준비했습니다');
function chain(x,y,gap,values,ops,t0,step,wide=false){
 const num=wide?84:58;
 return svg([0,1,2].map(i=>{
 let a=x+i*gap+num,b=x+(i+1)*gap-num,h=y+3;
 return draw('M'+a+' '+h+' H'+b,.38+i*.15,'#a0b8ec',2)+draw('M'+b+' '+(h+71)+' H'+a+' l14 -11 m-14 11 l14 11',t0+(2-i)*step,'#2153fa',4,.5)
 }).join(''))+
 values.map((v,i)=>txt(x+i*gap-num,y-28,2*num,'<b>'+v+'</b>',wide?52:34,wide?.87+(3-i)*.86:.26+.13*i,wide&&i===0?'accent':'','text-align:center')).join('')+
 ops.map((v,i)=>txt(x+(i+.5)*gap-87,y+96,174,'<b>'+v+'</b>',wide?38:31,t0+.16+(2-i)*step,'accent','text-align:center')).join('');
}
scene('02　교육','ice grid',head('강의 한 편에서 교안과 실습까지')+
 txt(76,249,1492,'조교는 Codex로 강의 자료와 발표 메모, 실습 코드를 만들고 셋의 계산을 맞췄습니다.',32,.31,'muted')+
 photo(76,342,758,421,teach,'4주차 수업 슬라이드와 발표 메모, 노트북의 실제 계산 비교',.48,'center','screen contain')+
 txt(889,366,680,'<b>같은 예제를 두 곳에서 계산하면</b>',34,.62)+
 txt(891,462,273,'수업 자료',28,.89,'muted')+txt(1220,462,315,'실습 노트북',28,1.17,'muted')+
 giant(881,507,310,'0.705',91,1.06)+giant(1212,507,351,'0.7054',91,1.33,'accent')+
 line(889,642,623,1.47)+txt(891,680,646,'소수점 아래 세 자리까지 반올림하면<br>같은 값입니다.',30,1.6),
 'SHAPE   /   4주차 Attention 수업  ·  41쪽 강의 자료와 공개 노트북의 money 가중치');
scene('02　교육  /  3주차','grid',head('신경망 수업을 고친 과정')+
 txt(79,273,432,'<b>Codex가 만든 첫 표</b>',32,.31,'muted')+
 [['계산할 값','결과'],['∂L / ∂ŷ','−2'],['∂ŷ / ∂h','1'],['∂h / ∂z','1']].map(([a,b],i)=>line(78,348+80*i,424,.48+.09*i)+txt(98,368+80*i,260,a,i?32:25,.54+i*.09,i?'':'muted')+right(324,368+80*i,145,b,i?32:25,.56+i*.09,i?'':'muted')).join('')+line(78,668,424,.85)+
 txt(607,273,899,'<b>'+blue('강사의 수정 요청')+'　같은 그림에 역순으로 표시</b>',32,1.03)+
 chain(676,434,249,['z = 1','h = 1','ŷ = 1','L = 2'],['× 1','× 1','−2'],1.6,.85)+
 txt(606,634,907,'오른쪽에서 왼쪽으로　−2 × 1 × 1 = −2',30,3.6,'muted')+
 txt(77,741,1465,'<b>조교는 강사가 고친 부분을 Codex가 다음 수업 전에 읽는 파일에 적었습니다.</b>',35,4.21),
 'SHAPE   /   신경망 수업에서 역전파를 설명한 방식');
scene('02　교육  /  4주차','ice grid',head('bank는 은행일까, 강둑일까?')+
 txt(78,255,1300,'숫자 하나를 바꾸면 어떤 단어에 더 무게가 실릴까요?',32,.23,'muted')+
 txt(78,376,485,'BANK_QUERY',33,.59,'mono')+
 box(77,450,447,'<button class="query" data-q="1">1.0</button><span class="arrowtext">→</span><button class="query" data-q="2">2.0</button>','','',.77)+
 txt(78,609,456,'<b>money의 비중</b>',30,.97)+txt(76,665,532,'<b id="answer">70.5% '+blue('→ 87.9%')+'</b>',48,3.54)+
 ['money','river','bank'].map((v,i)=>txt(616,359+142*i,228,'<b>'+v+'</b>',36,.31+.17*i)+right(1204,352+142*i,318,'<b id="pv'+i+'"></b>',43,.47+.17*i,i?'':'accent')+box(616,422+i*142,906,'<div class="meter" id="bar'+i+'" style="background:'+(i?'#7993cf':'#174dfa')+'"></div>','track','',.44+i*.18,'grow')).join(''),
 'SHAPE   /   w4-attention.ipynb   ·   조교가 Codex로 만든 노트북의 계산을 수업 자료와 대조했습니다');

scene('03　대회','dark',photo(718,0,453,900,basket,'바구니를 든 경기 중 휴머노이드',0,'51% 55%')+photo(1181,0,419,900,shelf,'상품을 진열하는 로봇',.21,'51% 50%')+
 txt(73,174,649,'<h2 style="font-size:73px;line-height:1.18">로봇이 장을 보는<br>세 가지 과제</h2>',72,.13,'','','lift')+
 [ ['01','바구니 옮기기'],['02','상품 11종 진열하기'],['03','상품을 알아보고 계산하기'] ].map(([a,b],i)=>line(78,423+i*97,559,.47+.33*i)+txt(78,446+i*97,555,blue(a)+'　<b>'+b+'</b>',34,.59+.33*i)).join('')+
 txt(77,801,607,'국제로봇콘테스트  ·  11월 13~14일 대구 EXCO',23,1.53,'muted'),'',true);
scene('03　대회','grid',head('로봇의 눈높이에서 준비한 진열과 계산')+
 photo(76,267,841,478,market,'참가자용 시뮬레이션 과제 C의 로봇 머리 카메라 시점',.23,'center','')+
 txt(77,759,900,'참가자용 시뮬레이션  ·  계산대 앞 로봇의 시점',26,.53,'muted')+
 txt(978,271,566,'<b>진열 과제에서 정한 것</b>',38,.35,'accent')+
 txt(978,338,562,'상품마다 잡는 위치와 놓는 방향이 달라요. 진열대에서는 앞면이 보이게 간격도 맞춰야 합니다.',31,.57,'','line-height:1.44')+
 line(979,522,547,.78)+txt(978,565,546,'<b>Codex에 맡긴 것</b>',38,.97,'accent')+
 txt(978,636,549,'진열 과제의 실행과 채점 기록을 정리해 팀원이 다시 확인할 수 있게 했습니다.',31,1.25,'','line-height:1.44'),
 'SHAPE   /   공개 참가자 환경 과제 C 화면  ·  9월 27일 과제 B 실행·채점 기록');
scene('03　대회','grid',head('여덟 명의 코드를 한 로봇에 올리기까지')+
 txt(77,246,1410,'팀은 경기 전 연습용 채점기를 만들었습니다. 채점 서버가 공개되지 않아 규정의 빈칸을 하나씩 확인했습니다.',32,.28,'muted')+
 svg(draw('M82 458 H1518',.57,'#1a55ff',3,3.44))+
 [['10.04','#17','규정에 없는 부분은','가정이라고 기록'],['10.08','#27','두 곳에 있던 규칙을','하나로 통합'],['10.10','#30','잘못 병합한 작업 3건을','Codex 브랜치에서 복구'],['10.17','#37','주최 측에 확인한 뒤','틀린 가정 두 개를 수정']].map(([dt,id,a,b],i)=>txt(83+i*373,377,320,'<b>'+dt+'</b>　'+small('PR '+id),37,.59+i*.82)+box(79+i*373,448,21,'','orb','',.68+i*.84,'fade')+txt(82+i*373,502,375,a+'<br><b>'+b+'</b>',30,.79+i*.82,'','line-height:1.5')).join('')+
 line(77,669,1440,3.85)+txt(77,709,1455,'<b>'+blue('다음 대회 팀')+'은 채점 기준이 바뀐 이유와 수정한 테스트를 함께 볼 수 있습니다.</b>',35,4.03),
 'SHAPE   /   12월 11일 집계  ·  대회팀 PR 46건 중 40건 병합  ·  Codex 브랜치에서 연 PR 2건');
scene('04　연구  /  G1','dark',photo(0,0,1600,900,hero,'연구실에서 부원과 G1이 나란히 양팔을 든 사진',0,'center center')+
 block(0,0,1600,900,'linear-gradient(90deg,rgba(3,10,31,.97) 0%,rgba(4,13,35,.83) 26%,rgba(4,13,35,.08) 58%),linear-gradient(0deg,#061025db,transparent 31%)',.01)+
 txt(76,152,750,'<h2 style="font-size:78px;line-height:1.22">사람의 움직임을<br>따라 하는 G1</h2>',75,.21,'','','lift')+
 txt(78,438,650,'NVIDIA SONIC  ·  시뮬레이션',28,.48,'accent')+
 giant(76,492,308,'10<small> m</small>',91,.57)+giant(355,492,350,'0<small> / 10회</small>',91,.75)+
 txt(78,601,293,'걸어간 거리',29,.91)+txt(357,601,354,'컵 조작 성공',29,.98)+
 txt(77,783,1430,'<b>그다음엔 웹캠으로 실물 G1을 움직였습니다.</b>',39,1.18),
 'SHAPE   /   11월 2일 연구실');
scene('04　연구  /  G1','grid',head('휴대폰 한 대로 시작한 원격조작')+
 photo(75,260,910,514,onephone,'휴대폰을 손에 들고 실물 G1 한 팔을 움직인 연구실 기록',.19)+
 txt(1031,269,480,'<b>'+blue('11월 16일')+'</b>',30,.32)+
 txt(1031,327,506,'<b>Codex와 GitHub 커넥터</b>',35,.47)+
 txt(1031,396,484,'공개 코드를 확인하고 휴대폰에<br>앱을 설치해 시험했습니다.',29,.66,'muted','line-height:1.5')+
 line(1030,530,478,.83)+txt(1031,567,482,'<b>'+blue('11월 21일')+'</b>',30,1.07)+
 txt(1031,620,476,'<b>실물 G1의 한쪽 팔을<br>휴대폰으로 움직였습니다.</b>',35,1.25,'','line-height:1.4'),
 'SHAPE   /   11월 21일 실험실  ·  손에 든 휴대폰 한 대로 한쪽 팔을 제어');
scene('04　연구  /  G1','grid',head('양손에 한 대씩, 허리에 한 대')+
 photo(77,270,598,507,real,'휴대폰을 양손과 허리에 단 학생과 지지대에 매단 실물 G1',.25)+
 box(707,272,823,'<video id="record" muted loop playsinline preload="auto" poster="'+still+'" src="'+movie+'"></video>','frame contain','height:395px;background:#fff',.49,'photo')+
 txt(708,699,857,'<b>사람의 추정 자세</b>와 '+blue('<b>G1에 보낸 목표 자세</b>'),35,.81)+
 txt(709,751,810,'로봇의 실제 관절 각도를 측정한 값과는 다릅니다.',26,1.06,'muted'),
 'SHAPE   /   11월 22일 실물 실험  ·  7번째 기록 중 35~47초 재생');
scene('04　연구  /  G1','dark grid',
 box(695,87,905,'<div id="halo"></div><img id="still3d" src="'+still+'" alt="기록 속 목표 자세" hidden><canvas id="robot" data-theme="dark" aria-label="기록에 저장한 G1 목표 자세 3D 재생"></canvas>','','height:705px;overflow:hidden',.01,'fade')+
 head('휴대폰 신호가<br>G1에 닿기까지',138,72,733)+
 svg(draw('M98 392 V647',.68,'#749dfa',3,1.5))+
 [['휴대폰 세 대','양손과 허리의 움직임을 감지'],['노트북','시간을 맞추고 사람 자세를 추정'],['SONIC → G1','로봇에 보낼 목표 자세를 계산']].map(([a,b],i)=>box(88,384+123*i,22,'','orb','background:#b1d4ff',.56+i*.51,'fade')+txt(135,367+123*i,576,'<b>'+a+'</b>',37,.62+i*.51)+txt(135,421+123*i,606,b,26,.75+i*.51,'muted')).join('')+
 txt(78,767,1490,'<b>연구팀</b>이 센서 위치와 실험 방법을 정하고, '+blue('<b>Codex</b>')+'가 SONIC 연결과 휴대폰 앱 시험을 맡았습니다.',30,1.59)+
 right(903,117,617,'<b id="runClock" class="mono"></b>',25,.1,'accent'),
 'SHAPE   /   11월 22일  ·  로봇에 보낸 목표 자세의 3D 재생');

function graph(){
 const p=META.series,points=[];
 for(let j=0;j<p.t.length;j++){const t=p.t[j],v=p.latency_ms[j];if(t>=0&&t<=168&&v!=null)points.push([(199+7.65*t).toFixed(1),(699-(v-100)*1.43).toFixed(1)])}
 return svg([100,150,200,250].map((v,i)=>'<path d="M199 '+(699-i*71.5)+'h1285" stroke="#bbc9e8" stroke-width="1"/>').join('')+'<defs><clipPath id="scan"><rect x="198" y="429" width="1290" height="290" id="reveal"/></clipPath></defs><g clip-path="url(#scan)"><path stroke="#154fff" stroke-width="1.65" fill="none" d="M'+points.join(' L')+'"/></g>')+
 [100,150,200,250].map((n,i)=>right(66,683-71.5*i,100,n,22,.27,'muted')).join('')+
 [0,40,80,120,160].map(n=>txt(188+7.65*n,720,118,n+'초',22,.46,'muted')).join('');
}
scene('04　연구  /  G1','',head('사람의 자세를 추정하는 데 걸린 시간')+
 giant(73,245,570,'114<small style="font-size:51px"> ms</small>',144,.25,'accent')+
 txt(635,263,886,'<b>서버가 보고한 10초 구간의 95백분위</b>',38,.58)+
 txt(635,326,880,'로봇 구간 전체의 95백분위는 115.2 ms입니다.<br>휴대폰부터 로봇까지의 전체 지연은 더 깁니다.',28,.77,'muted','line-height:1.44')+
 txt(99,419,300,'ms',21,.52,'muted')+graph()+
 txt(77,777,1450,'<b>학부생 세 명이 실험을 논문으로 정리해 '+blue('KRoC 2027에 투고')+'했습니다.</b>',33,3.35),
 'SHAPE   /   11월 22일 7번째 실험 기록  ·  서버 보고 시점 2분 38초  ·  그래프는 공개 데이터로 다시 작성');
scene('04　연구  /  SuperMimic','ice grid',head('G1의 첫 착지와 SuperMimic 추가 학습')+
 txt(77,243,1407,'연구팀은 시뮬레이션 속 로봇과 실제로 쓰는 G1의 조건을 비교했습니다.',31,.25,'muted')+
 giant(73,349,763,'36.165<small style="font-size:49px"> kg</small>',124,.55,'accent')+
 txt(78,514,658,'<b>양손을 장착한 G1의 무게</b>',36,.74)+
 txt(79,578,664,'학습 환경에 이 무게를 반영하고<br>관절을 제어하는 방식도 맞췄습니다.',31,1.05,'muted','line-height:1.52')+
 svg(draw('M830 371 V642',.45,'#275aff',4,1.3))+
 box(816,360,28,'','orb','',.52,'fade')+box(816,627,28,'','orb','',1.86,'fade')+
 txt(893,349,610,blue('<b>추가 학습 전</b>'),29,.57)+txt(892,405,635,'<b>첫 착지 뒤 넘어짐</b>',36,.78)+
 txt(893,539,603,blue('<b>조건을 바꾸고 추가 학습</b>'),29,1.6)+txt(892,596,659,'<b>넘어지던 구간을 통과</b>',42,1.94)+
 line(78,712,1444,2.21)+txt(78,752,1447,'<b>여기까지는 시뮬레이션 결과입니다. 실물 점프는 아직 시험하지 않았습니다.</b>',32,2.43),
 'SHAPE   /   12월 1일 G1 연구 중간발표 7쪽  ·  SuperMimic');
scene('인수인계','grid',head('다음 기수에 넘길 기록')+
 txt(78,257,1450,'<b>'+blue('3주차')+'　역전파는 같은 그림 위에, 화살표만 거꾸로.</b>',36,.31)+
 txt(78,323,1462,'조교는 Codex가 수업을 준비할 때마다 먼저 읽는 파일에 이 규칙을 적었습니다.',30,.54,'muted')+
 line(78,406,1442,.78)+txt(78,465,259,'<b>'+blue('4주차')+'</b>',37,1.04)+
 chain(417,510,325,['0.125','0.25','0.5','1'],['× 0.5','× 0.5','× 0.5'],1.52,.8,true)+
 txt(78,741,1472,'<b>웹의 예약 규칙, 수업의 설명 방식, 대회의 채점 기록, 연구팀의 실험 데이터를 다음 기수에 넘깁니다.</b>',32,4.03),
 'SHAPE   /   3주차 피드백을 4주차 수업에 적용한 예');
scene('공개 자료','grid',head('SHAPE의 수업, 웹, 로봇을 직접 열어 보세요')+
 [asset("1138.jpeg"),asset("1151.jpeg"),asset("1164.jpeg")].map((u,i)=>'<a target="_blank" rel="noopener" class="qr" data-fx="up" data-t="'+(.15+i*.16)+'" style="left:'+(87+500*i)+'px" href="'+links[i]+'"><img alt="'+['GitHub','웹 체험판','G1 재생기'][i]+' QR" src="'+u+'">'+['GitHub 저장소','웹 체험판','G1 재생기'][i]+'<small>'+['수업 예제와 대회 기록 보기','가상 장비 예약하고 취소하기','휴대폰 세 대로 보낸 동작 돌려 보기'][i]+'</small><img class="qrTarget" src="'+[teach,home,replayImage][i]+'" alt="">'+'</a>').join('')+
 txt(68,776,1464,'github.com/shan1343/shape-openai-showcase',27,.87,'mono muted','text-align:center'),
 'SHAPE   /   서울대학교 휴머노이드 로봇 동아리');
stage.innerHTML=pages.join('');
