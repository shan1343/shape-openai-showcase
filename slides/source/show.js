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
 pages.push('<section class="scene '+c+'" aria-label="'+n+' '+NOTES[n-1].title+'"><div class="brand"><img src="'+logo+'" alt="">SHAPE<em class="'+(group?'chapter':'')+'">'+(group?'<strong>'+chapter.slice(0,2)+'</strong>'+chapter.slice(3):chapter)+'</em></div>'+(hide?'':'<div class="serial">'+pad(n)+' / '+NOTES.length+'</div>')+s+(n===NOTES.length&&foot?'<footer class="foot"><span>'+foot+'</span><div class="rail">'+Array.from({length:NOTES.length},(_,i)=>'<i class="'+(i+1===n?'current':i+1<n?'past':'')+'"></i>').join('')+'</div></footer>':'')+'</section>');
}
const block=(x,y,w,h,color,d=.1)=>box(x,y,w,'','','height:'+h+'px;background:'+color+';',d,'fade');
const giant=(x,y,w,s,z=135,d=.22,c='')=>txt(x,y,w,s,z,d,'num '+c,'','lift');
const right=(x,y,w,s,z=34,d=.28,c='')=>txt(x,y,w,s,z,d,c,'text-align:right');
const row=(x,y,w,k,v,d)=>line(x,y,w,d)+txt(x,y+17,200,'<b>'+blue(k)+'</b>',26,d+.1)+txt(x+172,y+15,w-172,'<b>'+v+'</b>',32,d+.2);
scene('서울대학교 휴머노이드 로봇 동아리','opening',
 box(807,0,793,'<img id="openingStill" alt="두 팔을 든 G1" src="'+hero+'"><canvas id="openingRobot" data-theme="light" aria-label="휴대폰 실험의 목표 자세를 재생하는 G1"></canvas>','openingMotion','height:900px',0,'fade')+
 txt(72,152,793,'<h1 style="font-size:102px">SHAPE의 한 학기</h1>',102,.08,'','','lift')+
 txt(72,280,805,'<h1 style="font-size:90px">'+blue('Codex')+'와 함께한<br>네 가지 일</h1>',90,.29,'','line-height:1.1','lift')+
 [[home,'웹 개발','체험판','5% 50%'],[arm,'교육','로봇 팔','50% 50%'],[basket,'대회','경기장','50% 40%'],[hero,'연구','실물 G1','100% 50%']].map(([im,name,alt,pos],i)=>{
  const x=76+179*i,pic=photo(x,562,170,124,im,alt,.53+i*.16,pos);
  return (i===3?pic.replace('object-position:', 'width:156%;height:156%;margin:-21% 0 0 -31%;object-position:'):pic)+txt(x,705,174,'<b>'+name+'</b>',27,.84+i*.16);
 }).join('')+
 txt(77,826,750,'OpenAI Student Collective　/　Final Showcase　　2026.12.22',20,1.42,'muted')+
 txt(858,826,672,'G1을 휴대폰 세 대로 조종하는 모습',22,1.15,'muted','text-align:right;color:#405574'),'',true);
scene('','',head('서울대 휴머노이드 로봇 동아리 SHAPE',115,58)+
 txt(76,204,1480,'<b>2기 부원 '+blue('70명')+'　 공용 장비 '+blue('14종')+'</b>',61,.26)+
 photo(76,320,698,307,sim,'수업에서 쓰는 로봇 팔 시뮬레이션',.48,'50% 56%')+
 photo(795,320,729,307,basket,'대회에서 바구니를 옮기는 휴머노이드',.8,'49% 38%')+
 txt(76,654,692,'<b>'+blue('교육')+'　로봇 팔을 배우는 수업</b>',35,.86)+
 txt(76,722,700,'강사가 고친 설명을 다음 조교에게 어떻게 전할까?',29,1.08,'muted')+
 txt(795,654,735,'<b>'+blue('장비')+'　실물 로봇으로 대회 준비</b>',35,1.21)+
 txt(795,722,745,'장비 예약할 때마다 승인은 누가 해주지?',29,1.4,'muted'));
