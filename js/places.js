/* ===== places: 장소 검색 → 걸어 다니는 장소 (손님·배우기·알바) ===== */
const CLEAN={t:'clean',n:'청소 직원',d:'시간 안에 쓰레기를 톡톡 눌러 치워요.'};
const RECYCLE={t:'sort',n:'분리수거 도우미',d:'쓰레기를 맞는 통에 넣어요.',set:'recycle'};
/* st: [x, y, 이모지, 크기, 이름, 동사, 종류, 값] */
const PLACES=[
 {id:'park',name:'놀이공원',keys:['놀이공원','놀이동산','테마파크','유원지'],bg:'park',w:2600,
  st:[[350,.8,'🎢',120,'롤러코스터','타기 🪙10','ride','coaster'],[700,.8,'🎡',130,'대관람차','타기 🪙8','ride','wheel'],[1050,.7,'🎠',100,'회전목마','타기 🪙5','ride','carousel'],[1400,.8,'🚗',90,'범퍼카','타기 🪙7','ride','bumper'],[1750,.5,'🍿',80,'간식 가게','사 먹기','shop'],[2050,.6,'🎈',80,'기념품 가게','구경하기','shop2'],[2350,.4,'🔬',70,'놀이기구 과학 교실','배우기','learn','ride']],
  shop:[['솜사탕','🍭',6],['츄러스','🥖',5,1],['아이스크림','🍦',4],['핫도그','🌭',6,1],['팝콘','🍿',5,1]],shop2:[['풍선','🎈',8],['머리띠','🎀',10],['곰인형','🧸',15]],
  jobs:[{t:'height',n:'놀이기구 키 확인 직원',d:'롤러코스터는 110cm 이상만 탈 수 있어요. 손님 키를 확인해요.'},{t:'rideop',n:'놀이기구 운행 직원',d:'안전벨트를 모두 채웠는지 확인하고 출발 버튼을 눌러요.'},{t:'order',n:'간식 가게 직원',d:'손님 주문대로 간식을 쟁반에 담아 드려요.',menu:[['솜사탕','🍭'],['츄러스','🥖'],['핫도그','🌭'],['팝콘','🍿'],['콜라','🥤'],['아이스크림','🍦']]},CLEAN]},
 {id:'airport',name:'공항',keys:['공항','비행장','에어포트'],bg:'airport',w:2000,
  st:[[400,.8,'🛄',100,'체크인 카운터','여행 떠나기','trip'],[800,.6,'🛍️',80,'면세점','구경하기','shop'],[1200,.8,'🛫',110,'비행기 구경','구경하기','enjoy','planes'],[1600,.4,'📘',70,'비행기 교실','배우기','learn','flight']],
  shop:[['선글라스','🕶️',15],['모자','👒',10],['초콜릿','🍫',5],['샌드위치','🥪',6],['목베개','🛌',9]],
  jobs:[{t:'sort',n:'수하물 분류 직원',d:'가방 태그 색을 보고 맞는 비행기로 보내요.',set:'bags'},{t:'order',n:'기내식 승무원',d:'승객이 원하는 기내식과 음료를 드려요.',menu:[['비빔밥','🍲'],['파스타','🍝'],['빵','🥐'],['주스','🧃'],['물','💧'],['커피','☕']]},CLEAN]},
 {id:'cafe',name:'카페',keys:['카페','커피숍','커피'],bg:'cafe',w:1600,indoor:true,
  st:[[380,.8,'☕',100,'주문 카운터','주문하기','shop'],[750,.4,'🪑',80,'창가 자리','앉아서 쉬기','enjoy','sit'],[1100,.8,'🍵',80,'말차 라떼 클래스','배우며 만들기','make','matcha'],[1400,.5,'📗',60,'커피 이야기','배우기','learn','coffee']],
  shop:[['딸기라떼','🥤',6,1],['핫초코','☕',5,1],['케이크','🍰',7,1],['쿠키','🍪',3],['마카롱','🧁',4,1]],
  jobs:[{t:'recipe',n:'바리스타',d:'레시피 순서대로 음료를 만들어 손님께 드려요.'},{t:'order',n:'디저트 담당',d:'주문한 디저트를 접시에 담아 드려요.',menu:[['케이크','🍰'],['쿠키','🍪'],['마카롱','🧁'],['와플','🧇'],['푸딩','🍮']]},CLEAN]},
 {id:'bakery',name:'빵집',keys:['빵집','베이커리','제과점'],bg:'bakery',w:1600,indoor:true,
  st:[[380,.8,'🥖',100,'빵 진열대','빵 사기','shop'],[800,.8,'🥐',90,'소금빵 만들기 교실','배우며 만들기','make','saltbread'],[1250,.5,'📙',60,'빵 이야기','배우기','learn','bread']],
  shop:[['식빵','🍞',4],['크루아상','🥐',5,1],['도넛','🍩',4,1],['프레첼','🥨',4,1],['생일케이크','🎂',12,1]],
  jobs:[{t:'order',n:'빵집 판매원',d:'손님이 고른 빵을 봉투에 담아 드려요.',menu:[['식빵','🍞'],['크루아상','🥐'],['도넛','🍩'],['프레첼','🥨'],['베이글','🥯'],['컵케이크','🧁']]},CLEAN]},
 {id:'mart',name:'마트',keys:['마트','슈퍼','편의점','시장','가게'],bg:'mart',w:1900,indoor:true,
  st:[[350,.8,'🍎',90,'과일·간식 코너','장보기','shop'],[750,.8,'🧴',80,'생활용품 코너','장보기','shop2'],[1150,.5,'🥕',70,'채소 박사','배우기','learn','food']],
  shop:[['사과','🍎',3],['바나나','🍌',3],['우유','🥛',3],['과자','🍪',4],['아이스크림','🍦',4]],shop2:[['우산','☂️',12],['축구공','⚽',10],['선크림','🧴',8],['칫솔','🪥',3],['손전등','🔦',9]],
  jobs:[{t:'scan',n:'계산대 직원',d:'바코드를 삑! 찍고 봉투에 담아 드려요. (계산은 기계가 해요)'},{t:'sort',n:'진열 정리',d:'물건을 맞는 진열대에 정리해요.',set:'mart'},CLEAN]},
 {id:'school',name:'학교',keys:['학교','유치원','어린이집','교실'],bg:'school',w:1800,
  st:[[380,.8,'🧑‍🏫',80,'한글 교실','수업 듣기','learn','hangul'],[760,.8,'🔭',80,'과학실','실험 배우기','learn','science'],[1150,.6,'🛝',90,'놀이터 그네','그네 타기','enjoy','swing'],[1500,.4,'🍱',70,'급식실','급식 먹기','enjoy','lunch']],
  jobs:[{t:'sort',n:'도서 도우미',d:'책 등 색깔을 보고 맞는 책장에 꽂아요.',set:'books'},CLEAN]},
 {id:'library',name:'도서관',keys:['도서관','서점','책방'],bg:'library',w:1600,indoor:true,
  st:[[380,.8,'📚',90,'동화책 코너','책 읽기','enjoy','read'],[800,.5,'🦖',80,'공룡 도감','배우기','learn','dino'],[1200,.8,'🌏',80,'지구 이야기','배우기','learn','earth']],
  jobs:[{t:'sort',n:'책 정리 사서 도우미',d:'책 등 색깔을 보고 맞는 책장에 꽂아요.',set:'books'},CLEAN]},
 {id:'zoo',name:'동물원',keys:['동물원','사파리','수족관','아쿠아리움'],bg:'zoo',w:2300,
  st:[[350,.8,'🦁',100,'사자','구경하기','learn','lion'],[700,.8,'🐘',110,'코끼리','구경하기','learn','elephant'],[1050,.8,'🦒',120,'기린','구경하기','learn','giraffe'],[1400,.8,'🐧',80,'펭귄','구경하기','learn','penguin'],[1750,.4,'🍦',70,'매점','사 먹기','shop']],
  shop:[['아이스크림','🍦',4],['팝콘','🍿',5,1],['주스','🧃',3,1],['동물 인형','🧸',12]],
  jobs:[{t:'feed',n:'사육사 보조',d:'동물마다 좋아하는 먹이를 골라 줘요. 동물 이야기도 배워요!'},CLEAN]},
 {id:'beach',name:'해변',keys:['해변','바다','해수욕장','섬'],bg:'beach',ctx:'beach',w:2400,sea:[0,2400],
  st:[[400,.5,'🎣',70,'낚시터','낚시하기','enjoy','fish'],[900,.4,'⛱️',90,'해변 매점','사 먹기','shop'],[1400,.5,'🐚',60,'바다 생물 이야기','배우기','learn','sea']],
  shop:[['튜브','🛟',8],['아이스크림','🍦',4],['수박','🍉',4,1],['비치볼','⚽',6],['선크림','🧴',8],['수영복','🩱',10]],
  jobs:[{t:'order',n:'해변 매점 직원',d:'시원한 간식을 주문대로 드려요.',menu:[['아이스크림','🍦'],['수박','🍉'],['주스','🧃'],['핫도그','🌭'],['빙수','🍧']]},{t:'clean',n:'해변 청소 봉사',d:'모래사장의 쓰레기를 주워요.'},RECYCLE]},
 {id:'snow',name:'스키장',keys:['스키장','눈썰매장','눈산','설산'],bg:'snow',ctx:'snow',w:2200,
  st:[[400,.8,'🛷',90,'눈썰매장','썰매 타기','enjoy','sled'],[900,.4,'☕',70,'따뜻한 간식','사 먹기','shop'],[1400,.6,'❄️',70,'눈 이야기','배우기','learn','snowsci']],
  shop:[['핫초코','☕',4,1],['어묵','🍢',4,1],['장갑','🧤',8],['목도리','🧣',8],['썰매','🛷',15]],
  jobs:[{t:'order',n:'스키장 간식 판매',d:'따뜻한 간식을 주문대로 드려요.',menu:[['핫초코','☕'],['어묵','🍢'],['군고구마','🍠'],['호빵','🥟'],['귤','🍊']]},{t:'clean',n:'눈 치우기 알바',d:'길 위에 떨어진 것을 치워요.'},RECYCLE]}
];
const BUILD=[['병원','🏥'],['공원','🌳'],['은행','🏦'],['호텔','🏨'],['경찰','🚓'],['소방','🚒'],['우체국','📮'],['영화','🎬'],['수영장','🏊'],['박물관','🏛️'],['꽃집','💐'],['식당','🍽️'],['피자','🍕'],['치킨','🍗'],['미용실','💇'],['성','🏰'],['캠핑','⛺'],['농장','🚜']];
function resolve(text){const n=text.replace(/\s/g,'');
 for(const p of PLACES)if(p.keys.some(k=>n.includes(k)||(n.length>=2&&k.startsWith(n))))return p;
 const b=BUILD.find(x=>n.includes(x[0]));const big=b?b[1]:'🏬',nm=text.trim();
 return{id:'gen',name:nm,bg:'town',w:1700,
  st:[[450,.85,big,140,nm,'구경하기','enjoy','look'],[850,.5,'🛍️',70,nm+' 가게','사 먹기','shop'],[1250,.6,'📸',70,'사진 명소','사진 찍기','enjoy','photo']],
  shop:[['간식','🍪',3],['음료수','🧃',3,1],[nm+' 기념품','🎁',10]],
  jobs:[{t:'clean',n:nm+' 청소 직원',d:'시간 안에 쓰레기를 톡톡 눌러 치워요.'},RECYCLE]}}
