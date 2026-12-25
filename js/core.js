/* ===== core: 상태·저장·소리·그림·물건·패널·자판·계절 ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stage=$('#stage'),ov=$('#overlay'),toastEl=$('#toast');
const KINDS={bear:'아기곰',rabbit:'아기토끼',dog:'아기강아지',cat:'아기고양이'};
const ADULT={bear:'곰',rabbit:'토끼',dog:'강아지',cat:'고양이'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const clone=o=>o==null?o:JSON.parse(JSON.stringify(o));
const batchim=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28>0};
const eul=w=>w+(batchim(w)?'을':'를'),iga=w=>w+(batchim(w)?'이':'가'),wa=w=>w+(batchim(w)?'과':'와');

/* ---------- 상태와 저장 ---------- */
const KEY='animalLife.v2';
const NEW=()=>({char:null,coins:100,bag:[],suit:Array(8).fill(null),album:[],deco:[],keycaps:[],claimed:{},spring:{pieces:[],done:false},summer:{won:false,wins:0},autumn:{lv:1,jump:0},winter:{won:false,clear:[],eggs:[]},learned:{},life:null,adv:null});
let S=NEW(),savedLife=null,savedAdv=null,dirty=false;
const MODE={life:false,adv:false};
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.char){S=Object.assign(NEW(),d);savedLife=d.life||null;savedAdv=d.adv||null}}catch(e){}
S.life=null;S.adv=null;
function persist(){try{localStorage.setItem(KEY,JSON.stringify({...S,life:savedLife,adv:savedAdv}))}catch(e){}}
function markDirty(){dirty=true;const d=$('#dirtyDot');if(d)d.hidden=false}
function saveAll(){if(MODE.life)savedLife=clone(S.life);if(MODE.adv)savedAdv=clone(S.adv);persist();dirty=false;$('#dirtyDot').hidden=true;snd.ding();toast(MODE.life?'💾 라이프모드를 저장했어요! 다음에 그대로 이어서 해요':MODE.adv?'💾 모험을 저장했어요! 다음에 그대로 이어서 해요':'💾 저장했어요!')}

/* ---------- 타이머 ---------- */
let T=[];
const later=(f,ms)=>{const id=setTimeout(f,ms);T.push(id);return id};
const every=(f,ms)=>{const id=setInterval(f,ms);T.push(id);return id};
const clearTimers=()=>{T.forEach(t=>{clearTimeout(t);clearInterval(t)});T=[]};

/* ---------- 소리 ---------- */
let AC;
const ac=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC};
function tone(f,d,type='sine',vol=.18,f2,delay=0){const a=ac();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,vol=.3,from=2000,to=200,type='bandpass',delay=0){const a=ac();if(!a)return;const n=Math.max(1,Math.floor(a.sampleRate*d)),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+delay;s.buffer=b;f.type=type;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.value=vol;s.connect(f).connect(g).connect(a.destination);s.start(t)}
const snd={
 pop(){noise(.18,.6,1800,300);tone(700,.15,'triangle',.25,120)},
 coin(){tone(988,.08,'square',.07);tone(1319,.25,'square',.07,null,.08)},
 good(){[523,659,784].forEach((f,i)=>tone(f,.18,'triangle',.2,null,i*.09))},
 win(){[523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.2,null,i*.12))},
 bad(){tone(180,.3,'sawtooth',.12,120)},
 click(){tone(880,.05,'triangle',.1)},
 whoosh(){noise(.6,.35,300,3000)},
 ding(){tone(1046,.5,'sine',.2);tone(1568,.6,'sine',.12,null,.12)},
 yum(){tone(400,.1,'triangle',.2,600);tone(450,.12,'triangle',.2,700,.15)},
 snap(){noise(.08,.5,4000,4000);tone(2000,.05,'square',.06)},
 plane(){noise(2.5,.22,150,600)},
 crunch(){noise(.12,.5,3000,900,'highpass');noise(.08,.3,5000,2000,'highpass',.05)},
 splash(){noise(.5,.5,800,200,'lowpass');tone(300,.2,'sine',.1,120)},
 glug(){tone(rnd(140,220),.12,'sine',.25,rnd(260,380))},
 hiss(){noise(.25,.2,6000,3000,'highpass')},
 swish(){noise(.22,.25,500,1400)},
 sizzle(){noise(.4,.18,7000,5000,'highpass')},
 boing(){tone(220,.35,'sine',.25,660)},
 bonk(p=1){tone(600+p*300,.12,'square',.15,150);noise(.1,.4,1500,400)},
 jump(){tone(330,.16,'square',.08,880)},
 slice(){noise(.12,.4,3000,6000,'highpass')},
 step(){noise(.05,.12,400,200,'lowpass')},
 tok(){tone(1200,.04,'square',.1);noise(.03,.2,3000,3000)},
 wave(){noise(1.6,.3,400,1200,'lowpass');noise(1.6,.2,1200,300,'lowpass',.9)},
 cry(){tone(700,.4,'triangle',.15,900);tone(800,.5,'triangle',.12,1000,.45)}
};

