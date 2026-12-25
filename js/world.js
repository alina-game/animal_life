/* ===== world: 방향키로 걷는 2D 무대 ===== */
const W={def:null,px:150,py:.3,dir:1,cam:0,zoom:1,objs:[],near:null,raf:0,last:0,paused:false,swim:false,boost:1,pl:null,world:null,gb:0,band:0,stepT:0};
const IN={l:0,r:0,u:0,d:0};

function playerArt(){if(MODE.life&&S.life){return S.life.pov==='owner'?humanSVG():animalSVG(S.life.kind,{closed:S.life.age===0&&S.life.day<2})}return animalSVG(S.char)}
function playerSize(){if(MODE.life&&S.life&&S.life.pov==='pet')return[70,90,110,130][Math.min(3,S.life.age)];return 130}
function actorHTML(art,sz){return`<div class="actor" style="--sz:${sz}px"><div class="body">${art}</div><span class="slot head"></span><span class="slot eyes"></span><span class="mask" hidden></span><span class="slot neck"></span><span class="slot body"></span><span class="slot hand"></span></div>`}
const yb=y=>`calc(var(--gb) + var(--band)*${y})`;
const zi=y=>Math.round(100-y*80);
function objHTML(o,i){const st=`left:${o.x}px;bottom:${yb(o.y||0)};font-size:${o.s||60}px;z-index:${o.z||zi(o.y||0)}`;
 return`<div class="ob ${o.cls||''} ${o.gone?'gone':''}" id="o${i}" style="${st}">${o.html||o.e||''}${o.label?`<span class="olab">${esc(o.label)}</span>`:''}</div>`}
function npcHTML(k,w=90,tag=''){return`<div class="npc" style="width:${w}px">${k==='human'?humanSVG():animalSVG(k)}${tag?`<span class="tagE">${tag}</span>`:''}</div>`}

function seasonDeco(th){const s=th||season();let h='';const f=(e,n)=>{for(let i=0;i<n;i++)h+=`<span class="fall" style="left:${rnd(0,100)}%;font-size:${rnd(14,26)}px;animation-duration:${rnd(7,13)}s;animation-delay:-${rnd(0,12)}s">${e}</span>`};
 if(s==='spring')f('🌸',10);if(s==='autumn')f(pickR(['🍁','🍂']),10);if(s==='winter')f('❄️',14);
 h+=`<span class="cloud" style="top:5%;animation-delay:-10s">☁️</span><span class="cloud" style="top:16%;animation-delay:-32s;font-size:46px">☁️</span>`;
 if(s==='summer')h+=`<span style="position:absolute;right:6%;top:4%;font-size:60px">☀️</span>`;return h}

function enterWorld(def,opt={}){stopWorld();clearTimers();closeKB();
 stage.querySelectorAll('.layer,.ride').forEach(e=>e.remove());
 W.def=def;W.objs=def.objs.map(o=>({...o}));W.px=opt.x??def.start??140;W.py=opt.y??.3;W.swim=false;W.boost=1;W.paused=false;W.near=null;onA=null;
 stage.className='bg-'+def.bg+' season-'+(def.theme||season());
 stage.innerHTML=`<div class="sky">${def.indoor?'':seasonDeco(def.theme)}${def.sky||''}</div><div id="world" style="width:${def.w}px"><div class="far">${def.far||''}</div><div class="ground"></div>${def.sea?`<div class="sea" id="sea"></div>`:''}${W.objs.map(objHTML).join('')}<div class="prompt" id="prompt" hidden></div><div class="pl" id="pl">${actorHTML(playerArt(),playerSize())}</div></div>${def.hud||''}`;
 W.world=$('#world');W.pl=$('#pl');W.objs.forEach((o,i)=>o.el=$('#o'+i));
 $('#placeName').textContent=def.name;updateSeasonBadge();
 measure();applyWorn();layout();setA(null);
 W.last=performance.now();W.raf=requestAnimationFrame(tick);
 if(MODE.life)lifeHud();
 def.onEnter&&def.onEnter();}
function stopWorld(){cancelAnimationFrame(W.raf);W.raf=0}
function measure(){const H=stage.clientHeight;W.gb=H*.03;W.band=H*.33;if(!W.world)return;W.world.style.setProperty('--gb',W.gb+'px');W.world.style.setProperty('--band',W.band+'px');
 const sea=$('#sea');if(sea&&W.def.sea){const b=W.gb+W.band*.78;sea.style.left=W.def.sea[0]+'px';sea.style.width=(W.def.sea[1]-W.def.sea[0])+'px';sea.style.bottom=b+'px';sea.style.height=(H*.52-b)+'px'}}
