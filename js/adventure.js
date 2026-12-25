/* ===== adventure: 가끔 나타나는 어드벤처 — 퀘스트 1개 = 미션 5개 ===== */
const QUESTS=[
 {n:'초록 숲',bg:'forest',deco:['🌳','🍄','🌲'],m:[['🦊','여우 루루','안녕! 숲에 온 걸 환영해. 나랑 가위바위보 한 판 어때?','rps'],['🦉','부엉이 박사','지혜를 시험해 볼까? 짝 맞추기를 해 보자!','memory'],['🐸','개구리 퐁퐁','연못가 두더지들이 말썽이야! 같이 잡아 줘!','whack'],['🐿️','다람쥐 토리','도토리 대신 과일을 받아 볼래?','catch'],['🐻','숲의 왕 곰','마지막 시험이다! 나와 틱택토로 겨루자!','ttt']]},
 {n:'모래 사막',bg:'desert',deco:['🌵','🏜️','🐪'],m:[['🦎','도마뱀 샥샥','사막에서 제일 빠른 건 나야! 달리기 시합!','race'],['🐪','낙타 할머니','오아시스의 순서를 기억하렴. 따라 해 보거라.','simon'],['🦂','전갈 콕콕','다른 그림 찾기로 나를 이겨 봐!','odd'],['🦅','독수리 하늘','바람을 타고 과일을 받아 보자!','catch'],['🦁','사막의 사자','용기를 보여 줘! 가위바위보 승부다!','rps']]},
 {n:'반짝 바다',bg:'ocean',deco:['🐚','🌊','🪸'],m:[['🦀','꽃게 집게','집게로 짝을 맞춰 보자!','memory'],['🐬','돌고래 핑','물살보다 빠르게! 달리기 시합!','race'],['🐙','문어 먹물','여덟 다리로 틱택토 해 볼까?','ttt'],['🐢','거북 할아버지','내가 보여주는 순서를 따라 해 보렴.','simon'],['🐳','고래 왕','바다의 마지막 시험! 다른 그림을 찾아라!','odd']]},
 {n:'얼음 왕국',bg:'ice',deco:['❄️','🏔️','⛄'],m:[['🐧','펭귄 뒤뚱','미끄러운 얼음 위 가위바위보!','rps'],['🦭','물범 몽실','얼음 구멍에서 두더지를 잡아 줘!','whack'],['🐻‍❄️','북극곰 하양','눈송이 짝 맞추기를 해 보자!','memory'],['🦌','순록 루돌','썰매 길 달리기 시합!','race'],['🐺','늑대 대장','마지막이다! 틱택토로 겨루자!','ttt']]},
 {n:'구름 섬',bg:'cloud',deco:['☁️','🌈','⭐'],m:[['🦄','유니콘 별빛','무지개 순서를 따라 해 봐!','simon'],['🦢','백조 깃털','구름 속 다른 그림을 찾아 봐!','odd'],['🦜','앵무새 수다','하늘 과일을 받아 보자!','catch'],['🐉','아기 용 불꽃','불꽃 두더지를 잡아라!','whack'],['👑','구름 여왕','최고의 모험가인지 보여 주렴! 짝 맞추기!','memory']]}];
let advShowT=0,advHideT=0;
function advScheduler(){const b=$('#advBtn');if(!S.char)return;if(MODE.adv){b.hidden=false;b.textContent='⚔️ 모험 나가기';return}
 if(savedAdv&&!savedAdv.done){b.hidden=false;b.textContent='⚔️ 어드벤처 이어하기';return}
 const now=Date.now();if(b.hidden&&now>advShowT){b.hidden=false;b.textContent='⚔️ 어드벤처 등장!';snd.ding();toast('⚔️ 어드벤처 모드가 나타났어요! 위의 버튼을 눌러 봐요');advHideT=now+30000}
 if(!b.hidden&&now>advHideT&&!MODE.adv){b.hidden=true;advShowT=now+rnd(40000,90000)}}
G.adv=()=>{if(MODE.adv)return askExitAdv();if(MODE.life){toast('라이프모드를 끈 다음 모험을 떠나요');return}startAdv()};
function startAdv(){MODE.adv=true;S.adv=clone(savedAdv)||{q:0,m:0,done:false};if(S.adv.done)S.adv={q:0,m:0,done:false};dirty=false;$('#dirtyDot').hidden=true;advScheduler();enterAdvWorld();
 toast(savedAdv?'⚔️ 저장한 곳부터 모험을 이어가요!':'⚔️ 모험 시작! 동물 친구들을 만나 게임에서 이겨요')}
