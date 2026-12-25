/* ===== seasons: 계절 이벤트 · 점프맵 · 눈사람 대회 ===== */
G.seasonInfo=()=>{if(!S.char)return;const s=season(),se=SEASON[s],ev=todayEvent();
 const D={spring:'🌸 벚꽃길을 걸으며 퍼즐 조각 9개를 모으면 벚꽃나무 장식(집에 장식!)과 벚꽃 키캡을 받아요.',summer:'🏖️ 바다에서 수영하고 낚시해요. 사람들을 괴롭히는 생물이 나타나면 뿅망치로 물리쳐요! (세게 모을수록 더 아파요)',autumn:'🍁 단풍잎을 밟아 게이지를 채우면 다음 레벨! 레벨 5 다음엔 가을 점프맵 5단계가 열려요.',winter:'⛄ 눈사람 만들기 대회! 3단(30초)이나 2단(1분)으로 도전해요. 우승하면 겨울 점프맵 20개를 얻어요.'};
 panel(`<h2>${se.e} 지금은 ${se.n}</h2><p>${MODE.life?`라이프모드 달력: ${S.life.month}월. 하루가 지날 때마다 한 달씩 흘러서 3일마다 계절이 바뀌어요.`:'실제 달력을 따라 3달마다 계절이 바뀌어요. (라이프모드에서는 3일마다 계절이 바뀌어요)'}</p><p>${D[s]}</p>${ev?`<p>🎉 오늘은 <b>${ev.n}</b>! 동네에 이벤트가 열렸어요.</p>`:''}<div class="prow"><button class="btn" data-a="pclose">닫기</button><button class="btn y" data-a="go">${se.e} 이벤트 장소로 가기</button></div>`,{go(){closePanel();seasonEvent(s)}})};
function seasonEvent(s){({spring:springWorld,summer:summerWorld,autumn:autumnWorld,winter:winterHall})[s]()}
const exitObj=()=>({x:60,y:.5,e:'🚪',s:80,label:'동네로',verb:'동네로 나가기',act:()=>goTown(3500)});

/* ---------- 봄: 벚꽃길 퍼즐 ---------- */
function puzzleHTML(cls=''){return`<div class="puzzle ${cls}">${Array.from({length:9},(_,i)=>`<i class="${S.spring.pieces.includes(i)?'on':''}">${S.spring.pieces.includes(i)?`<svg viewBox="0 0 120 140" preserveAspectRatio="none" style="left:-${(i%3)*100}%;top:-${Math.floor(i/3)*100}%"><rect width="120" height="140" fill="#bfe6ff"/>${sakuraTree(120).replace(/<svg[^>]*>|<\/svg>/g,'')}</svg>`:''}</i>`).join('')}</div>`}
function springWorld(){const o=[exitObj()];for(let x=200;x<3000;x+=230)o.push({x,y:.97,html:sakuraTree(rnd(130,170)),z:3});
 if(!S.spring.done)for(let i=0;i<9;i++){if(S.spring.pieces.includes(i))continue;o.push({x:330+i*290+rnd(-60,60),y:[.1,.45,.75][i%3],e:'🧩',s:44,r:44,touch:ob=>{ob.gone=true;ob.el.classList.add('gone');S.spring.pieces.push(i);persist();snd.good();fx(['🌸','🧩'],6);say(`퍼즐 조각 찾았다! (${S.spring.pieces.length}/9)`);$('#pz').innerHTML=puzzleHTML();if(S.spring.pieces.length>=9)later(springDone,700)}})}
 o.push({x:2850,y:.4,html:npcHTML('rabbit',80,'🌸'),label:'벚꽃 요정',verb:'이야기하기',act:()=>talk('🌸','벚꽃 요정',S.spring.done?'벚꽃나무 장식은 집에 예쁘게 놓여 있어요! 벚꽃 키캡도 써 봐요.':`벚꽃길 곳곳에 퍼즐 조각이 숨어 있어요. ${9-S.spring.pieces.length}개 남았어요! 위아래로도 걸어 봐요.`,[['알겠어요!']])});
 enterWorld({id:'blossom',theme:'spring',name:'🌸 벚꽃길',bg:'blossom',w:3000,objs:o,hud:`<div class="hudbox r hud-s" id="pz">${puzzleHTML()}</div>`,onEnter:()=>{for(let i=0;i<12;i++)stage.querySelector('.sky').insertAdjacentHTML('beforeend',`<span class="fall" style="left:${rnd(0,100)}%;font-size:${rnd(14,24)}px;animation-duration:${rnd(6,11)}s;animation-delay:-${rnd(0,10)}s">🌸</span>`)}});
 later(()=>say(S.spring.done?'벚꽃이 활짝 폈어요 🌸':'벚꽃길에 숨은 퍼즐 조각 9개를 찾아요!'),300)}
