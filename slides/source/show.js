'use strict';
const stage=document.getElementById('stage'),asset=name=>ASSETS[name],logo=asset("30.png"),award=asset("award-podium-20261114.jpg"),basket=asset("match-basket-20261113.jpg"),shelf=asset("match-shelf-20261113.jpg"),arm=asset("398.jpeg"),sim=asset("400.png"),hero=asset("hero-g1-lab-20261102.jpg"),real=asset("858.jpeg"),home=asset("demo-home-20261211.png"),mobile=asset("demo-mobile-menu-20261211.png"),reserved=asset("demo-booking-confirmed-20261211.png"),movie=asset("run7.mp4"),still=asset("861.png"),market=asset("challenge-env-taskc-20261211.jpg");
const onephone=asset("1020.png"),teach=asset("w4-attention-20261130.png"),backward=asset("w3-backward-before-after.png"),replayImage=asset("teleop-web-replay-20261122.jpg");
const shots=[asset("capture-02-join.jpg"),asset("capture-03-education.jpg"),asset("capture-06-project.jpg"),asset("capture-05-competition-detail.jpg"),asset("capture-08-mypage.jpg"),asset("capture-07-reservation.jpg")];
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
scene('서울대학교 휴머노이드 로봇 동아리','opening',
 box(807,0,793,'<img id="openingStill" alt="두 팔을 든 G1" src="'+hero+'"><canvas id="openingRobot" data-theme="light" aria-label="휴대폰 실험의 목표 자세를 재생하는 G1"></canvas>','openingMotion','height:900px',0,'fade')+
 txt(72,152,793,'<h1 style="font-size:102px">SHAPE의 한 학기,</h1>',102,.08,'','','lift')+
 txt(72,280,805,'<h1 style="font-size:90px">'+blue('Codex')+'와 함께한<br>네 가지 일</h1>',90,.29,'','line-height:1.1','lift')+
 [[home,'웹 운영','체험판','5% 50%'],[arm,'교육','로봇 팔','50% 50%'],[basket,'대회','경기장','50% 40%'],[hero,'연구','실물 G1','100% 50%']].map(([im,name,alt,pos],i)=>{
  const x=76+179*i,pic=photo(x,562,170,124,im,alt,.53+i*.16,pos);
  return (i===3?pic.replace('object-position:', 'width:156%;height:156%;margin:-21% 0 0 -31%;object-position:'):pic)+txt(x,705,174,'<b>'+name+'</b>',27,.84+i*.16);
 }).join('')+
 txt(77,826,750,'OpenAI Student Collective　/　Final Showcase　　2026.12.22',20,1.42,'muted')+
 txt(858,826,672,'G1　　휴대폰 세 대로 보낸 동작',22,1.15,'muted','text-align:right;color:#405574'),'',true);
scene('동아리','',head('서울대 휴머노이드 로봇 동아리 SHAPE',115,58)+
 txt(76,204,1480,'<b>2기 부원 '+blue('70명')+'　 공용 장비 '+blue('14종')+'</b>',61,.26)+
 photo(76,320,698,307,sim,'수업에서 쓰는 로봇 팔 시뮬레이션',.48,'50% 56%')+
 photo(795,320,729,307,basket,'대회에서 바구니를 옮기는 휴머노이드',.8,'49% 38%')+
 txt(76,654,692,'<b>'+blue('교육')+'　로봇 팔을 배우는 수업</b>',35,.86)+
 txt(76,722,700,'강사가 고친 설명을 다음 조교에게 어떻게 전할까?',29,1.08,'muted')+
 txt(795,654,735,'<b>'+blue('장비')+'　실물 로봇으로 대회 준비</b>',35,1.21)+
 txt(795,722,745,'장비가 비어도 예약할 때마다 운영진의 승인을 기다렸어요.',29,1.4,'muted'),
 'SHAPE   /   2026년 4월 창립　·　준회원과 정회원이 한 팀으로 국제로봇콘테스트 출전');
