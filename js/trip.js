/* ===== trip: 가방 싸기 → 체크인 → 보안검색 → 비행(기내식·창밖·잠) → 여행지 ===== */
let TRIP=null;
const PACK_CHIPS=['여권','선글라스','수영복','튜브','카메라','모자','선크림','간식','물','칫솔','장갑','목도리','썰매','책','휴대폰','공','삽','손전등','우산','인형','낚싯대'];
function packScene(){const el=openLayer('',{
  cell(i){i=+i;if(S.suit[i]){const n=S.suit[i];panel(`<h2>${item(n).e} ${esc(n)}</h2><p>이 물건을 어떻게 할까요?</p><div class="prow"><button class="btn" data-a="pclose">그대로 두기</button><button class="btn c" data-a="out">가방에서 빼기</button></div>`,{out(){closePanel();S.suit[i]=null;persist();snd.pop();draw()}});return}
   openKB('여행 준비물 이름을 적어요 (띄어 쓰면 여러 개!)',PACK_CHIPS,v=>fillCells(i,v),true)},
  empty(){S.suit=Array(8).fill(null);persist();draw()},
  go(){if(!S.suit.some(Boolean)){snd.bad();toast('가방이 비어 있어요! 준비물을 넣어 주세요');return}snd.pop();closeLayer(el);checkin(0)},
  x(){closeLayer(el)}});
 const draw=()=>{el.innerHTML=lhead('🧳 여행 가방 싸기',`<button class="btn sm" data-a="x">나가기</button>`)+`<div class="lbody"><p>빈 칸을 누르면 자판이 나와요. 준비물 이름을 쓰면 <b>펑!</b> 진짜 물건으로 바뀌어요.</p><div class="suit"><div class="lid"></div><div class="base">${S.suit.map((n,i)=>{if(!n)return`<button class="cell" data-a="cell" data-v="${i}"><span style="font-size:28px;opacity:.5">＋</span></button>`;const it=item(n);return`<button class="cell full" data-a="cell" data-v="${i}"><span class="e">${it.e}</span>${esc(n)}</button>`}).join('')}</div></div><div class="row"><button class="btn" data-a="empty">🗑️ 모두 빼기</button><button class="btn y" data-a="go">🔒 가방 닫고 체크인 →</button></div></div>`};
 el._draw=draw;draw();TRIP={el}}
function fillCells(start,text){const names=text.split(/[\s,]+/).filter(Boolean),order=[];
 for(let k=0;k<8&&order.length<names.length;k++){const i=(start+k)%8;if(!S.suit[i])order.push(i)}
 if(!order.length){toast('가방이 꽉 찼어요!');return}
 let delay=0;const el=TRIP&&TRIP.el;
 names.slice(0,order.length).forEach((n,j)=>{const i=order[j];S.suit[i]=n;
  setTimeout(()=>{if(!el||!el.isConnected)return;const c=el.querySelectorAll('.cell')[i];if(!c)return;c.className='cell full';c.innerHTML='<span class="typing"></span>';const sp=c.firstChild,ch=[...n];
   ch.forEach((x,q)=>setTimeout(()=>{sp.textContent+=x;snd.click()},q*120));
   setTimeout(()=>{const it=item(n);snd.pop();c.innerHTML=`<span class="puff">💨</span><span class="e popin">${it.e}</span>${esc(n)}`},ch.length*120+380)},delay);
  delay+=[...n].length*120+750});
 if(names.length>order.length)setTimeout(()=>toast('가방이 꽉 차서 다 넣지 못했어요'),delay);persist()}
