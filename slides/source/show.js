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
 const group=/^0[1-4]/.test(chapter);
 pages.push('<section class="scene '+c+'" aria-label="'+n+' '+NOTES[n-1].title+'"><div class="brand"><img src="'+logo+'" alt="">SHAPE<em class="'+(group?'chapter':'')+'">'+(group?'<strong>'+chapter.slice(0,2)+'</strong>'+chapter.slice(3):chapter)+'</em></div>'+(hide?'':'<div class="serial">'+pad(n)+' / 22</div>')+s+(n===22&&foot?'<footer class="foot"><span>'+foot+'</span><div class="rail">'+Array.from({length:22},(_,i)=>'<i class="'+(i+1===n?'current':i+1<n?'past':'')+'"></i>').join('')+'</div></footer>':'')+'</section>');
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
 txt(795,722,745,'장비가 비어도 예약할 때마다 운영진의 승인을 기다렸어요.',29,1.4,'muted'));
function relay(){
 const labels=[['웹 운영','장비 예약 규칙','두 대 중 어느 쪽을 비울지'],['교육','교안 제작 스킬','강사의 설명 방식을 다음 수업에도'],['대회','경기 규칙과 테스트','진열한 상품이 점수를 받는 조건'],['연구','논문과 실험 데이터','휴대폰 세 대로 움직인 G1의 기록']];
 const pt=a=>[800+213*Math.cos(a*Math.PI/180),505+213*Math.sin(a*Math.PI/180)];
 let paths='',blocks='';
 labels.forEach(([name,item,lead],i)=>{
  const start=-173+90*i, end=start+74,from=pt(start),to=pt(end),d=1.12+i*2.34;
  const color=['#174aff','#466688','#174aff','#466688'][i];
  paths+='<path d="M'+from.join(' ')+' A213 213 0 0 1 '+to.join(' ')+'" stroke="'+color+'" stroke-width="16" stroke-linecap="round" fill="none" pathLength="1" class="relayArc" data-start="'+d+'"/>'+
   '<g transform="translate('+to.join(' ')+') rotate('+(end+90)+')"><path d="M-23 -21 L6 0 L-23 21" fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke="'+color+'" class="relayTip" data-start="'+d+'"/></g>';
  const left=i===0||i===3,x=left?68:1095,y=i<2?304:546,st='text-align:'+(left?'right':'left');
  blocks+=txt(x,y,435,'<b>'+blue(name)+'</b>',28,d-.62,'',st)+txt(x,y+50,435,'<b>'+item+'</b>',44,d-.4,'',st)+txt(x,y+119,435,lead,25,d-.13,'muted',st);
 });
 return svg(paths)+blocks+txt(626,437,348,'<b>다음 부원의<br>출발점</b>',51,8.95,'','text-align:center;line-height:1.19','lift');
}
scene('협업','',head('Codex와 함께 만든 네 가지 기록')+relay());
scene('01　웹 운영','',head('모집 공고부터 연구 기록까지')+
 txt(78,287,522,'<b>처음 온 사람</b>',35,.22)+txt(78,343,480,'동아리 소개와 모집 공지',29,.35,'muted')+line(78,417,423,.46)+
 txt(78,458,492,'<b>활동 중인 부원</b>',35,.51)+txt(78,514,493,'수업 자료와 장비 예약',29,.61,'muted')+line(78,588,423,.69)+
 txt(78,629,500,'<b>운영진과 프로젝트 팀</b>',35,.75)+txt(78,685,498,'장비 관리와 대회·연구 기록',29,.85,'muted')+
 web(554,263,918,487,home,'snu-shape.com',.19)+
 photo(1285,331,240,458,mobile,'모바일에서 연 동아리 활동 메뉴',.75,'50% 0%','screen','border:6px solid #0b1737;border-radius:30px'));
scene('01　웹 운영','',
 head('수업 자료도, 대회 일정도, 장비 예약도 한곳에',116,63)+
 txt(79,213,1440,'수업 자료를 찾던 곳에서 실습에 쓸 로봇 팔도 예약',32,.22,'muted')+
 box(74,289,1064,shots.map((u,i)=>'<img class="tour" src="'+u+'" alt="'+['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','마이페이지','장비 예약'][i]+' 화면">').join(''),'screen','height:530px;',.32,'photo')+
 box(1172,293,362,['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','마이페이지','장비 예약'].map((s,i)=>'<button class="tourChoose" data-view="'+i+'"><span>0'+(i+1)+'</span>'+s+'</button>').join(''),'','','.41')+
 line(1172,710,362,1.2));