function go(text){const p=resolve(text);snd.whoosh();enterWorld(placeDef(p),{x:150});later(()=>say(`${p.name}에 왔어요! 방향키로 돌아다녀 봐요`),300)}
let CUR=null;
function placeDef(p,opt={}){CUR=p;const o=[];
 o.push({x:60,y:.5,e:'🚪',s:80,label:opt.trip?'공항으로':'동네로',verb:opt.trip?'집으로 돌아가기':'동네로 나가기',act:()=>opt.trip?flyHome():goTown(p.id==='gen'?300:townX(p.name))});
 p.st.forEach(([x,y,e,s,label,verb,kind,v])=>o.push({x,y,e,s,label,verb,act:()=>station(p,kind,v,label)}));
 const rx=Math.min(p.w-150,p.st[p.st.length-1][0]+300);
 o.push({x:rx,y:.15,html:npcHTML(pickR(['bear','rabbit','dog','cat']),82,'📋'),label:'알바 모집원',verb:'이야기하기',act:ob=>recruiterTalk(ob,p.jobs)});
 const k2=pickR(Object.keys(KINDS));o.push({x:rnd(500,p.w-300),y:.05,html:npcHTML(k2,72),label:'손님',verb:'인사하기',act:()=>{snd.good();say(pickR(['안녕! 여기 정말 좋지?','나도 구경하러 왔어!','같이 놀자~']))}});
 return{id:p.id,name:opt.trip?opt.name:p.name,bg:p.bg,w:p.w,objs:o,ctx:p.ctx,sea:p.sea,indoor:p.indoor,trip:opt.trip,start:150}}