addEventListener('resize',()=>{measure();layout()});
function addWorldProp(e,x,y,s){const o={e,x,y,s};W.objs.push(o);const i=W.objs.length-1;W.world.insertAdjacentHTML('beforeend',objHTML(o,i));o.el=$('#o'+i)}
function moveObj(o){if(!o.el)return;o.el.style.left=o.x+'px';o.el.style.bottom=yb(o.y||0);o.el.style.zIndex=zi(o.y||0)}

function tick(t){const dt=Math.min(.05,(t-W.last)/1000);W.last=t;const d=W.def;
 if(!W.paused&&d){
  const mx=IN.r-IN.l,my=IN.u-IN.d,sp=(W.swim?150:230)*W.boost;
  W.px=clamp(W.px+mx*sp*dt,30,d.w-30);W.py=clamp(W.py+my*.95*dt,0,d.maxY??(d.sea?1:.85));
  if(mx)W.dir=mx;const walking=!!(mx||my);W.pl.classList.toggle('walk',walking&&!W.swim);
  if(walking){W.stepT+=dt;if(W.stepT>.33){W.stepT=0;if(!W.swim)snd.step()}}
  if(d.sea){const inSea=W.py>.8&&W.px>d.sea[0]+20&&W.px<d.sea[1]-20;if(inSea!==W.swim){W.swim=inSea;W.pl.classList.toggle('swim',inSea);if(inSea){snd.splash();say(worn.body==='🛟'?'튜브 타고 둥둥~':'첨벙첨벙! 수영 중이에요 🏊');d.onSwim&&d.onSwim()}else say('물 밖으로 나왔어요. 시원했다!')}}
  let best=null,bd=1;
  for(const o of W.objs){if(o.gone)continue;const dx=Math.abs(o.x-W.px),dy=Math.abs((o.y||0)-W.py);
   if(o.touch&&dx<(o.r||38)&&dy<(o.ry||.16))o.touch(o);
   if(o.act){const dd=dx/(o.reach||95)+dy/.45;if(dd<bd){bd=dd;best=o}}}
  if(best!==W.near){W.near=best;const pr=$('#prompt');if(best){pr.hidden=false;pr.textContent='A: '+(best.verb||'이야기하기');pr.style.left=best.x+'px';pr.style.bottom=`calc(var(--gb) + var(--band)*${best.y||0} + ${best.ph||((best.s||60)*1.35)}px)`;aLabelWorld=best.verb||'이야기'}else{pr.hidden=true;aLabelWorld='행동'}if(!onA)setA(null)}
  d.onUpdate&&d.onUpdate(dt);
  layout()}
 W.raf=requestAnimationFrame(tick)}
function layout(){if(!W.world||!W.def)return;const sw=stage.clientWidth,z=W.zoom,vw=sw/z;
 W.cam=clamp(W.px-vw/2,0,Math.max(0,W.def.w-vw));W.world.style.transform=`scale(${z}) translateX(${-W.cam}px)`;
 const sc=1-W.py*.28;W.pl.style.left=W.px+'px';W.pl.style.bottom=yb(W.py);W.pl.style.transform=`translateX(-50%) scale(${sc})`;W.pl.style.zIndex=zi(W.py)+1;W.pl.classList.toggle('flip',W.dir<0)}
function pressA(){if(panelOpen()||!kbEl.hidden)return;ac();if(onA){onA();return}if(W.paused)return;if(W.near){snd.click();W.near.act(W.near)}else{snd.click();say(pickR(['룰루~ 🎵','어디로 가볼까?','오늘도 신나는 하루!']),1500)}}
G.cam=()=>{W.zoom=W.zoom===1?1.55:1;$('#camBtn').textContent=W.zoom===1?'📷 멀리 보기':'📷 가까이 보기';if(typeof JUMP!=='undefined'&&JUMP.on)JUMP.zoom=W.zoom;layout();toast(W.zoom===1?'멀리 보기 (전체가 보여요)':'가까이 보기 (내 캐릭터 시점)')};