/* ---------- 캐릭터 그림 (머리·몸이 한 덩어리로 이어진 외곽선) ---------- */
const PAL={bear:{f:'#c98d5a',d:'#8a5a33',l:'#f1d2ae',i:'#f0b98a',s:'#5e3a20'},rabbit:{f:'#fbf6f1',d:'#e9d9cc',l:'#ffffff',i:'#ffb7c5',s:'#8f7b6c'},dog:{f:'#f3d29b',d:'#9b6a3c',l:'#fff4e2',i:'#ffd9b0',s:'#7d552d'},cat:{f:'#f6a85b',d:'#d9772b',l:'#ffe9d2',i:'#ffc2cf',s:'#8f4614'}};
/* o.closed: 눈 감음(갓 태어남) */
function animalSVG(k,o={}){const p=PAL[k]||PAL.bear,F=p.f;
 const sil=[];let tail='';// 외곽선이 함께 그려질 실루엣 (몸→목→머리 순서로 겹쳐 이어짐)
 const T2=(d,w)=>`<path d="${d}" fill="none" stroke="${p.s}" stroke-width="${w+6}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${F}" stroke-width="${w}" stroke-linecap="round"/>`;
 if(k==='bear')sil.push(`<circle cx="98" cy="146" r="7"/>`);
 if(k==='rabbit')sil.push(`<circle cx="96" cy="148" r="10"/>`);
 if(k==='dog')tail=T2('M86 138 Q112 128 106 104',9);
 if(k==='cat')tail=T2('M86 146 Q118 146 110 112 Q108 102 100 104',8);
 if(k==='bear')sil.push(`<circle cx="25" cy="32" r="15"/><circle cx="95" cy="32" r="15"/>`);
 if(k==='rabbit')sil.push(`<ellipse cx="43" cy="18" rx="11" ry="28" transform="rotate(-8 43 18)"/><ellipse cx="77" cy="18" rx="11" ry="28" transform="rotate(8 77 18)"/>`);
 if(k==='cat')sil.push(`<path d="M24 46 L30 6 L60 26 Z" stroke-linejoin="round"/><path d="M96 46 L90 6 L60 26 Z" stroke-linejoin="round"/>`);
 sil.push(`<ellipse cx="42" cy="158" rx="13" ry="9"/><ellipse cx="78" cy="158" rx="13" ry="9"/>`,
  `<path d="M28 108 Q24 150 44 156 L76 156 Q96 150 92 108 Q86 92 60 92 Q34 92 28 108 Z"/>`,
  `<ellipse cx="29" cy="122" rx="10" ry="17" transform="rotate(22 29 122)"/><ellipse cx="91" cy="122" rx="10" ry="17" transform="rotate(-22 91 122)"/>`,
  `<rect x="40" y="84" width="40" height="30" rx="12"/>`,
  `<ellipse cx="60" cy="62" rx="42" ry="39"/>`);
 if(k==='dog')sil.push(`<ellipse cx="22" cy="58" rx="12" ry="25" transform="rotate(18 22 58)" fill="${p.d}"/><ellipse cx="98" cy="58" rx="12" ry="25" transform="rotate(-18 98 58)" fill="${p.d}"/>`);
 const outline=sil.join('').replace(/ fill="#[^"]*"/g,'');
 const fills=sil.join('');
 let inner='';
 if(k==='bear')inner+=`<circle cx="25" cy="32" r="8" fill="${p.i}"/><circle cx="95" cy="32" r="8" fill="${p.i}"/>`;
 if(k==='rabbit')inner+=`<ellipse cx="43" cy="20" rx="5" ry="20" fill="${p.i}" transform="rotate(-8 43 18)"/><ellipse cx="77" cy="20" rx="5" ry="20" fill="${p.i}" transform="rotate(8 77 18)"/>`;
 if(k==='cat')inner+=`<path d="M31 38 L34 16 L49 27 Z" fill="${p.i}"/><path d="M89 38 L86 16 L71 27 Z" fill="${p.i}"/>`;
 if(k==='dog')inner+=`<ellipse cx="78" cy="54" rx="12" ry="10" fill="${p.d}" opacity=".4"/>`;
 inner+=`<ellipse cx="60" cy="130" rx="19" ry="20" fill="${p.l}"/><ellipse cx="60" cy="76" rx="18" ry="12.5" fill="${p.l}"/>`;
 inner+=o.closed?`<path d="M38 59 Q44 64 50 59 M70 59 Q76 64 82 59" stroke="#2a1f1a" stroke-width="2.8" fill="none" stroke-linecap="round"/>`:
  `<circle cx="44" cy="58" r="5.8" fill="#2a1f1a"/><circle cx="76" cy="58" r="5.8" fill="#2a1f1a"/><circle cx="46" cy="55.6" r="2" fill="#fff"/><circle cx="78" cy="55.6" r="2" fill="#fff"/>`;
 inner+=`<circle cx="34" cy="72" r="6.5" fill="#ff8fa3" opacity=".45"/><circle cx="86" cy="72" r="6.5" fill="#ff8fa3" opacity=".45"/>
<ellipse cx="60" cy="70" rx="5" ry="3.6" fill="${k==='rabbit'?'#ff8fa3':'#3a2a24'}"/>
<path d="M54 76 Q57 81 60 75 Q63 81 66 76" stroke="#3a2a24" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M50 157 v-6 M60 157 v-7 M70 157 v-6" stroke="${p.s}" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>`;
 if(k==='cat')inner+=`<g stroke="${p.s}" stroke-width="1.5" stroke-linecap="round" opacity=".8"><path d="M40 74 L22 70M40 78 L22 80M80 74 L98 70M80 78 L98 80"/></g>`;
 return `<svg viewBox="0 -10 120 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="60" cy="166" rx="40" ry="6" fill="rgba(0,0,0,.15)"/>${tail}<g fill="${p.s}" stroke="${p.s}" stroke-width="6" stroke-linejoin="round">${outline}</g><g fill="${F}">${fills}</g>${inner}</svg>`}