const DEST=[{id:'beach',n:'햇살 섬 해변',e:'🏝️'},{id:'snow',n:'하얀 눈 산',e:'🏔️'}];
function checkin(step,dest){const hasPass=S.suit.some(n=>n&&item(n).e==='🛂'),nItems=S.suit.filter(Boolean).length;let body='',a={};
 const el=openLayer('',{});
 if(step===0){body=hasPass?`<h3>여권을 보여주세요</h3><div class="big">🛂</div><p>${KINDS[S.char]} 님, 여권 확인했어요 ✅</p><button class="btn y" data-a="n1">다음</button>`:`<h3>앗, 여권이 없어요!</h3><div class="big">🚫🛂</div><p>여권이 없으면 비행기를 탈 수 없어요.<br>가방에 <b>여권</b>을 넣어 주세요.</p><button class="btn y" data-a="toPack">가방에 여권 넣으러 가기</button>`;
  a={n1(){snd.ding();closeLayer(el);checkin(1)},toPack(){closeLayer(el);packScene()}}}
 if(step===1){body=`<h3>어디로 여행 갈까요?</h3><p>비행기표 🪙 20</p><div class="row">${DEST.map((d,i)=>`<button class="btn b" data-a="dest" data-v="${i}" style="font-size:19px">${d.e} ${d.n}</button>`).join('')}</div>`;a={dest(i){if(!pay(20))return;closeLayer(el);checkin(2,DEST[i])}}}
 if(step===2){const kg=(3+nItems*1.4).toFixed(1);body=`<h3>짐을 저울에 올려요</h3><div class="big" id="bagIco">🧳</div><p><span class="scale">${kg} kg</span> &nbsp;23kg 이하 ✅</p><button class="btn y" data-a="send">가방 부치기</button>`;
  a={send(){el.querySelector('#bagIco').classList.add('slide-away');snd.whoosh();setTimeout(()=>{closeLayer(el);checkin(3,dest)},1200)}}}
 if(step===3){const seat=rnd(3,30)+pickR(['A','B','C','D']),gate=rnd(1,20);TRIP={dest,seat,gate};
  body=`<h3>탑승권이 나왔어요! 🎫</h3><div class="pass"><div>출발<b>우리 동네</b></div><div class="big" style="font-size:32px">✈️</div><div>도착<b>${dest.n}</b></div><div>이름<b>${KINDS[S.char]}</b></div><div></div><div>좌석 / 탑승구<b>${seat} / ${gate}번</b></div></div><button class="btn y" data-a="sec">보안검색대로 가기 →</button>`;a={sec(){closeLayer(el);security()}};snd.ding()}
 el.innerHTML=lhead('🛄 체크인 카운터')+`<div class="lbody"><div class="desk">${body}</div></div>`;el._acts=a}
function security(){const el=openLayer(lhead('🛃 보안검색')+`<div class="lbody"><p>검색대를 지나가요…</p><div class="gatefx"><div class="arch"><span class="lamp"></span></div><div class="walker">${mini(S.char)}</div></div><div id="secb"></div></div>`,{gate(){closeLayer(el);gateScreen()}});
 el.querySelector('.walker .mini').style.width='90px';
 setTimeout(()=>{if(!el.isConnected)return;el.querySelector('.arch').classList.add('ok');snd.ding();toast('삐빅! 통과! ✅')},1500);
 setTimeout(()=>{if(el.isConnected)el.querySelector('#secb').innerHTML=`<button class="btn y" data-a="gate">🚪 ${TRIP.gate}번 탑승구로 →</button>`},2700)}
function gateScreen(){const el=openLayer(lhead(`🚪 ${TRIP.gate}번 탑승구 · ${TRIP.dest.n}행`)+`<div class="lbody" style="background:linear-gradient(#a9dcff,#eef8ff)"><div class="big" style="font-size:150px">✈️</div><p style="font-size:20px">${TRIP.dest.n}행 비행기 탑승을 시작합니다!</p><button class="btn y" data-a="b">비행기 타기</button></div>`,{b(){closeLayer(el);flight()}});setA(()=>el._acts.b(),'탑승')}