scene('01　웹 운영','',head('남은 로봇 팔 한 대, 바로 예약할 수 있을까?')+
 txt(78,254,1430,'외부 팀이 공유 캘린더에 일정을 넣으면 '+blue('<b>2호기만 예약</b>'),37,.31)+
 [13,14,15,16,17,18].map((n,i)=>txt(376+i*215,384,124,n+'시',29,.44+i*.07,'muted')+box(378+i*215,440,1,'','','background:#bdcce7;height:300px',.5,'fade')).join('')+
 [0,1].map(i=>txt(76,490+150*i,306,'<b>OMY '+(1+i)+'호기</b>',39,.59+i*.18)).join('')+
 line(77,440,1449,.4)+line(77,590,1449,.56)+line(77,740,1449,.62)+
 box(593,620,430,'외부 팀 사용','slot','background:#43516f;color:white',1.13,'grow')+
 box(593,470,430,'지금 예약 가능','slot','background:#114bfa;color:white',2.25,'grow'));
scene('01　웹 운영','',head('예약하면 Slack과 캘린더에 한 번에')+
 txt(77,237,1446,'사용 자격과 빈 시간만 확인하면 '+blue('<b>승인 대기 없이 바로 확정</b>'),35,.27)+
 box(78,342,707,urlBar('SHAPE  /  장비 예약')+'<div class="confirmPicture"><img id="confirmZoom" src="'+reserved+'" alt="예약이 확정되었습니다"></div>','screen','height:456px',.38,'photo')+
 svg(draw('M785 565 C931 565 871 430 985 430',1.34,'#2254e5',5)+draw('M785 565 C931 565 871 683 985 683',2.3,'#2254e5',5)+
 '<circle cx="785" cy="565" r="8" fill="#154eff"/><circle cx="985" cy="430" r="7" fill="#154eff"/><circle cx="985" cy="683" r="7" fill="#154eff"/>')+
 txt(1024,363,516,blue('<b>Slack</b>'),49,1.68)+txt(1024,441,531,'예약 알림을 보내고, 변경 사항은<br>같은 글에 바로 반영',32,2.1)+
 txt(1024,607,527,blue('<b>Google Calendar</b>'),47,2.54)+txt(1024,686,522,'확정하면 일정이 생기고<br>취소하면 그 시간은 다시 빈칸으로',31,2.97));
scene('02　교육','',head('로봇 팔로 종이컵을 집기까지')+
 photo(77,266,762,325,arm,'SO-101 로봇 팔의 관절을 조립하는 모습',.2)+photo(77,603,370,188,sim,'로봇 팔 시뮬레이션',.4)+
 txt(472,638,398,'<b>SO-101 × LeRobot</b>',29,.55)+txt(472,692,398,'관절을 돌리면 손끝은<br>어디로 움직일까?',28,.6,'muted')+
 [['2주','운동학','일리노이대 로봇공학 자료'],['3–4주','신경망','MIT 6.S191과 실습 노트북'],['5–6주','강화학습','보상으로 동작을 학습'],['7–8주','모방학습','시범을 따라 물체 집기']].map(([a,b,c],i)=>line(915,267+i*132,609,.29+(3-i)*.21)+txt(915,291+i*132,139,blue('<b>'+a+'</b>'),31,.38+(3-i)*.21)+txt(1065,285+i*132,451,'<b>'+b+'</b>',36,.41+(3-i)*.21)+txt(1066,337+i*132,462,c,25,.46+(3-i)*.21,'muted')).join(''));