/* 주인(사람 아이) */
function humanSVG(){const sk='#ffd9b8',sh='#ff8fb1',hr='#5a3825',s='#4a2d1a';
 const sil=`<ellipse cx="46" cy="160" rx="12" ry="8"/><ellipse cx="74" cy="160" rx="12" ry="8"/><rect x="40" y="132" width="16" height="28" rx="6"/><rect x="64" y="132" width="16" height="28" rx="6"/><path d="M30 104 Q28 140 40 142 L80 142 Q92 140 90 104 Q84 90 60 90 Q36 90 30 104Z"/><ellipse cx="27" cy="118" rx="9" ry="18" transform="rotate(16 27 118)"/><ellipse cx="93" cy="118" rx="9" ry="18" transform="rotate(-16 93 118)"/><rect x="48" y="80" width="24" height="18" rx="8"/><circle cx="60" cy="54" r="34"/>`;
 return `<svg viewBox="0 -10 120 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="60" cy="166" rx="38" ry="6" fill="rgba(0,0,0,.15)"/><g fill="${s}" stroke="${s}" stroke-width="6" stroke-linejoin="round">${sil}<path d="M24 54 Q22 14 60 16 Q98 14 96 54 Q88 34 60 34 Q34 34 24 54Z"/></g>
<g><ellipse cx="46" cy="160" rx="12" ry="8" fill="#ffffff"/><ellipse cx="74" cy="160" rx="12" ry="8" fill="#ffffff"/><rect x="40" y="132" width="16" height="28" rx="6" fill="#3a6fd8"/><rect x="64" y="132" width="16" height="28" rx="6" fill="#3a6fd8"/>
<ellipse cx="27" cy="118" rx="9" ry="18" transform="rotate(16 27 118)" fill="${sk}"/><ellipse cx="93" cy="118" rx="9" ry="18" transform="rotate(-16 93 118)" fill="${sk}"/>
<path d="M30 104 Q28 140 40 142 L80 142 Q92 140 90 104 Q84 90 60 90 Q36 90 30 104Z" fill="${sh}"/><rect x="48" y="80" width="24" height="18" rx="8" fill="${sk}"/><circle cx="60" cy="54" r="34" fill="${sk}"/>
<path d="M24 54 Q22 14 60 16 Q98 14 96 54 Q88 34 60 34 Q34 34 24 54Z" fill="${hr}"/></g>
<circle cx="47" cy="56" r="5" fill="#2a1f1a"/><circle cx="73" cy="56" r="5" fill="#2a1f1a"/><circle cx="49" cy="54" r="1.7" fill="#fff"/><circle cx="75" cy="54" r="1.7" fill="#fff"/>
<circle cx="38" cy="68" r="6" fill="#ff8fa3" opacity=".45"/><circle cx="82" cy="68" r="6" fill="#ff8fa3" opacity=".45"/><path d="M52 70 Q60 77 68 70" stroke="#3a2a24" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`}
const mini=(k,o)=>`<div class="mini">${k==='human'?humanSVG():animalSVG(k,o)}</div>`;
function svgImg(svg){const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);return i}