/* ---------- 비행 ---------- */
let FL=null;
const fmtH=h=>{h=((h%24)+24)%24;const hh=Math.floor(h),mm=Math.floor((h-hh)*60);return`${hh<12?'오전':'오후'} ${hh%12||12}:${String(mm).padStart(2,'0')}`};
function skyOf(h){h=((h%24)+24)%24;if(h>=7&&h<17)return['낮','☀️','linear-gradient(#3fa9ff,#bfe8ff)'];if(h>=17&&h<19.5)return['해 질 녘','🌇','linear-gradient(#ff9a5a,#ffd1a1 60%,#7a8cff)'];if(h>=5&&h<7)return['새벽','🌅','linear-gradient(#ffb38a,#bcd2ff)'];return['밤','🌙','linear-gradient(#0b1240,#28306b)']}
function whereOf(p){return p<.15?['우리 동네 위','🏙️🏘️🌳']:p<.35?['높은 산맥 위','⛰️🏔️⛰️']:p<.75?['넓은 바다 위','🌊🐳🌊']:p<.92?['구름 섬 근처','☁️🏝️☁️']:[FL.dest.n+' 근처',FL.dest.id==='beach'?'🏝️🌴🏖️':'🏔️🌲⛄']}
function flight(){const d=new Date();FL={dest:TRIP.dest,t0:performance.now(),h0:d.getHours()+d.getMinutes()/60,dur:70000,meal:'none',blanket:false,done:false};snd.plane();
 const el=openLayer('',{
  meal(){if(FL.meal!=='none')return;FL.meal='coming';snd.click();toast('기내식을 준비하고 있어요. 5초 뒤 도착해요!');const c=el.querySelector('.cart');c.style.left='calc(30% + 150px)';let n=5;const m=el.querySelector('#mc');const iv=setInterval(()=>{n--;if(m)m.textContent=n>0?`🛒 기내식 도착까지 ${n}초…`:'';if(n<=0)clearInterval(iv)},1000);m.textContent='🛒 기내식 도착까지 5초…';
   setTimeout(()=>{if(!el.isConnected)return;FL.meal='here';c.style.transition='none';c.style.left='110%';snd.ding();el.querySelector('#mealSpot').innerHTML=`<div class="mealbox">🍱<button class="btn y sm eatb" data-a="eat">먹기</button></div>`},5000)},
  eat(){mealZoom(()=>{FL.meal='eaten';el.querySelector('#mealSpot').innerHTML='';say('잘 먹었습니다! 😋')})},
  look(){windowView()},
  call(){const s=skyOf(gameHour());const att=el.querySelector('#att');att.style.right='8%';snd.ding();
   setTimeout(()=>{if(s[0]==='밤'){talk('🧑‍✈️','승무원','밤이라 잠이 오시죠? <b>이불</b>과 <b>안대</b>를 가져다드릴게요. 푹 주무세요!',[['고맙습니다 😊',()=>{FL.blanket=true;worn.mask=true;el.querySelector('#blk').hidden=false;applyFlightActor(el);snd.pop();toast('이불과 안대를 받았어요! 이제 잘 수 있어요')},'y']])}
    else talk('🧑‍✈️','승무원',`지금은 ${s[0]}이에요 ${s[1]} 창밖 구경을 해 보세요! 밤이 되면 이불과 안대를 드릴게요. 시원한 물 드릴까요?`,[['물 주세요',()=>eat('💧',true)],['괜찮아요']]);att.style.right='-30%'},700)},
  sleep(){if(!FL.blanket){toast('승무원에게 이불과 안대를 먼저 받아요 🛎️');return}const f=document.createElement('div');f.className='sleepfade';f.innerHTML='<div style="text-align:center">💤 쿨쿨…<br><small style="font-size:18px">꿈속에서 구름 위를 날아요</small></div>';el.appendChild(f);snd.cry&&tone(220,1.2,'sine',.05);
   setTimeout(()=>{f.innerHTML='<div style="text-align:center">☀️ 잘 잤다!<br><small style="font-size:18px">일어나 보니 벌써 도착했어요</small></div>';snd.ding()},2600);setTimeout(()=>{worn.mask=false;land()},4600)},
  land(){land()}});
 el.innerHTML=`<div class="cabin"><div class="floor"></div><div class="cwin" id="w1" style="left:6%"></div><div class="cwin" id="w2" style="right:6%"></div><div class="seat"></div><div id="blk" hidden style="position:absolute;bottom:18%;left:calc(30% - 10px);width:170px;height:80px;background:repeating-linear-gradient(45deg,#9ad0ff 0 12px,#fff 12px 24px);border:4px solid #2d2a32;border-radius:30px;z-index:4"></div><div id="fa" style="position:absolute;bottom:19%;left:calc(30% + 10px);z-index:3"></div><div class="tray"></div><div id="mealSpot"></div><div class="cart" style="left:110%">🛒</div><div id="att" style="position:absolute;bottom:18%;right:-30%;transition:right .7s;font-size:90px;z-index:6">🧑‍✈️</div><div class="fstat" id="fs"></div><p id="mc" style="position:absolute;top:50px;left:0;right:0;text-align:center;font-size:18px;color:#2d2a32"></p></div>
  <div class="floatbar"><button class="btn" data-a="meal">🍱 기내식 주세요</button><button class="btn b" data-a="look">🪟 창밖 보기</button><button class="btn" data-a="call">🛎️ 승무원 부르기</button><button class="btn p" data-a="sleep">😴 잠자기</button></div>`;
 applyFlightActor(el);FL.el=el;const upd=()=>{if(!el.isConnected||FL.done)return clearInterval(FL.iv);const p=flProg(),h=gameHour(),s=skyOf(h),wh=whereOf(p);
  el.querySelector('#fs').textContent=`✈️ ${FL.dest.n}행 · ${s[1]} ${fmtH(h)} · ${wh[0]} · ${Math.round(p*100)}%`;
  ['#w1','#w2'].forEach(id=>{const w=el.querySelector(id);w.style.background=s[2];if(!w.dataset.i){w.dataset.i=1;w.innerHTML=[0,1,2].map(i=>`<span class="cl" style="top:${15+i*28}%;animation-delay:-${i}s">☁️</span>`).join('')+Array.from({length:8},()=>`<span class="star" style="left:${rnd(5,90)}%;top:${rnd(5,90)}%">✦</span>`).join('')}w.querySelectorAll('.star').forEach(x=>x.style.display=s[0]==='밤'?'':'none');w.querySelectorAll('.cl').forEach(x=>x.style.opacity=s[0]==='밤'?.25:1)});
  if(p>=1)land()};FL.iv=setInterval(upd,500);upd();
 setTimeout(()=>toast('🛫 이륙! 기내식·창밖 보기·잠자기를 해 봐요'),400)}