function relay(){
 const labels=[['웹 운영','장비 예약 규칙','두 대 중 어느 쪽을 비울지'],['교육','교안과 실습 코드','강사가 고친 설명을 다음 수업에도'],['대회','경기 규칙과 테스트','진열한 상품이 점수를 받는 조건'],['연구','논문과 실험 데이터','휴대폰 세 대로 움직인 G1의 기록']];
 const pt=a=>[800+213*Math.cos(a*Math.PI/180),505+213*Math.sin(a*Math.PI/180)];
 let paths='',blocks='';
 labels.forEach(([name,item,lead],i)=>{
  const start=-173+90*i, end=start+74,from=pt(start),to=pt(end),d=1.12+i*2.34;
  const color=['#b8e5ff','#ffffff','#b8e5ff','#ffffff'][i];
  paths+='<path d="M'+from.join(' ')+' A213 213 0 0 1 '+to.join(' ')+'" stroke="'+color+'" stroke-width="16" stroke-linecap="round" fill="none" pathLength="1" class="relayArc" data-start="'+d+'"/>'+
   '<g transform="translate('+to.join(' ')+') rotate('+(end+90)+')"><path d="M-23 -21 L6 0 L-23 21" fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="'+color+'" class="relayTip" data-start="'+d+'"/></g>';
  const left=i===0||i===3,x=left?68:1095,y=i<2?304:546,st='text-align:'+(left?'right':'left');
  blocks+=txt(x,y,435,'<b>'+blue(name)+'</b>',28,d-.62,'',st)+txt(x,y+50,435,'<b>'+item+'</b>',44,d-.4,'',st)+txt(x,y+119,435,lead,25,d-.13,'muted',st);
 });
 return svg(paths)+blocks+txt(626,437,348,'<b>다음 부원의<br>출발점</b>',51,8.95,'','text-align:center;line-height:1.19','lift');
}
scene('협업','',head('Codex와 함께 만든 네 가지 기록')+relay(),
 'SHAPE   /   활동을 이어 가는 네 가지 기록');
scene('01　웹 운영','',head('모집 공고부터 연구 기록까지')+
 txt(78,287,522,'<b>처음 온 사람</b>',35,.22)+txt(78,343,480,'동아리 소개와 모집 공지',29,.35,'muted')+line(78,417,423,.46)+
 txt(78,458,492,'<b>활동 중인 부원</b>',35,.51)+txt(78,514,493,'수업 자료와 장비 예약',29,.61,'muted')+line(78,588,423,.69)+
 txt(78,629,500,'<b>운영진과 프로젝트 팀</b>',35,.75)+txt(78,685,498,'장비 관리와 대회·연구 기록',29,.85,'muted')+
 web(554,263,918,487,home,'snu-shape.com',.19)+
 photo(1285,331,240,458,mobile,'모바일에서 연 동아리 활동 메뉴',.75,'50% 0%','screen','border:6px solid #0b1737;border-radius:30px'),
 'SHAPE   /   공개 체험판 화면');
scene('01　웹 운영','',
 head('수업 자료도, 대회 일정도, 장비 예약도 한곳에',116,63)+
 txt(79,213,1440,'수업 자료를 찾던 곳에서 실습에 쓸 로봇 팔도 예약',32,.22,'muted')+
 box(74,289,1064,shots.map((u,i)=>'<img class="tour" src="'+u+'" alt="'+['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','마이페이지','장비 예약'][i]+' 화면">').join(''),'screen','height:530px;',.32,'photo')+
 box(1172,293,362,['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','마이페이지','장비 예약'].map((s,i)=>'<button class="tourChoose" data-view="'+i+'"><span>0'+(i+1)+'</span>'+s+'</button>').join(''),'','','.41')+
 line(1172,710,362,1.2),
 'SHAPE   /   가상 데이터로 재현한 동아리 웹사이트');