scene('02　교육','',head('MIT 6.S191을 바탕으로 만든 신경망 교안')+
 txt(78,245,1436,'교육팀이 고른 예제 하나로 '+blue('<b>Codex와 교안, 발표 메모, 실습 코드까지</b>'),35,.37)+
 photo(73,349,873,489,teach,'4주차 SHAPE 교안, 발표자 메모, 실습 노트북',.55,'center','screen contain')+
 txt(996,373,516,'<b>학생이 직접 바꿔 볼 값</b>',37,.72)+
 txt(996,455,527,'문장에서 단어 하나에<br>얼마나 집중할지 정하는 숫자',31,.9,'muted','line-height:1.42')+
 line(997,588,511,1.1)+txt(998,619,535,blue('<b>Colab 실습</b>'),28,1.28)+
 txt(996,690,535,'BANK_QUERY = '+blue('<b>1.0</b>'),34,1.53,'mono')+
 txt(996,759,529,'keys = (2, -1, 1)',33,1.75,'mono'));
scene('02　교육','',head('강사의 수업 노하우를 동아리의 '+blue('Codex 스킬')+'로',129,62)+
 txt(78,264,1430,'강사가 수업에서 찾은 설명 방식이 다음 조교도 꺼내 쓰는 '+blue('<b>동아리 자산</b>')+'으로',34,.35)+
 line(78,386,1444,.52)+txt(78,428,580,'<b>3주차　강사의 설명</b>',37,.63)+
 txt(78,518,598,'역전파를 설명할 땐<br>학생들이 보던 그림에서<br>화살표만 거꾸로.',43,.84,'','line-height:1.38')+
 svg(draw('M615 610 H829 l-25 -22 M829 610 l-25 22',1.4,'#1f51ed',7,1.1))+
 txt(611,532,238,blue('<b>스킬로 저장</b>'),28,1.65,'','text-align:center')+
 txt(926,428,590,'<b>4주차　새 교안에 재사용</b>',37,2.35)+
 txt(926,525,602,'<b>0.125　　 0.25　　 0.5　　 1</b>',40,2.83)+
 svg([0,1,2].map(i=>draw('M'+(1456-161*i)+' 628h-114l18 -16m-18 16l18 16',3.2+.62*i,'#1246d8',5,.48)).join(''))+
 txt(928,698,610,'오른쪽부터 0.5를 세 번 곱하는 과정',28,4.97,'muted'));
scene('02　교육','',head('로봇 팔에 종이컵 집는 법 가르치기')+
 txt(76,252,1455,'Codex와 만든 '+blue('<b>SO-101 × LeRobot 모방학습 실습 교안</b>'),35,.28)+
 [['01','시범 녹화','사람이 로봇 팔로 컵을 집으며<br>영상과 관절 위치를 함께 기록'],['02','데이터 확인','녹화한 시범을 다시 보며<br>손끝과 컵이 잘 보이는지 확인'],['03','동작 학습','기록한 시범을 따라 하도록<br>ACT 모델 학습']].map(([v,h,b],i)=>{
  const x=76+491*i,d=.5+.59*i;return line(x,406,452,d)+txt(x,450,438,blue('<b>'+v+'</b>'),38,d+.16)+txt(x,535,461,'<b>'+h+'</b>',53,d+.35)+txt(x,660,470,b,30,d+.6,'','line-height:1.52')
 }).join(''));
scene('03　대회','',photo(734,0,439,900,basket,'경기 중 바구니를 든 로봇',0,'51% 55%')+photo(1184,0,416,900,shelf,'상품을 진열하는 로봇',.24,'51% 50%')+
 txt(73,165,668,'<h2 style="font-size:79px;line-height:1.17">마트 휴머노이드<br>'+blue('챌린지')+'</h2>',75,.13,'','','lift')+
 [['A','바구니를 진열대까지 옮기기'],['B','상품 11종 진열하기'],['C','상품을 인식하고 계산하기']].map(([a,b],i)=>line(77,436+i*116,612,.55+.38*i)+txt(78,471+i*116,145,'<b>'+blue('TASK '+a)+'</b>',27,.67+.38*i)+txt(215,464+i*116,493,'<b>'+b+'</b>',35,.72+.38*i)).join(''),'',true);