function applyFlightActor(el){const fa=el.querySelector('#fa');fa.innerHTML=`<div class="pl" style="position:relative;transform:none">${actorHTML(animalSVG(S.char),110)}</div>`;const p=fa.querySelector('.pl');for(const s of['head','eyes','neck','body','hand']){const e=p.querySelector('.slot.'+s);if(e)e.textContent=worn[s]||''}p.querySelector('.mask').hidden=!worn.mask}
const flProg=()=>FL?Math.min(1,(performance.now()-FL.t0)/FL.dur):0;
const gameHour=()=>FL.h0+flProg()*10;
function land(){if(!FL||FL.done)return;FL.done=true;clearInterval(FL.iv);snd.whoosh();const p=PLACES.find(x=>x.id===FL.dest.id);
 enterWorld(placeDef(p,{trip:true,name:FL.dest.n}),{x:200});setTimeout(()=>{snd.pop();toast('🛬 도착! 입국 심사 쾅! 🛂');say('🎒 가방에서 여행 준비물을 꺼내 써 봐요!',3500)},300)}
function flyHome(){const el=openLayer(`<div class="cabin"><div class="floor"></div><div class="cwin" style="left:10%;background:linear-gradient(#3fa9ff,#bfe8ff)"><span class="cl" style="top:30%">☁️</span></div><div class="seat"></div><div class="fstat">✈️ 집으로 가는 비행기</div></div>`);snd.plane();
 setTimeout(()=>{snd.ding();goTown(3200);toast('🏠 우리 동네에 도착했어요! 즐거운 여행이었어')},3500)}

