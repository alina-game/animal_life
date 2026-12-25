/* ===== games: 모험에서 동물 친구들과 하는 미니게임 ===== */
const GAMES={rps:'가위바위보 (3판 2선승)',memory:'짝 맞추기',whack:'두더지 잡기',catch:'과일 받기',ttt:'틱택토',race:'달리기 시합',simon:'따라 하기',odd:'다른 그림 찾기'};
function playGame(type,lv,foe,cb){const el=openLayer('',{});let over=false;
 const done=win=>{if(over)return;over=true;clearTimers();later(()=>{},0);
  el.innerHTML=lhead((win?'🏆 승리!':'😢 아쉬워요')+' — '+GAMES[type])+`<div class="lbody"><div class="big zoomin">${win?'🏆':'💪'}</div><h2 style="font-weight:400">${win?`${foe.n}에게 이겼어요!`:`${foe.n}가 이겼어요. 다시 도전해요!`}</h2><div class="row"><button class="btn y" data-a="ok">${win?'다음으로 ▶':'확인'}</button></div></div>`;
  (win?snd.win:snd.bad)();el._acts={ok(){closeLayer(el);cb(win)}};setA(()=>el._acts.ok(),'확인')};
 const head=(extra='')=>lhead(`${foe.e} ${foe.n}와 ${GAMES[type]}`,extra+`<button class="btn sm" data-a="giveup">포기</button>`);
 el._acts.giveup=()=>{closeLayer(el);clearTimers();cb(false)};
 const G2={
 rps(){let me=0,you=0;const H=['✊','✌️','🖐️'],N=['바위','가위','보'];
  const draw=(msg='')=>{el.innerHTML=head(`<span>나 ${me} : ${you} ${foe.n}</span>`)+`<div class="lbody"><div class="big">${foe.e}</div><p style="font-size:20px">${msg||'무엇을 낼까요?'}</p><div class="row">${H.map((h,i)=>`<button class="btn y" style="font-size:40px;min-width:90px" data-a="h" data-v="${i}">${h}<br><small style="font-size:14px">${N[i]}</small></button>`).join('')}</div></div>`;Object.assign(el._acts,{h})};
  function h(v){v=+v;let f=rnd(0,2);const r=(v-f+3)%3;// 0 비김,  (바위0>가위1>보2>바위)
   const win=(v===0&&f===1)||(v===1&&f===2)||(v===2&&f===0);if(v===f){snd.click();draw(`${H[v]} vs ${H[f]} 비겼어요! 한 번 더`)}else if(win){me++;snd.good();draw(`${H[v]} vs ${H[f]} 내가 이겼다!`)}else{you++;snd.bad();draw(`${H[v]} vs ${H[f]} ${foe.n}가 이겼어요`)}
   if(me>=2)later(()=>done(true),700);if(you>=2)later(()=>done(false),700)}
  draw()},
 memory(){const pairs=Math.min(8,4+lv),pool=shuffle(['🍎','🍌','🍇','🍓','🍒','🥝','🍑','🍍','🥥','🍉']).slice(0,pairs);const cards=shuffle([...pool,...pool]).map(e=>({e,open:false,gone:false}));let first=null,lock=false,moves=0,maxM=pairs*3+2;const cols=pairs>6?4:4;
  const draw=()=>{el.innerHTML=head(`<span>남은 기회 ${maxM-moves}</span>`)+`<div class="lbody"><p>같은 그림 두 장을 찾아요!</p><div class="mgrid" style="grid-template-columns:repeat(${cols},1fr)">${cards.map((c,i)=>`<button class="mcard ${c.open?'open':''} ${c.gone?'gone':''}" data-a="c" data-v="${i}">${c.open?c.e:'?'}</button>`).join('')}</div></div>`;Object.assign(el._acts,{c})};
  function c(i){i=+i;const k=cards[i];if(lock||k.open||k.gone)return;k.open=true;snd.click();if(first===null){first=i;draw();return}
   moves++;const a=cards[first];draw();if(a.e===k.e){snd.good();later(()=>{a.gone=k.gone=true;first=null;draw();if(cards.every(x=>x.gone))done(true)},400)}else{lock=true;later(()=>{a.open=k.open=false;first=null;lock=false;draw();if(moves>=maxM)done(false)},700)}}
  draw()},
 whack(){let hit=0,need=8+lv*2,t=20;const holes=Array(9).fill(0);
  const draw=()=>{el.innerHTML=head(`<span>잡은 수 ${hit}/${need}</span><span>⏱ ${t}</span>`)+`<div class="lbody"><p>두더지가 나오면 톡! 눌러요</p><div class="mgrid" style="grid-template-columns:repeat(3,1fr);width:min(330px,100%)">${holes.map((h,i)=>`<button class="hole" data-a="w" data-v="${i}">${h?'🐹':''}</button>`).join('')}</div></div>`;Object.assign(el._acts,{w})};
  function w(i){if(holes[i]){holes[i]=0;hit++;snd.bonk(.5);draw();if(hit>=need)done(true)}}
  every(()=>{holes.fill(0);const n=rnd(1,2);for(let k=0;k<n;k++)holes[rnd(0,8)]=1;draw()},Math.max(520,900-lv*70));every(()=>{t--;if(t<=0)done(hit>=need)},1000);draw()},
 catch(){const c=document.createElement('canvas');el.innerHTML=head(`<span id="cs">받은 수 0</span>`)+`<div class="lbody fill"></div>`;el.querySelector('.lbody').appendChild(c);const x=c.getContext('2d');let bx=.5,got=0,need=10+lv*2,miss=0,items=[],last=performance.now(),spawnT=0,raf;
  const fit=()=>{c.width=c.clientWidth*devicePixelRatio;c.height=c.clientHeight*devicePixelRatio};fit();
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();bx=(e.clientX-r.left)/r.width});c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect();bx=(e.clientX-r.left)/r.width});
  const loop=t=>{if(over||!el.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;const Wd=c.width,Hd=c.height,s=devicePixelRatio;
   bx=clamp(bx+(IN.r-IN.l)*dt*.9,.05,.95);spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.45,1-lv*.08);items.push({x:Math.random()*.9+.05,y:-.05,e:Math.random()<.18?'💣':pickR(['🍎','🍊','🍇','🍓','🍑']),v:.25+lv*.03+Math.random()*.15})}
   x.clearRect(0,0,Wd,Hd);x.fillStyle='#bfeaff';x.fillRect(0,0,Wd,Hd);x.font=`${40*s}px serif`;x.textAlign='center';
   for(const it of items){it.y+=it.v*dt;x.fillText(it.e,it.x*Wd,it.y*Hd);if(it.y>.86&&it.y<.95&&Math.abs(it.x-bx)<.09&&!it.done){it.done=true;if(it.e==='💣'){miss+=2;snd.bad()}else{got++;snd.pop()}}else if(it.y>1.02&&!it.done){it.done=true;if(it.e!=='💣')miss++}}
   items=items.filter(i=>!i.done&&i.y<1.05);x.font=`${54*s}px serif`;x.fillText('🧺',bx*Wd,.95*Hd);const cs=$('#cs');if(cs)cs.textContent=`받은 수 ${got}/${need} · 놓친 수 ${miss}/6`;
   if(got>=need)return done(true);if(miss>=6)return done(false);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);setA(null,'←→ 이동')},
 ttt(){const b=Array(9).fill('');const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];const win=p=>L.some(l=>l.every(i=>b[i]===p));
  const draw=(m='')=>{el.innerHTML=head()+`<div class="lbody"><p>나는 ⭕, ${foe.n}는 ❌. 한 줄을 먼저 만들면 승리! ${m}</p><div class="ttt">${b.map((v,i)=>`<button data-a="p" data-v="${i}">${v}</button>`).join('')}</div></div>`;Object.assign(el._acts,{p})};
  function ai(){const free=b.map((v,i)=>v?-1:i).filter(i=>i>=0);const smart=Math.random()<.35+lv*.08;
   if(smart){for(const p of['❌','⭕'])for(const i of free){b[i]=p;const w=win(p);b[i]='';if(w)return i}if(!b[4])return 4}return pickR(free)}
  function p(i){i=+i;if(b[i])return;b[i]='⭕';snd.click();if(win('⭕')){draw();return later(()=>done(true),500)}if(b.every(Boolean)){draw('비겼어요! 다시 해요');later(()=>{b.fill('');draw()},900);return}
   b[ai()]='❌';if(win('❌')){draw();return later(()=>done(false),500)}if(b.every(Boolean)){draw('비겼어요! 다시 해요');later(()=>{b.fill('');draw()},900);return}draw()}
  draw()},
 race(){let me=0,you=0;const sp=.9+lv*.22;
  el.innerHTML=head()+`<div class="lbody"><p>A 버튼(또는 아래 버튼)을 빠르게 연타해서 먼저 도착해요!</p><div class="track"><div class="lane"><span class="runner" id="r1">${mini(S.char)}</span></div><div class="lane"><span class="runner" id="r2" style="font-size:40px">${foe.e}</span></div></div><button class="btn y" style="font-size:24px;min-width:200px" data-a="tap">달려! 🏃</button></div>`;
  const r1=$('#r1'),r2=$('#r2');r1.querySelector('.mini').style.width='44px';
  const tap=()=>{if(over)return;me+=2.2;snd.step();upd()};const upd=()=>{r1.style.left=(6+me*.86)+'%';r2.style.left=(6+you*.86)+'%';if(me>=100)done(true);else if(you>=100)done(false)};
  el._acts.tap=tap;setA(tap,'연타!');later(()=>every(()=>{you+=sp*(0.8+Math.random()*.5);upd()},100),600);upd()},
 simon(){const C=[['#ff6b6b','🍎'],['#ffd23f','🍋'],['#5cc8ff','💧'],['#7bdc8a','🍀']];const len=3+lv;let seq=[],pos=0,busy=true;
  el.innerHTML=head()+`<div class="lbody"><p id="sm">${foe.n}가 보여주는 순서를 잘 봐요!</p><div class="simon">${C.map((c,i)=>`<button data-a="s" data-v="${i}" style="background:${c[0]}">${c[1]}</button>`).join('')}</div></div>`;
  const bt=[...el.querySelectorAll('.simon button')];const lit=i=>{bt[i].classList.add('lit');tone(300+i*120,.25,'triangle',.2);setTimeout(()=>bt[i].classList.remove('lit'),350)};
  const show=()=>{busy=true;$('#sm').textContent=`${foe.n}의 순서를 봐요… (${seq.length}개)`;seq.forEach((v,k)=>later(()=>lit(v),600+k*550));later(()=>{busy=false;pos=0;$('#sm').textContent='이제 같은 순서로 눌러요!'},600+seq.length*550)};
  el._acts.s=v=>{if(busy)return;v=+v;lit(v);if(v!==seq[pos])return done(false);pos++;if(pos>=seq.length){if(seq.length>=len)return later(()=>done(true),400);seq.push(rnd(0,3));later(show,500)}};
  seq=[rnd(0,3),rnd(0,3)];show()},
 odd(){let round=0,need=3;const P=[['🐶','🐕'],['🍎','🍅'],['🌞','🌝'],['🐱','🐈'],['⭐','🌟'],['🍩','🍪'],['🐻','🐨'],['🌸','🌺']];
  const next=()=>{if(round>=need)return done(true);const [a,b]=pickR(P),n=16+lv*4,odd=rnd(0,n-1),cols=n>20?6:4;
   el.innerHTML=head(`<span>${round+1}/${need}</span><span id="ot">⏱ 10</span>`)+`<div class="lbody"><p>하나만 다른 그림을 찾아요!</p><div class="oddgrid" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({length:n},(_,i)=>`<button data-a="o" data-v="${i===odd?1:0}">${i===odd?b:a}</button>`).join('')}</div></div>`;
   let t=10;clearTimers();every(()=>{t--;const o=$('#ot');if(o)o.textContent='⏱ '+t;if(t<=0)done(false)},1000);
   el._acts.o=v=>{if(v==='1'){snd.good();round++;next()}else snd.bad()}};next()}
 };
 G2[type]()}
