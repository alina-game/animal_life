/* ===== jobs: 장소에 맞는 알바 (어려운 암산 없음) ===== */
let job=null;
function startJob(j){job={j,earned:0,i:0,el:null};job.el=openLayer('',{quit:endJob});({height:jobHeight,rideop:jobRideop,order:jobOrder,recipe:jobRecipe,scan:jobScan,sort:jobSort,clean:jobClean,feed:jobFeed})[j.t]()}
function frame(prog,body){if(!job||!job.el.isConnected)return;job.el.innerHTML=lhead('💼 '+esc(job.j.n),`<span>${prog}</span><span id="earn">번 돈 🪙 ${job.earned}</span><button class="btn sm" data-a="quit">그만하기</button>`)+`<div class="lbody">${body}</div>`}
function jacts(a){Object.assign(job.el._acts,a)}
function endJob(){if(!job)return;const e=job.earned,el=job.el;job=null;clearTimers();closeLayer(el);if(e>0){earn(e);coinRain(14);snd.win()}
 panel(`<h2>${e>0?'수고했어요! 👏':'다음에 다시 도전해요!'}</h2><div class="big">🪙 ${e}</div><p style="text-align:center">알바비로 <b>${e}코인</b>을 받았어요.</p><div class="prow"><button class="btn y" data-a="pclose">확인</button></div>`)}
function ok(n,m){job.earned+=n;snd.good();setTimeout(snd.coin,150);toast(m||`잘했어요! +${n}코인`);const e=$('#earn');if(e)e.textContent='번 돈 🪙 '+job.earned}
function no(m){snd.bad();toast(m);const b=job&&job.el.querySelector('.lbody');if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}}
const KK=()=>pickR(Object.keys(KINDS));

/* 키 확인: 110cm 보다 큰지 눈으로 비교 */
function jobHeight(){const N=6;if(job.i>=N)return endJob();const k=KK();let h=rnd(92,132);if(Math.abs(h-110)<3)h+=5;const sc=1.6;
 frame(`손님 ${job.i+1}/${N}`,`<p>머리가 빨간 선(110cm)에 닿거나 넘으면 탈 수 있어요!</p><div class="hbox"><div class="ruler"></div><div class="limit" style="bottom:${110*sc}px"><span>110cm</span></div><div class="guest" style="height:${h*sc*1.12}px">${animalSVG(k)}</div></div><p style="font-size:19px">${KINDS[k]} 손님 키: <b>${h}cm</b></p><div class="row"><button class="btn g" data-a="hy">탈 수 있어요 ✅</button><button class="btn c" data-a="hn">아직 못 타요 ❌</button></div>`);
 const ans=v=>{if(v===(h>=110))ok(4,v?'즐겁게 타세요! +4코인':'안전 최고! 조금 더 크면 타요. +4코인');else no(h>=110?`${h}cm는 선을 넘어서 탈 수 있어요!`:`${h}cm는 아직 작아서 위험해요!`);job.i++;later(jobHeight,900)};
 jacts({hy:()=>ans(true),hn:()=>ans(false)})}

/* 놀이기구 운행: 풀린 안전벨트를 모두 채우고 출발 */
function jobRideop(){const N=5;if(job.i>=N)return endJob();const seats=Array.from({length:rnd(4,6)},()=>({k:KK(),on:Math.random()<.4}));
 const draw=()=>frame(`운행 ${job.i+1}/${N}`,`<p>🔴 빨간 자리는 안전벨트가 풀렸어요. 눌러서 채운 다음 출발해요!</p><div class="big" style="font-size:50px">🎢</div><div class="seats">${seats.map((s,i)=>`<button class="seatb ${s.on?'ok':''}" data-a="belt" data-v="${i}">${mini(s.k)}${s.on?'✅ 채움':'🔴 풀림'}</button>`).join('')}</div><button class="btn y" data-a="go">🚦 출발!</button>`);
 jacts({belt(i){seats[i].on=true;snd.click();draw()},go(){if(seats.every(s=>s.on)){ok(4,'출발~! 모두 안전하게 즐겨요 +4코인');snd.whoosh();job.i++;later(jobRideop,900)}else no('삐-! 아직 안전벨트가 풀린 손님이 있어요')}});draw()}