scene('03　대회','',head('Codex와 함께 준비한 모의 경기')+
 photo(76,274,824,470,market,'계산대 앞 로봇의 카메라 시점',.22,'center')+
 txt(77,774,808,'상품 인식과 계산 과제에서 로봇이 보는 화면',26,.57,'muted')+
 txt(953,276,562,blue('<b>진열 연습을 이어 가려면</b>'),35,.38)+
 txt(953,349,565,'팀원이 바뀌어도 같은 조건에서<br>감점된 동작을 다시 확인',30,.65,'','line-height:1.4')+
 line(953,519,568,.94)+txt(953,558,558,'<b>'+blue('Codex')+'로 실행 방법과 채점 기록을<br>한곳에 정리</b>',33,1.1,'','line-height:1.39')+
 txt(953,706,565,'다른 곳에 합쳐진 코드 세 건도 찾아<br>팀의 프로그램에 다시 반영',30,1.7,'muted','line-height:1.41'));
scene('03　대회','',
 photo(803,0,797,900,award,'국제로봇콘테스트 우승팀 여덟 명의 기념사진',.09,'50% 71%')+
 txt(77,177,696,'<b>2026 국제로봇콘테스트</b>',39,.3)+
 giant(66,267,728,'종합 우승',137,.67,'accent')+
 txt(78,487,712,'<b>시뮬레이션 1위　·　실물 경기 1위</b>',38,1.12)+
 line(78,605,635,1.39)+txt(78,658,684,'여덟 명이 Codex와 정리한 연습 기록을 보며<br>경기장에서 로봇의 동작을 다시 맞췄어요.',31,1.61,'','line-height:1.53'),'',true);
scene('04　연구','',photo(677,0,923,900,hero,'사람과 G1이 나란히 양팔을 든 연구실 사진',0,'66% center')+
 txt(74,146,601,'<h2 style="font-size:72px;line-height:1.19">웹캠 앞에서<br>팔을 들면</h2>',72,.13,'','','lift')+
 txt(76,346,581,blue('<b>G1도 팔을 들어요</b>'),72,.59,'','line-height:1.12','lift')+
 line(78,505,514,.72)+txt(77,551,559,'<b>웹캠으로 사람의 자세를 추정</b>',34,.88)+
 txt(77,650,548,'SONIC이 그 자세를 따라가도록<br>로봇의 관절을 제어',31,1.31,'muted','line-height:1.43'));
scene('04　연구','',head('휴대폰으로 로봇을 조종한다면?')+
 photo(76,260,890,548,onephone,'손에 든 휴대폰으로 G1 한쪽 팔을 움직이는 장면',.23)+
 txt(1018,274,487,'<b>손에 쥔 휴대폰 한 대</b>',39,.39)+
 txt(1018,356,490,'휴대폰이 기울어지는 방향을<br>로봇 팔의 움직임으로',31,.55,'muted','line-height:1.44')+
 line(1018,514,497,.76)+txt(1018,561,499,blue('<b>Codex와 GitHub 커넥터</b>'),35,1.08)+
 txt(1018,642,509,'공개 코드를 살펴보고 앱을 설치해<br>실물 G1의 한쪽 팔로 시험',30,1.31,'','line-height:1.47'));
scene('04　연구','',head('양손에 한 대씩, 허리에 한 대')+
 photo(77,270,598,507,real,'휴대폰을 양손과 허리에 단 학생과 지지대에 매단 실물 G1',.25)+
 box(707,272,823,'<video id="record" muted loop playsinline preload="auto" poster="'+asset("run7-poster.jpg")+'" src="'+movie+'"></video>','frame contain','height:395px;background:#fff',.49,'photo')+
 txt(708,699,857,'<b>사람의 추정 자세</b>와 '+blue('<b>G1에 보낸 목표 자세</b>'),35,.81));
scene('04　연구','',
 box(695,87,905,'<div id="halo"></div><img id="still3d" src="'+still+'" alt="기록 속 목표 자세" hidden><canvas id="robot" data-theme="light" aria-label="기록에 저장한 G1 목표 자세 3D 재생"></canvas>','','height:705px;overflow:hidden',.01,'fade')+
 head('휴대폰 신호가<br>G1에 닿기까지',138,72,733)+
 svg(draw('M98 392 V647',.68,'#749dfa',3,1.5))+
 [['휴대폰 세 대','양손과 허리의 움직임을 감지'],['노트북','시간을 맞추고 사람 자세를 추정'],['SONIC → G1','로봇에 보낼 목표 자세를 계산']].map(([a,b],i)=>box(88,384+123*i,22,'','orb','background:#b1d4ff',.56+i*.51,'fade')+txt(135,367+123*i,576,'<b>'+a+'</b>',37,.62+i*.51)+txt(135,421+123*i,606,b,26,.75+i*.51,'muted')).join('')+
 txt(78,767,1490,'<b>연구팀</b>　센서 위치와 실험 방법 결정　　 '+blue('<b>Codex</b>')+'　SONIC 연결과 휴대폰 앱 시험',30,1.59)+
 right(903,117,617,'<b id="runClock" class="mono"></b>',25,.1,'accent'));