scene('01　웹 운영','',head('로봇 팔 두 대, 한 대만 예약하려면?')+
 txt(78,240,1450,'부원 70명이 쓰는 로봇 팔 두 대. 외부 팀이 한 대를 쓰는 동안 다른 한 대는?',32,.25,'muted')+
 [13,14,15,16,17,18].map((n,i)=>txt(375+i*215,344,124,n+'시',25,.44+i*.05,'muted')+box(378+i*215,395,1,'','','background:#c3d0eb;height:245px',.5,'fade')).join('')+
 [0,1].map(i=>txt(76,422+124*i,306,'<b>OMY '+(1+i)+'호기</b>',36,.59+i*.18)).join('')+
 line(77,392,1449,.4)+line(77,518,1449,.56)+line(77,643,1449,.62)+
 box(593,534,430,'외부 팀 사용','slot','background:#114bfa;color:#fff',1.18,'grow')+
 box(593,408,430,'부원 예약 가능','slot','background:#e7f4ff;color:#114bfa;border:2px dashed #326bff',2.53,'grow')+
 txt(77,702,1470,'<b>학생이 정한 규칙</b>　팀 이름에 오타가 있어도 2호기만 예약. 1호기는 부원에게.',31,3.55)+
 txt(78,762,1430,'Codex가 맡은 일　기존 달력 코드 확인 → 규칙 구현 → 테스트 → 운영 사이트 배포',26,4.25,'muted'),
 'OMY   /   11월 12~14일 적용한 규칙을 예시 시간으로 재구성');
scene('01　웹 운영','',head('승인을 기다리던 예약이 바로 확정되기까지')+
 box(78,264,711,urlBar('SHAPE  /  장비 예약')+'<div class="confirmPicture"><img id="confirmZoom" src="'+reserved+'" alt="예약이 확정되었습니다. 사용 전과 사용 후 사진을 요청하는 안내"></div>','screen','height:456px',.21,'photo')+
 svg(draw('M793 486 C931 486 871 351 1014 351',1.13)+draw('M793 486 C931 486 871 620 1014 620',1.66)+
 '<circle cx="793" cy="486" r="8" fill="#154eff"/><circle cx="1015" cy="351" r="7" fill="#154eff"/><circle cx="1015" cy="620" r="7" fill="#154eff"/>')+
 txt(1053,289,497,'<b>'+blue('Slack')+'</b>',46,1.58)+txt(1053,362,473,'예약마다 알림 한 건<br>상태가 바뀌면 같은 글을 수정',28,1.95)+
 txt(1053,552,487,'<b>'+blue('Google Calendar')+'</b>',46,2.14)+txt(1053,625,485,'확정하면 일정 등록<br>취소하면 해당 일정 삭제',28,2.51)+
 txt(78,758,1471,'운영진의 답을 기다리던 부원도, 자격과 빈 시간만 맞으면 그 자리에서 예약',31,3.33),
 'SHAPE   /   체험판에는 가상 예약만 저장  ·  실제 알림과 일정은 운영 사이트에서만 전송');

scene('02　교육','',head('로봇 팔로 종이컵을 집기까지')+
 photo(77,266,762,325,arm,'SO-101 로봇 팔의 관절을 조립하는 모습',.2)+photo(77,603,370,188,sim,'로봇 팔 시뮬레이션',.4)+
 txt(472,638,398,'<b>SO-101 × LeRobot</b>',29,.55)+txt(472,692,398,'관절을 돌리면 손끝은<br>어디로 움직일까?',28,.6,'muted')+
 [['2주','운동학','일리노이대 로봇공학 자료'],['3–4주','신경망','MIT 6.S191과 실습 노트북'],['5–6주','강화학습','보상으로 동작을 학습'],['7–8주','모방학습','시범을 따라 물체 집기']].map(([a,b,c],i)=>line(915,267+i*132,609,.29+(3-i)*.21)+txt(915,291+i*132,139,blue('<b>'+a+'</b>'),31,.38+(3-i)*.21)+txt(1065,285+i*132,451,'<b>'+b+'</b>',36,.41+(3-i)*.21)+txt(1066,337+i*132,462,c,25,.46+(3-i)*.21,'muted')).join(''),
 'SHAPE   /   교육팀이 실습 목표를 정한 뒤 Codex와 함께 공개 강의를 비교한 결과');