/* 창밖 보기: 지금 위치 + 낮/밤 */
function windowView(){const p=flProg(),h=gameHour(),s=skyOf(h),wh=whereOf(p),night=s[0]==='밤';
 const el=openLayer(lhead('🪟 창밖 보기',`<button class="btn sm" data-a="x">돌아가기</button>`)+`<div class="lbody"><div class="bigwin" style="background:${s[2]}">${night?Array.from({length:22},()=>`<span style="position:absolute;color:#fff;left:${rnd(3,95)}%;top:${rnd(3,60)}%;font-size:${rnd(8,16)}px">✦</span>`).join('')+'<span style="position:absolute;right:16%;top:10%;font-size:44px">🌙</span>':'<span style="position:absolute;right:14%;top:8%;font-size:44px">'+(s[0]==='낮'?'☀️':'🌅')+'</span>'}<span class="cl" style="position:absolute;top:40%;font-size:50px;animation:wcl 4s linear infinite;opacity:${night?.3:1}">☁️</span><div class="land" style="background:${night?'#1b2440':'#5aa9e6'};opacity:${night?.8:1}">${[...wh[1]].join(' ').split(' ').filter(Boolean).map(e=>`<span>${e}</span>`).join('')}</div></div>
  <h2 style="font-weight:400;margin:4px 0">지금 위치: ${wh[0]}</h2><p style="margin:0">${s[1]} 지금은 <b>${s[0]}</b>이에요 · 비행기 시계 ${fmtH(h)}${night?'<br>밤이에요! 승무원에게 이불과 안대를 부탁하고 자면 도착해 있을 거예요 🛎️':''}</p>
  <div class="route"><svg viewBox="0 0 460 70"><path d="M20 50 Q230 -10 440 50" fill="none" stroke="#3a86ff" stroke-width="4" stroke-dasharray="8 8"/><text x="10" y="68" font-size="13" fill="currentColor">우리 동네</text><text x="380" y="68" font-size="13" fill="currentColor">${FL.dest.n}</text><text x="${20+p*420}" y="${50-Math.sin(p*Math.PI)*45}" font-size="26" text-anchor="middle">✈️</text></svg></div></div>`,{x(){closeLayer(el)}});setA(()=>closeLayer(el),'돌아가기')}