function askExitAdv(){if(!dirty){exitAdv();return}panel(`<h2>모험을 나갈까요?</h2><p>저장하면 다음에 어드벤처를 다시 눌렀을 때 그대로 이어서 해요.</p><div class="prow"><button class="btn" data-a="pclose">계속하기</button><button class="btn c" data-a="no">저장 안 하고 나가기</button><button class="btn y" data-a="yes">💾 저장하고 나가기</button></div>`,{yes(){closePanel();saveAll();exitAdv()},no(){closePanel();exitAdv()}})}
function exitAdv(){MODE.adv=false;S.adv=null;dirty=false;$('#dirtyDot').hidden=true;const b=$('#advBtn');b.hidden=true;advShowT=Date.now()+rnd(40000,90000);advScheduler();goTown(300)}
function enterAdvWorld(){const a=S.adv,Q=QUESTS[a.q],o=[];
 o.push({x:70,y:.5,e:'🚪',s:80,label:'모험 나가기',verb:'나가기',act:askExitAdv});
 Q.m.forEach((m,i)=>{const x=400+i*430,st=i<a.m?'clear':i===a.m?'now':'lock';
  o.push({x,y:.55,html:`<div style="font-size:${st==='lock'?60:84}px;${st==='lock'?'filter:grayscale(1) opacity(.5)':''}">${m[0]}</div>`,label:`${i+1}. ${st==='clear'?'✅ ':st==='lock'?'🔒 ':''}${m[1]}`,verb:st==='now'?'대결하기':st==='clear'?'인사하기':'아직 잠겨 있어요',act:()=>meetFoe(i)})});
 for(let x=250;x<2600;x+=rnd(150,260))o.push({x,y:.95,e:pickR(Q.deco),s:rnd(40,70),z:2});
 enterWorld({id:'adv',name:`⚔️ 퀘스트 ${a.q+1}/${QUESTS.length} · ${Q.n} · 미션 ${Math.min(a.m+1,5)}/5`,bg:Q.bg,w:2600,objs:o,start:180,
  hud:`<div class="hudbox r"><b>⚔️ ${Q.n}</b><br>미션 ${a.m}/5 완료<br><span style="font-size:13px">동물 친구에게 가서 A 버튼!</span></div>`},{x:a.m>0?400+(a.m-1)*430+120:180})}
function meetFoe(i){const a=S.adv,Q=QUESTS[a.q],m=Q.m[i];
 if(i<a.m){talk(`<div style="font-size:60px">${m[0]}</div>`,m[1],'아까 정말 대단했어! 다음 친구도 이길 수 있을 거야!',[['고마워!']]);return}
 if(i>a.m){toast('앞의 친구부터 차례로 만나요!');return}
 talk(`<div style="font-size:60px">${m[0]}</div>`,m[1],`${m[2]}<br><small>게임: ${GAMES[m[3]]}</small>`,[['좋아, 하자! 🎮',()=>playGame(m[3],a.q,{e:m[0],n:m[1]},win=>{if(!win){say('다시 도전하면 이길 수 있어!');return}
   a.m++;markDirty();earn(5+a.q*2);
   if(a.m>=5){snd.win();coinRain(20);const last=a.q>=QUESTS.length-1;
    panel(`<h2>🏆 퀘스트 「${Q.n}」 클리어!</h2><div class="big">🎖️</div><p style="text-align:center">미션 5개를 모두 이겼어요! 보상 🪙20 ${last?'<br><b>모든 모험을 끝냈어요! 최고의 모험가 👑</b>':`<br>다음 퀘스트 「${QUESTS[a.q+1].n}」에 진출해요!`}</p><p style="text-align:center;font-size:14px">💾 아래 저장 버튼을 누르면 다음에 여기서 이어서 해요</p><div class="prow"><button class="btn y" data-a="go">${last?'모험 끝내기':'다음 퀘스트로 ▶'}</button></div>`,{go(){closePanel();if(last){S.adv.done=true;saveAll();exitAdv();return}a.q++;a.m=0;markDirty();enterAdvWorld()}});earn(20)}
   else{enterAdvWorld();say(`미션 ${a.m}/5 성공! 다음 친구에게 가요 ▶`)}}),'y'],['나중에',null]])}