function townX(name){return{카페:1000,빵집:1300,마트:1600,학교:1900,도서관:2200,동물원:2500,놀이공원:2850,공항:3200}[name]||300}
function station(p,kind,v,label){
 if(kind==='shop')return shopPanel(label,p.shop);
 if(kind==='shop2')return shopPanel(label,p.shop2);
 if(kind==='ride'){const r=RIDES[v];if(pay(r[2]))ride(v);return}
 if(kind==='learn')return learn(v);
 if(kind==='make')return makeStart(v);
 if(kind==='trip')return packScene();
 if(kind==='enjoy')return enjoy(v,p,label);}

/* ---------- 가게 (손님 역할) ---------- */
function shopPanel(title,list){panel(`<h2>🛍️ ${esc(title)}</h2><p>손님이 되어 골라 보세요. 음식은 바로 먹고, 물건은 🎒 가방에 들어가요.</p><div class="plist">${list.map((s,i)=>`<button class="pitem" data-a="buy" data-v="${i}"><span class="e">${s[1]}</span>${esc(s[0])}<small>🪙 ${s[2]}</small></button>`).join('')}</div><div class="prow"><button class="btn" data-a="pclose">닫기</button></div>`,
 {buy(i){const s=list[i];if(!pay(s[2]))return;closePanel();const it=item(s[0]);const food=s[3]||it.act==='eat'||it.act==='drink';
  if(food){eat(s[1],it.act==='drink');say(`${s[0]} 냠냠! 맛있어요 😋`)}else{addBag(s[0]);snd.pop();fx(s[1],1);say(`${eul(s[0])} 샀어요! 🎒 가방에 넣었어요`)}}})}