/* ---------- 물건 사전 ---------- */
const ITEMS=[
 [['여권'],'🛂','show','','여권을 보여줬어요. 입국 심사 통과!'],
 [['선글라스','썬글라스','안경'],'🕶️','wear','eyes'],[['물안경','수경'],'🥽','wear','eyes'],[['안대'],'😴','mask'],
 [['모자','밀짚모자'],'👒','wear','head'],[['야구모자','캡모자'],'🧢','wear','head'],[['머리띠','리본','머리핀'],'🎀','wear','head'],[['왕관'],'👑','wear','head'],[['산타모자'],'🎅','wear','head'],[['루돌프'],'🦌','wear','head'],[['마녀모자'],'🧙','wear','head'],
 [['헤드폰','이어폰'],'🎧','wear','head','신나는 음악이 들려요 🎵'],
 [['수영복'],'🩱','wear','body','수영복을 입었어요. 바다(위쪽)로 걸어가면 수영해요!'],[['튜브','구명조끼'],'🛟','wear','body','튜브를 꼈어요. 바다에 들어가 봐요!'],
 [['여름 코스튬','여름코스튬','하와이'],'🌺','wear','head','여름 코스튬! 알로하~'],
 [['카메라','사진기'],'📷','photo'],[['휴대폰','핸드폰','스마트폰','폰'],'📱','photo'],
 [['우산','양산','우비','비옷'],'☂️','umbrella'],
 [['선크림','썬크림','로션'],'🧴','fx','✨','선크림을 꼼꼼히 발랐어요. 햇빛 걱정 끝!'],
 [['칫솔','치약'],'🪥','fx','🫧','치카치카! 이가 반짝반짝해요'],[['비누','샴푸'],'🧼','fx','🫧','보글보글 깨끗해졌어요'],
 [['물티슈','휴지'],'🧻','fx','✨','손을 깨끗하게 닦았어요'],
 [['수건','타월','돗자리','잠옷','베개','목베개','침낭','이불'],'🛌','rest'],
 [['티셔츠','옷','셔츠'],'👕','wear','body'],[['원피스','드레스'],'👗','wear','body'],[['패딩','코트','잠바','점퍼'],'🧥','wear','body'],
 [['목도리','스카프'],'🧣','wear','neck'],[['장갑'],'🧤','wear','hand'],
 [['양말'],'🧦','fx','💕','양말을 신었더니 발이 따뜻해요'],[['신발','운동화','슬리퍼','샌들'],'👟','run'],
 [['책','동화책','공책','일기장'],'📖','fx','💭','책을 읽어요. 이야기가 너무 재밌어요!'],
 [['색연필','크레파스','연필','스케치북'],'🖍️','fx','🎨','멋진 풍경을 그렸어요!'],
 [['충전기','보조배터리'],'🔋','fx','⚡','휴대폰을 충전했어요. 배터리 100%!'],[['노트북','태블릿'],'💻','fx','🎬','영화를 봤어요. 정말 재밌다!'],[['게임기'],'🎮','fx','⭐','게임에서 이겼어요! 레벨 업!'],
 [['벚꽃 키캡','벚꽃키캡','키캡'],'🌸','keycap'],[['파도소리 왁뿌볼','왁뿌볼'],'🫧','waveball'],
 [['간식','과자','쿠키','쫀득쿠키'],'🍪','eat'],[['사탕','솜사탕','탕후루'],'🍭','eat'],[['초콜릿','초콜렛'],'🍫','eat'],[['바나나'],'🍌','eat'],[['사과'],'🍎','eat'],[['김밥','도시락','주먹밥'],'🍙','eat'],[['샌드위치'],'🥪','eat'],[['빵','소금빵'],'🥐','eat'],[['아이스크림','요거트'],'🍨','eat'],[['물고기','생선'],'🐟','eat'],[['케이크'],'🍰','eat'],
 [['물','생수','물병'],'💧','drink'],[['주스','음료'],'🧃','drink'],[['우유'],'🥛','drink'],[['라떼','말차'],'🍵','drink'],
 [['공','축구공','비치볼','농구공'],'⚽','ball'],[['썰매','스키'],'🛷','sled'],
 [['지도'],'🗺️','map'],[['삽','양동이','모래놀이'],'🪣','build'],
 [['인형','곰인형','애착인형'],'🧸','fx','💗','꼬옥 안아줬어요. 포근해요'],
 [['약','밴드','반창고'],'💊','fx','💚','아픈 곳이 다 나았어요!'],[['지갑','돈','용돈','복주머니'],'👛','fx','🪙','지갑이 든든해요!'],
 [['텐트'],'⛺','tent'],[['손전등','랜턴','후레쉬'],'🔦','light'],
 [['풍선'],'🎈','wear','hand'],[['꽃'],'🌷','wear','hand'],[['낚싯대','낚시'],'🎣','fishitem'],[['시계'],'⌚','fx','⏰','지금은 즐거운 시간!'],[['선물','선물상자'],'🎁','fx','🎉','선물을 열었어요! 와아!']
];
function item(name){const n=name.replace(/\s/g,'');let best=null,bl=0;for(const it of ITEMS)for(const k of it[0]){const kk=k.replace(/\s/g,'');if(n.includes(kk)&&kk.length>bl){best=it;bl=kk.length}}
 if(!best)return{n:name,e:'🎁',act:'gen'};return{n:name,e:best[1],act:best[2],x:best[3],msg:best[4]}}