/* ---------- 조작키 ---------- */
$$('.dpad button').forEach(b=>{const d=b.dataset.d;const on=e=>{e.preventDefault();ac();IN[d]=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}};const off=()=>{IN[d]=0;b.classList.remove('on')};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off);b.addEventListener('contextmenu',e=>e.preventDefault())});
const aBtn=$('#aBtn');aBtn.addEventListener('pointerdown',e=>{e.preventDefault();aBtn.classList.add('on');IN.a=1;pressA()});
['pointerup','pointercancel','pointerleave'].forEach(ev=>aBtn.addEventListener(ev,()=>{aBtn.classList.remove('on');IN.a=0}));
const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d',A:'l',D:'r',W:'u',S:'d'};
addEventListener('keydown',e=>{if(!kbEl.hidden||e.target.tagName==='INPUT')return;if(e.key==='Escape'&&panelOpen()){closePanel();return}
 if(KM[e.key]){IN[KM[e.key]]=1;e.preventDefault()}if((e.key===' '||e.key==='Enter'||e.key==='z'||e.key==='j')&&!e.repeat){if(panelOpen())return;e.preventDefault();IN.a=1;pressA()}});
addEventListener('keyup',e=>{if(KM[e.key])IN[KM[e.key]]=0;if(e.key===' '||e.key==='Enter'||e.key==='z'||e.key==='j')IN.a=0});
addEventListener('blur',()=>{IN.l=IN.r=IN.u=IN.d=IN.a=0});

/* ---------- 우리 동네 (밖) ---------- */
function shopHTML(e,c,w){return`<div class="shopf" style="--c:${c}${w?";--w:"+w:""}"><div class="roof"></div><div class="wall"><span class="se">${e}</span><span class="win2"></span><span class="door"></span></div></div>`}
function townDef(){const s=season(),ev=todayEvent();const o=[];
 o.push({x:150,y:.75,html:shopHTML('🏠','#ff6b6b','#ffe9d6'),ph:175,label:'우리 집',verb:'집에 들어가기',act:()=>enterWorld(homeDef(),{x:120})});
 o.push({x:430,y:.55,e:'🧑‍🍳',s:76,label:'🔥 유행 만들기 공방',verb:'만들기',act:makeMenu});
 if(ev)o.push({x:700,y:.4,html:npcHTML(ev.n==='생일'?'human':pickR(['bear','rabbit','dog','cat']),86,ev.e),label:ev.n+' 이벤트',verb:'이벤트 참여',act:()=>eventTalk(ev)});
 if(s==='winter'&&(ev&&/크리스마스/.test(ev.n)))o.push({x:820,y:.85,e:'🎄',s:150});
 const B=[['☕','카페',1000],['🥐','빵집',1300],['🛒','마트',1600],['🏫','학교',1900],['📚','도서관',2200],['🦁','동물원',2500],['🎡','놀이공원',2850],['✈️','공항',3200]];
 const CL={카페:'#b5651d',빵집:'#ff9f43',마트:'#2ec27e',학교:'#3a86ff',도서관:'#8b5cf6',동물원:'#7bb661',놀이공원:'#ff6b9e',공항:'#5cc8ff'};
 B.forEach(([e,n,x])=>o.push({x,y:.8,html:shopHTML(e,CL[n]),ph:175,label:n,verb:n+' 들어가기',act:()=>go(n)}));
 o.push({x:2000,y:.1,html:npcHTML(pickR(['dog','cat']),80,'📋'),label:'알바 모집원',verb:'이야기하기',act:o2=>recruiterTalk(o2,TOWNJOB)});
 const SE={spring:['🌸','벚꽃길 (봄 이벤트)'],summer:['🏖️','여름 바다 (여름 이벤트)'],autumn:['🍁','단풍길 (가을 이벤트)'],winter:['⛄','눈사람 만들기 대회 (겨울 이벤트)']}[s];
 o.push({x:3550,y:.75,e:SE[0],s:120,label:SE[1],verb:'이벤트 가기',act:()=>seasonEvent(s)});
 if(S.winter.won)o.push({x:3800,y:.5,e:'🌀',s:90,label:'겨울 점프맵 20개',verb:'점프맵 고르기',act:winterMaps});
 if(S.autumn.lv>5)o.push({x:3950,y:.2,e:'🍂',s:80,label:'가을 점프맵',verb:'점프맵 하기',act:autumnJump});
 for(let x=300;x<4000;x+=rnd(260,420))o.push({x,y:.95,e:s==='winter'?pickR(['🌲','⛄']):s==='autumn'?'🍁':s==='spring'?'🌸':'🌳',s:rnd(50,80),z:2});
 return{id:'town',name:'우리 동네',bg:'town',w:4100,objs:o,start:300}}