/* ---------- 놀이기구 ---------- */
const RIDES={coaster:['롤러코스터','🎢',10],wheel:['대관람차','🎡',8],carousel:['회전목마','🎠',5],bumper:['범퍼카','🚗',7]};
function ride(kind){const r=RIDES[kind],ch=MODE.life&&S.life&&S.life.pov==='owner'?'human':S.char;const sw=stage.clientWidth,sh=stage.clientHeight,s=Math.min(sw/380,(sh-60)/270,2.2).toFixed(2);let inner='',txt='';
 if(kind==='coaster'){const d='M10 220 C 50 220, 60 30, 110 30 S 160 210, 200 200 S 250 50, 290 70 S 340 220, 352 220';
  inner=`<svg viewBox="0 0 360 250" width="360" height="250" style="position:absolute;inset:0"><g stroke="#8a5a33" stroke-width="4">${[40,80,120,160,200,240,280,320].map(x=>`<line x1="${x}" y1="250" x2="${x}" y2="120"/>`).join('')}</g><path d="${d}" fill="none" stroke="#2d2a32" stroke-width="9"/><path d="${d}" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="8 6"/></svg><div class="rcart" style="offset-path:path('${d}')">${mini(ch)}</div>`;txt='꺄아아아~!'}
 if(kind==='wheel'){const cols=['#ff6b6b','#ffd23f','#5cc8ff','#7bdc8a','#c58cff','#ff9f43'];
  inner=`<svg viewBox="0 0 360 250" width="360" height="250" style="position:absolute;inset:0"><path d="M180 115 L120 250 M180 115 L240 250" stroke="#2d2a32" stroke-width="8"/></svg><div class="wheel"><svg viewBox="0 0 200 200" width="200" height="200"><circle cx="100" cy="100" r="98" fill="none" stroke="#2d2a32" stroke-width="5"/><circle cx="100" cy="100" r="70" fill="none" stroke="#fff" stroke-width="3"/>${[0,30,60,90,120,150].map(a=>{const c=Math.cos(a*Math.PI/180)*98,si=Math.sin(a*Math.PI/180)*98;return`<line x1="${100-c}" y1="${100-si}" x2="${100+c}" y2="${100+si}" stroke="#2d2a32" stroke-width="3"/>`}).join('')}</svg>${cols.map((c,i)=>`<div class="gond" style="--a:${i*60}deg"><i><span style="--gc:${c}">${i===0?mini(ch):''}</span></i></div>`).join('')}</div>`;txt='높이 올라가요! 우와~'}
 if(kind==='carousel'){inner=`<div class="carousel"><div class="roof"></div><div class="pole"></div><div class="plat"></div><div class="horse"><div>${mini(ch)}<span class="h">🐴</span></div></div><div class="horse" style="animation-delay:-1.5s"><div><span class="h">🦄</span></div></div></div>`;txt='빙글빙글~ 랄랄라 🎵'}
 if(kind==='bumper'){const o=pickR(Object.keys(KINDS).filter(k=>k!==S.char));inner=`<div class="bcar me">${mini(ch)}</div><div class="bcar you">${mini(o)}</div><div class="boom">💥</div>`;txt='쾅! 쿵! 하하하!'}
 const el=document.createElement('div');el.className='ride';el.innerHTML=`<div class="rtext">${txt}</div><div class="rbox" style="--s:${s}">${inner}</div>`;el._acts={done(){closeLayer(el);say(`${r[0]} 정말 재밌었어요!`)}};stage.appendChild(el);W.paused=true;snd.whoosh();
 if(kind==='bumper')[800,2400,4000].forEach(t=>later(snd.pop,t));
 later(()=>{el.insertAdjacentHTML('beforeend',`<div class="floatbar"><button class="btn y" data-a="done">재밌었다! 내리기 😆</button></div>`);snd.good();setA(()=>el._acts.done(),'내리기')},5200)}