/* 주문대로 담기 */
function jobOrder(){const N=5,menu=job.j.menu;if(job.i>=N)return endJob();
 if(!job.o){job.o=shuffle(menu).slice(0,rnd(1,3)).map(m=>[m,rnd(1,2)]);job.tray=[];job.k=KK();job.mist=0}
 const draw=()=>frame(`손님 ${job.i+1}/${N}`,`<div class="cust">${mini(job.k)}<div class="order">주문할게요!<br>${job.o.map(([m,c])=>`${m[1]} ${esc(m[0])} ${'●'.repeat(c)} (${c}개)`).join('<br>')}</div></div>
  <div class="trayx">${job.tray.length?job.tray.map((e,i)=>`<button data-a="rm" data-v="${i}" aria-label="빼기">${e[1]}</button>`).join(''):'<span style="font-size:15px;color:#5a3a1a">메뉴를 눌러 쟁반에 담아요 (담은 걸 누르면 빠져요)</span>'}</div>
  <div class="menu">${menu.map((m,i)=>`<button data-a="add" data-v="${i}"><span class="e">${m[1]}</span>${esc(m[0])}</button>`).join('')}</div>
  <div class="row"><button class="btn" data-a="clr">비우기</button><button class="btn y" data-a="serve">드리기 🛎️</button></div>`);
 jacts({add(i){job.tray.push(menu[i]);draw()},rm(i){job.tray.splice(+i,1);draw()},clr(){job.tray=[];draw()},
  serve(){const cnt={};job.tray.forEach(m=>cnt[m[0]]=(cnt[m[0]]||0)+1);const good=job.o.every(([m,c])=>cnt[m[0]]===c)&&Object.keys(cnt).length===job.o.length;
   if(good){ok(job.mist?3:5,'맛있게 드세요! 손님이 좋아해요 😊');job.i++;job.o=null;later(jobOrder,700)}else{job.mist++;no('앗, 주문이랑 달라요! 다시 확인해요')}}});draw()}

/* 바리스타: 레시피 순서 배우기 */
const DRINKS=[['아이스 라떼',['컵','얼음','에스프레소','우유']],['핫초코',['컵','초코','따뜻한 우유','휘핑크림']],['딸기 라떼',['컵','딸기청','얼음','우유']],['아이스티',['컵','얼음','물','복숭아 티']],['녹차 라떼',['컵','녹차 가루','따뜻한 우유']]];
const ING={'컵':['🥤','rgba(0,0,0,0)'],'얼음':['🧊','#dff6ff'],'에스프레소':['☕','#6b3e1f'],'우유':['🥛','#fffaf0'],'따뜻한 우유':['🥛','#fff3dc'],'초코':['🍫','#5a2e14'],'휘핑크림':['🍦','#ffffff'],'딸기청':['🍓','#ff6f8e'],'물':['💧','#bfe8ff'],'복숭아 티':['🍑','#ffb27a'],'녹차 가루':['🍵','#8bc34a']};
function jobRecipe(){const N=4;if(job.i>=N)return endJob();if(!job.d){job.d=pickR(DRINKS);job.k=KK();job.step=0}
 const [name,steps]=job.d;const all=Object.keys(ING);const choices=job.ch||(job.ch=shuffle(all));
 const draw=()=>frame(`손님 ${job.i+1}/${N}`,`<div class="cust">${mini(job.k)}<div class="order">${esc(name)} 한 잔 주세요!</div></div>
  <div class="steps">${steps.map((s,i)=>`<span class="${i<job.step?'done':''}">${i+1}. ${ING[s][0]} ${s}</span>`).join('')}</div>
  <div class="cup">${steps.slice(1,job.step).map(s=>`<i style="height:${s==='얼음'?20:s==='휘핑크림'?22:34}px;background:${ING[s][1]}">${s==='얼음'?'🧊':''}</i>`).join('')}</div>
  <div class="menu">${choices.map(s=>`<button data-a="ing" data-v="${s}"><span class="e">${ING[s][0]}</span>${s}</button>`).join('')}</div>`);
 jacts({ing(s){if(s===steps[job.step]){job.step++;snd.glug();if(job.step>=steps.length){ok(5,`${name} 완성! 손님이 엄지척 👍 +5코인`);job.i++;job.d=null;job.ch=null;later(jobRecipe,900)}draw()}else no(`레시피 ${job.step+1}번은 「${steps[job.step]}」 이에요`)}});draw()}