function chain(x,y,gap,values,ops,t0,step,wide=false){
 const num=wide?84:58;
 return svg([0,1,2].map(i=>{
 let a=x+i*gap+num,b=x+(i+1)*gap-num,h=y+3;
 return draw('M'+a+' '+h+' H'+b,.38+i*.15,'#a0b8ec',2)+draw('M'+b+' '+(h+71)+' H'+a+' l14 -11 m-14 11 l14 11',t0+(2-i)*step,'#2153fa',4,.5)
 }).join(''))+
 values.map((v,i)=>txt(x+i*gap-num,y-28,2*num,'<b>'+v+'</b>',wide?52:34,wide?.87+(3-i)*.86:.26+.13*i,wide&&i===0?'accent':'','text-align:center')).join('')+
 ops.map((v,i)=>txt(x+(i+.5)*gap-87,y+96,174,'<b>'+v+'</b>',wide?38:31,t0+.16+(2-i)*step,'accent','text-align:center')).join('');
}
scene('02　교육','',head('한 가지 예제로 교안과 실습 코드 만들기')+
 txt(76,249,1492,'“이 강의의 숫자 예제 하나로 교안과 실습 코드를 만들고 결과를 비교해 줘.”',32,.31,'muted')+
 photo(76,342,758,421,teach,'4주차 수업 슬라이드와 발표 메모, 노트북의 실제 계산 비교',.48,'center','screen contain')+
 txt(889,366,680,'<b>같은 예제를 두 곳에서 계산하면</b>',34,.62)+
 txt(891,462,273,'수업 자료',28,.89,'muted')+txt(1220,462,315,'실습 노트북',28,1.17,'muted')+
 giant(881,507,310,'0.705',91,1.06)+giant(1212,507,351,'0.7054',91,1.33,'accent')+
 line(889,642,623,1.47)+txt(891,680,646,'소수점 아래 세 자리로 맞추면<br>두 결과 모두 0.705',30,1.6),
 'SHAPE   /   조교가 Codex에 맡긴 일을 요약한 예  ·  4주차 교안과 공개 노트북의 money 가중치');
scene('02　교육  /  3주차','',head('수업 중에 바뀐 그림 한 장')+
 txt(79,273,432,'<b>Codex가 만든 첫 표</b>',32,.31,'muted')+
 [['계산할 값','결과'],['∂L / ∂ŷ','−2'],['∂ŷ / ∂h','1'],['∂h / ∂z','1']].map(([a,b],i)=>line(78,348+80*i,424,.48+.09*i)+txt(98,368+80*i,260,a,i?32:25,.54+i*.09,i?'':'muted')+right(324,368+80*i,145,b,i?32:25,.56+i*.09,i?'':'muted')).join('')+line(78,668,424,.85)+
 txt(607,273,899,'<b>'+blue('강사의 수정 요청')+'　같은 그림에 역순으로 표시</b>',32,1.03)+
 chain(676,434,249,['z = 1','h = 1','ŷ = 1','L = 2'],['× 1','× 1','−2'],1.6,.85)+
 txt(606,634,907,'오른쪽에서 왼쪽으로　−2 × 1 × 1 = −2',30,3.6,'muted')+
 txt(77,741,1465,'<b>조교가 남긴 한 줄　“다음 수업도 같은 그림에서 거꾸로 따라가게.”</b>',35,4.21),
 'SHAPE   /   신경망 수업에서 역전파를 설명한 방식');
scene('02　교육  /  4주차','',head('bank는 은행일까, 강둑일까?')+
 txt(78,255,1300,'숫자 하나를 바꾸면 어떤 단어에 더 무게가 실릴까요?',32,.23,'muted')+
 txt(78,376,485,'BANK_QUERY',33,.59,'mono')+
 box(77,450,447,'<button class="query" data-q="1">1.0</button><span class="arrowtext">→</span><button class="query" data-q="2">2.0</button>','','',.77)+
 txt(78,609,456,'<b>money의 비중</b>',30,.97)+txt(76,665,532,'<b id="answer">70.5% '+blue('→ 87.9%')+'</b>',48,3.54)+
 ['money','river','bank'].map((v,i)=>txt(616,359+142*i,228,'<b>'+v+'</b>',36,.31+.17*i)+right(1204,352+142*i,318,'<b id="pv'+i+'"></b>',43,.47+.17*i,i?'':'accent')+box(616,422+i*142,906,'<div class="meter" id="bar'+i+'" style="background:'+(i?'#7993cf':'#174dfa')+'"></div>','track','',.44+i*.18,'grow')).join(''),
 'SHAPE   /   w4-attention.ipynb   ·   Codex로 만든 실습 노트북과 수업 자료에서 같은 예제를 계산');