/* ---------- 계절과 날짜 ---------- */
const SEASON={spring:{n:'봄',e:'🌸'},summer:{n:'여름',e:'☀️'},autumn:{n:'가을',e:'🍁'},winter:{n:'겨울',e:'❄️'}};
const seasonOf=m=>m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter';
function curMonth(){return MODE.life&&S.life?S.life.month:new Date().getMonth()+1}
function season(){return seasonOf(curMonth())}
const SPECIAL=[['01-01','새해','🎍','새해 복 많이 받으세요!','복주머니',50],['02-14','밸런타인데이','💝','달콤한 초콜릿 선물!','초콜릿',20],['05-05','어린이날','🎈','어린이날 축하해요!','풍선',30],['10-31','할로윈','🎃','사탕 안 주면 장난칠 거야!','마녀모자',30],['12-24','크리스마스 이브','🎄','메리 크리스마스 이브!','산타모자',30],['12-25','크리스마스','🎅','메리 크리스마스!','루돌프 머리띠',30],
 ['2027-02-06','설날','🧧','새해 복 많이 받아요!','복주머니',50],['2027-02-07','설날','🧧','새해 복 많이 받아요!','복주머니',50],['2026-09-25','추석','🌕','풍성한 한가위 보내요!','송편',30],['2027-09-15','추석','🌕','풍성한 한가위 보내요!','송편',30]];
function todayEvent(){if(MODE.life&&S.life){const l=S.life;if(l.day>1&&(l.day-1)%3===0&&!l.partyDone)return{key:'life-bd-'+l.day,n:'생일',e:'🎂',m:`${l.name||'우리 아기'}의 생일이에요!`,item:'케이크',coins:20};return null}
 const d=new Date(),md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),ymd=d.getFullYear()+'-'+md;
 const e=SPECIAL.find(x=>x[0]===md||x[0]===ymd);return e?{key:d.getFullYear()+'-'+e[1]+'-'+md,n:e[1],e:e[2],m:e[3],item:e[4],coins:e[5]}:null}
function updateSeasonBadge(){const s=SEASON[season()];const b=$('#seasonBadge');if(MODE.life&&S.life)b.textContent=`${s.e} ${s.n} · ${S.life.month}월`;else{const d=new Date();b.textContent=`${s.e} ${s.n} · ${d.getMonth()+1}/${d.getDate()}`}}

/* ---------- 화면 도구 ---------- */
function updateCoins(b){$('#coins').textContent=S.coins;if(b){const c=$('.coins');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}}
let tt;function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),2400)}
function pay(n){if(S.coins<n){snd.bad();toast('코인이 부족해요! 알바 모집원을 찾아 알바를 해 봐요 💼');return false}S.coins-=n;persist();updateCoins(true);snd.coin();return true}
function earn(n){if(!n)return;S.coins+=n;persist();updateCoins(true);snd.coin()}
function addBag(n){S.bag.push(n);S.bag=S.bag.slice(-60);persist()}
function coinRain(n=14){for(let i=0;i<n;i++){const c=document.createElement('span');c.className='coin coinfall';c.style.left=rnd(5,95)+'%';c.style.animationDelay=(i*.06)+'s';stage.appendChild(c);setTimeout(()=>c.remove(),2200)}}
/* 패널 (대화창) */
function panel(html,a){ov.innerHTML=`<div class="pbg" data-a="pclose"></div><div class="panel" role="dialog">${html}</div>`;ov.classList.add('on');ov._acts=a||{}}
function closePanel(){ov.classList.remove('on');ov.innerHTML='';ov._acts={}}
const panelOpen=()=>ov.classList.contains('on');
function talk(face,name,text,btns){panel(`<div class="talk"><div class="face">${face}</div><div><h2>${esc(name)}</h2><p>${text}</p></div></div><div class="prow">${btns.map((b,i)=>`<button class="btn ${b[2]||''}" data-a="t${i}">${b[0]}</button>`).join('')}</div>`,Object.fromEntries(btns.map((b,i)=>['t'+i,()=>{closePanel();b[1]&&b[1]()}])))}
/* 레이어: 무대 전체를 덮는 화면 (알바·게임·만들기 등). 열려 있는 동안 걷기는 멈춰요 */
function openLayer(html,acts,cls=''){const el=document.createElement('div');el.className='layer '+cls;el.innerHTML=html;el._acts=acts||{};stage.appendChild(el);W.paused=true;setA(null,'—');return el}
function closeLayer(el){if(el&&el.remove)el.remove();if(el&&el._cleanup)el._cleanup();if(!stage.querySelector('.layer,.ride')){W.paused=false;setA(null)}}
function lhead(title,extra=''){return`<div class="lhead"><b>${title}</b>${extra}</div>`}