/* ---------- 즐기기 ---------- */
function enjoy(v,p,label){const ch=MODE.life&&S.life&&S.life.pov==='owner'?'human':S.char;
 if(v==='fish')return fishing();
 if(v==='photo')return useItem(item('카메라'));
 if(v==='sled'){W.boost=2.6;snd.whoosh();say('썰매 타고 슈우웅~!');later(()=>W.boost=1,4000);return}
 if(v==='sit'){fx(['☕','💭','🎵'],6);say('창밖을 보며 쉬어요. 여유롭다~');return}
 if(v==='planes'){fx(['✈️','🛫'],5);say('비행기가 하늘로 날아올라요! 슈웅~');snd.plane();return}
 if(v==='look'){fx(['✨','👀'],5);say(`${p.name} 구경 중! 정말 멋져요`);return}
 if(v==='lunch'){eat('🍱');say('오늘 급식은 카레! 맛있어요');return}
 if(v==='swing'){const el=openLayer(lhead('🛝 그네 타기',`<button class="btn sm" data-a="x">내리기</button>`)+`<div class="lbody"><div style="position:relative;width:200px;height:260px"><div style="position:absolute;left:0;right:0;top:0;height:10px;background:#6b4a2b;border-radius:4px"></div><div class="swing">${mini(ch)}</div></div><p>슝~ 슝~ 하늘까지 닿을 것 같아요!</p></div>`,{x(){closeLayer(el)}});setA(()=>closeLayer(el),'내리기');snd.whoosh();return}
 if(v==='read')return storyBook();}
