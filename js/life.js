/* ===== life: 라이프모드 — 태어날 때부터 다 자랄 때까지 (펫 시점 / 주인 시점 랜덤) ===== */
const AGE_N=['갓 태어난 아기','아기','어린이','다 자란 어른'];
let lifeIv=0;
G.life=()=>{if(!S.char)return;MODE.life?askExitLife():startLife()};
function setLifeBtn(){const b=$('#lifeBtn');b.classList.toggle('on',MODE.life);b.textContent=MODE.life?'🌱 라이프모드 끄기':'🌱 라이프모드'}
function startLife(){if(MODE.adv){toast('모험 중에는 라이프모드를 켤 수 없어요');return}MODE.life=true;setLifeBtn();worn={};
 if(savedLife){S.life=clone(savedLife);dirty=false;$('#dirtyDot').hidden=true;enterWorld(homeDef(),{x:200});toast(`🌱 ${S.life.name||'우리 아기'}와 지난번 저장한 곳부터 이어서 해요!`)}
 else newLife();
 clearInterval(lifeIv);lifeIv=setInterval(lifeDecay,4000)}
function newLife(){const pov=Math.random()<.5?'pet':'owner';S.life={pov,kind:S.char,name:'',day:1,month:new Date().getMonth()+1,age:0,st:{hunger:60,joy:70,clean:80,energy:70},partyDone:false};markDirty();
 enterWorld(homeDef(),{x:200});snd.cry();
 const el=openLayer(lhead('🌱 라이프모드 — 새로운 생이 시작돼요!')+`<div class="lbody"><div class="birth"><div class="blanket"></div>${mini(S.char,{closed:true})}</div><h2 style="font-weight:400;margin:4px 0">응애~! ${KINDS[S.char]}가 태어났어요!</h2><p style="font-size:19px">이번 생은 랜덤으로 <b>${pov==='pet'?'🐾 펫 시점':'🧒 주인 시점'}</b>이에요.<br>${pov==='pet'?'내가 아기 동물이 되어, 주인과 함께 자라요.':'내가 주인이 되어, 아기 동물을 돌보며 함께 자라요.'}<br>3일이 지날 때마다 한 살씩 먹고, 다 자랄 때까지 함께해요.</p><button class="btn y" data-a="nm">이름 지어 주기 ✏️</button></div>`,{nm(){openKB('아기 이름을 지어 주세요',['몽이','콩이','보리','두부','쿠키','하루','별이','솜이'],v=>{S.life.name=v.slice(0,8);markDirty();closeLayer(el);enterWorld(homeDef(),{x:200});snd.win();say(S.life.pov==='pet'?`나는 ${S.life.name}! 잘 부탁해요 🐾`:`${S.life.name}야, 우리 함께 잘 자라자!`,3500);toast('💾 아래 저장 버튼을 누르면 다음에 이어서 할 수 있어요')})}});
 el.querySelector('.birth .mini').style.width='110px'}
function askExitLife(){if(!dirty){exitLife();return}panel(`<h2>라이프모드를 끝낼까요?</h2><p>저장하지 않은 내용이 있어요. 저장하면 다음에 라이프모드를 다시 눌렀을 때 그대로 이어서 해요.</p><div class="prow"><button class="btn" data-a="pclose">계속하기</button><button class="btn c" data-a="no">저장 안 하고 끝내기</button><button class="btn y" data-a="yes">💾 저장하고 끝내기</button></div>`,{yes(){closePanel();saveAll();exitLife()},no(){closePanel();exitLife()}})}
function exitLife(){MODE.life=false;S.life=null;clearInterval(lifeIv);setLifeBtn();dirty=false;$('#dirtyDot').hidden=true;worn={};goTown(170);toast('라이프모드를 끝냈어요. 언제든 다시 눌러 이어서 해요!')}

function lifeStat(k,v){if(!S.life)return;S.life.st[k]=clamp(S.life.st[k]+v,0,100);markDirty();lifeHud()}
function lifeDecay(){if(!MODE.life||!S.life||W.paused)return;const s=S.life.st;s.hunger=clamp(s.hunger-1.2,0,100);s.joy=clamp(s.joy-.8,0,100);s.clean=clamp(s.clean-.5,0,100);s.energy=clamp(s.energy-.6,0,100);markDirty();lifeHud();
 const low=Object.entries(s).find(([k,v])=>v<22);if(low&&Math.random()<.35){const nm=S.life.name||'아기',m={hunger:'배고파요… 밥 주세요 🍖',joy:'심심해요… 놀아 주세요 🧸',clean:'몸이 꼬질꼬질해요 🛁',energy:'졸려요… 💤'}[low[0]];S.life.pov==='pet'?say(m):toast(`${nm}: "${m}"`)}}