function springDone(){S.spring.done=true;if(!S.deco.includes('sakura'))S.deco.push('sakura');S.keycaps.push('벚꽃 키캡');addBag('벚꽃 키캡');persist();snd.win();coinRain(16);
 panel(`<h2>🧩 퍼즐 완성!</h2><div style="display:grid;place-items:center">${puzzleHTML()}</div><p style="text-align:center">벚꽃나무 그림이 완성됐어요!<br>🌸 <b>벚꽃나무 장식</b> — 우리 집에 장식했어요<br>⌨️ <b>벚꽃 키캡</b> — 🎒 가방에서 눌러 봐요</p><div class="prow"><button class="btn y" data-a="pclose">와아!</button></div>`)}

/* ---------- 여름: 바다·낚시·괴롭히는 생물 물리치기 ---------- */
let SUM=null;
function summerWorld(){const o=[exitObj()];
 o.push({x:420,y:.5,e:'🎣',s:66,label:'낚시터',verb:'낚시하기',act:fishing});
 o.push({x:900,y:.3,e:'⛱️',s:90,label:'해변 매점',verb:'사 먹기',act:()=>shopPanel('해변 매점',PLACES.find(p=>p.id==='beach').shop)});
 const ppl=[];for(let i=0;i<4;i++){const p={x:600+i*450,y:rnd(2,6)/10,html:npcHTML(pickR(['bear','rabbit','dog','cat']),70),label:'피서객',verb:'인사하기',person:true,act:()=>say(pickR(['물이 시원해요!','수영하자~','조개 주웠어요 🐚']))};o.push(p);ppl.push(p)}
 SUM={mon:null,cd:8,power:0,charging:false};
 enterWorld({id:'sumbeach',theme:'summer',name:'🏖️ 여름 바다',bg:'beach',ctx:'beach',w:2600,sea:[0,2600],objs:o,onUpdate:summerUpdate,hud:`<div class="hudbox r">🏊 위쪽 바다로 가면 수영!<br>🦀 괴물이 나타나면 뿅망치!</div>`});
 later(()=>say('여름 바다다! 수영하고 낚시해요 🌊'),300)}
function summerUpdate(dt){if(!SUM)return;const m=SUM.mon;
 W.objs.filter(o=>o.person&&!o.gone).forEach(p=>{p.t=(p.t||Math.random()*9)+dt;if(!m){p.x+=Math.sin(p.t*.6)*20*dt}else{const d=p.x-m.x;if(Math.abs(d)<260){p.x+=Math.sign(d||1)*120*dt;if(Math.random()<.02)fx('😱',1,p.el)}}p.x=clamp(p.x,100,2500);moveObj(p)});
 if(!m){SUM.cd-=dt;if(SUM.cd<=0)spawnMonster();return}
 const tgt=W.objs.filter(o=>o.person).sort((a,b)=>Math.abs(a.x-m.x)-Math.abs(b.x-m.x))[0];if(tgt){m.x+=Math.sign(tgt.x-m.x)*70*dt;m.y+=(tgt.y-m.y)*dt}m.x=clamp(m.x,120,2480);moveObj(m);
 if(SUM.charging){SUM.power=Math.min(1,SUM.power+dt/1.2);const pw=$('#pw');if(pw)pw.style.width=SUM.power*100+'%'}}