const STORY=[['🌙','어느 밤, 아기 별 반짝이는 하늘에서 떨어져 숲에 내려왔어요.'],['🦉','부엉이 할아버지가 말했어요. "걱정 마렴, 친구들이 집에 데려다줄 거야."'],['🐿️','다람쥐는 나무 꼭대기까지 반짝이를 안고 올라갔어요.'],['🎈','토끼는 풍선을 묶어 반짝이를 하늘로 높이 띄워 주었어요.'],['⭐','반짝이는 다시 하늘에 돌아가 친구들을 위해 더 밝게 빛났답니다. 끝!']];
function storyBook(){let i=0;const el=openLayer(lhead('📖 동화책 「집에 가고 싶은 아기 별」',`<button class="btn sm" data-a="x">덮기</button>`)+`<div class="lbody" id="sb"></div>`,{x(){closeLayer(el)},nx(){i++;if(i>=STORY.length){closeLayer(el);earn(2);say('책을 다 읽었어요! 📚 +2코인');return}draw()}});
 const draw=()=>{$('#sb').innerHTML=`<div class="big zoomin">${STORY[i][0]}</div><p style="font-size:21px;max-width:520px">${STORY[i][1]}</p><p>${i+1} / ${STORY.length}</p><button class="btn y" data-a="nx">${i<STORY.length-1?'다음 장 ▶':'다 읽었어요'}</button>`};draw();setA(()=>el._acts.nx(),'넘기기')}