/* 계산대: 바코드 찍기 (계산은 기계가) */
function jobScan(){const N=4;if(job.i>=N)return endJob();const goods=['🍎','🥛','🍞','🧃','🍌','🥕','🧀','🍪','🥚','🧻'];
 if(!job.c){job.c={k:KK(),items:shuffle(goods).slice(0,rnd(3,5)),done:0,bag:false}}const c=job.c;
 const draw=()=>frame(`손님 ${job.i+1}/${N}`,`<div class="cust">${mini(c.k)}<div class="order">계산해 주세요!</div></div>
  <p>물건을 하나씩 눌러 바코드를 <b>삑!</b> 찍어요</p>
  <div class="belt" style="font-size:44px;display:flex;gap:8px;justify-content:center;align-items:center">${c.items.map((e,i)=>i<c.done?'':`<button data-a="scan" data-v="${i}" style="font-size:44px">${e}</button>`).join('')||'✅'}</div>
  <div class="receipt" style="background:#fff;color:#2d2a32;border:3px solid #2d2a32;border-radius:12px;padding:8px 16px">🖥️ 계산기 화면: 물건 ${c.done}개 · 합계 ${c.items.slice(0,c.done).length*1200}원</div>
  ${c.done>=c.items.length?`<div class="row"><button class="btn y" data-a="card">💳 카드 결제 받기</button></div>`:''}`);
 jacts({scan(i){if(+i!==c.done){no('왼쪽부터 차례대로 찍어요');return}c.done++;tone(1800,.12,'square',.08);draw()},card(){snd.ding();ok(4,'결제 완료! 영수증 드릴게요 🧾 +4코인');job.i++;job.c=null;later(jobScan,800)}});draw()}

/* 분류하기 */
const SETS={
 bags:{q:'가방 태그 색을 보고',bins:[['파리행','🟥','#ff5a5f'],['뉴욕행','🟦','#3a86ff'],['제주행','🟩','#2ec27e']],gen:()=>{const b=rnd(0,2);return{e:pickR(['🧳','💼','🎒']),b,tag:SETS.bags.bins[b][2],l:''}}},
 mart:{q:'물건을 보고',bins:[['과일','🍎'],['음료','🥤'],['과자','🍪']],gen:()=>{const x=pickR([['🍌',0,'바나나'],['🍇',0,'포도'],['🍓',0,'딸기'],['🍉',0,'수박'],['🥛',1,'우유'],['🧃',1,'주스'],['🧋',1,'버블티'],['🍩',2,'도넛'],['🍫',2,'초콜릿'],['🍬',2,'사탕'],['🍿',2,'팝콘']]);return{e:x[0],b:x[1],l:x[2]}}},
 recycle:{q:'쓰레기를 보고',bins:[['플라스틱','🧴'],['종이','📦'],['캔','🥫']],gen:()=>{const x=pickR([['🧴',0,'샴푸 통'],['🥤',0,'플라스틱 컵'],['🪥',0,'칫솔'],['📦',1,'상자'],['📰',1,'신문'],['📄',1,'종이'],['🥫',2,'통조림 캔'],['🥫',2,'음료 캔']]);return{e:x[0],b:x[1],l:x[2]}}},
 books:{q:'책 등 색깔을 보고',bins:[['동물책','📗','#2ec27e'],['과학책','📘','#3a86ff'],['동화책','📕','#ff5a5f']],gen:()=>{const b=rnd(0,2);return{e:['📗','📘','📕'][b],b,l:['토끼의 하루','우주 탐험','신데렐라','공룡 백과','바다 동물','빛과 그림자','아기 돼지 삼형제'][rnd(0,6)]}}}};