/* ---------- A 버튼 ---------- */
let onA=null,aLabelWorld='행동';
function setA(fn,label){onA=fn;$('#aLbl').textContent=label||(fn?'누르기':aLabelWorld);$('#aBtn').classList.toggle('ready',!!fn)}

/* ---------- 한글 자판 ---------- */
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const VC={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'};
const TC={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
function compose(seq){let out='',c=null,v=null,t=[];
 const flush=()=>{if(c&&v)out+=String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+JONG.indexOf(t.length>1?TC[t.join('')]:(t[0]||'')));else out+=(c||'')+(v||'');c=null;v=null;t=[]};
 for(const x of seq){
  if(x===' '){flush();out+=' ';continue}
  if(JUNG.includes(x)){
   if(c&&!v)v=x;else if(v&&!t.length){const m=VC[v+x];if(m)v=m;else{flush();v=x}}
   else if(t.length){const nc=t.pop();flush();c=nc;v=x}else v=x;
  }else{
   if(!c&&!v)c=x;else if(!v||!c){flush();c=x}
   else if(!t.length){if(JONG.includes(x))t=[x];else{flush();c=x}}
   else if(t.length===1&&TC[t[0]+x])t.push(x);else{flush();c=x}
  }}
 flush();return out}
const ROWS=[['ㅂ','ㅈ','ㄷ','ㄱ','ㅅ','ㅛ','ㅕ','ㅑ','ㅐ','ㅔ'],['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅗ','ㅓ','ㅏ','ㅣ'],['shift','ㅋ','ㅌ','ㅊ','ㅍ','ㅠ','ㅜ','ㅡ','bk']];
const SH={'ㅂ':'ㅃ','ㅈ':'ㅉ','ㄷ':'ㄸ','ㄱ':'ㄲ','ㅅ':'ㅆ','ㅐ':'ㅒ','ㅔ':'ㅖ'};
const K={com:'',jamo:[],shift:false,cb:null,multi:false};
const kbEl=$('#kb'),kbIn=$('#kbIn');
function kbRender(){$('#kbKeys').innerHTML=ROWS.map(r=>`<div class="krow">${r.map(k=>k==='shift'?`<button class="key w ${K.shift?'on':''}" data-k="shift">⇧</button>`:k==='bk'?`<button class="key w" data-k="bk" aria-label="지우기">⌫</button>`:`<button class="key" data-k="${K.shift&&SH[k]||k}">${K.shift&&SH[k]||k}</button>`).join('')}</div>`).join('')+`<div class="krow"><button class="key sp" data-k="sp">띄어쓰기</button><button class="key w ok" data-k="ok">확인</button></div>`}
function kbShow(){kbIn.value=K.com+compose(K.jamo)}
function openKB(title,chips,cb,multi){K.com='';K.jamo=[];K.shift=false;K.cb=cb;K.multi=!!multi;$('#kbTitle').textContent=title;
 $('#kbChips').innerHTML=chips.map(c=>`<button class="chip" data-k="chip" data-v="${esc(c)}">${esc(c)}</button>`).join('');kbRender();kbShow();kbEl.hidden=false;
 if(matchMedia('(pointer:fine)').matches)setTimeout(()=>kbIn.focus(),50)}
function closeKB(){kbEl.hidden=true;K.cb=null;kbIn.blur()}
function kbDone(){const v=kbIn.value.trim();if(!v){kbIn.classList.remove('shake');void kbIn.offsetWidth;kbIn.classList.add('shake');snd.bad();return}const cb=K.cb;closeKB();cb&&cb(v)}
kbEl.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;ac();const k=b.dataset.k;
 if(k==='close')return closeKB();if(k==='ok')return kbDone();
 if(k==='chip'){if(K.multi){K.com=(kbIn.value.trim()+' '+b.dataset.v).trim()+' ';K.jamo=[];kbShow();snd.click()}else{kbIn.value=b.dataset.v;kbDone()}return}
 snd.click();
 if(k==='shift'){K.shift=!K.shift;return kbRender()}
 if(k==='bk'){if(K.jamo.length)K.jamo.pop();else K.com=K.com.slice(0,-1)}
 else if(k==='sp')K.jamo.push(' ');else{K.jamo.push(k);if(K.shift){K.shift=false;kbRender()}}
 kbShow()});