function spawnMonster(){const k=pickR([['🦀','심술 꽃게'],['🐙','장난꾸러기 문어'],['🦈','배고픈 상어']]);const m={x:clamp(W.px+rnd(300,500)*(Math.random()<.5?-1:1),150,2450),y:.55,html:`<div style="position:relative;font-size:110px;line-height:1" class="mon"><div class="hp"><i style="width:100%"></i></div>${k[0]}</div>`,label:k[1],hp:100,name:k[1]};
 W.objs.push(m);const i=W.objs.length-1;W.world.insertAdjacentHTML('beforeend',objHTML(m,i));m.el=$('#o'+i);SUM.mon=m;snd.bad();toast(`⚠️ ${k[1]}가 나타나 사람들을 괴롭혀요! 아래 뿅망치로 물리쳐요!`);
 const h=document.createElement('div');h.className='hammer';h.id='hmr';h.innerHTML=`<div class="pw"><i id="pw"></i></div><button aria-label="뿅망치">🔨</button><small style="background:#fff;border-radius:8px;padding:0 6px;color:#2d2a32">꾹 눌러 힘 모으기 → 떼면 뿅!</small>`;stage.appendChild(h);
 const b=h.querySelector('button');b.addEventListener('pointerdown',e=>{e.preventDefault();ac();SUM.charging=true;SUM.power=0});const rel=()=>{if(SUM&&SUM.charging){SUM.charging=false;hammerHit()}};b.addEventListener('pointerup',rel);b.addEventListener('pointerleave',rel);
 setA(()=>{SUM.charging=true;SUM.power=0;const up=()=>{if(!IN.a){rel()}else requestAnimationFrame(up)};requestAnimationFrame(up)},'뿅망치')}
function hammerHit(){const m=SUM.mon;if(!m)return;const p=SUM.power;$('#pw').style.width='0';
 if(Math.abs(m.x-W.px)>280){snd.bad();say('너무 멀어요! 가까이 가서 때려요');return}
 const dmg=Math.round(6+p*30);m.hp-=dmg;snd.bonk(p);fx(['💥','⭐'],3+Math.round(p*5),m.el);m.x+=Math.sign(m.x-W.px||1)*(30+p*80);const big=m.el.querySelector('.mon');big.classList.remove('bonk');void big.offsetWidth;big.classList.add('bonk');
 m.el.querySelector('.hp i').style.width=Math.max(0,m.hp)+'%';toast(p>.8?`💥 엄청 센 뿅! -${dmg}`:p>.4?`뿅! -${dmg}`:`톡! -${dmg} (꾹 눌러 모으면 더 세요)`);
 if(m.hp<=0){m.gone=true;m.el.classList.add('gone');SUM.mon=null;SUM.cd=rnd(18,30);const h=$('#hmr');if(h)h.remove();setA(null);snd.win();coinRain(14);
  if(!S.summer.won){S.summer.won=true;addBag('여름 코스튬');addBag('파도소리 왁뿌볼');persist();panel(`<h2>🏆 ${esc(m.name)}를 물리쳤어요!</h2><div class="big">🌺🫧</div><p style="text-align:center">사람들이 고마워해요!<br>🌺 <b>여름 코스튬</b>과 🫧 <b>파도소리 왁뿌볼</b>을 얻었어요. 🎒 가방에서 써 봐요!</p><div class="prow"><button class="btn y" data-a="pclose">신난다!</button></div>`)}
  else{earn(10);S.summer.wins++;persist();toast(`${m.name}를 물리쳤어요! 🪙+10`)}}}

/* ---------- 가을: 단풍잎 밟기 레벨 → 점프맵 ---------- */
function autumnWorld(){if(S.autumn.lv>5)return autumnJump();const lv=S.autumn.lv,w=1400+lv*350,need=14+lv*4;let got=0;const o=[exitObj()];
 for(let i=0;i<need+8+lv*2;i++)o.push({x:rnd(250,w-80),y:Math.random()*.85,e:pickR(['🍁','🍂']),s:rnd(30,42),r:34,ry:.12,z:5,touch:ob=>{ob.gone=true;ob.el.classList.add('gone');got++;snd.crunch();const g=$('#lg');if(g)g.style.width=Math.min(100,got/need*100)+'%';$('#lgt').textContent=`${Math.min(got,need)}/${need}`;if(got===need)later(lvClear,300)}});
 for(let x=150;x<w;x+=200)o.push({x,y:.98,e:'🍁',s:rnd(70,100),z:2});
 enterWorld({id:'maple',theme:'autumn',name:`🍁 단풍길 · 레벨 ${lv}/5`,bg:'maple',w,objs:o,hud:`<div class="hudbox r"><b>🍁 단풍잎 게이지</b> <span id="lgt">0/${need}</span><div class="gauge"><i id="lg" style="width:0"></i></div><small>바스락! 잎을 밟아 채워요 · 📷 시점 바꾸기</small></div>`});
 later(()=>say(`레벨 ${lv}! 단풍잎을 밟아 게이지를 채워요`),300);
 function lvClear(){snd.win();coinRain(10);earn(3+lv);S.autumn.lv++;persist();
  if(S.autumn.lv>5)panel(`<h2>🍁 레벨 5 클리어!</h2><div class="big">🍂🏃</div><p style="text-align:center">가을 점프맵이 나타났어요! 5단계까지 모두 깨 봐요.</p><div class="prow"><button class="btn y" data-a="go">가을 점프맵 시작 ▶</button></div>`,{go(){closePanel();autumnJump()}});
  else panel(`<h2>레벨 ${lv} 클리어! 🎉</h2><p style="text-align:center">게이지를 다 채웠어요. 다음 레벨은 길이 더 길어요!</p><div class="prow"><button class="btn y" data-a="go">레벨 ${lv+1} ▶</button></div>`,{go(){closePanel();autumnWorld()}})}}
