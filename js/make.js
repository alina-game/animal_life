/* ===== make: 유행 만들기 — 붓기(늘어나는 반죽)·섞기(회오리)·늘리기·끓이기·담그기·토핑 ===== */
const RECIPES={
 dubai:{n:'두바이 쫀득쿠키',e:'🍪',bag:'두바이 쫀득쿠키',steps:[
  {t:'heat',txt:'냄비에 버터와 마시멜로를 넣고 약불에 녹여요',lumps:'#fff7ea',pool:'#f4e3c4'},
  {t:'pour',txt:'녹은 마시멜로에 코코아 가루를 부어요',ing:'코코아 가루',c:'#5b3420',powder:1},
  {t:'mix',txt:'주걱으로 빙글빙글 섞어요 (빙빙 돌리기)',turns:4,tool:'🥄'},
  {t:'stretch',txt:'반죽을 위로 쭈욱 늘려서 쫀득하게! (3번)',pulls:3},
  {t:'pour',txt:'피스타치오 카다이프 속을 넣어요',ing:'피스타치오 크림',c:'#8fbf4a',visc:1},
  {t:'top',txt:'동글게 감싼 뒤 코코아 가루를 톡톡 뿌려요',dust:'#5b3420',count:8},
  {t:'wait',txt:'냉장고에서 모양을 굳혀요',sec:3,fx:'❄️'}]},
 tanghulu:{n:'탕후루',e:'🍡',bag:'탕후루',steps:[
  {t:'skewer',txt:'꼬치에 과일을 꽂아요 (톡톡)',fruits:['🍓','🍇','🍓','🍊']},
  {t:'pour',txt:'냄비에 설탕을 부어요',ing:'설탕',c:'#ffffff',powder:1},
  {t:'pour',txt:'물을 조금 부어요',ing:'물',c:'#cfeeff',visc:0},
  {t:'heat',txt:'시럽은 젓지 말고 불에 올려 끓여요',syrup:1},
  {t:'dip',txt:'꼬치를 시럽에 푹 담갔다가 빼요 (2번)'},
  {t:'wait',txt:'찬물에 담가 바삭하게 굳혀요',sec:3,fx:'❄️'}]},
 yogurt:{n:'요거트 아이스크림',e:'🍨',bag:'요거트 아이스크림',steps:[
  {t:'pour',txt:'꾸덕한 그릭 요거트를 부어요 — 쭈욱 늘어나요!',ing:'그릭 요거트',c:'#fbfbf5',visc:1},
  {t:'pour',txt:'꿀을 주르륵 부어요',ing:'꿀',c:'#f2b632',visc:1.2},
  {t:'mix',txt:'살살 돌려 섞어요',turns:3,tool:'🥄'},
  {t:'wait',txt:'냉동실에서 사르르 얼려요',sec:3,fx:'❄️'},
  {t:'top',txt:'좋아하는 토핑을 톡톡 올려요',items:['🍓','🫐','🍌','🍯','🥣'],count:6}]},
 matcha:{n:'말차 라떼',e:'🍵',bag:'말차 라떼',steps:[
  {t:'pour',txt:'찻그릇에 말차 가루를 넣어요',ing:'말차 가루',c:'#7fae3e',powder:1},
  {t:'pour',txt:'따뜻한 물을 조금 부어요',ing:'따뜻한 물',c:'#d9f0ff',visc:0},
  {t:'mix',txt:'차선(대나무 솔)으로 빠르게 휘저어 거품을 내요',turns:5,tool:'🧹'},
  {t:'pour',txt:'우유를 부어요',ing:'우유',c:'#fffaf0',visc:.3},
  {t:'mix',txt:'살짝 저어 섞어요',turns:2,tool:'🥄'}]},
 saltbread:{n:'소금빵',e:'🥐',bag:'소금빵',steps:[
  {t:'pour',txt:'볼에 밀가루를 부어요',ing:'밀가루',c:'#f7f2e6',powder:1},
  {t:'pour',txt:'우유와 이스트를 부어요',ing:'우유와 이스트',c:'#fffdf5',visc:.3},
  {t:'mix',txt:'가루가 안 보일 때까지 섞어요',turns:4,tool:'🥄'},
  {t:'stretch',txt:'반죽을 쭉쭉 늘리며 치대요 (3번)',pulls:3},
  {t:'wait',txt:'따뜻한 곳에서 발효해요 — 부풀어요!',sec:3,fx:'🫧',rise:1},
  {t:'heat',txt:'버터를 넣고 돌돌 말아 오븐에 구워요',oven:1},
  {t:'top',txt:'굵은 소금을 톡톡 뿌려요',dust:'#ffffff',count:6}]}};