kbIn.addEventListener('input',()=>{K.com=kbIn.value;K.jamo=[]});
kbIn.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing){e.preventDefault();kbDone()}if(e.key==='Escape')closeKB()});

/* ---------- 말풍선·효과 ---------- */
let sayT;function say(m,ms=2800){const p=$('#pl');if(!p||W.paused){toast(m);return}let b=p.querySelector('.bubble');if(!b){b=document.createElement('div');b.className='bubble';p.appendChild(b)}b.textContent=m;b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(sayT);sayT=setTimeout(()=>b.remove(),ms)}
function fx(e,n=6,host){const r=stage.getBoundingClientRect();let x=r.width/2,y=r.height*.5;const p=host||$('#pl');if(p&&!W.paused){const a=p.getBoundingClientRect();x=a.left-r.left+a.width/2;y=a.top-r.top+a.height*.3}
 for(let i=0;i<n;i++){const s=document.createElement('span');s.className='fx';s.textContent=Array.isArray(e)?pickR(e):e;s.style.left=(x+rnd(-60,40))+'px';s.style.top=(y+rnd(-20,40))+'px';s.style.setProperty('--dx',rnd(-50,50)+'px');s.style.animationDelay=(i*.08)+'s';stage.appendChild(s);setTimeout(()=>s.remove(),2000)}}
function eat(e,drink){snd.yum();fx([e,'💕','😋'],7);say(drink?'꿀꺽꿀꺽~ 시원하다!':'냠냠! 정말 맛있어요!');setTimeout(snd.yum,500);if(MODE.life&&S.life&&S.life.pov==='pet'){lifeStat('hunger',20)}}

/* ---------- 물건 사용 ---------- */
let worn={};
function applyWorn(){const p=$('#pl');if(!p)return;for(const s of['head','eyes','neck','body','hand']){const el=p.querySelector('.slot.'+s);if(el)el.textContent=worn[s]||''}const m=p.querySelector('.mask');if(m)m.hidden=!worn.mask}
function useItem(it){const n=it.n,ctx=W.def&&W.def.ctx;
 switch(it.act){
 case'wear':{const s=it.x;if(worn[s]===it.e){worn[s]=null;say(`${eul(n)} 벗었어요`)}else{worn[s]=it.e;snd.pop();fx('✨',4);say(it.msg||`${eul(n)} 착용했어요! 멋져요`)}applyWorn();break}
 case'mask':worn.mask=!worn.mask;applyWorn();say(worn.mask?'안대를 썼어요. 깜깜~':'안대를 벗었어요');break;
 case'photo':{snd.snap();const f=document.createElement('div');f.className='flash';stage.appendChild(f);setTimeout(()=>f.remove(),600);
  const d=new Date();S.album.push({p:W.def?W.def.name:'우리 동네',bg:W.def?W.def.bg:'town',c:MODE.life&&S.life&&S.life.pov==='owner'?'human':S.char,t:`${d.getMonth()+1}월 ${d.getDate()}일 ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`});S.album=S.album.slice(-24);persist();say('찰칵! 📸 사진을 앨범(🎒 가방)에 저장했어요');break}
 case'umbrella':worn.hand=it.e;applyWorn();weather('rain',3500);say('비가 와도 우산이 있어서 괜찮아요 ☔');break;
 case'eat':eat(it.e);break;case'drink':eat(it.e,true);break;
 case'ball':case'waveball':{const p=$('#pl');const b=document.createElement('span');b.className='ball';b.textContent=it.act==='waveball'?'🫧':it.e;const w=$('#world');if(p&&w){b.style.left=p.style.left;b.style.bottom=p.style.bottom;w.appendChild(b)}else stage.appendChild(b);setTimeout(()=>b.remove(),2600);
  if(it.act==='waveball'){snd.wave();say('쏴아아~ 파도 소리가 들려요 🌊');fx(['🌊','🫧','🐚'],8)}else{say('뻥! 공을 찼어요');snd.pop()}break}
 case'keycap':snd.tok();setTimeout(snd.tok,120);setTimeout(snd.tok,240);fx(['🌸','⌨️'],8);say('도각도각! 벚꽃 키캡 소리가 예뻐요');break;
 case'sled':if(ctx!=='snow'){snd.bad();say('눈이 있는 곳에서 탈 수 있어요! ⛄');break}W.boost=2.4;snd.whoosh();say('슈우웅~ 썰매로 빨리 달려요!');later(()=>W.boost=1,4000);break;
 case'build':if(ctx!=='beach'){snd.bad();say('모래가 있는 해변에서 만들 수 있어요 🏖️');break}addWorldProp('🏰',W.px+70,W.py,70);snd.pop();say('멋진 모래성을 지었어요!');break;
 case'tent':addWorldProp('⛺',W.px+90,W.py,90);snd.pop();say('텐트를 쳤어요. 오늘은 캠핑!');break;
 case'light':stage.classList.toggle('dark');say(stage.classList.contains('dark')?'손전등으로 길을 비춰요 🔦':'손전등을 껐어요');break;
 case'run':W.boost=1.9;say('신발 신고 신나게 달려요! 🏃');later(()=>W.boost=1,4000);break;
 case'rest':fx(['💤','😴'],6);say('잠깐 누워서 쉬어요. 쿨쿨…');break;
 case'map':mapPanel();break;
 case'fishitem':if(ctx!=='beach'){snd.bad();say('바다가 있는 곳에서 낚시해요 🎣');break}fishing();break;
 case'show':fx('✅',3);snd.ding();say(it.msg);break;
 case'fx':fx(it.x,7);snd.good();say(it.msg);break;
 default:fx('✨',6);snd.pop();say(`${eul(n)} 꺼내서 사용했어요!`)}}