/* ---------- 기내식: 초점 맞추고 칼·포크·숟가락으로 먹기 ---------- */
function mealZoom(onDone){const el=openLayer(lhead('🍱 기내식 먹기',`<span id="mt">칼로 자르고, 포크로 찍고, 숟가락으로 떠요</span>`)+`<div class="lbody fill zoomin"></div><div class="floatbar"><button class="btn y" data-a="t" data-v="knife">🔪 칼</button><button class="btn" data-a="t" data-v="fork">🍴 포크</button><button class="btn" data-a="t" data-v="spoon">🥄 숟가락</button></div>`,{t(v,b){tool=v;el.querySelectorAll('.floatbar .btn').forEach(x=>x.classList.toggle('y',x===b));msg({knife:'칼: 고기 위를 쓱 그어서 잘라요',fork:'포크: 작은 조각을 톡 찍어 먹어요',spoon:'숟가락: 밥이나 국을 톡 떠먹어요'}[v])}});
 const c=document.createElement('canvas');el.querySelector('.lbody').appendChild(c);const x=c.getContext('2d');let tool='knife',ptr=null,drag=null,raf,dpr=devicePixelRatio||1,Wd,Hd,tray;
 const msg=m=>{const e=$('#mt');if(e)e.textContent=m};
 let pieces=[],rice={amt:1},soup={amt:1},lifts=[];
 function fit(){Wd=c.clientWidth;Hd=c.clientHeight;c.width=Wd*dpr;c.height=Hd*dpr;x.setTransform(dpr,0,0,dpr,0,0);const tw=Math.min(Wd*.94,600),th=Math.min(Hd*.78,420);tray={x:(Wd-tw)/2,y:(Hd-th)/2-20,w:tw,h:th}}
 fit();const T0=tray;
 pieces=[{x:T0.x+T0.w*.06,y:T0.y+T0.h*.12,w:T0.w*.36,h:T0.h*.3,k:'meat'},{x:T0.x+T0.w*.08,y:T0.y+T0.h*.56,w:40,h:40,k:'veg'},{x:T0.x+T0.w*.2,y:T0.y+T0.h*.6,w:40,h:40,k:'veg'},{x:T0.x+T0.w*.33,y:T0.y+T0.h*.56,w:46,h:46,k:'bread'}];
 rice.cx=T0.x+T0.w*.72;rice.cy=T0.y+T0.h*.3;rice.r=Math.min(T0.w,T0.h)*.17;soup.cx=T0.x+T0.w*.72;soup.cy=T0.y+T0.h*.74;soup.r=Math.min(T0.w,T0.h)*.15;
 const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
 function drawPiece(p){x.save();if(p.k==='meat'){rr(p.x,p.y,p.w,p.h,Math.min(14,p.w/3,p.h/3));const g=x.createLinearGradient(p.x,p.y,p.x,p.y+p.h);g.addColorStop(0,'#a85a32');g.addColorStop(1,'#6e3518');x.fillStyle=g;x.fill();x.lineWidth=2;x.strokeStyle='#4a230f';x.stroke();x.clip();x.strokeStyle='rgba(40,15,5,.55)';x.lineWidth=4;for(let i=-p.h;i<p.w;i+=22){x.beginPath();x.moveTo(p.x+i,p.y+p.h);x.lineTo(p.x+i+p.h,p.y);x.stroke()}}
  else{x.font=`${p.w*1.05}px serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(p.k==='veg'?'🥦':'🍞',p.x+p.w/2,p.y+p.h/2)}x.restore()}
 function draw(){x.clearRect(0,0,Wd,Hd);x.fillStyle='#f3efe6';x.fillRect(0,0,Wd,Hd);const t=tray;
  rr(t.x,t.y,t.w,t.h,22);x.fillStyle='#cfd6df';x.fill();x.lineWidth=4;x.strokeStyle='#2d2a32';x.stroke();
  rr(t.x+10,t.y+10,t.w*.5-14,t.h-20,16);x.fillStyle='#fff';x.fill();x.strokeStyle='#a9b3c0';x.lineWidth=2;x.stroke();
  // 밥
  x.beginPath();x.arc(rice.cx,rice.cy,rice.r+8,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle='#2d2a32';x.lineWidth=3;x.stroke();
  if(rice.amt>0){const r=rice.r*Math.sqrt(rice.amt);x.beginPath();x.arc(rice.cx,rice.cy,r,0,7);x.fillStyle='#fffdf6';x.fill();x.strokeStyle='#e7e0cc';x.stroke();x.fillStyle='#e9e3d0';for(let i=0;i<28*rice.amt;i++){const a=i*2.4,d=(i%7)/7*r*.85;x.beginPath();x.ellipse(rice.cx+Math.cos(a)*d,rice.cy+Math.sin(a)*d,3,1.6,a,0,7);x.fill()}}
  // 국
  x.beginPath();x.arc(soup.cx,soup.cy,soup.r+8,0,7);x.fillStyle='#b5543b';x.fill();x.stroke();
  if(soup.amt>0){x.beginPath();x.arc(soup.cx,soup.cy,soup.r*(.4+.6*soup.amt),0,7);x.fillStyle='#e8a443';x.fill();x.fillStyle='#5a8f3a';for(let i=0;i<5*soup.amt+1;i++){x.beginPath();x.arc(soup.cx+Math.cos(i*1.3)*soup.r*.4,soup.cy+Math.sin(i*1.3)*soup.r*.4,4,0,7);x.fill()}}
  pieces.forEach(drawPiece);
  lifts=lifts.filter(l=>l.t<1);lifts.forEach(l=>{l.t+=.035;x.save();x.globalAlpha=1-l.t;x.translate(0,-l.t*Hd*.4);if(l.p)drawPiece(l.p);else{x.font='34px serif';x.textAlign='center';x.fillText(l.e,l.x,l.y)}x.restore()});
  if(drag&&tool==='knife'){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=4;x.setLineDash([8,6]);x.beginPath();x.moveTo(drag.x0,drag.y0);x.lineTo(drag.x1,drag.y1);x.stroke();x.setLineDash([])}
  if(ptr){x.font='46px serif';x.textAlign='center';x.textBaseline='middle';x.fillText({knife:'🔪',fork:'🍴',spoon:'🥄'}[tool],ptr.x+16,ptr.y-16)}
  if(!pieces.length&&rice.amt<=0&&soup.amt<=0&&!lifts.length){cancelAnimationFrame(raf);snd.win();x.fillStyle='rgba(255,255,255,.85)';x.fillRect(0,0,Wd,Hd);x.fillStyle='#2d2a32';x.font='34px Jua, sans-serif';x.textAlign='center';x.fillText('잘 먹었습니다! 😋',Wd/2,Hd/2);setTimeout(()=>{closeLayer(el);onDone()},1400);return}
  raf=requestAnimationFrame(draw)}
 const pos=e=>{const r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 const hitP=q=>pieces.find(p=>q.x>=p.x&&q.x<=p.x+p.w&&q.y>=p.y&&q.y<=p.y+p.h);
 const inC=(q,o)=>Math.hypot(q.x-o.cx,q.y-o.cy)<o.r+8;
 c.addEventListener('pointermove',e=>{ptr=pos(e);if(drag){drag.x1=ptr.x;drag.y1=ptr.y}});
 c.addEventListener('pointerdown',e=>{const q=pos(e);ptr=q;c.setPointerCapture(e.pointerId);
  if(tool==='knife'){drag={x0:q.x,y0:q.y,x1:q.x,y1:q.y};return}
  if(tool==='fork'){if(inC(q,rice)||inC(q,soup)){snd.bad();msg('밥과 국은 숟가락으로 떠요 🥄');return}const p=hitP(q);if(!p)return;if(Math.max(p.w,p.h)>58){snd.bad();msg('너무 커요! 칼로 잘라서 작게 만들어요 🔪');return}pieces=pieces.filter(z=>z!==p);lifts.push({p,t:0});snd.tok();setTimeout(snd.yum,250);msg('냠냠! 맛있어요')}
  if(tool==='spoon'){if(inC(q,rice)&&rice.amt>0){rice.amt=Math.max(0,rice.amt-.25);lifts.push({e:'🥄',x:q.x,y:q.y,t:0});snd.yum();msg('밥을 한 숟가락 떠먹었어요')}else if(inC(q,soup)&&soup.amt>0){soup.amt=Math.max(0,soup.amt-.25);lifts.push({e:'🥄',x:q.x,y:q.y,t:0});snd.glug();msg('후루룩~ 국이 따뜻해요')}else if(hitP(q)){snd.bad();msg('고기·채소·빵은 포크로 찍어요 🍴')}}});
 c.addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;if(Math.hypot(d.x1-d.x0,d.y1-d.y0)<20)return;let cut=false;
  for(const p of [...pieces]){if(p.k!=='meat')continue;const ins=[];for(let i=0;i<=30;i++){const t=i/30,px=d.x0+(d.x1-d.x0)*t,py=d.y0+(d.y1-d.y0)*t;if(px>p.x&&px<p.x+p.w&&py>p.y&&py<p.y+p.h)ins.push([px,py])}
   if(ins.length<2)continue;const mx=ins.reduce((a,b)=>a+b[0],0)/ins.length,my=ins.reduce((a,b)=>a+b[1],0)/ins.length;pieces=pieces.filter(z=>z!==p);
   if(p.w>=p.h){const sx=clamp(mx,p.x+p.w*.25,p.x+p.w*.75);pieces.push({...p,w:sx-p.x-3},{...p,x:sx+3,w:p.x+p.w-sx-3})}else{const sy=clamp(my,p.y+p.h*.25,p.y+p.h*.75);pieces.push({...p,h:sy-p.y-3},{...p,y:sy+3,h:p.y+p.h-sy-3})}cut=true}
  if(cut){snd.slice();msg('쓱싹! 잘랐어요. 작아지면 포크로 찍어 먹어요')}});
 el._cleanup=()=>cancelAnimationFrame(raf);draw()}