scene('04　연구','',
 photo(885,39,568,813,asset("paper-first.png"),'KRoC 2027에 투고한 논문 첫 페이지',.2,'center','contain paperPage')+
 txt(75,170,787,blue('<b>KRoC 2027 논문 투고</b>'),48,.16)+
 txt(72,281,801,'<h2 style="font-size:66px;line-height:1.21">손에 든 스마트폰으로<br>G1 휴머노이드<br>상체 원격조작</h2>',66,.44,'','','lift')+
 txt(77,571,756,'안상현　강재욱　박세환',33,.86,'muted')+
 line(78,672,703,1.22)+txt(78,707,765,'세 학생이 직접 설계한 실험과 기록을 바탕으로<br>'+blue('<b>Codex</b>')+'와 논문 초안을 쓰고 다듬었어요.',31,1.4,'','line-height:1.44'),'',true);
scene('04　연구','',head('G1이 따라 추는 Supersonic',120,66)+
 txt(77,238,705,'<b>기준 동작</b>',33,.25)+
 txt(811,238,730,blue('<b>SuperMimic으로 학습한 G1</b>')+'　·　MuJoCo',31,.38)+
 box(73,304,1454,'<video id="dance" muted playsinline loop preload="auto" poster="'+asset("dance-poster.jpg")+'" src="'+asset("dance.mp4")+'" aria-label="Supersonic 기준 동작과 G1 물리 시뮬레이션 비교"></video>','frame danceFrame','height:512px',.46,'fade'));
scene('함께 해보기','',head('동아리에서 매번 받는 질문 하나로 시작하기',126,61)+
 txt(77,279,910,'<b>“오늘 로봇 팔 써도 돼요?”</b>',61,.39,'','','lift')+
 txt(78,411,861,blue('<b>Codex에 이렇게 맡겨 보세요</b>'),32,.76)+
 txt(77,484,890,'“우리 동아리 장비 대여 규칙을 읽고,<br>바로 예약할 수 있는 경우와<br>운영진 확인이 필요한 경우를 나눠 줘.”',37,1.03,'','line-height:1.52')+
 line(78,706,833,1.85)+txt(77,754,918,'<b>“그 규칙대로 예약이 되는지 예시 세 개로 시험해 줘.”</b>',31,2.17)+
 photo(998,257,511,517,shots[5],'공개 체험판의 예약 시간 선택 화면',.66,'67% 48%','screen'));
scene('공개 자료','',head('직접 바꿔 볼 수 있는 세 가지')+
 [asset("1138.jpeg"),asset("1151.jpeg"),asset("1164.jpeg")].map((u,i)=>'<a target="_blank" rel="noopener" class="qr" data-fx="up" data-t="'+(.15+i*.16)+'" style="left:'+(87+500*i)+'px" href="'+links[i]+'"><img alt="'+['GitHub','웹 체험판','G1 재생기'][i]+' QR" src="'+u+'">'+['GitHub 저장소','웹 체험판','G1 재생기'][i]+'<small>'+['수업 예제에서 숫자 하나 바꾸기','가상 장비 예약하고 취소하기','휴대폰 세 대로 보낸 동작 돌려 보기'][i]+'</small><img class="qrTarget" src="'+[teach,home,replayImage][i]+'" alt="">'+'</a>').join('')+
 txt(68,776,1464,'github.com/shan1343/shape-openai-showcase',27,.87,'mono muted','text-align:center'),
 'SHAPE   /   서울대학교 휴머노이드 로봇 동아리');
stage.innerHTML=pages.join('');