const TREND=['dubai','tanghulu','yogurt','matcha','saltbread'];
function weekNo(){const d=new Date(),j=new Date(d.getFullYear(),0,1);return Math.floor(((d-j)/864e5+j.getDay())/7)}
function trendNow(){return TREND[weekNo()%TREND.length]}
function makeMenu(){const t=trendNow();panel(`<h2>🔥 유행 만들기 공방</h2><p>요즘 유행하는 간식을 진짜처럼 만들어요. <b>이번 주 유행은 매주 자동으로 바뀌어요!</b></p><div class="plist">${TREND.map(k=>{const r=RECIPES[k];return`<button class="pitem ${k===t?'done':''}" data-a="mk" data-v="${k}"><span class="e">${r.e}</span>${r.n}<small>${k===t?'🔥 이번 주 유행':'예전 유행'}</small></button>`}).join('')}</div><div class="prow"><button class="btn" data-a="pclose">닫기</button></div>`,{mk(k){closePanel();makeStart(k)}})}

const hex=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const lerpC=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const rgb=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const shade=(c,f)=>c.map(v=>clamp(Math.round(v*f),0,255));

function makeStart(key){const R=RECIPES[key];let si=0;
 const el=openLayer(lhead(`${R.e} ${R.n} 만들기`,`<span id="mkStep"></span><button class="btn sm" data-a="x">그만</button>`)+`<div class="lbody fill" id="mkb"></div><div class="floatbar"><span id="mkTxt" style="background:#fff;color:#2d2a32;border:3px solid #2d2a32;border-radius:999px;padding:6px 14px;font-size:16px"></span></div>`,{x(){closeLayer(el)}});
 const cv=document.createElement('canvas');el.querySelector('#mkb').appendChild(cv);const x=cv.getContext('2d');let Wd,Hd,dpr=devicePixelRatio||1,raf,last=performance.now();
 const M={base:null,blobs:[],ings:[],swirl:0,dough:false,rise:1,decos:[],fruits:[],coat:0,lumps:1,nodes:[],dust:[],fxp:[]};
 let st={},down=false,ptr={x:0,y:0};
 const G0=()=>{const cx=Wd/2,cy=Hd*.6,rx=Math.min(Wd*.34,210),ry=rx*.38;return{cx,cy,rx,ry,scy:cy+ry*.12,srx:rx*.86,sry:ry*.78}};
 function fit(){Wd=cv.clientWidth;Hd=cv.clientHeight;cv.width=Wd*dpr;cv.height=Hd*dpr;x.setTransform(dpr,0,0,dpr,0,0)}fit();const ro=new ResizeObserver(fit);ro.observe(cv);
 el._cleanup=()=>{cancelAnimationFrame(raf);ro.disconnect()};
 const avg=()=>{let t=0,c=[0,0,0];M.ings.forEach(g=>{t+=g.a;g.c.forEach((v,i)=>c[i]+=v*g.a)});return t?c.map(v=>Math.round(v/t)):[230,230,230]};
 function setStep(){const s=R.steps[si];st={s,prog:0,t:0,done:false,emit:false,tilt:0,anchor:0,temp:.15,zone:0,pulls:0,pulled:false,tip:null,dips:0,inS:false,sk:Hd*.3,count:0};
  $('#mkStep').textContent=`단계 ${si+1}/${R.steps.length}`;$('#mkTxt').textContent=s.txt;
  setA(null,{pour:'꾹 누르기',mix:'꾹: 젓기',stretch:'꾹: 늘리기',heat:'꾹: 불 켜기',dip:'꾹: 담그기'}[s.t]||'—');if(s.t==='pour'){M.ings.push({c:hex(s.c),a:0,n:s.ing})}}
 function next(){snd.good();si++;if(si>=R.steps.length)return finish();later(()=>{},0);setStep()}
 function finish(){cancelAnimationFrame(raf);snd.win();const b=el.querySelector('#mkb');b.className='lbody';
  b.innerHTML=`<div class="big zoomin" style="font-size:120px">${R.e}</div><h2 style="font-weight:400;margin:0">${R.n} 완성! ✨</h2><p>진짜 가게에서 파는 것 같아요!</p><div class="row"><button class="btn y" data-a="take">🎒 가방에 넣기</button><button class="btn" data-a="eatnow">바로 먹기 😋</button></div>`;
  el.querySelector('.floatbar').remove();el._acts.take=()=>{addBag(R.bag);closeLayer(el);say(`${eul(R.n)} 가방에 넣었어요!`)};el._acts.eatnow=()=>{closeLayer(el);eat(R.e)};setA(()=>el._acts.take(),'가방에')}
 /* ----- 그리기 도구 ----- */
 function bowl(g,pot){const{cx,cy,rx,ry}=g;x.save();x.lineWidth=4;x.strokeStyle='#2d2a32';
  x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fillStyle=pot?'#4a4f5a':'#dfe8f0';x.fill();x.stroke();
  drawContents(g);
  x.beginPath();x.moveTo(cx-rx,cy);if(pot){x.lineTo(cx-rx,cy+rx*.55);x.quadraticCurveTo(cx-rx,cy+rx*.7,cx-rx*.8,cy+rx*.7);x.lineTo(cx+rx*.8,cy+rx*.7);x.quadraticCurveTo(cx+rx,cy+rx*.7,cx+rx,cy+rx*.55);x.lineTo(cx+rx,cy)}else x.bezierCurveTo(cx-rx,cy+rx*.95,cx+rx,cy+rx*.95,cx+rx,cy);
  x.ellipse(cx,cy,rx,ry,0,0,Math.PI,false);x.closePath();const gr=x.createLinearGradient(cx-rx,0,cx+rx,0);if(pot){gr.addColorStop(0,'#6b7280');gr.addColorStop(.4,'#c9ced6');gr.addColorStop(1,'#596070')}else{gr.addColorStop(0,'#7cc6f0');gr.addColorStop(.45,'#d8f1ff');gr.addColorStop(1,'#5aaee0')}x.fillStyle=gr;x.fill();x.stroke();
  if(pot){x.fillStyle='#2d2a32';x.fillRect(cx-rx-34,cy+8,34,12);x.fillRect(cx+rx,cy+8,34,12)}x.restore()}
 function surfClip(g){x.beginPath();x.ellipse(g.cx,g.scy,g.srx,g.sry,0,0,7);x.clip()}
 function drawContents(g){if(!M.base&&!M.blobs.length&&!M.dough)return;x.save();surfClip(g);const A=avg(),mp=st.s&&st.s.t==='mix'?st.prog:0;
  if(M.base||mp>0){x.fillStyle=rgb(lerpC(M.base||[223,232,240],A,M.base?mp:mp));x.fillRect(g.cx-g.srx,g.scy-g.sry,g.srx*2,g.sry*2)}
  if(M.dough){const r=g.srx*.62*M.rise;const dc=M.base||A;const gr=x.createRadialGradient(g.cx-r*.3,g.scy-r*.35,r*.1,g.cx,g.scy,r);gr.addColorStop(0,rgb(shade(dc,1.12)));gr.addColorStop(1,rgb(shade(dc,.82)));x.fillStyle=gr;x.beginPath();x.ellipse(g.cx,g.scy-r*.08,r,r*.5,0,0,7);x.fill()}
  const sw=M.swirl,inten=st.spd||0;
  M.blobs.forEach(b=>{const ang=Math.atan2(b.v,b.u)+sw*(1.25-Math.hypot(b.u,b.v)),rad=Math.hypot(b.u,b.v),px=g.cx+Math.cos(ang)*rad*g.srx,py=g.scy+Math.sin(ang)*rad*g.sry,r=b.r*g.srx;
   x.globalAlpha=1-mp;const gr=x.createRadialGradient(px-r*.3,py-r*.2,1,px,py,r);gr.addColorStop(0,rgb(shade(b.c,1.08)));gr.addColorStop(1,rgb(b.c));x.fillStyle=gr;x.beginPath();x.ellipse(px,py,r*(1+inten*.7),r*(g.sry/g.srx)*(1-inten*.25),inten>.05?Math.atan2(Math.cos(ang)*g.sry,-Math.sin(ang)*g.srx):0,0,7);x.fill();x.strokeStyle=rgb(shade(b.c,.9),.5*(1-mp));x.lineWidth=1.5;x.stroke()});
  x.globalAlpha=1;
  if(st.s&&st.s.t==='mix'&&mp<1){const cols=M.ings.map(i=>i.c);for(let k=0;k<6;k++){const c=cols[k%cols.length]||A;x.strokeStyle=rgb(shade(c,k%2?1.15:.85),(.25+.55*(1-mp))*Math.min(1,.4+inten));x.lineWidth=3+7*(1-mp);x.beginPath();
    for(let r=0;r<=1.01;r+=.04){const a=sw+k*Math.PI/3+r*4.2,px=g.cx+Math.cos(a)*r*g.srx*.95,py=g.scy+Math.sin(a)*r*g.sry*.95;r?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
   const vg=x.createRadialGradient(g.cx,g.scy,0,g.cx,g.scy,g.srx*.5);vg.addColorStop(0,`rgba(0,0,0,${.28*Math.min(1,inten)})`);vg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=vg;x.fillRect(g.cx-g.srx,g.scy-g.sry,g.srx*2,g.sry*2)}
  M.dust.forEach(d=>{x.fillStyle=d.c;x.globalAlpha=.85;x.beginPath();x.arc(d.x,d.y,d.r,0,7);x.fill()});x.globalAlpha=1;
  x.font='30px serif';x.textAlign='center';x.textBaseline='middle';M.decos.forEach(d=>x.fillText(d.e,d.x,d.y));
  x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(g.cx-g.srx*.35,g.scy-g.sry*.45,g.srx*.25,g.sry*.15,-.2,0,7);x.fill();x.restore()}
 function landBlob(g,px,amt){const ing=M.ings[M.ings.length-1];ing.a+=amt;const u=clamp((px-g.cx)/g.srx,-.7,.7);let b=M.blobs.find(b=>b.n===ing.n&&Math.abs(b.u-u)<.3);if(!b){b={n:ing.n,c:ing.c,u,v:(Math.random()-.5)*.3,r:.05,a:0};M.blobs.push(b)}b.a+=amt;b.r=Math.min(.75,.08+Math.sqrt(b.a)*.55)}
 /* ----- 단계별 ----- */
 function stepPour(dt,g){const s=st.s,want=down||IN.a,lipX=g.cx-g.rx*.12,lipY=g.cy-g.rx*1.0,visc=s.visc||0;
  if(st.prog<1&&want)st.tilt=Math.min(1.95,st.tilt+dt*3.2);else st.tilt=Math.max(0,st.tilt-dt*2.6);
  const emitting=st.tilt>1.3&&st.prog<1;if(emitting){st.prog=Math.min(1,st.prog+dt*.42);st.anchor=s.powder?0:(.25+visc*.55);
   if(s.powder){for(let i=0;i<5;i++)M.nodes.push({x:lipX+rnd(-6,6),y:lipY,vx:rnd(-25,25),vy:rnd(20,60),p:1});if(Math.random()<.12)snd.hiss()}
   else{M.nodes.push({x:lipX,y:lipY,vx:18+visc*-8,vy:30,born:st.t});if(Math.random()<.08)snd.glug()}}
  else if(st.anchor>0)st.anchor-=dt;
  const gv=s.powder?700:1250-visc*620,surf=g.scy-6;
  for(const n of M.nodes){if(n.land!=null){n.land-=dt;continue}n.vy+=gv*dt;n.x+=n.vx*dt;n.y+=n.vy*dt;if(n.y>=surf){n.y=surf;n.land=s.powder?0:.12;landBlob(g,n.x,s.powder?.012:.03);if(s.powder&&Math.random()<.3)M.fxp.push({x:n.x,y:surf,vx:rnd(-40,40),vy:rnd(-40,-10),t:.6,c:s.c})}}
  M.nodes=M.nodes.filter(n=>n.land==null||n.land>0);
  // 컵/봉지
  x.save();x.translate(lipX,lipY);x.rotate(-st.tilt+.15);const cw=70,ch=96;x.translate(-cw*.1,-6);
  x.fillStyle=s.powder?'#e9d3a6':'rgba(255,255,255,.85)';x.strokeStyle='#2d2a32';x.lineWidth=4;x.beginPath();x.roundRect?x.roundRect(-cw,-ch,cw,ch,10):x.rect(-cw,-ch,cw,ch);x.fill();x.stroke();
  if(!s.powder){x.fillStyle=s.c;x.fillRect(-cw+5,-ch*(.2+.6*(1-st.prog))+0,cw-10,ch*(.15+.6*(1-st.prog))-6)}
  x.fillStyle='#2d2a32';x.font='14px Jua, sans-serif';x.textAlign='center';x.save();x.translate(-cw/2,-ch/2);x.rotate(st.tilt-.15);x.fillText(s.ing,0,0);x.restore();x.restore();
  // 흐름: 점 사이가 멀어질수록 가늘어지는 줄 → 늘어나는 반죽
  const live=M.nodes;if(s.powder){live.forEach(n=>{x.fillStyle=s.c==='#ffffff'?'#f3f3f3':s.c;x.strokeStyle='rgba(0,0,0,.15)';x.beginPath();x.arc(n.x,n.y,2.4,0,7);x.fill();x.stroke()})}
  else if(live.length){const pts=live.slice();if(emitting||st.anchor>0)pts.push({x:lipX,y:lipY});const base=8+visc*9;x.lineCap='round';
   const segs=[];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],d=Math.hypot(b.x-a.x,b.y-a.y);if(d>140&&!(i===pts.length-1&&st.anchor>0))continue;let w=base*clamp(12/Math.max(d,.1),.12,1.25);if(i===pts.length-1&&!emitting)w=Math.max(1.2,w*Math.max(.15,st.anchor));segs.push([a,b,w])}
   const light=['#ffffff','#fbfbf5','#fffaf0','#fffdf5'].includes(s.c);
   x.strokeStyle=light?'#ddd6c6':rgb(shade(hex(s.c),.8));segs.forEach(([a,b,w])=>{x.lineWidth=w+3;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
   x.strokeStyle=s.c;segs.forEach(([a,b,w])=>{x.lineWidth=w;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
   x.strokeStyle='rgba(255,255,255,.55)';segs.forEach(([a,b,w])=>{if(w<4)return;x.lineWidth=w*.25;x.beginPath();x.moveTo(a.x-w*.25,a.y);x.lineTo(b.x-w*.25,b.y);x.stroke()})}
  if(st.prog>=1&&!M.nodes.length&&st.tilt<.2)st.done=true}
 function stepMix(dt,g){const s=st.s;let d=0;if(down&&st.lastA!=null){const a=Math.atan2((ptr.y-g.scy)*(g.srx/g.sry),ptr.x-g.cx);d=a-st.lastA;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;st.lastA=a}else if(down){st.lastA=Math.atan2((ptr.y-g.scy)*(g.srx/g.sry),ptr.x-g.cx)}
  if(!down)st.lastA=null;if(IN.a)d=7*dt;
  M.swirl+=d*1.4;st.prog=Math.min(1,st.prog+Math.abs(d)/(Math.PI*2*s.turns));st.spd=(st.spd||0)*.9+Math.min(1.5,Math.abs(d)/dt/8)*.1;
  if(Math.abs(d)>.02){st.snT=(st.snT||0)-dt;if(st.snT<=0){snd.swish();st.snT=.28}}
  bowl(g);const tp=IN.a?{x:g.cx+Math.cos(M.swirl)*g.srx*.5,y:g.scy+Math.sin(M.swirl)*g.sry*.5}:ptr;x.save();x.font='54px serif';x.textAlign='center';x.textBaseline='middle';x.translate(tp.x,tp.y-20);x.rotate(Math.sin(M.swirl)*.3);x.fillText(s.tool,0,0);x.restore();
  bar(st.prog,'섞기');if(st.prog>=1){M.base=avg();M.blobs=[];M.dust=[];st.spd=0;st.done=true}}
 function stepStretch(dt,g){const s=st.s;M.dough=true;bowl(g);const bx=g.cx,by=g.scy-g.srx*.2;let tip=null;
  if(IN.a){st.t2=(st.t2||0)+dt;const k=(Math.sin(st.t2*3)+1)/2;tip={x:bx+Math.sin(st.t2)*30,y:by-k*Math.min(220,Hd*.4)}}else if(down)tip={x:ptr.x,y:Math.min(ptr.y,by)};
  if(tip){st.tip=tip;st.snap=0}else if(st.tip){st.snap=(st.snap||0)+dt*4;st.tip={x:st.tip.x+(bx-st.tip.x)*st.snap,y:st.tip.y+(by-st.tip.y)*st.snap};if(st.snap>=1)st.tip=null}
  const T=st.tip;if(T){const dx=T.x-bx,dy=T.y-by,dist=Math.hypot(dx,dy),nx=-dy/(dist||1),ny=dx/(dist||1),wb=g.srx*.34,wt=20,wn=Math.max(5,g.srx*.24-dist*.11),mx=(bx+T.x)/2,my=(by+T.y)/2;
   const c=M.base||avg();x.fillStyle=rgb(c);x.strokeStyle=rgb(shade(c,.7));x.lineWidth=3;x.beginPath();x.moveTo(bx+nx*wb,by+ny*wb);x.quadraticCurveTo(mx+nx*wn,my+ny*wn,T.x+nx*wt,T.y+ny*wt);x.arc(T.x,T.y,wt,Math.atan2(ny,nx),Math.atan2(ny,nx)+Math.PI,true);x.quadraticCurveTo(mx-nx*wn,my-ny*wn,bx-nx*wb,by-ny*wb);x.closePath();x.fill();x.stroke();
   x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(T.x-6,T.y-6,6,4,0,0,7);x.fill();
   const need=Math.min(170,Hd*.3);if(dist>need&&!st.pulled){st.pulled=true;snd.boing();toast('쭈욱~ 쫀득쫀득!')}if(dist<need*.4&&st.pulled){st.pulled=false;st.pulls++;snd.pop()}}
  else if(st.pulled){st.pulled=false;st.pulls++;snd.pop()}
  bar(st.pulls/s.pulls,`늘리기 ${st.pulls}/${s.pulls}`);if(st.pulls>=s.pulls)st.done=true}
 function stepHeat(dt,g){const s=st.s,on=down||IN.a;st.temp=clamp(st.temp+(on?.15:-.09)*dt,0,1);const T=st.temp;
  if(s.oven){const ow=Math.min(Wd*.6,340),oh=ow*.62,ox=g.cx-ow/2,oy=g.cy-oh*.7;x.fillStyle='#d9dde3';x.strokeStyle='#2d2a32';x.lineWidth=4;x.fillRect(ox,oy,ow,oh);x.strokeRect(ox,oy,ow,oh);
   x.fillStyle=on?`rgba(255,140,40,${.25+T*.5})`:'#30343c';x.fillRect(ox+20,oy+20,ow-40,oh-56);x.strokeRect(ox+20,oy+20,ow-40,oh-56);
   const bc=T<.9?lerpC([243,227,195],[214,140,58],clamp(T/.8,0,1)):lerpC([214,140,58],[90,50,20],(T-.9)/.1);for(let i=0;i<3;i++){const bxp=ox+ow*(.28+i*.22),byp=oy+oh*.45;x.fillStyle=rgb(bc);x.beginPath();x.ellipse(bxp,byp,ow*.08*(1+T*.15),oh*.12*(1+T*.15),0,0,7);x.fill();x.strokeStyle=rgb(shade(bc,.7));x.lineWidth=2;x.stroke()}
   x.fillStyle='#2d2a32';x.font='16px Jua, sans-serif';x.textAlign='center';x.fillText(on?'🔥 굽는 중…':'오븐 (꾹 누르면 켜져요)',g.cx,oy+oh-14)}
  else{if(on){for(let i=0;i<7;i++){const fx2=g.cx-g.rx*.6+i*g.rx*.2,fh=18+Math.random()*16*(.5+T);x.fillStyle=i%2?'#ff9f1c':'#ff4d1c';x.beginPath();x.moveTo(fx2-10,g.cy+g.rx*.82);x.quadraticCurveTo(fx2,g.cy+g.rx*.82-fh*2,fx2+10,g.cy+g.rx*.82);x.fill()}}
   x.fillStyle='#444';x.fillRect(g.cx-g.rx*.9,g.cy+g.rx*.8,g.rx*1.8,14);
   if(s.lumps){M.ings.length||M.ings.push({c:hex(s.pool),a:5,n:'마시멜로'});M.base=lerpC([215,222,230],hex(s.pool),clamp((T-.15)/.45,0,1))}
   if(s.syrup){M.base=lerpC([235,240,245],[232,168,60],clamp((T-.2)/.6,0,1));M.blobs=[]}
   bowl(g,true);
   if(s.lumps){const melt=clamp((T-.2)/.45,0,1);M.lumps=1-melt;x.save();surfClip(g);for(let i=0;i<6;i++){const a=i*1.05,r=g.srx*.45;x.fillStyle=rgb(hex(s.lumps));x.strokeStyle='#e8d8bf';x.lineWidth=2;x.beginPath();x.arc(g.cx+Math.cos(a)*r*.6,g.scy+Math.sin(a)*r*.3,g.srx*.16*(1-melt*.9),0,7);x.fill();x.stroke()}x.restore()}
   if(T>.45){x.save();surfClip(g);for(let i=0;i<Math.floor(T*12);i++){x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=2;x.beginPath();x.arc(g.cx+Math.sin(st.t*3+i*2)*g.srx*.7,g.scy+Math.cos(st.t*2+i)*g.sry*.6,3+((st.t*5+i)%5),0,7);x.stroke()}x.restore();
    x.fillStyle='rgba(255,255,255,.5)';x.font='30px serif';x.fillText('♨️',g.cx+Math.sin(st.t)*20,g.cy-g.rx*.6-((st.t*40)%30))}}
  if(on&&T>.4){st.szT=(st.szT||0)-dt;if(st.szT<=0){snd.sizzle();st.szT=.5}}
  const zx=Wd-46,zy=Hd*.15,zh=Hd*.55;x.fillStyle='#fff';x.strokeStyle='#2d2a32';x.lineWidth=3;x.fillRect(zx,zy,24,zh);x.fillStyle='#7bdc8a';x.fillRect(zx,zy+zh*(1-.8),24,zh*.2);x.strokeRect(zx,zy,24,zh);x.fillStyle=T>.8?'#ff3b3b':'#ff9f1c';x.fillRect(zx+5,zy+zh*(1-T),14,zh*T);x.fillStyle='#2d2a32';x.font='13px Jua';x.textAlign='center';x.fillText('온도',zx+12,zy-8);
  if(T>=.6&&T<=.8){st.zone+=dt;msgM('딱 좋아요! 그대로 유지해요 👍')}else if(T>.8&&T<.97)msgM('너무 뜨거워요! 손을 떼서 식혀요');else if(T<.6)msgM(on?'데우는 중…':'꾹 누르고 있으면 불이 켜져요 🔥');
  if(T>=.97){snd.bad();toast('앗, 탈 뻔했어요! 조금 식혀서 다시 해요');st.temp=.35;st.zone=Math.max(0,st.zone-.5)}
  bar(st.zone/1.2,'알맞은 온도 유지');if(st.zone>=1.2){if(s.lumps){M.base=hex(s.pool)}st.done=true}}
 function msgM(m){const e=$('#mkTxt');if(e&&e.textContent!==m)e.textContent=m}
 function skewerDraw(cx,top,coat){x.strokeStyle='#c9a36b';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(cx,top);x.lineTo(cx,top+Hd*.42);x.stroke();
  x.font='46px serif';x.textAlign='center';x.textBaseline='middle';M.fruits.forEach((f,i)=>{const fy=top+Hd*.4-i*46;x.fillText(f,cx,fy);if(coat>0){x.fillStyle=`rgba(240,170,60,${coat*.45})`;x.beginPath();x.arc(cx,fy,24,0,7);x.fill();x.fillStyle=`rgba(255,255,255,${coat*.8})`;x.beginPath();x.ellipse(cx-8,fy-10,6,3,-.5,0,7);x.fill()}})}
 function stepSkewer(dt,g){const s=st.s;skewerDraw(g.cx,Hd*.12,0);if(st.tap){st.tap=false;if(M.fruits.length<s.fruits.length){M.fruits.push(s.fruits[M.fruits.length]);snd.pop()}}
  bar(M.fruits.length/s.fruits.length,'과일 꽂기');if(M.fruits.length>=s.fruits.length)st.done=true}
 function stepDip(dt,g){const potY=Hd*.68,surf=potY;const G2={cx:g.cx,cy:potY,rx:g.rx,ry:g.ry,scy:potY+g.ry*.12,srx:g.srx,sry:g.sry};M.base=[232,168,60];M.blobs=[];bowl(G2,true);
  let y=st.sk;if(IN.a){st.t3=(st.t3||0)+dt;y=Hd*.05+(Math.sin(st.t3*2.2)+1)/2*Hd*.45}else if(down)y=clamp(ptr.y-Hd*.2,Hd*.02,Hd*.5);st.sk=y;
  const bottom=y+Hd*.4+24;const inS=bottom>surf+10;if(inS&&!st.inS){snd.splash()}if(!inS&&st.inS){st.dips++;M.coat=Math.min(1,M.coat+.5);snd.glug();for(let i=0;i<8;i++)M.fxp.push({x:g.cx+rnd(-20,20),y:bottom-10,vx:rnd(-5,5),vy:rnd(40,120),t:1,c:'#e8a83c'})}st.inS=inS;
  skewerDraw(g.cx,y,M.coat);bar(st.dips/2,`시럽 입히기 ${st.dips}/2`);if(st.dips>=2&&!inS)st.done=true}
 function stepTop(dt,g){const s=st.s;if(M.fruits.length)skewerDraw(g.cx,Hd*.12,M.coat);else bowl(g);
  if(st.tap){st.tap=false;const q=st.tapP;if(Math.hypot((q.x-g.cx)/g.srx,(q.y-g.scy)/g.sry)<1.1){st.count++;snd.pop();
   if(s.dust){for(let i=0;i<22;i++)M.dust.push({x:q.x+rnd(-22,22),y:q.y+rnd(-10,10),r:Math.random()*2+1,c:s.dust});M.fxp.push({x:q.x,y:q.y,vx:0,vy:-20,t:.6,c:s.dust,puff:1})}
   else M.decos.push({e:s.items[st.count%s.items.length],x:q.x,y:q.y})}else msgM('그릇 안을 톡톡 눌러요')}
  bar(st.count/s.count,'토핑');if(st.count>=s.count)st.done=true}
 function stepWait(dt,g){const s=st.s;if(M.fruits.length)skewerDraw(g.cx,Hd*.12,M.coat);else bowl(g);st.prog=Math.min(1,st.prog+dt/s.sec);if(s.rise){M.rise=1+st.prog*.35}
  if(Math.random()<.2)M.fxp.push({x:g.cx+rnd(-g.rx,g.rx),y:g.cy+rnd(-60,20),vx:rnd(-10,10),vy:-30,t:1.4,e:s.fx});bar(st.prog,s.rise?'발효 중… 몽글몽글':'기다리는 중…');if(st.prog>=1)st.done=true}
 function bar(p,label){const w=Math.min(300,Wd*.6),bx=(Wd-w)/2,by=14;x.fillStyle='#fff';x.strokeStyle='#2d2a32';x.lineWidth=3;x.fillRect(bx,by,w,16);x.fillStyle='#7bdc8a';x.fillRect(bx,by,w*clamp(p,0,1),16);x.strokeRect(bx,by,w,16);x.fillStyle='#2d2a32';x.font='14px Jua, sans-serif';x.textAlign='center';x.textBaseline='top';x.fillText(label,Wd/2,by+20);x.textBaseline='alphabetic'}
 function loop(t){if(!el.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;st.t+=dt;const g=G0();
  x.clearRect(0,0,Wd,Hd);const bg=x.createLinearGradient(0,0,0,Hd);bg.addColorStop(0,'#fff7ea');bg.addColorStop(.62,'#ffe8cc');bg.addColorStop(.62,'#d9a36b');bg.addColorStop(1,'#c18a52');x.fillStyle=bg;x.fillRect(0,0,Wd,Hd);
  const s=st.s;if(s.t==='pour'){bowl(g);stepPour(dt,g);bar(st.prog,s.ing+' 붓기')}else({mix:stepMix,stretch:stepStretch,heat:stepHeat,skewer:stepSkewer,dip:stepDip,top:stepTop,wait:stepWait})[s.t](dt,g);
  M.fxp=M.fxp.filter(p=>(p.t-=dt)>0);M.fxp.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.puff?0:60*dt;x.globalAlpha=Math.min(1,p.t*1.5);if(p.e){x.font='26px serif';x.fillText(p.e,p.x,p.y)}else{x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.puff?18*(1-p.t)+6:3,0,7);x.fill()}x.globalAlpha=1});
  if(st.done&&!st.adv){st.adv=true;setTimeout(()=>{if(el.isConnected)next()},450)}
  raf=requestAnimationFrame(loop)}
 const P=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 cv.addEventListener('pointerdown',e=>{ac();down=true;ptr=P(e);st.tap=true;st.tapP=ptr;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{ptr=P(e)});['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>{down=false}));
 setStep();raf=requestAnimationFrame(loop)}