function autumnJump(){const n=S.autumn.jump;if(n>=5){panel(`<h2>🍂 가을 점프맵</h2><p>5단계를 모두 깼어요! 다시 하고 싶은 단계를 골라요.</p><div class="plist">${[1,2,3,4,5].map(i=>`<button class="pitem done" data-a="j" data-v="${i}">🍂 ${i}단계 ✅</button>`).join('')}</div><div class="prow"><button class="btn" data-a="pclose">닫기</button></div>`,{j(i){closePanel();startJump({kind:1,idx:+i,theme:'autumn',title:`🍂 가을 점프맵 ${i}/5`,onWin:()=>goTown(3900)})}});return}
 startJump({kind:1,idx:n+1,theme:'autumn',title:`🍂 가을 점프맵 ${n+1}/5단계`,onWin:()=>{S.autumn.jump=Math.max(S.autumn.jump,n+1);persist();earn(5);if(S.autumn.jump>=5){snd.win();panel(`<h2>🏆 가을 점프맵 완주!</h2><div class="big">🍁👑</div><p style="text-align:center">5단계를 모두 깼어요! 정말 대단해요.</p><div class="prow"><button class="btn y" data-a="pclose">최고!</button></div>`);goTown(3900)}else autumnJump()}})}

/* ---------- 겨울: 눈사람 만들기 대회 → 겨울 점프맵 20개 ---------- */
function winterHall(){const o=[exitObj()];
 o.push({x:520,y:.5,html:npcHTML('bear',90,'🏆'),label:'대회 심사위원',verb:'대회 참가하기',act:()=>talk('⛄','눈사람 대회 심사위원','눈사람 만들기 대회에 온 걸 환영해요!<br><b>3단</b>: 30초 안에 눈덩이 3개 · <b>2단</b>: 1분 안에 눈덩이 2개.<br>한 번 굴린 곳은 눈이 없어져요! 크고 예쁘게 쌓으면 우승!',[['⛄ 3단 (30초)',()=>snowman(3,30),'y'],['☃️ 2단 (1분)',()=>snowman(2,60),'b'],['나중에']])});
 for(let i=0;i<4;i++)o.push({x:900+i*260,y:.85,e:'⛄',s:rnd(70,110),label:['작년 1등','작년 2등','참가작','참가작'][i]});
 if(S.winter.won)o.push({x:1950,y:.5,e:'🌀',s:90,label:'겨울 점프맵 20개',verb:'점프맵 고르기',act:winterMaps});
 enterWorld({id:'hall',theme:'winter',name:'⛄ 눈사람 만들기 대회장',bg:'hall',w:2200,objs:o});later(()=>say('눈사람 대회에 참가해 볼까? 심사위원에게 가요!'),300)}