/* ---------- 배우기 ---------- */
const LEARN={
 ride:['놀이기구 과학',[['🎢','롤러코스터는 처음에 높이 올라가서 얻은 힘으로 끝까지 달려요. 엔진이 계속 미는 게 아니에요!'],['🎡','대관람차는 천천히 돌아서 꼭대기에서 아주 멀리까지 볼 수 있어요.'],['🔒','안전바와 안전벨트는 몸이 튕겨 나가지 않게 지켜 줘요.']],[['롤러코스터가 처음에 하는 일은?',['높이 올라가기','뒤로 가기','멈춰 있기'],0],['안전벨트는 왜 매요?',['멋있어서','몸을 지키려고','시원해서'],1]]],
 flight:['비행기는 어떻게 날까?',[['✈️','비행기 날개는 위가 둥글어서, 빨리 달리면 공기가 날개를 위로 들어 올려요.'],['🛫','그래서 비행기는 활주로를 아주 빨리 달린 다음 날아올라요.'],['🧳','여권은 다른 나라에 들어갈 때 꼭 필요한 신분증이에요.']],[['비행기를 들어 올리는 것은?',['날개와 공기','바퀴','창문'],0],['다른 나라에 갈 때 꼭 필요한 것은?',['우산','여권','풍선'],1]]],
 coffee:['커피 이야기',[['🫘','커피는 커피나무 열매 속 씨앗(원두)을 볶아서 만들어요.'],['🥛','라떼는 에스프레소에 따뜻한 우유를 넣은 음료예요.'],['🧒','커피는 어른 음료예요. 어린이는 핫초코나 우유가 좋아요!']],[['커피는 무엇으로 만들까요?',['원두','쌀','바나나'],0],['라떼에 들어가는 것은?',['우유','소금','물감'],0]]],
 bread:['빵 이야기',[['🌾','빵은 밀을 빻은 밀가루로 만들어요.'],['🫧','효모(이스트)가 반죽 속에서 방귀처럼 가스를 만들어서 빵이 부풀어요!'],['🔥','오븐에서 구우면 겉은 바삭, 속은 폭신해져요.']],[['빵을 부풀게 하는 것은?',['효모','얼음','소금물'],0],['밀가루는 무엇으로 만들어요?',['밀','콩','감자'],0]]],
 food:['채소 박사',[['🥕','당근은 눈 건강에 좋은 비타민이 많아요.'],['🥦','브로콜리는 작은 나무처럼 생긴 초록 채소예요.'],['🍎','과일과 채소를 골고루 먹으면 튼튼해져요.']],[['눈 건강에 좋은 채소는?',['당근','사탕','과자'],0],['작은 나무처럼 생긴 채소는?',['브로콜리','수박','바나나'],0]]],
 hangul:['한글 교실',[['ㄱ','한글은 세종대왕이 만들었어요.'],['🔤','자음(ㄱㄴㄷ)과 모음(ㅏㅓㅗ)을 합치면 글자가 돼요. ㄱ+ㅏ=가!'],['📅','10월 9일은 한글날이에요.']],[['ㄴ + ㅏ = ?',['나','가','다'],0],['한글을 만든 분은?',['세종대왕','이순신','신데렐라'],0],['한글날은 언제?',['10월 9일','1월 1일','5월 5일'],0]]],
 science:['과학실',[['🧲','자석은 철로 된 물건을 끌어당겨요.'],['💧','물은 얼면 얼음, 끓으면 수증기가 돼요.'],['🌱','식물은 햇빛과 물로 스스로 양분을 만들어요.']],[['자석이 끌어당기는 것은?',['철 클립','종이','나무'],0],['물이 얼면?',['얼음','불','모래'],0]]],
 dino:['공룡 도감',[['🦖','티라노사우루스는 이빨이 아주 큰 육식 공룡이에요.'],['🦕','브라키오사우루스는 목이 길어서 높은 나뭇잎을 먹었어요.'],['🦴','공룡은 아주 오래전에 살았고, 지금은 화석으로 볼 수 있어요.']],[['목이 길어 나뭇잎을 먹은 공룡은?',['브라키오사우루스','티라노사우루스','고양이'],0],['공룡 뼈가 돌처럼 남은 것은?',['화석','보석','사탕'],0]]],
 earth:['지구 이야기',[['🌏','지구는 둥글고, 하루에 한 바퀴씩 돌아요. 그래서 낮과 밤이 생겨요.'],['🌊','지구 표면의 대부분은 바다예요.'],['🌙','달은 지구 주위를 돌아요.']],[['낮과 밤이 생기는 이유는?',['지구가 돌아서','구름 때문','바람 때문'],0],['지구 표면에 가장 많은 것은?',['바다','사막','빌딩'],0]]],
 lion:['사자',[['🦁','사자는 무리를 지어 살아요. 수컷은 멋진 갈기가 있어요.'],['😴','사자는 하루에 20시간 가까이 잠을 자요!']],[['수컷 사자에게 있는 것은?',['갈기','날개','등껍질'],0]]],
 elephant:['코끼리',[['🐘','코끼리 코는 손처럼 물건을 잡고 물을 뿌려요.'],['👂','큰 귀를 펄럭여 몸을 시원하게 해요.']],[['코끼리가 코로 할 수 있는 것은?',['물 뿌리기','날기','알 낳기'],0]]],
 giraffe:['기린',[['🦒','기린은 세상에서 키가 가장 큰 동물이에요.'],['👅','혀가 길고 보라색이라 높은 나뭇잎을 잘 따 먹어요.']],[['키가 가장 큰 동물은?',['기린','개미','펭귄'],0]]],
 penguin:['펭귄',[['🐧','펭귄은 새지만 날지 못하고, 대신 수영을 아주 잘해요.'],['🐟','물고기를 좋아해요.']],[['펭귄이 잘하는 것은?',['수영','날기','나무 타기'],0]]],
 sea:['바다 생물',[['🐙','문어는 다리가 8개이고 먹물을 뿜어 숨어요.'],['🦀','꽃게는 옆으로 걸어요.'],['🐢','바다거북은 해변 모래에 알을 낳아요.']],[['문어 다리는 몇 개?',['8개','2개','100개'],0],['옆으로 걷는 동물은?',['꽃게','기린','토끼'],0]]],
 snowsci:['눈 이야기',[['❄️','눈송이는 작은 얼음 결정이고, 대부분 육각형 모양이에요.'],['⛄','조금 축축한 눈이 잘 뭉쳐져서 눈사람 만들기에 좋아요.']],[['눈송이는 보통 몇 각형?',['육각형','삼각형','원'],0]]]
};
function learn(key){const L=LEARN[key];if(!L)return;let i=0;const cards=L[1],qs=L[2];let qi=0,right=0;
 const el=openLayer(lhead('📘 '+L[0],`<button class="btn sm" data-a="x">닫기</button>`)+`<div class="lbody" id="lb"></div>`,{x(){closeLayer(el)},nx(){i++;draw()},ans(v){const ok=+v===qs[qi][2];if(ok){right++;snd.good();toast('정답! 👏')}else{snd.bad();toast('정답은 「'+qs[qi][1][qs[qi][2]]+'」 이에요')}qi++;draw()}});
 const draw=()=>{const b=$('#lb');if(!b)return;
  if(i<cards.length){b.innerHTML=`<div class="big zoomin">${cards[i][0]}</div><p style="font-size:20px;max-width:520px">${cards[i][1]}</p><p>${i+1} / ${cards.length}</p><button class="btn y" data-a="nx">${i<cards.length-1?'다음 ▶':'퀴즈 풀기 ✏️'}</button>`;setA(()=>el._acts.nx(),'다음');return}
  if(qi<qs.length){const q=qs[qi];const ord=shuffle([0,1,2]);b.innerHTML=`<p style="font-size:15px">퀴즈 ${qi+1} / ${qs.length}</p><h2 style="font-weight:400;font-size:24px;margin:0">${q[0]}</h2><div class="row">${ord.map(k=>`<button class="btn b" data-a="ans" data-v="${k}">${q[1][k]}</button>`).join('')}</div>`;setA(null,'—');return}
  const c=right*2;b.innerHTML=`<div class="big">🎓</div><h2 style="font-weight:400">${right} / ${qs.length} 맞혔어요!</h2><p>배운 상으로 🪙${c} 받아요.</p><button class="btn y" data-a="x">고마워요!</button>`;earn(c);S.learned[key]=1;persist();setA(()=>closeLayer(el),'닫기')};draw()}