scene('03　대회','',photo(718,0,453,900,basket,'바구니를 든 경기 중 휴머노이드',0,'51% 55%')+photo(1181,0,419,900,shelf,'상품을 진열하는 로봇',.21,'51% 50%')+
 txt(73,174,649,'<h2 style="font-size:73px;line-height:1.18">로봇이 장을 보는<br>세 가지 과제</h2>',72,.13,'','','lift')+
 [ ['01','바구니 옮기기'],['02','상품 11종 진열하기'],['03','상품을 알아보고 계산하기'] ].map(([a,b],i)=>line(78,423+i*97,559,.47+.33*i)+txt(78,446+i*97,555,blue(a)+'　<b>'+b+'</b>',34,.59+.33*i)).join('')+
 txt(77,801,607,'국제로봇콘테스트  ·  11월 13~14일 대구 EXCO',23,1.53,'muted'),'',true);
scene('03　대회','',head('로봇 눈높이에서 본 계산대')+
 photo(76,267,841,478,market,'참가자용 시뮬레이션 과제 C의 로봇 머리 카메라 시점',.23,'center','')+
 txt(77,759,900,'참가자용 시뮬레이션  ·  계산대 앞 로봇의 시점',26,.53,'muted')+
 txt(978,271,566,'<b>진열 과제에서 정한 것</b>',38,.35,'accent')+
 txt(978,338,562,'물건마다 어디를 잡을까?<br>앞면이 보이려면 어느 방향으로 내려놓을까?',31,.57,'','line-height:1.44')+
 line(979,522,547,.78)+txt(978,565,546,'<b>Codex에 맡긴 것</b>',38,.97,'accent')+
 txt(978,636,549,'진열 과제를 다시 돌려 볼 수 있게 실행 방법과 채점 기록 정리',31,1.25,'','line-height:1.44'),
 'SHAPE   /   공개 참가자 환경 과제 C 화면  ·  9월 27일 과제 B 실행·채점 기록');
scene('03　대회','',
 head('여덟 명이 준비한 두 번의 경기',136,70,1455)+
 txt(80,260,1454,'팀이 직접 만든 연습용 채점기와 경기장 리허설',34,.29,'muted')+
 [[0,'팀원','경기 규칙을 주최 측에 확인하고<br>연습용 채점기와 테스트 수정'],[1,'Codex','다른 브랜치에 합쳐진 작업 세 건을<br>찾아 팀의 코드로 복구'],[2,'현장','시뮬레이션과 움직임이 다른 곳을<br>실물 로봇으로 다시 확인']].map(([i,h,b])=>line(78+493*i,365,455,.35+.37*i)+txt(78+493*i,390,465,'<b>'+blue(h)+'</b>',37,.54+.39*i)+txt(78+493*i,458,470,b,28,.67+.39*i,'','line-height:1.5')).join('')+
 line(78,612,1445,2.23)+
 giant(73,661,616,'종합 우승',107,2.64,'accent')+
 txt(638,676,906,'<b>시뮬레이션 1위　·　실물 경기 1위</b>',43,3.26)+
 txt(640,749,878,'2026 국제로봇콘테스트 휴머노이드 경진대회',28,3.5,'muted'),
 'SHAPE   /   11월 13~14일 대구 EXCO　·　학부생 8명 출전');
scene('04　연구  /  G1','',photo(676,0,924,900,hero,'연구실에서 부원과 G1이 나란히 양팔을 든 사진',0,'66% center')+
 txt(76,152,750,'<h2 style="font-size:75px;line-height:1.22">사람의 움직임을<br>따라 하는 G1</h2>',75,.21,'','','lift')+
 txt(78,438,650,'NVIDIA SONIC  ·  시뮬레이션',28,.48,'accent')+
 giant(76,492,308,'10<small> m</small>',91,.57)+giant(355,492,350,'0<small> / 10회</small>',91,.75)+
 txt(78,601,293,'걸어간 거리',29,.91)+txt(357,601,354,'컵 조작 성공',29,.98)+
 txt(77,727,572,'<b>다음 실험은 웹캠 한 대와 실물 G1</b>',33,1.18),
 'SHAPE   /   11월 2일 연구실');