function relay(){
 const labels=[['웹 개발','동아리 홈페이지','모집 홍보부터 교육·프로젝트 관리까지'],['교육','교안 제작 스킬','강사의 설명 방식을 자산화'],['대회','경기 규칙과 테스트','주어진 조건 하에 반복되는 루프'],['연구','논문과 실험 데이터','휴대폰 세 대로 움직인 G1 연구']];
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
scene('01　웹 개발','',head('모집 공고부터 연구 기록까지')+
 txt(78,287,522,'<b>처음 온 사람</b>',35,.22)+txt(78,343,480,'동아리 소개와 모집 공지',29,.35,'muted')+line(78,417,423,.46)+
 txt(78,458,492,'<b>활동 중인 부원</b>',35,.51)+txt(78,514,493,'수업 자료와 장비 예약',29,.61,'muted')+line(78,588,423,.69)+
 txt(78,629,500,'<b>운영진과 프로젝트 팀</b>',35,.75)+txt(78,685,498,'장비 관리와 대회·연구 기록',29,.85,'muted')+
 web(554,263,918,487,home,'snu-shape.com',.19)+
 photo(1285,331,240,458,mobile,'모바일에서 연 동아리 활동 메뉴',.75,'50% 0%','screen','border:6px solid #0b1737;border-radius:30px'));
scene('01　웹 개발','',
 head('수업 자료, 일정 확인, 장비 예약을 모두 한 곳에서',116,63)+
 box(74,246,1064,shots.map((u,i)=>'<img class="tour" src="'+u+'" alt="'+['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','마이페이지','장비 예약'][i]+' 화면">').join(''),'screen','height:573px;',.32,'photo')+
 box(1172,261,362,['가입 문의','교육 자료','SHAPE-UP 프로젝트','대회 일정','마이페이지','장비 예약'].map((s,i)=>'<button class="tourChoose" data-view="'+i+'"><span>0'+(i+1)+'</span>'+s+'</button>').join(''),'','','.41')+
 line(1172,678,362,1.2));
scene('01　웹 개발','',head('남은 로봇 팔 한 대, 바로 예약할 수 있을까?')+
 txt(77,246,1420,'외부 팀이 2호기를 쓰는 오후 2시, '+blue('<b>1호기를 두 시간 빌리려면?</b>'),36,.3)+
 [13,14,15,16,17].map((n,i)=>txt(301+i*137,382,115,n+'시',26,.4+i*.07,'muted')+box(306+i*137,435,1,'','','background:#c6d0de;height:268px',.5,'fade')).join('')+
 [0,1].map(i=>txt(76,474+134*i,224,'<b>OMY '+(1+i)+'호기</b>',35,.52+i*.17)).join('')+
 [435,569,703].map(y=>line(77,y,861,.4)).join('')+
 box(443,589,274,'외부 팀 사용','slot','background:#475975;color:white',.95,'grow')+
 box(443,455,274,'1호기 선택','slot','background:#164bfa;color:white',1.9,'grow')+
 txt(1034,377,493,'<b>예약 서버가 확인하는 것</b>',34,2.5)+
 txt(1034,452,487,'장비 사용 자격과 이용 제한<br>같은 시간대에 겹치는 예약',29,2.85,'muted','line-height:1.55')+
 line(1034,585,469,3.18)+
 txt(1034,617,505,blue('<b>운영진 없이 codex가 자동 확정</b>'),34,3.6)+
 txt(1036,685,490,'OMY 1호기　14:00 – 16:00',29,3.94,'mono'));
scene('01　웹 개발','',head('예약하면 Slack과 캘린더에 한 번에')+
 txt(77,237,1446,blue('<b>MCP 활용</b>')+'　승인 대기 없이 바로 확정',35,.27)+
 box(78,342,707,urlBar('SHAPE  /  장비 예약')+'<div class="confirmPicture"><img id="confirmZoom" src="'+reserved+'" alt="예약이 확정되었습니다"></div>','screen','height:456px',.38,'photo')+
 svg(draw('M785 565 C931 565 871 430 985 430',1.34,'#2254e5',5)+draw('M785 565 C931 565 871 683 985 683',2.3,'#2254e5',5)+
 '<circle cx="785" cy="565" r="8" fill="#154eff"/><circle cx="985" cy="430" r="7" fill="#154eff"/><circle cx="985" cy="683" r="7" fill="#154eff"/>')+
 txt(1024,363,516,blue('<b>Slack</b>'),49,1.68)+txt(1024,441,531,'예약 알림을 보내고, 변경 사항은<br>같은 글에 바로 반영',32,2.1)+
 txt(1024,607,527,blue('<b>Google Calendar</b>'),47,2.54)+txt(1024,686,522,'확정하면 일정이 생기고<br>취소하면 그 시간은 다시 빈칸으로',31,2.97));
scene('02　교육','',head('로봇 팔로 종이컵을 집기까지')+
 photo(76,257,765,495,asset("shape-lerobot-lab.jpg"),'SHAPE 르로봇 교육 프로젝트 실습 현장',.2,'50% 61%')+
 txt(77,773,778,'SHAPE 르로봇 교육 프로젝트　·　2026년 5월',22,.53,'muted')+
 [['2주','운동학','일리노이대 로봇공학 자료'],['3–4주','신경망','MIT 6.S191과 실습 노트북'],['5–6주','강화학습','보상으로 동작을 학습'],['7–8주','모방학습','시범을 따라 물체 집기']].map(([a,b,c],i)=>line(915,267+i*132,609,.29+(3-i)*.21)+txt(915,291+i*132,139,blue('<b>'+a+'</b>'),31,.38+(3-i)*.21)+txt(1065,285+i*132,451,'<b>'+b+'</b>',36,.41+(3-i)*.21)+txt(1066,337+i*132,462,c,25,.46+(3-i)*.21,'muted')).join(''));
scene('02　교육','',head('MIT 강의를 바탕으로 만든 신경망 교안')+
 txt(78,245,1436,'교육팀이 고른 예제 하나로 '+blue('<b>Codex와 교안, 발표 메모, 실습 코드까지</b>'),35,.37)+
 photo(73,349,873,489,teach,'4주차 SHAPE 교안, 발표자 메모, 실습 노트북',.55,'center','screen contain')+
 txt(996,373,516,'<b>학생이 직접 실습까지</b>',37,.72)+
 txt(996,455,527,'코드에서 숫자 하나를 바꿔<br>어떤 단어에 더 집중하는지 비교',31,.9,'muted','line-height:1.42')+
 line(997,588,511,1.1)+txt(998,619,535,blue('<b>Colab 실습</b>'),28,1.28)+
 txt(996,690,535,'BANK_QUERY = '+blue('<b>1.0</b>'),34,1.53,'mono')+
 txt(996,754,535,'2.0으로 바꾸면 money의 비중은?',27,1.75,'muted'));
scene('02　교육','',head('강사의 수업 노하우를 동아리의 '+blue('Codex 스킬')+'로',129,62)+
 txt(78,264,1430,'강사가 수업에서 찾은 설명 방식이 다음 조교도 꺼내 쓰는 '+blue('<b>동아리 자산</b>')+'으로',34,.35)+
 line(78,369,1444,.52)+
 txt(78,406,708,'<b>3주차　강사가 Codex에 남긴 요청</b>',34,.63)+
 txt(77,498,707,'“역전파를 설명할 땐<br>학생들이 보던 그림에서<br>화살표만 거꾸로 해줘.”',43,.82,'','line-height:1.34')+
 txt(79,742,689,blue('<b>교안 제작 스킬에 저장</b>'),30,1.7)+
 txt(842,406,671,'<b>4주차　새 교안에 재사용한 결과</b>',34,2.15)+
 [0,1,2,3].map((i)=>txt(831+177*i,538,145,'<b>'+['0.125','0.25','0.5','1'][i]+'</b>',40,2.55+(3-i)*.6,'','text-align:center')).join('')+
 svg([0,1,2].map(i=>draw('M'+(1367-177*i)+' 564h-39l11 -10m-11 10l11 10',2.89+.60*i,'#1246d8',5,.33)).join(''))+
 txt(845,742,680,'오른쪽부터 0.5를 세 번 곱하는 과정',29,4.74,'muted'));
scene('02　교육','',head('로봇 팔에 종이컵 집는 법 가르치기')+
 txt(76,243,1450,'<b>SO-101 × LeRobot</b>　'+blue('모방학습 실습'),34,.19)+
 photo(76,318,502,495,asset("shape-lerobot-arm.jpg"),'SHAPE 르로봇 실습에서 직접 다룬 로봇 팔',.22,'48% 45%')+
 txt(644,332,879,'<b>'+blue('Codex')+'와 실습 환경 준비</b>',40,.4)+
 txt(645,400,869,'운영체제 설치부터 장비 연결 오류 해결까지',31,.65,'muted')+
 [['01','시범 녹화','컵을 집을 때 영상과 관절 위치를 함께 기록'],['02','데이터 확인','녹화한 시범에서 손끝과 컵이 보이는지 확인'],['03','동작 학습','시범을 따라 컵을 집도록 ACT 모델 학습']].map(([v,h,t],i)=>{
 const y=488+110*i,d=1.05+.55*i;return line(646,y,872,d)+txt(646,y+35,75,blue('<b>'+v+'</b>'),28,d+.1)+txt(717,y+31,218,'<b>'+h+'</b>',33,d+.2)+txt(931,y+36,612,t,27,d+.3)
 }).join(''));
scene('03　대회','',photo(734,0,439,900,basket,'경기 중 바구니를 든 로봇',0,'51% 55%')+photo(1184,0,416,900,shelf,'상품을 진열하는 로봇',.24,'51% 50%')+
 txt(73,165,668,'<h2 style="font-size:79px;line-height:1.17">마트 휴머노이드<br>'+blue('챌린지')+'</h2>',75,.13,'','','lift')+
 txt(77,369,635,'<b>2026. 11. 13–14　·　대구 EXCO</b>',30,.42,'muted')+
 [['A','바구니를 진열대까지 옮기기'],['B','상품 11종 진열하기'],['C','상품을 인식하고 계산하기']].map(([a,b],i)=>line(77,436+i*116,612,.55+.38*i)+txt(78,471+i*116,145,'<b>'+blue('TASK '+a)+'</b>',27,.67+.38*i)+txt(215,464+i*116,493,'<b>'+b+'</b>',35,.72+.38*i)).join(''),'',true);
scene('03　대회','',head('Codex와 함께 준비한 모의 경기')+
 photo(76,274,824,470,market,'계산대 앞 로봇의 카메라 시점',.22,'center')+
 txt(77,774,808,'상품 인식과 계산 과제에서 로봇이 보는 화면',26,.57,'muted')+
 txt(954,268,564,blue('<b>같은 조건에서 다시 돌려 보기</b>'),35,.35)+
 txt(954,340,575,'주최 측 시뮬레이터에 맞춰 Codex와<br>진열 과제의 실행·채점 절차를 정리',30,.62,'','line-height:1.45')+
 line(954,502,562,.91)+txt(954,549,574,'<b>여덟 명의 코드를 '+blue('GitHub')+'에 모으기</b>',34,1.14)+
 txt(954,628,584,'팀원마다 작업한 코드를 PR로 합치고<br>다른 곳에 병합된 작업 세 건을<br>Codex와 찾아 복구',30,1.58,'muted','line-height:1.43'));
scene('03　대회','',
 photo(803,0,797,900,award,'국제로봇콘테스트 우승팀 여덟 명의 기념사진',.09,'50% 71%')+
 txt(77,177,696,'<b>2026 국제로봇콘테스트</b>',39,.3)+
 giant(66,267,728,'종합 우승',137,.67,'accent')+
 txt(78,487,712,'<b>시뮬레이션 1위　·　실물 경기 1위</b>',38,1.12)+
 line(78,605,635,1.39)+txt(78,658,684,'Codex와 정리한 모의 경기 기록을 바탕으로<br>실제 진열대 앞에서 동작을 조정',31,1.61,'','line-height:1.53'),'',true);
scene('04　연구','',photo(677,0,923,900,hero,'사람과 G1이 나란히 양팔을 든 연구실 사진',0,'66% center')+
 txt(74,166,601,'<h2 style="font-size:71px;line-height:1.18">실물 로봇을 <br>활용한 연구까지</h2>',71,.13,'','','lift')+
 line(78,468,514,.72)+txt(77,518,569,blue('<b>G1 sonic 활용</b>'),44,.82)+
 txt(77,609,569,'카메라로 사람의 자세를 추정하는 모습',29,1.02,'muted'));
scene('04　연구','',head('휴대폰으로 로봇을 조종한다면?')+
 photo(76,260,890,548,onephone,'손에 든 휴대폰으로 G1 한쪽 팔을 움직이는 장면',.23)+
 txt(1018,274,487,'<b>손에 쥔 휴대폰 한 대</b>',39,.39)+
 txt(1018,356,490,'휴대폰이 기울어지는 방향을<br>로봇 팔의 움직임으로',31,.55,'muted','line-height:1.44')+
 line(1018,514,497,.76)+txt(1018,561,499,blue('<b>Codex와 GitHub 커넥터</b>'),35,1.08)+
 txt(1018,642,509,'공개 코드를 살펴보고 앱을 개발하여<br>실물 G1의 한쪽 팔로 시험',30,1.31,'','line-height:1.47'));
scene('04　연구','',head('양손에 한 대씩, 허리에 한 대')+
 photo(76,275,432,498,real,'양손과 허리에 휴대폰을 단 조작자와 실물 G1',.18,'30% 50%')+
 box(529,275,996,'<video id="record" muted loop playsinline preload="auto" poster="'+asset("run7-poster.jpg")+'" src="'+movie+'" aria-label="같은 시점의 사람 추정 자세와 G1에 전송한 목표 자세"></video>','frame pair17','height:498px;background:#0b1631',.34,'fade')+
 txt(75,793,434,'<b>실물 원격조작 실험</b>',27,.48,'','text-align:center')+
 txt(530,793,498,'<b>휴대폰으로 추정한 사람 자세</b>',27,.56,'','text-align:center')+
 txt(1027,793,498,blue('<b>G1에 보낸 목표 자세</b>'),27,.68,'','text-align:center'));
scene('04　연구','',
 box(695,87,905,'<div id="halo"></div><img id="still3d" src="'+still+'" alt="기록 속 목표 자세" hidden><canvas id="robot" data-theme="light" aria-label="기록에 저장한 G1 목표 자세 3D 재생"></canvas>','','height:705px;overflow:hidden',.01,'fade')+
 head('휴대폰 신호가<br>G1에 닿기까지',138,72,733)+
 svg(draw('M98 392 V647',.68,'#749dfa',3,1.5))+
 [['휴대폰 세 대','양손과 허리의 움직임을 감지'],['노트북','시간을 맞추고 사람 자세를 추정'],['SONIC → G1','로봇에 보낼 목표 자세를 계산']].map(([a,b],i)=>box(88,384+123*i,22,'','orb','background:#b1d4ff',.56+i*.51,'fade')+txt(135,367+123*i,576,'<b>'+a+'</b>',37,.62+i*.51)+txt(135,421+123*i,606,b,26,.75+i*.51,'muted')).join('')+
 txt(78,767,1490,'<b>연구팀</b>　센서 위치와 실험 방법 결정　　 '+blue('<b>Codex</b>')+'　SONIC 연결과 휴대폰 앱 개발',30,1.59)+
 right(903,117,617,'<b id="runClock" class="mono"></b>',25,.1,'accent'));

scene('04　연구','',
 photo(885,39,568,813,asset("paper-first.png"),'KRoC 2027에 투고한 논문 첫 페이지',.2,'center','contain paperPage')+
 txt(75,170,787,blue('<b>KRoC 2027 논문 투고</b>'),48,.16)+
 txt(72,281,801,'<h2 style="font-size:66px;line-height:1.21">손에 든 스마트폰으로<br>G1 휴머노이드<br>상체 원격조작</h2>',66,.44,'','','lift')+
 txt(77,571,756,'안상현　강재욱　박세환',33,.86,'muted')+
 line(78,672,703,1.22)+txt(78,707,765,'직접 설계한 실험과 기록을 바탕으로<br>'+blue('<b>Codex</b>')+'와 논문에 필요한 자료들을 생성',31,1.4,'','line-height:1.44'),'',true);
scene('04　연구','',head('G1이 따라 추는 Supersonic',120,66)+
 txt(77,238,705,'<b>기준 동작</b>',33,.25)+
 txt(811,238,730,blue('<b>SuperMimic으로 학습한 G1</b>')+'　·　MuJoCo',31,.38)+
 box(73,304,1454,'<video id="dance" muted playsinline loop preload="auto" poster="'+asset("dance-poster.jpg")+'" src="'+asset("dance.mp4")+'" aria-label="Supersonic 기준 동작과 G1 물리 시뮬레이션 비교"></video>','frame danceFrame','height:512px',.46,'fade'));

// Revisit the four positions from slide 3. Each pair uses an existing public asset.
function nextSemester(){
 const parts=[
  ['웹 개발','모집부터 프로젝트 운영까지',home,'SHAPE 홈페이지',shots[2],'SHAPE-UP 프로젝트 화면',1.45],
  ['교육','다음 수업에 쓰는 Codex 스킬',teach,'신경망 교안',backward,'역전파를 설명하는 그림',4.25],
  ['대회','다시 돌려 보는 모의 경기',award,'우승팀 단체사진',market,'마트 시뮬레이션',7.05],
  ['연구','G1 실험 기록과 논문',hero,'G1 상체 동작 실험',asset("paper-first.png"),'투고한 논문 첫 페이지',9.85]
 ];
 const pt=a=>[800+204*Math.cos(a*Math.PI/180),526+204*Math.sin(a*Math.PI/180)];
 let paths='',work='';
 parts.forEach(([name,what,src,alt,other,label,delay],i)=>{
  const left=i===0||i===3,x=left?76:1068,y=i<2?254:554;
  const start=-173+i*90,end=start+74,to=pt(end),d=12.4+i*.82,col=i%2?'#466688':'#174aff';
  const curve='M'+pt(start).join(' ')+' A204 204 0 0 1 '+to.join(' ');
  paths+='<path d="'+curve+'" fill="none" stroke="#dce6f6" stroke-width="13" stroke-linecap="round"/>'+
    draw(curve,d,col,13,.76)+
    '<g transform="translate('+to.join(' ')+') rotate('+(end+90)+')"><path data-fx="fade" data-t="'+(d+.59)+'" d="M-21 -19 L5 0 L-21 19" fill="none" stroke="'+col+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="13"/></g>';
  work+=txt(x,y,456,blue('<b>'+name+'</b>')+'　<b>'+what+'</b>',30,delay,'','white-space:nowrap;letter-spacing:-.045em')+
    photo(x,y+54,286,186,src,alt,delay+.22,['center top','center','50% 56%','58% 48%'][i],i===1?'semesterShot coursePage':'semesterShot')+
    photo(x+294,y+54,162,186,other,label,delay+.66,i===3?'center top':i===0?'42% top':'center','semesterShot '+(i===3?'semesterPaper':i===1?'coursePage':''));
 });
 return svg(paths,.5)+work+
   box(745,402,110,'<img src="'+logo+'" alt="" style="display:block;width:100%">','','',.55,'fade')+
   txt(625,517,350,'<b>SHAPE</b>',59,.68,'','text-align:center','lift')+
   txt(620,596,360,blue('<b>ChatGPT · Codex</b>'),32,12.55,'','text-align:center');
}
scene('협업','semester',head('SHAPE의 다음 학기')+nextSemester());

scene('공개 자료','',head('직접 체험할 수 있는 세 가지')+
 [asset("1138.jpeg"),asset("1151.jpeg"),asset("1164.jpeg")].map((u,i)=>'<a target="_blank" rel="noopener" class="qr" data-fx="up" data-t="'+(.15+i*.16)+'" style="left:'+(87+500*i)+'px" href="'+links[i]+'"><img alt="'+['GitHub','웹 체험판','G1 재생기'][i]+' QR" src="'+u+'">'+['GitHub 저장소','웹 체험판','G1 재생기'][i]+'<small>'+['수업 예제에서 숫자 하나 바꾸기','수업·프로젝트와 장비 예약 둘러보기','휴대폰 세 대로 보낸 동작 돌려 보기'][i]+'</small><img class="qrTarget" src="'+[teach,home,replayImage][i]+'" alt="">'+'</a>').join('')+
 box(68,768,1464,'<span class="mono muted">github.com/shan1343/shape-openai-showcase</span><a class="accent" href="https://www.snu-shape.com/" target="_blank" rel="noopener noreferrer" style="padding:8px 0 8px 48px;border-left:2px solid #c7d2e5;font-weight:700;text-decoration:none">SHAPE 공식 사이트　<span style="text-decoration:underline;text-underline-offset:5px">www.snu-shape.com</span> ↗</a>','','font-size:27px;display:flex;align-items:center;justify-content:center;gap:48px;white-space:nowrap',.87),
 'SHAPE   /   서울대학교 휴머노이드 로봇 동아리');
stage.innerHTML=pages.join('');