function goTown(x){enterWorld(townDef(),{x:x||300})}
const TOWNJOB=[{t:'clean',n:'동네 청소 도우미',d:'거리의 쓰레기를 톡톡 눌러 치워요.'},{t:'sort',n:'분리수거 도우미',d:'쓰레기를 맞는 통에 넣어요.',set:'recycle'}];

/* ---------- 우리 집 (안) ---------- */
function homeDef(){const o=[];
 o.push({x:60,y:.5,e:'🚪',s:90,label:'밖으로',verb:'밖으로 나가기',act:()=>goTown(170)});
 if(MODE.life){o.push(...lifeStations())}
 else{o.push({x:330,y:.8,e:'🛏️',s:100,label:'침대',verb:'쉬기',act:()=>{fx(['💤','😴'],6);say('푹 쉬었어요. 쿨쿨…')}});
  o.push({x:560,y:.7,e:'🖼️',s:70,label:'사진 앨범',verb:'앨범 보기',act:bagPanel});
  o.push({x:780,y:.85,e:'📺',s:80,label:'TV',verb:'TV 보기',act:()=>{fx(['📺','⭐'],4);say(pickR(['오늘 날씨는 맑음! ☀️','만화 영화가 재밌어요!','요리 프로그램을 봤어요 🍳']))}})}
 decoObjs().forEach(d=>o.push(d));
 return{id:'home',name:MODE.life?'우리 집 (라이프모드)':'우리 집',bg:'home',w:1300,objs:o,indoor:true,start:140,maxY:.9,onUpdate:MODE.life?lifeUpdate:null}}
function decoObjs(){const o=[];let x=1000;
 if(S.deco.includes('sakura'))o.push({x:x,y:.9,html:sakuraTree(150),label:'벚꽃나무 장식',verb:'구경하기',act:()=>{fx('🌸',10);say('벚꽃나무 장식이 예뻐요!')}}),x+=180;
 if(S.keycaps.length)o.push({x:x,y:.6,e:'⌨️',s:56,label:'벚꽃 키캡 키보드',verb:'눌러보기',act:()=>useItem(item('벚꽃 키캡'))}),x+=120;
 if(S.summer.won)o.push({x:x-280,y:.95,e:'🌺',s:60,label:'여름 코스튬',verb:'입어보기',act:()=>useItem(item('여름 코스튬'))});
 return o}
function sakuraTree(w){return`<svg viewBox="0 0 120 140" width="${w}" height="${w*140/120}" aria-hidden="true"><path d="M56 140 L58 80 Q50 60 34 52 M58 86 Q70 64 88 58" stroke="#7a4a2a" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="#ffb7d0" stroke="#e68aab" stroke-width="2"><circle cx="34" cy="48" r="26"/><circle cx="86" cy="50" r="26"/><circle cx="60" cy="34" r="30"/><circle cx="60" cy="62" r="22"/></g><g fill="#fff">${[[40,40],[70,24],[90,50],[56,60],[30,56]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g></svg>`}

/* ---------- 알바 모집원 ---------- */
function recruiterTalk(o,jobs){const j=jobs[o.ji=(o.ji??rnd(0,jobs.length-1))%jobs.length];
 talk(o.html||'💼','알바 모집원',`안녕! 여기서 <b>${esc(j.n)}</b> 알바 해 볼래?<br>${esc(j.d)}<br>열심히 하면 코인을 줄게!`,[
  ['수락할게요 👍',()=>startJob(j)],['다른 알바는요?',()=>{o.ji++;recruiterTalk(o,jobs)},'b'],['거절할게요',()=>{say('다음에 또 올게요!');o.ji++}]])}

/* ---------- 이벤트 (특별한 날) ---------- */
function eventTalk(ev){if(S.claimed[ev.key]){talk('🎁',ev.n,`${ev.m}<br>오늘 선물은 이미 받았어요. 즐거운 ${ev.n} 보내요!`,[['고마워요']]);return}
 talk(ev.e,ev.n+' 이벤트',`${ev.m}<br>특별한 날 선물을 줄게요: <b>${esc(ev.item)}</b> + 🪙${ev.coins}`,[['선물 받기 🎁',()=>{S.claimed[ev.key]=1;addBag(ev.item);earn(ev.coins);coinRain(16);snd.win();fx([ev.e,'🎉','✨'],10);say(`${eul(ev.item)} 받았어요! 🎒 가방에서 써 봐요`);if(MODE.life&&S.life){S.life.partyDone=true;markDirty()}},'y']])}