scene('04　연구  /  G1','',head('휴대폰 한 대로 움직인 G1의 팔')+
 photo(75,260,910,514,onephone,'휴대폰을 손에 들고 실물 G1 한 팔을 움직인 연구실 기록',.19)+
 txt(1031,269,480,'<b>'+blue('11월 16일')+'</b>',30,.32)+
 txt(1031,327,506,'<b>Codex와 GitHub 커넥터</b>',35,.47)+
 txt(1031,396,484,'공개 코드 확인부터<br>휴대폰 앱 설치와 시험까지',29,.66,'muted','line-height:1.5')+
 line(1030,530,478,.83)+txt(1031,567,482,'<b>'+blue('11월 21일')+'</b>',30,1.07)+
 txt(1031,620,476,'<b>휴대폰 한 대로<br>실제 G1의 한쪽 팔 제어</b>',35,1.25,'','line-height:1.4'),
 'SHAPE   /   11월 21일 실험실  ·  손에 든 휴대폰 한 대로 한쪽 팔을 제어');
scene('04　연구  /  G1','',head('양손에 한 대씩, 허리에 한 대')+
 photo(77,270,598,507,real,'휴대폰을 양손과 허리에 단 학생과 지지대에 매단 실물 G1',.25)+
 box(707,272,823,'<video id="record" muted loop playsinline preload="auto" poster="'+still+'" src="'+movie+'"></video>','frame contain','height:395px;background:#fff',.49,'photo')+
 txt(708,699,857,'<b>사람의 추정 자세</b>와 '+blue('<b>G1에 보낸 목표 자세</b>'),35,.81)+
 txt(709,751,810,'11월 22일 실물 실험 7회 중 마지막 기록 · 실제 관절 측정값과 구분',26,1.06,'muted'),
 'SHAPE   /   11월 22일 실물 실험  ·  7번째 기록 중 35~47초 재생');
scene('04　연구  /  G1','',
 box(695,87,905,'<div id="halo"></div><img id="still3d" src="'+still+'" alt="기록 속 목표 자세" hidden><canvas id="robot" data-theme="light" aria-label="기록에 저장한 G1 목표 자세 3D 재생"></canvas>','','height:705px;overflow:hidden',.01,'fade')+
 head('휴대폰 신호가<br>G1에 닿기까지',138,72,733)+
 svg(draw('M98 392 V647',.68,'#749dfa',3,1.5))+
 [['휴대폰 세 대','양손과 허리의 움직임을 감지'],['노트북','시간을 맞추고 사람 자세를 추정'],['SONIC → G1','로봇에 보낼 목표 자세를 계산']].map(([a,b],i)=>box(88,384+123*i,22,'','orb','background:#b1d4ff',.56+i*.51,'fade')+txt(135,367+123*i,576,'<b>'+a+'</b>',37,.62+i*.51)+txt(135,421+123*i,606,b,26,.75+i*.51,'muted')).join('')+
 txt(78,767,1490,'<b>연구팀</b>　센서 위치와 실험 방법 결정　　 '+blue('<b>Codex</b>')+'　SONIC 연결과 휴대폰 앱 시험',30,1.59)+
 right(903,117,617,'<b id="runClock" class="mono"></b>',25,.1,'accent'),
 'SHAPE   /   11월 22일  ·  로봇에 보낸 목표 자세의 3D 재생');

function graph(){
 const p=META.series,points=[];
 for(let j=0;j<p.t.length;j++){const t=p.t[j],v=p.latency_ms[j];if(t>=0&&t<=168&&v!=null)points.push([(199+7.65*t).toFixed(1),(699-(v-100)*1.43).toFixed(1)])}
 return svg([100,150,200,250].map((v,i)=>'<path d="M199 '+(699-i*71.5)+'h1285" stroke="#bbc9e8" stroke-width="1"/>').join('')+'<defs><clipPath id="scan"><rect x="198" y="429" width="1290" height="290" id="reveal"/></clipPath></defs><g clip-path="url(#scan)"><path stroke="#154fff" stroke-width="1.65" fill="none" d="M'+points.join(' L')+'"/></g>')+
 [100,150,200,250].map((n,i)=>right(66,683-71.5*i,100,n,22,.27,'muted')).join('')+
 [0,40,80,120,160].map(n=>txt(188+7.65*n,720,118,n+'초',22,.46,'muted')).join('');
}
scene('04　연구  /  G1','',head('휴대폰으로 G1을 움직인 실험이 논문이 되기까지',126,60)+
 giant(73,245,570,'114<small style="font-size:51px"> ms</small>',144,.25,'accent')+
 txt(635,263,886,'<b>서버가 사람의 자세를 추정하는 데 걸린 시간</b>',38,.58)+
 txt(635,326,880,'10초 구간의 95백분위　·　전체 기록에서는 115.2 ms<br>휴대폰에서 로봇까지의 전체 지연과는 별개',28,.77,'muted','line-height:1.44')+
 txt(99,419,300,'ms',21,.52,'muted')+graph()+
 txt(77,777,1450,'<b>학부생 세 명의 휴대폰 원격조작 연구　'+blue('KRoC 2027 논문 투고')+'</b>',33,3.35),
 'SHAPE   /   11월 22일 7번째 실험 기록  ·  서버 보고 시점 2분 38초  ·  그래프는 공개 데이터로 다시 작성');