function snowman(N,TIME){const el=openLayer(lhead(`⛄ 눈사람 대회 · ${N}단 · ${TIME}초`,`<span id="smt">⏱ ${TIME}</span><span id="sms">눈덩이 1/${N}</span>`)+`<div class="lbody fill"></div><div class="floatbar"><button class="btn y" data-a="fin">이 눈덩이 완성! ✅</button></div>`,{fin});
 const c=document.createElement('canvas');el.querySelector('.lbody').appendChild(c);const x=c.getContext('2d');const COLS=26,ROWS=15;const snow=new Uint8Array(COLS*ROWS).fill(1);
 let Wd,Hd,cs,ox,oy,dpr=devicePixelRatio||1,b={x:3,y:7,got:0,roll:0},balls=[],t=TIME,tgt=null,raf,last=performance.now(),over=false;
 const fit=()=>{Wd=c.clientWidth;Hd=c.clientHeight;c.width=Wd*dpr;c.height=Hd*dpr;x.setTransform(dpr,0,0,dpr,0,0);cs=Math.min((Wd-150)/COLS,(Hd-70)/ROWS);ox=10;oy=(Hd-ROWS*cs)/2-20};fit();
 const R=g=>.55+Math.sqrt(g)*.2;
 c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect();tgt={x:(e.clientX-r.left-ox)/cs,y:(e.clientY-r.top-oy)/cs}});c.addEventListener('pointermove',e=>{if(e.buttons){const r=c.getBoundingClientRect();tgt={x:(e.clientX-r.left-ox)/cs,y:(e.clientY-r.top-oy)/cs}}});c.addEventListener('pointerup',()=>tgt=null);
 setA(fin,'완성!');
 function fin(){if(over)return;if(b.got<8){snd.bad();toast('눈덩이가 너무 작아요! 더 굴려요');return}balls.push(R(b.got));snd.pop();$('#sms').textContent=`눈덩이 ${Math.min(balls.length+1,N)}/${N}`;if(balls.length>=N)return end();
  let best=null;for(let k=0;k<200;k++){const i=rnd(0,COLS*ROWS-1);if(snow[i]){best=i;break}}b={x:best!=null?best%COLS+.5:13,y:best!=null?Math.floor(best/COLS)+.5:7,got:0,roll:0};toast(balls.length===N-1?'마지막 머리 눈덩이를 만들어요!':'다음 눈덩이를 만들어요 (조금 더 작게!)')}
 function end(){if(over)return;over=true;cancelAnimationFrame(raf);clearTimers();if(b.got>=8&&balls.length<N)balls.push(R(b.got));
  const order=balls.every((r,i)=>i===0||r<balls[i-1]);let score=Math.round(balls.reduce((a,r)=>a+r,0)*10*(order?1.25:1)*(balls.length>=N?1:.45));
  const exp=N===3?60:68,rivals=['곰돌이','토순이','멍멍이'].map(n=>[n,Math.round(exp*(.5+Math.random()*.42))]);const all=[[`나 (${KINDS[S.char]})`,score],...rivals].sort((a,b)=>b[1]-a[1]);const win=all[0][1]===score;
  const sm=balls.length?balls.map((r,i)=>`<div style="width:${r*26}px;height:${r*26}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#dfe9f5);border:3px solid #2d2a32;margin:-${i?6:0}px auto 0;display:grid;place-items:center;font-size:${r*9}px">${i===balls.length-1?'👀':i===balls.length-2&&N===3?'🧣':''}</div>`).reverse().join(''):'<p>눈덩이가 없어요</p>';
  el.innerHTML=lhead('⛄ 대회 결과')+`<div class="lbody"><div style="display:flex;flex-direction:column-reverse">${''}</div><div>${sm}</div><h2 style="font-weight:400;margin:4px 0">${win?'🏆 우승!':'아쉽지만 다음에!'} 내 점수 ${score}점 ${order?'(크기 순서 보너스!)':''}</h2><ol style="text-align:left">${all.map(a=>`<li>${esc(a[0])} — ${a[1]}점</li>`).join('')}</ol><button class="btn y" data-a="ok">확인</button></div>`;
  el._acts.ok=()=>{closeLayer(el);if(win){const first=!S.winter.won;S.winter.won=true;persist();earn(15);if(first){snd.win();panel(`<h2>🏆 눈사람 대회 우승!</h2><div class="big">🌀❄️</div><p style="text-align:center"><b>겨울 점프맵 20개</b>를 얻었어요! 맵마다 모양이 다 달라요.<br>대회장과 동네 끝의 🌀에서 할 수 있어요. 숨은 🥚도 찾아보세요!</p><div class="prow"><button class="btn y" data-a="go">점프맵 보기</button></div>`,{go(){closePanel();winterMaps()}})}winterHall()}};(win?snd.win:snd.bad)();setA(()=>el._acts.ok(),'확인')}
 every(()=>{if(over)return;t--;$('#smt').textContent='⏱ '+t;if(t<=5&&t>0)snd.click();if(t<=0){toast('시간 끝!');end()}},1000);
 function loop(tt){if(over||!el.isConnected)return;const dt=Math.min(.05,(tt-last)/1000);last=tt;let vx=IN.r-IN.l,vy=IN.d-IN.u;if(tgt){vx=tgt.x-b.x;vy=tgt.y-b.y;const d=Math.hypot(vx,vy);if(d<.2){vx=vy=0}else{vx/=d;vy/=d}}const sp=6.5;
  const r=R(b.got);b.x=clamp(b.x+vx*sp*dt,r*.5,COLS-r*.5);b.y=clamp(b.y+vy*sp*dt,r*.5,ROWS-r*.5);b.roll+=Math.hypot(vx,vy)*sp*dt;
  const rr=r*.85;for(let j=Math.floor(b.y-rr);j<=b.y+rr;j++)for(let i=Math.floor(b.x-rr);i<=b.x+rr;i++){if(i<0||j<0||i>=COLS||j>=ROWS)continue;const k=j*COLS+i;if(snow[k]&&Math.hypot(i+.5-b.x,j+.5-b.y)<rr){snow[k]=0;b.got++;if(b.got%6===0)snd.step()}}
  x.clearRect(0,0,Wd,Hd);x.fillStyle='#cfe6ff';x.fillRect(0,0,Wd,Hd);
  for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++){x.fillStyle=snow[j*COLS+i]?((i+j)%2?'#ffffff':'#f4f9ff'):((i+j)%2?'#8fb37a':'#86aa72');x.fillRect(ox+i*cs,oy+j*cs,cs+.5,cs+.5)}
  const px=ox+b.x*cs,py=oy+b.y*cs,pr=r*cs;x.fillStyle='rgba(0,0,0,.15)';x.beginPath();x.ellipse(px,py+pr*.9,pr,pr*.3,0,0,7);x.fill();const g=x.createRadialGradient(px-pr*.35,py-pr*.35,pr*.1,px,py,pr);g.addColorStop(0,'#fff');g.addColorStop(1,'#d6e4f2');x.fillStyle=g;x.beginPath();x.arc(px,py,pr,0,7);x.fill();x.strokeStyle='#2d2a32';x.lineWidth=3;x.stroke();
  x.strokeStyle='rgba(150,170,200,.6)';x.lineWidth=2;for(let k=0;k<3;k++){const a=b.roll*1.3+k*2.1;x.beginPath();x.arc(px,py,pr*.7,a,a+.9);x.stroke()}
  const sx=Wd-130;x.fillStyle='#fff';x.strokeStyle='#2d2a32';x.fillRect(sx,oy,120,ROWS*cs);x.strokeRect(sx,oy,120,ROWS*cs);x.fillStyle='#2d2a32';x.font='15px Jua';x.textAlign='center';x.fillText('완성한 눈덩이',sx+60,oy+20);
  let yy=oy+ROWS*cs-10;balls.forEach(rv=>{const d=rv*13;x.fillStyle='#fff';x.beginPath();x.arc(sx+60,yy-d,d,0,7);x.fill();x.stroke();yy-=d*2-4});
  x.fillText(`지금 크기 ${r.toFixed(1)}`,sx+60,oy+40);
  raf=requestAnimationFrame(loop)}
 el._cleanup=()=>{over=true;cancelAnimationFrame(raf)};raf=requestAnimationFrame(loop);toast('방향키나 손가락으로 눈덩이를 굴려요! ⛄')}