function lifeHud(){if(!MODE.life||!S.life)return;const l=S.life,s=l.st,se=SEASON[seasonOf(l.month)];let h=stage.querySelector('.hudbox.life');if(!h){h=document.createElement('div');h.className='hudbox life';stage.appendChild(h)}
 const bar=(n,v)=>`<span>${n}</span><span class="meter ${v<25?'low':''}"><i style="width:${v}%"></i></span>`;
 h.innerHTML=`<b>${esc(l.name||'이름 없음')}</b> · ${l.pov==='pet'?'🐾 펫 시점':'🧒 주인 시점'}<br>📅 ${l.day}일째 · ${l.month}월 ${se.e}${se.n} · 🎂 ${l.age}살 (${AGE_N[Math.min(3,l.age)]})<div class="bars">${bar('🍖 배부름',s.hunger)}${bar('😊 기분',s.joy)}${bar('🛁 깨끗함',s.clean)}${bar('⚡ 기운',s.energy)}</div>`;
 updateSeasonBadge();ensureCompanion()}
function compHTML(){const l=S.life;return l.pov==='pet'?npcHTML('human',96):`<div class="npc" style="width:${[56,74,92,110][Math.min(3,l.age)]}px">${animalSVG(l.kind,{closed:l.age===0&&l.day<2})}</div>`}
function ensureCompanion(){if(!W.def||W.objs.some(o=>o.comp))return;const l=S.life;const o={comp:true,x:W.px-90,y:W.py,html:compHTML(),label:l.pov==='pet'?'주인':(l.name||'아기'),verb:l.pov==='pet'?'애교 부리기':'쓰다듬기',act:()=>{snd.good();lifeStat('joy',15);fx(['💗','💕'],7,o.el);say(l.pov==='pet'?'주인이 쓰담쓰담 해 줬어요! 기분 최고 💗':`${l.name||'아기'}가 좋아서 꼬리를 흔들어요 💗`)}};
 W.objs.push(o);const i=W.objs.length-1;W.world.insertAdjacentHTML('beforeend',objHTML(o,i));o.el=$('#o'+i);
 const prev=W.def.onUpdate;W.def.onUpdate=dt=>{prev&&prev(dt);const tx=W.px-85*W.dir;o.x+=(tx-o.x)*Math.min(1,dt*3);o.y+=((W.py+.05)-o.y)*Math.min(1,dt*3);o.y=clamp(o.y,0,1);moveObj(o)}}
function lifeUpdate(){}
function lifeStations(){const pet=S.life.pov==='pet',nm=S.life.name||'아기';return[
 {x:240,y:.85,e:'🛏️',s:100,label:'침대',verb:'잠자기 (다음 날)',act:nextDay},
 {x:440,y:.5,e:'🥣',s:64,label:'밥그릇',verb:pet?'밥 먹기':'밥 주기',act:()=>{eat('🍖');lifeStat('hunger',30);say(pet?'냠냠! 주인이 준 밥이 제일 맛있어요':`${nm}가 밥을 냠냠 먹어요`)}},
 {x:640,y:.7,e:'🧸',s:70,label:'장난감 상자',verb:pet?'공놀이':'놀아 주기',act:()=>{useItem(item('공'));lifeStat('joy',25);lifeStat('energy',-10);say(pet?'공 잡았다! 멍멍 야옹~ 신나요':`${nm}와 공놀이! 너무 신나 해요`)}},
 {x:840,y:.85,e:'🛁',s:90,label:'욕조',verb:pet?'목욕하기':'씻겨 주기',act:()=>{fx(['🫧','🫧','✨'],10);snd.splash();lifeStat('clean',100);say(pet?'부르르~ 물 털기! 깨끗해졌어요':`${nm}가 뽀송뽀송해졌어요`)}}]}
function nextDay(){const l=S.life;if(l.st.energy>85&&l.day>1&&Math.random()<.5){say('아직 졸리지 않아요. 더 놀아요!');return}
 const f=document.createElement('div');f.className='sleepfade';f.innerHTML=`<div style="text-align:center">🌙 쿨쿨…<br><small style="font-size:18px">${l.day}일째 밤이 지나가요</small></div>`;stage.appendChild(f);W.paused=true;
 setTimeout(()=>{const oldAge=l.age,oldSeason=seasonOf(l.month);l.day++;l.month=l.month%12+1;l.partyDone=false;l.st.energy=100;l.st.hunger=clamp(l.st.hunger-15,0,100);l.age=Math.min(3,Math.floor((l.day-1)/3));markDirty();
  f.remove();W.paused=false;enterWorld(homeDef(),{x:260});snd.ding();
  const ns=seasonOf(l.month);let m=`☀️ ${l.day}일째 아침이에요! (${l.month}월)`;if(ns!==oldSeason)m+=` 계절이 ${SEASON[ns].e} ${SEASON[ns].n}으로 바뀌었어요!`;toast(m);
  if(l.age>oldAge){snd.win();coinRain(12);const grown=l.age>=3;
   panel(`<h2>🎂 ${esc(l.name||'아기')} ${l.age}살 생일!</h2><div class="big">${grown?'🎉':'🎂'}</div><p style="text-align:center">${grown?`우와! ${esc(l.name||'아기')}가 <b>다 자랐어요!</b> 이제 멋진 ${ADULT[l.kind]}예요.<br>지금까지 함께해 줘서 고마워요. 앞으로도 계속 함께 놀 수 있어요!`:`한 살 더 먹고 쑥쑥 자랐어요! 이제 <b>${AGE_N[l.age]}</b>예요.<br>밖에 나가면 생일 이벤트도 있어요 🎁`}</p><div class="prow"><button class="btn y" data-a="pclose">축하해요!</button></div>`)}},2200)}