/* ---------- 낚시 ---------- */
function fishing(){let state='wait',t0=0;const el=openLayer(lhead('🎣 낚시',`<button class="btn sm" data-a="x">그만하기</button>`)+`<div class="lbody" style="background:linear-gradient(#bfeaff 0 30%,#3fb0dd 30%)"><p style="font-size:20px" id="fm">찌를 던졌어요… 조용히 기다려요</p><div class="big" id="bob" style="font-size:60px;margin-top:40px">🔴</div><button class="btn y" data-a="pull">당기기!</button></div>`,{x(){closeLayer(el)},pull});
 const m=()=>$('#fm'),bob=()=>$('#bob');
 const arm=()=>{state='wait';later(()=>{if(!el.isConnected)return;state='bite';t0=performance.now();bob().textContent='❗';bob().style.transform='translateY(18px)';snd.splash();m().textContent='입질이다! 지금 당겨요!';later(()=>{if(state==='bite'&&el.isConnected){state='miss';bob().textContent='🔴';bob().style.transform='';m().textContent='놓쳤어요… 다시 기다려요';arm()}},1100)},rnd(1800,4500))};
 function pull(){if(state==='bite'){state='got';const f=pickR([['🐟','고등어',3],['🐠','열대어',4],['🐡','복어',5],['🦑','오징어',4],['🦐','새우',2],['🥾','장화',0]]);snd.win();bob().textContent=f[0];bob().style.transform='';m().textContent=f[2]?`${f[1]}를 낚았어요! 🪙${f[2]}`:'앗, 장화를 낚았어요 😅';earn(f[2]);if(f[2])addBag('물고기');later(arm,1800)}else if(state==='wait'){snd.bad();m().textContent='아직이에요! 찌가 움직일 때 당겨요'}}
 setA(pull,'당기기');arm()}