scene('04　연구  /  SuperMimic','',head('첫 착지에서 넘어진 G1, 다시 학습시키다')+
 txt(77,243,1407,'착지 뒤에 왜 넘어질까? 학습할 때 쓴 로봇과 연구실 G1의 차이부터 확인',31,.25,'muted')+
 giant(73,349,763,'실물과의 차이',85,.55,'accent')+
 txt(78,514,658,'<b>양손을 장착한 G1은 36.165 kg</b>',36,.74)+
 txt(79,578,664,'학습 환경에서도 무게와<br>관절 제어 방식을 같게',31,1.05,'muted','line-height:1.52')+
 svg(draw('M830 371 V642',.45,'#275aff',4,1.3))+
 box(816,360,28,'','orb','',.52,'fade')+box(816,627,28,'','orb','',1.86,'fade')+
 txt(893,349,610,blue('<b>추가 학습 전</b>'),29,.57)+txt(892,405,635,'<b>첫 착지 뒤 넘어짐</b>',36,.78)+
 txt(893,539,603,blue('<b>조건을 바꾸고 추가 학습</b>'),29,1.6)+txt(892,596,659,'<b>넘어지던 구간을 통과</b>',42,1.94)+
 line(78,712,1444,2.21)+txt(78,752,1447,'<b>시뮬레이션에서 확인한 결과　·　실물 점프는 아직 시험 전</b>',32,2.43),
 'SHAPE   /   12월 1일 G1 연구 중간발표 7쪽  ·  SuperMimic');
scene('인수인계','',head('지난 수업에서 고친 그림을 다음 수업에도')+
 txt(78,257,1450,'<b>'+blue('3주차')+'　역전파는 같은 그림 위에, 화살표만 거꾸로.</b>',36,.31)+
 txt(78,323,1462,'조교가 이 한 줄을 적어 둔 곳은 Codex가 수업 전에 먼저 읽는 파일',30,.54,'muted')+
 line(78,406,1442,.78)+txt(78,465,259,'<b>'+blue('4주차')+'</b>',37,1.04)+
 chain(417,510,325,['0.125','0.25','0.5','1'],['× 0.5','× 0.5','× 0.5'],1.52,.8,true)+
 txt(78,741,1472,'<b>4주차에는 같은 그림에서 출발해, 0.5를 세 번 곱하는 과정을 설명</b>',32,4.03),
 'SHAPE   /   3주차 피드백을 4주차 수업에 적용한 예');
scene('공개 자료','',head('직접 바꿔 볼 수 있는 세 가지')+
 [asset("1138.jpeg"),asset("1151.jpeg"),asset("1164.jpeg")].map((u,i)=>'<a target="_blank" rel="noopener" class="qr" data-fx="up" data-t="'+(.15+i*.16)+'" style="left:'+(87+500*i)+'px" href="'+links[i]+'"><img alt="'+['GitHub','웹 체험판','G1 재생기'][i]+' QR" src="'+u+'">'+['GitHub 저장소','웹 체험판','G1 재생기'][i]+'<small>'+['수업 예제에서 숫자 하나 바꾸기','가상 장비 예약하고 취소하기','휴대폰 세 대로 보낸 동작 돌려 보기'][i]+'</small><img class="qrTarget" src="'+[teach,home,replayImage][i]+'" alt="">'+'</a>').join('')+
 txt(68,776,1464,'github.com/shan1343/shape-openai-showcase',27,.87,'mono muted','text-align:center'),
 'SHAPE   /   서울대학교 휴머노이드 로봇 동아리');
stage.innerHTML=pages.join('');