function jobSort(){const set=SETS[job.j.set],N=10,TIME=45;job.t=TIME;job.cur=set.gen();
 const draw=()=>{const it=job.cur;frame(`${Math.min(job.i+1,N)}/${N}`,`<div class="timer"><i style="width:${job.t/TIME*100}%"></i></div><p>${set.q} 맞는 곳을 눌러요!</p>
  <div class="belt"><div>${it.e}${it.tag?`<span class="tag" style="background:${it.tag}"></span>`:''}</div>${it.l?`<small>${esc(it.l)}</small>`:''}</div>
  <div class="bins">${set.bins.map((b,i)=>`<button class="bin" data-a="bin" data-v="${i}" ${b[2]?`style="background:${b[2]};color:#fff"`:''}><span class="e">${b[1]}</span>${b[0]}</button>`).join('')}</div>`)};
 jacts({bin(i){if(+i===job.cur.b)ok(2,'딩동! +2코인');else no('앗! 다른 곳이에요');job.i++;if(job.i>=N)return endJob();job.cur=set.gen();draw()}});
 every(()=>{if(!job)return;job.t--;const t=job.el.querySelector('.timer i');if(t)t.style.width=(job.t/TIME*100)+'%';if(job.t<=0){toast('시간 끝!');endJob()}},1000);draw()}

/* 청소 */
function jobClean(){const TIME=20;job.t=TIME;
 frame(`남은 시간 <b id="ct">${TIME}</b>초`,`<p>쓰레기를 톡톡 눌러서 치워요! 하나에 1코인</p><div class="field" id="fld"></div>`);
 const fld=job.el.querySelector('#fld');
 const spawn=()=>{if(!fld.isConnected||fld.children.length>=7)return;const s=document.createElement('button');s.className='trash';s.textContent=pickR(['🍂','🧻','🥤','🍌','📄','🥫','🍬']);s.style.left=rnd(8,92)+'%';s.style.top=rnd(10,88)+'%';s.dataset.a='tr';fld.appendChild(s)};
 for(let i=0;i<4;i++)spawn();
 jacts({tr(v,el){el.textContent='✨';el.dataset.a='';snd.pop();job.earned++;const e=$('#earn');if(e)e.textContent='번 돈 🪙 '+job.earned;setTimeout(()=>el.remove(),300)}});
 every(spawn,700);every(()=>{if(!job)return;job.t--;const c=$('#ct');if(c)c.textContent=job.t;if(job.t<=0){toast('청소 끝! 깨끗해졌어요 ✨');endJob()}},1000)}

/* 사육사: 알맞은 먹이 + 동물 상식 */
const ZOO=[['🐼','판다','🎋','판다는 하루 대부분을 대나무를 먹으며 보내요.'],['🐒','원숭이','🍌','원숭이는 손으로 바나나 껍질을 잘 까요.'],['🐰','토끼','🥕','토끼 이빨은 계속 자라서 채소를 갉아 먹어요.'],['🐧','펭귄','🐟','펭귄은 물속에서 물고기를 잡아먹어요.'],['🦁','사자','🍖','사자는 고기를 먹는 육식 동물이에요.'],['🐘','코끼리','🍎','코끼리는 풀과 과일을 아주 많이 먹어요.'],['🐨','코알라','🌿','코알라는 유칼립투스 잎만 먹어요.']];
function jobFeed(){const N=6;if(job.i>=N)return endJob();const a=job.a||(job.a=pickR(ZOO));const foods=[...new Set(ZOO.map(z=>z[2]))];
 frame(`동물 ${job.i+1}/${N}`,`<div class="big zoomin" style="font-size:80px">${a[0]}</div><p style="font-size:20px">${a[1]}에게 맞는 먹이를 골라 주세요!</p><div class="menu">${foods.map(f=>`<button data-a="f" data-v="${f}"><span class="e">${f}</span></button>`).join('')}</div>`);
 jacts({f(v){if(v===a[2]){ok(3,`냠냠! ${a[3]} +3코인`);job.i++;job.a=null;later(jobFeed,1600)}else no(`${a[1]}는 그걸 안 먹어요!`)}})}
