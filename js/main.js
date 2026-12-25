/* ===== main: 시작 화면과 버튼 연결 ===== */
G.search=()=>{if(!S.char)return;if(MODE.adv){toast('모험 중이에요! 모험을 나간 다음 검색해요');return}openKB('어디로 갈까요? 장소를 검색해요',['우리 동네','놀이공원','공항','카페','마트','빵집','학교','도서관','동물원','해변','스키장','병원','수영장'],v=>{v.replace(/\s/g,'')==='우리동네'?goTown():go(v)})};
G.bag=bagPanel;G.pclose=closePanel;
G.save=()=>{if(!S.char)return;saveAll()};
function pickScreen(){document.body.classList.add('picking');stage.className='';
 stage.innerHTML=`<div class="pick"><h1>Animal Life</h1><p>함께할 아기 동물 친구를 골라요</p><div class="cards">${Object.keys(KINDS).map(k=>`<button class="card" data-a="pick" data-v="${k}"><div class="cardart">${animalSVG(k)}</div>${KINDS[k]}</button>`).join('')}</div></div>`;
 stage.querySelector('.pick')._acts={pick(k){S=NEW();S.char=k;S.coins=100;persist();document.body.classList.remove('picking');updateCoins(true);goTown();coinRain(20);snd.win();
  panel(`<h2>환영해요, ${KINDS[k]}!</h2><div class="big">🪙 100</div><p>처음 온 기념으로 <b>100코인</b>을 받았어요!</p><p>🎮 아래 <b>방향키</b>로 걸어 다니고, 무언가 가까이 가면 <b>A 버튼</b>으로 이야기하거나 이용해요.<br>🔍 <b>장소검색</b>으로 어디든 갈 수 있고, 🌱 <b>라이프모드</b>로 태어날 때부터 함께 자랄 수 있어요.<br>💼 알바는 <b>알바 모집원</b>을 만나면 할 수 있어요. 💾 저장도 잊지 마세요!</p><div class="prow"><button class="btn y" data-a="pclose">시작하기!</button></div>`)}}}
updateCoins();updateSeasonBadge();setLifeBtn();
if(S.char){document.body.classList.remove('picking');goTown();later(()=>say('어서 와! 방향키로 동네를 돌아다녀 봐 🏠'),400)}else pickScreen();
setupMobile();
advShowT=Date.now()+rnd(25000,45000);setInterval(advScheduler,1000);

/* ===== 핸드폰·아이패드: 주소창 없이 전체 화면 ===== */
function setupMobile(){const btn=document.getElementById('fsBtn'),de=document.documentElement;
 const installed=()=>matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone===true;
 const canFS=!!(de.requestFullscreen||de.webkitRequestFullscreen)&&(document.fullscreenEnabled||document.webkitFullscreenEnabled);
 const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 const touch=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>1;
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 // 버튼: 이미 홈 화면 앱이거나 전체 화면이면 숨겨요. 컴퓨터에서는 전체 화면이 되면 보여요.
 const refresh=()=>{btn.hidden=installed()||isFS()||!(canFS||(ios&&touch))};
 G.fullscreen=()=>{
  if(canFS){const r=de.requestFullscreen?de.requestFullscreen({navigationUI:'hide'}):de.webkitRequestFullscreen();
   if(r&&r.catch)r.catch(()=>howToHome(ios));return}
  howToHome(ios)};
 ['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{refresh();window.dispatchEvent(new Event('resize'))}));
 refresh();
 // 처음 한 번: 핸드폰·아이패드에서 홈 화면 앱으로 쓰는 방법 알려 주기
 if(touch&&!installed()&&!localStorage.getItem('animalLife.fsTip')){localStorage.setItem('animalLife.fsTip','1');
  later(()=>{if(!ov.classList.contains('on'))toast(ios&&!canFS?'⛶ 버튼을 누르면 전체 화면으로 하는 방법이 나와요':'⛶ 버튼을 누르면 주소창 없이 전체 화면이 돼요')},1500)}
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
function howToHome(ios){
 panel(`<h2>⛶ 전체 화면으로 하기</h2>${ios?`<div class="howto">아이폰·아이패드는 <b>홈 화면에 추가</b>하면 주소창 없이 앱처럼 열려요.<br>1. 사파리 아래(아이패드는 위)의 <b>공유 ⬆️</b> 버튼을 눌러요<br>2. <b>홈 화면에 추가</b>를 눌러요<br>3. 홈 화면에 생긴 🐻 <b>Animal Life</b> 아이콘으로 열어요</div>`:`<div class="howto">브라우저 메뉴 <b>⋮</b>에서 <b>홈 화면에 추가</b>(또는 <b>앱 설치</b>)를 누르면,<br>홈 화면의 🐻 <b>Animal Life</b> 아이콘으로 언제나 전체 화면으로 열려요.</div>`}<p>저장한 게임은 그대로 이어져요.</p><div class="prow"><button class="btn y" data-a="pclose">알겠어요!</button></div>`)}