function winterMaps(){const se=SEASON[season()];panel(`<h2>🌀 겨울 점프맵 20개</h2><p>맵마다 모양이 다 달라요. 숨은 🥚 알을 찾아보세요!${S.winter.eggs.length?`<br>🥚 이스터에그: 이 점프맵들도 <b>3달마다 계절이 바뀌어요</b>! 지금은 ${se.e} ${se.n} 모습이에요.`:''}</p><div class="plist">${Array.from({length:20},(_,i)=>i+1).map(i=>`<button class="pitem ${S.winter.clear.includes(i)?'done':''}" data-a="j" data-v="${i}">❄️ ${i}번 맵<small>${S.winter.clear.includes(i)?'✅ 클리어':''}${S.winter.eggs.includes(i)?' 🥚':''}</small></button>`).join('')}</div><div class="prow"><button class="btn" data-a="pclose">닫기</button></div>`,
 {j(i){i=+i;closePanel();startJump({kind:2,idx:i,theme:season(),egg:true,title:`🌀 겨울 점프맵 ${i}번 (${se.e} 지금 모습)`,onWin:()=>{if(!S.winter.clear.includes(i))S.winter.clear.push(i);persist();earn(4);winterMaps()}})}})}

/* ---------- 점프맵 엔진 ---------- */
const JUMP={on:false,zoom:1};
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const THEME={spring:{sky:['#ffd3e6','#fff1f6'],top:'#ffb7d0',side:'#8ac46b',fall:'🌸'},summer:{sky:['#5fcbff','#d6f4ff'],top:'#6fd35a',side:'#c98d5a',fall:''},autumn:{sky:['#ffb46b','#fff0d6'],top:'#e8772e',side:'#9b6a3c',fall:'🍁'},winter:{sky:['#b7dcff','#f2f9ff'],top:'#ffffff',side:'#9fb8d6',fall:'❄️'}};
function startJump(o){const r=rng(o.kind*1000+o.idx*37+7),diff=o.idx,GY=380,plats=[{x:-200,y:GY,w:500}];let px=300;const n=9+Math.round(diff*1.3);
 for(let i=0;i<n;i++){const gap=55+r()*(45+diff*7),w=Math.max(55,80+r()*110-diff*3),last=plats[plats.length-1];let y=clamp(last.y+(r()-.55)*(80+diff*4),150,GY);const p={x:px+gap,y,w};if(diff>=3&&r()<.22+diff*.012){p.mv=40+r()*50;p.sp=.8+r()*1.2;p.ph=r()*6}plats.push(p);px=p.x+w}
 const goal={x:px+90,y:GY-40};plats.push({x:px+40,y:GY,w:260});
 let egg=null;if(o.egg){const k=plats[Math.floor(plats.length/2)];plats.push({x:k.x+20,y:Math.max(60,k.y-200),w:60,secret:1});egg={x:k.x+50,y:Math.max(60,k.y-200)-26,got:S.winter.eggs.includes(o.idx)}}
 const coins=plats.slice(1,-1).filter((p,i)=>i%2===0&&!p.secret).map(p=>({x:p.x+p.w/2,y:p.y-40,got:false}));
 const th=THEME[o.theme]||THEME.winter;JUMP.on=true;JUMP.zoom=W.zoom;
 const el=openLayer(lhead(o.title,`<span id="jc">⭐ 0</span><button class="btn sm" data-a="x">나가기</button>`)+`<div class="lbody fill"></div>`,{x(){end()}});
 const c=document.createElement('canvas');el.querySelector('.lbody').appendChild(c);const x=c.getContext('2d');const img=svgImg(playerArt());let Wd,Hd,dpr=devicePixelRatio||1,raf,last=performance.now(),done=false;
 const P={x:60,y:GY-60,vx:0,vy:0,on:false,coy:0,dir:1,buf:0},pw=34,ph=48;let got=0,falls=0;const parts=Array.from({length:20},()=>({x:Math.random(),y:Math.random(),s:.3+Math.random()*.7}));
 const fit=()=>{Wd=c.clientWidth;Hd=c.clientHeight;c.width=Wd*dpr;c.height=Hd*dpr};fit();
 const jump=()=>{P.buf=.15};setA(jump,'점프');
 function end(){done=true;JUMP.on=false;cancelAnimationFrame(raf);closeLayer(el)}
 el._cleanup=()=>{done=true;JUMP.on=false;cancelAnimationFrame(raf)};
 function loop(t){if(done||!el.isConnected)return;const dt=Math.min(.033,(t-last)/1000);last=t;
  const mv=IN.r-IN.l;P.vx=mv*240;if(mv)P.dir=mv;if(IN.u&&P.on)P.buf=.15;P.buf-=dt;P.coy-=dt;
  plats.forEach(p=>{if(p.mv){const nx=p.bx??(p.bx=p.x);const old=p.x;p.x=nx+Math.sin(t/1000*p.sp+p.ph)*p.mv;p.dx=p.x-old}});
  if(P.buf>0&&(P.on||P.coy>0)){P.vy=-650;P.on=false;P.coy=0;P.buf=0;snd.jump()}
  P.vy+=1550*dt;if(!IN.a&&!IN.u&&P.vy<-200)P.vy+=900*dt;
  const oy=P.y;P.x+=P.vx*dt;P.y+=P.vy*dt;const wasOn=P.on;P.on=false;
  for(const p of plats){if(P.x+pw/2>p.x&&P.x-pw/2<p.x+p.w&&P.vy>=0&&oy<=p.y+1&&P.y>=p.y){P.y=p.y;P.vy=0;P.on=true;if(p.dx)P.x+=p.dx}}
  if(wasOn&&!P.on)P.coy=.1;
  if(P.y>GY+300){falls++;snd.bad();P.x=60;P.y=GY-60;P.vy=0;toast('앗, 떨어졌어요! 처음부터 다시 ⬅')}
  coins.forEach(k=>{if(!k.got&&Math.abs(k.x-P.x)<26&&Math.abs(k.y-(P.y-ph/2))<34){k.got=true;got++;snd.coin();$('#jc').textContent='⭐ '+got}});
  if(egg&&!egg.got&&Math.abs(egg.x-P.x)<30&&Math.abs(egg.y-(P.y-ph/2))<40){egg.got=true;S.winter.eggs.push(o.idx);persist();snd.win();talk('🥚','이스터에그 발견!',`숨은 알을 찾았어요!<br>비밀: 겨울 점프맵도 <b>3달마다 계절이 바뀌어요</b>. 지금은 ${SEASON[season()].e} ${SEASON[season()].n} 모습이라 다음 계절에 오면 맵이 달라 보여요!`,[['우와!']])}
  if(Math.abs(P.x-goal.x)<30&&P.y>=goal.y-10){done=true;JUMP.on=false;cancelAnimationFrame(raf);snd.win();earn(got);el.innerHTML=lhead(o.title+' 클리어!')+`<div class="lbody"><div class="big zoomin">🏁</div><h2 style="font-weight:400">클리어! ⭐ ${got}개 · 떨어진 횟수 ${falls}</h2><button class="btn y" data-a="ok">다음 ▶</button></div>`;el._acts.ok=()=>{closeLayer(el);o.onWin()};setA(()=>el._acts.ok(),'다음');return}
  // 그리기
  const z=(Hd/440)*JUMP.zoom;const vw=Wd/z;const camX=clamp(P.x-vw*.4,-100,goal.x+200-vw*.6);const camY=JUMP.zoom>1?clamp(P.y-440/JUMP.zoom*.6,0,GY+60-440/JUMP.zoom):0;
  x.setTransform(dpr,0,0,dpr,0,0);const g=x.createLinearGradient(0,0,0,Hd);g.addColorStop(0,th.sky[0]);g.addColorStop(1,th.sky[1]);x.fillStyle=g;x.fillRect(0,0,Wd,Hd);
  if(th.fall){x.font='18px serif';parts.forEach(q=>{q.y+=dt*.08*q.s;q.x+=dt*.02;if(q.y>1){q.y=0;q.x=Math.random()}x.fillText(th.fall,q.x*Wd,q.y*Hd)})}
  x.setTransform(dpr*z,0,0,dpr*z,-camX*z*dpr,-camY*z*dpr);
  for(const p of plats){x.fillStyle=th.side;x.strokeStyle='#2d2a32';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(p.x,p.y,p.w,p.secret?18:Math.max(24,GY+80-p.y),6):x.rect(p.x,p.y,p.w,30);x.fill();x.stroke();x.fillStyle=th.top;x.fillRect(p.x,p.y,p.w,9);x.strokeRect(p.x,p.y,p.w,9)}
  x.font='26px serif';x.textAlign='center';x.textBaseline='middle';coins.forEach(k=>{if(!k.got)x.fillText('⭐',k.x,k.y)});if(egg&&!egg.got)x.fillText('🥚',egg.x,egg.y);
  x.font='48px serif';x.fillText('🏁',goal.x,goal.y-10);
  x.save();x.translate(P.x,P.y);x.scale(P.dir,1);if(img.complete&&img.naturalWidth)x.drawImage(img,-26,-72,52,78);else{x.fillStyle='#c98d5a';x.fillRect(-pw/2,-ph,pw,ph)}x.restore();
  raf=requestAnimationFrame(loop)}
 raf=requestAnimationFrame(loop);toast('◀ ▶ 로 이동, A(또는 ▲)로 점프! 📷로 시점 바꾸기')}