function weather(type,ms){for(let i=0;i<40;i++){const r=document.createElement('i');r.className='fall';r.style.cssText=`left:${rnd(0,100)}%;width:3px;height:20px;background:#5aa9e6;border-radius:3px;animation-duration:.8s;animation-delay:${Math.random()*1.4}s;z-index:85`;stage.appendChild(r);setTimeout(()=>r.remove(),ms)}}
function bagPanel(){if(!S.char)return;const suit=S.suit.map((n,i)=>n?[n,'s'+i]:null).filter(Boolean),bag=S.bag.map((n,i)=>[n,'b'+i]);
 const cell=([n,id])=>{const it=item(n);return`<button class="pitem" data-a="use" data-v="${id}"><span class="e">${it.e}</span>${esc(n)}</button>`};
 panel(`<h2>🎒 내 가방</h2><p>물건을 누르면 지금 있는 곳에서 써요.</p>
 ${suit.length?`<p><b>🧳 여행 가방</b></p><div class="plist">${suit.map(cell).join('')}</div>`:''}
 <p><b>🎒 가진 물건</b></p>${bag.length?`<div class="plist">${bag.map(cell).join('')}</div>`:'<p style="opacity:.7">아직 물건이 없어요. 가게에서 사거나 만들어 보세요!</p>'}
 <p><b>📸 사진 앨범</b></p>${S.album.length?`<div class="album">${S.album.slice().reverse().map((a,i)=>`<div class="polar" style="--r:${(i%3-1)*2}deg"><div class="ph bg-${esc(a.bg)}"><div class="ground"></div>${mini(a.c)}</div>${esc(a.p)}<br><small>${esc(a.t)}</small></div>`).join('')}</div>`:'<p style="opacity:.7">카메라나 휴대폰으로 사진을 찍어 보세요.</p>'}
 <div class="prow"><button class="btn sm" data-a="reset">처음부터 다시하기</button><button class="btn y" data-a="pclose">닫기</button></div>`,
 {use(id){const i=+id.slice(1),n=id[0]==='s'?S.suit[i]:S.bag[i];closePanel();if(!n)return;
   const it=item(n);if(it.act==='eat'||it.act==='drink'){if(id[0]==='s')S.suit[i]=null;else S.bag.splice(i,1);persist()}if(W.paused){toast('지금은 쓸 수 없어요');return}useItem(it)},
  reset(){panel(`<h2>처음부터 다시할까요?</h2><p>코인·물건·사진·라이프모드·모험 기록이 모두 사라지고 캐릭터를 다시 골라요.</p><div class="prow"><button class="btn" data-a="pclose">아니요</button><button class="btn c" data-a="yes">네, 다시할래요</button></div>`,{yes(){closePanel();try{localStorage.removeItem(KEY)}catch(e){}location.reload()}})}})}
function mapPanel(){const list=['우리 동네','놀이공원','공항','카페','마트','빵집','학교','도서관','동물원','해변','스키장'];panel(`<h2>🗺️ 지도</h2><p>가고 싶은 곳을 눌러요.</p><div class="plist">${list.map(n=>`<button class="pitem" data-a="mgo" data-v="${n}">📍 ${n}</button>`).join('')}</div><div class="prow"><button class="btn" data-a="pclose">닫기</button></div>`,{mgo(n){closePanel();n==='우리 동네'?goTown():go(n)}})}

/* ---------- 클릭 연결 (가장 가까운 _acts 를 찾아 실행) ---------- */
const G={};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.closest('#kb'))return;ac();const n=t.dataset.a;if(!n)return;
 let p=t;while(p){if(p._acts&&p._acts[n]){snd.click();p._acts[n](t.dataset.v,t);return}p=p.parentElement}
 if(G[n]){G[n](t.dataset.v,t)}});
