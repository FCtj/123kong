/* KONG 공통 화면 코드. window.Kong.mount(root, {mode:'v1'|'com'|'org', links:{shop, org}}) */
{
const K = window.KONG, HAND = window.KONG_HAND || [];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const won = n => n.toLocaleString('ko-KR') + '원';
const ALL = [...HAND.map(h => ({ ...h, brand: 'LDWDC 수공예', ref: h.id, ask: true })), ...K.goods];
const byId = Object.fromEntries(ALL.map(p => [p.id, p]));
const CATN = { ...Object.fromEntries(K.cats.map(c => [c.id, c.name])), fav: '관심 상품' };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth = reduce ? 'auto' : 'smooth';

let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem('kong-fav') || '[]')); } catch (e) {}
const saveFav = () => { try { localStorage.setItem('kong-fav', JSON.stringify([...favs])); } catch (e) {} };

const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#2f7d52"/><path d="M5.6 27.4C8.4 17 17.4 10.6 34.6 10.2 32.6 21.8 22.4 29.6 5.6 27.4z" fill="#a8dc8c"/><path d="M5.6 27.4C14 25.6 25 20 34.6 10.2" fill="none" stroke="#2f7d52" stroke-width=".9" stroke-linecap="round" opacity=".35"/><g fill="#fff"><circle cx="13.6" cy="23.6" r="3.7"/><circle cx="20.4" cy="19.9" r="3.9"/><circle cx="27.2" cy="16" r="3.7"/></g></svg>';
const SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';

const minPrice = p => p.opts ? Math.min(...p.opts.map(o => o[1])) : p.price;
const priceHTML = p => {
  if (p.wait) return '<div class="pr ask">브랜드 확인 중</div>';
  if (p.ask) return '<div class="pr ask">가격 협의 중</div>';
  return `<div class="pr">${won(minPrice(p))}${p.opts ? '부터' : ''}</div>`;
};
const imgHTML = p => p.img ? `<img src="${esc(p.img)}" alt="${esc(p.ko)}" loading="lazy">` : `<div class="noimg">${esc(p.ko)}<br><small>사진 준비 중</small></div>`;

/* ---------- links ---------- */
let MODE = 'v1', LINKS = {};
const to = (view, label, cls = 'btn') => MODE === 'v1'
  ? `<a class="${cls}" href="#${view}">${label}</a>`
  : `<a class="${cls}" href="${esc(LINKS[view] || '#')}">${label}</a>`;

/* ---------- header / footer ---------- */
const ICO = {
  ilto: '<path d="M12 4.5c1.9 2.4 1.9 6.1 0 8.5-1.9-2.4-1.9-6.1 0-8.5z"/><path d="M12 13c-.9-3.3-3.2-5.3-6.4-5.6.4 3.4 2.9 5.4 6.4 5.6z"/><path d="M12 13c.9-3.3 3.2-5.3 6.4-5.6-.4 3.4-2.9 5.4-6.4 5.6z"/><path d="M4 14.5c2.2 2.4 4.9 3.5 8 3.5s5.8-1.1 8-3.5"/><path d="M8.5 20.5h7"/>',
  shop: '<path d="M4 9.5 5.6 4h12.8L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.2 11.6V20h13.6v-8.4"/><path d="M10 20v-4.8h4V20"/>',
  org: '<path d="M13 10.6s-3.6-2.2-3.6-4.8a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.6-3.6 4.8-3.6 4.8z"/><path d="M2.5 13.5h3v7h-3z"/><path d="M5.5 14.5h2.8l3.7 1.4h2.6a1.4 1.4 0 0 1 0 2.8h-3.3"/><path d="M14.4 18.5l4.4-2.2a1.5 1.5 0 0 1 1.6 2.5L15.2 21H9.3l-3.8-1.3"/>'
};
const ic = v => `<svg class="sic" viewBox="0 0 24 24" aria-hidden="true">${ICO[v]}</svg>`;
const SITES = [['ilto', '일토선명상', '사자선원 · 본원'], ['shop', 'KONG MARKET', '라오스 상점'], ['org', 'KONG FOUNDATION', '1·2·3 공심 후원']];
function headHTML() {
  const favBtn = `<button class="ico" id="favBtn" aria-label="관심 상품 보기">${HEART}<i id="favn" hidden></i></button>`;
  const logo = (t, s, href) => `<a class="logo" href="${href}">${LOGO}<div><b>${t}</b><span>${s}</span></div></a>`;
  let menu, tools;
  if (MODE === 'v1') {
    menu = SITES.map(s => `<a class="site" href="#${s[0]}" data-v="${s[0]}"><i class="ib">${ic(s[0])}</i><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('');
    tools = favBtn;
    return `<header class="top"><div class="bar">${logo('123KONG', 'Eat · Drink · Shop · Give', '#ilto')}<nav class="menu" aria-label="사이트">${menu}</nav><div class="tools-r">${tools}</div></div></header>`;
  }
  if (MODE === 'com') {
    tools = `${favBtn}<a class="pill" href="${esc(LINKS.org)}"><span class="lg">KONG FOUNDATION&nbsp;</span>후원 ↗</a>`;
    return `<header class="top mall"><div class="bar">${logo('KONG MARKET', '라오스 나눔마켓', '#')}${searchHTML()}<div class="tools-r">${tools}</div></div>${mallNavHTML()}</header>`;
  }
  menu = [['about', '123KONG'], ['programs', '1·2·3 후원'], ['patient', '1인 1환우'], ['field', '현장 기록'], ['ilto', '운영 주체']].map(m => `<button data-go="${m[0]}">${m[1]}</button>`).join('');
  tools = `<a class="pill" href="${esc(LINKS.shop)}"><span class="lg">KONG MARKET&nbsp;</span>상점 ↗</a>`;
  return `<header class="top"><div class="bar">${logo('KONG FOUNDATION', '1·2·3 공심 후원', '#about')}<nav class="menu" aria-label="후원">${menu}</nav><div class="tools-r">${tools}</div></div></header>`;
}
const MALLMENU = [['c', '도자기'], ['p', '페이퍼'], ['s', '봉제·섬유'], ['g', '침향'], ['k', '커피'], ['m', '망고']];
const searchHTML = () => `<label class="hsearch"><span hidden>상품 검색</span><input class="qin" type="search" placeholder="상품 검색 (예: 머그, 염주, 아파스)" autocomplete="off">${SEARCH}</label>`;
const mallNavHTML = () => `<div class="mnav"><button class="allcat" id="allcat" aria-expanded="false" aria-controls="catpanel"><span class="burger" aria-hidden="true"></span>카테고리</button>
  <nav class="menu" aria-label="상점 분류">${MALLMENU.map(c => `<button data-cat-go="${c[0]}">${c[1]}</button>`).join('')}<button data-go="brands">브랜드관</button><button data-go="best">베스트</button><button data-go="give">수익 환원</button></nav></div>
  <div class="catpanel" id="catpanel" hidden><div class="in">${K.cats.map(c => `<button data-cat-go="${c.id}"><img src="${esc(c.img)}" alt="" loading="lazy">${esc(c.name)}</button>`).join('')}</div></div>`;
const dockHTML = () => MODE === 'v1' ? `<nav class="dock" aria-label="사이트">${SITES.map(s => `<button data-v="${s[0]}">${ic(s[0])}${s[1]}<span>${s[2]}</span></button>`).join('')}</nav>` : '';
const footHTML = () => `<footer><div class="in">
  <div><b>123KONG · Eat · Drink · Shop · Give</b><p>법인: ${esc(K.org.name)}</p><p>사업자번호: ${esc(K.org.no)}</p><p>대표자: ${esc(K.org.ceo)}</p><p>주소: ${esc(K.org.addr)}</p></div>
  <div><b>1인 1환우 전달 협력처</b><p>${esc(K.fund.name)}</p><p>${esc(K.fund.bank)} ${esc(K.fund.acct)}</p><p>전화 ${esc(K.fund.tel)}</p></div>
</div></footer>`;

/* ---------- views ---------- */
const SLIDES = [
  { img: 'assets/h/kuangsi.webp', kick: '라오스 청정 자연', k: '#ffffff', kc: '#23683f', h: '라오스 청정 자연이<br>키운 선물', p: '에메랄드빛 꽝시 폭포와 메콩강의 숲. 그 자연에서 자란 침향, 커피, 망고와 현지 장인의 손길을 한국으로 잇습니다.', go: 'c', btn: '수공예품 보기', cred: '꽝시 폭포 · 사진 Basile Morin, CC BY-SA 4.0' },
  { collage: ['015', '051', '025', '055'], kick: 'LDWDC 수공예 76종', k: '#ffffff', kc: '#8b4a2f', h: '여성 장애인 장인의<br>손끝에서 온 그릇과 천', p: '라오스 여성 장애인 기술학교의 도자기, 업사이클링 페이퍼, 바나나섬유 제품입니다. 정당한 노무의 대가가 자립으로 이어집니다.', go: 'c', btn: '수공예품 보기' },
  { img: 'assets/h/farm.webp', kick: '라오스 침향', h: '숲에서 기른<br>라오스 침향 한 줄기', p: '그린아그로 유기농 침향 농장부터 아파스 골드, 아가로얄, 아가그린까지 한곳에 모았습니다.', go: 'g', btn: '침향 보러 가기', cred: '그린아그로 침향 농장' },
  { img: 'assets/h/bolaven.webp', kick: '볼라벤 고원', h: '해발 1,200m에서 온<br>커피와 망고', p: '라오스 볼라벤 고원의 원두와 생두, 현지 농가와 함께 만든 무첨가 건망고.', go: 'k', btn: '커피·망고 보기', cred: '사진 Wikimedia Commons, CC BY-SA 4.0' }
];
const NATURE = `<div class="nature">
  <figure><img src="assets/h/kuangsi2.webp" alt="계단처럼 이어진 꽝시 폭포의 청록빛 물웅덩이" loading="lazy"><figcaption>꽝시 폭포<small>루앙프라방 · 사진 Basile Morin, CC BY-SA 4.0</small></figcaption></figure>
  <figure><img src="assets/h/mekong.webp" alt="구름이 걸린 산과 메콩강, 루앙프라방 마을" loading="lazy"><figcaption>메콩강의 아침<small>푸시산에서 · 사진 Basile Morin, CC BY-SA 4.0</small></figcaption></figure>
  <figure><img src="assets/h/pirogue.webp" alt="숲과 산을 끼고 흐르는 강 위의 나룻배" loading="lazy"><figcaption>남칸강과 메콩강<small>사진 Basile Morin, CC BY-SA 4.0</small></figcaption></figure>
  <figure><img src="assets/h/namou.webp" alt="푸른 산이 비치는 남우강 위의 배" loading="lazy"><figcaption>남우강<small>퐁살리 · 사진 Christian Pirkl, CC BY-SA 4.0</small></figcaption></figure>
  <figure><img src="assets/h/nongkhiaw.webp" alt="푸른 산 사이 남우강 굽이에 자리한 농키아우 마을" loading="lazy"><figcaption>농키아우<small>루앙프라방주 · 사진 Ekrem Canli, CC BY-SA 4.0</small></figcaption></figure>
</div>`;
function shopHTML() {
  const counts = {}; ALL.forEach(p => counts[p.cat] = (counts[p.cat] || 0) + 1);
  const slide = (s, i) => `<section class="banner" id="sl${i}" aria-roledescription="slide" aria-label="${i + 1} / ${SLIDES.length}">
    ${s.collage ? `<div class="collage">${s.collage.map(r => `<img src="assets/p/${r}.webp" alt="">`).join('')}</div>` : `<img src="${s.img}" alt="">`}
    <div class="in"><div class="txt"><span class="kick" style="${s.k ? `--k:${s.k};--kc:${s.kc}` : ''}">${s.kick}</span><h1>${s.h}</h1><p class="lead">${s.p}</p>
    <div class="row"><button class="btn light" data-cat-go="${s.go}">${s.btn}</button>${to('org', '수익은 어디로 가나요', 'btn ghost')}</div></div></div>
    ${s.cred ? `<span class="cred">${s.cred}</span>` : ''}</section>`;
  const pick = ids => ids.map(i => byId[i]).filter(Boolean);
  const BEST = { c: ['015', '051', '055', '025', '070'], g: ['G05', 'B01', 'G06', 'G01', 'G10'], k: ['K01', 'M01', 'K02', 'M02', 'G04'] };
  const FAIRS = [
    ['c', '자립 장인전', '여성 장애인 장인의\n수공예 76종', 'assets/p/015.webp', '#8b4a2f'],
    ['g', '침향 기획전', '라오스 숲이 키운\n침향 모음', 'assets/g/oil.webp', '#2f6b4a'],
    ['k', '볼라벤 고원전', '해발 1,200m의\n커피와 건망고', 'assets/a/coffee-roasted.webp', '#5e8f34'],
    ['org', '수익 환원', '구매가 곧\n1·2·3 후원이 됩니다', 'assets/f/kids.webp', '#167a86']
  ];
  return `${MODE === 'v1' ? `<div class="subnav">${mallNavHTML()}<div class="srow">${searchHTML()}</div></div>` : ''}
<div class="slider" aria-roledescription="carousel" aria-label="기획전">
  <div class="slides" id="slides">${SLIDES.map(slide).join('')}</div>
  <div class="sctl"><button class="arr" data-sl="-1" aria-label="이전">‹</button><span class="sno" id="sno">01 / ${String(SLIDES.length).padStart(2, '0')}</span><div class="dots">${SLIDES.map((_, i) => `<button data-dot="${i}" aria-label="${i + 1}번 배너" aria-current="${!i}"></button>`).join('')}</div><button class="arr" data-sl="1" aria-label="다음">›</button></div>
</div>

<section class="catband" aria-label="카테고리"><div class="cats" role="group" aria-label="분류">${K.cats.map(c => `<button data-c="${c.id}" data-scroll aria-pressed="false"><span class="c"><img src="${esc(c.img)}" alt="" loading="lazy"></span>${esc(c.name)}<small>${counts[c.id] || 0}개</small></button>`).join('')}</div></section>

<section class="band tight"><div class="in">
  <div class="sh"><h2>금주의 추천 상품</h2><button class="more-l" data-go="goods">상품 더 보기 →</button></div>
  <div class="rail">${pick(['015', '051', 'B01', '055', 'G05', '025', 'K01', 'M01']).map(p => cardHTML(p)).join('')}</div>
</div></section>

<section class="band tight" style="padding-top:0"><div class="in"><div class="sh"><h2>기획전</h2></div><div class="fairs">${FAIRS.map(f => `<button class="fair" style="--fc:${f[4]}" ${f[0] === 'org' ? 'data-org' : `data-cat-go="${f[0]}"`}><div><b>${f[1]}</b><span>${esc(f[2]).replace('\n', '<br>')}</span><em>view →</em></div><img src="${f[3]}" alt="" loading="lazy"></button>`).join('')}</div></div></section>

<section class="band nat-band"><div class="in">
  <div class="sh"><div><span class="eyebrow">LAOS · 청정 자연</span><h2>숲과 강이 지켜 온 땅에서 왔습니다</h2><p class="mut">메콩강과 남우강, 석회암 폭포가 흐르는 라오스의 숲. KONG MARKET의 상품은 이 자연과 그 곁에 사는 이웃의 삶에서 나옵니다.</p></div></div>
  ${NATURE}
</div></section>

<section class="band tight" id="best"><div class="in">
  <div class="sh best-h"><h2>지금 제일 잘 나가는 상품</h2><div class="btabs" role="tablist" aria-label="베스트 분류">${[['c', '수공예'], ['g', '침향'], ['k', '커피·망고']].map((t, i) => `<button role="tab" data-best="${t[0]}" aria-selected="${!i}">${t[1]}</button>`).join('')}</div></div>
  <div class="bestbox">${Object.entries(BEST).map(([k, ids], i) => `<div class="rank" data-bp="${k}" ${i ? 'hidden' : ''}>${pick(ids).map((p, n) => cardHTML(p, n + 1)).join('')}</div>`).join('')}</div>
</div></section>

<section class="band tight" id="brands"><div class="in">
  <div class="sh"><div><h2>침향 브랜드관</h2><p class="mut">라오스 침향을 다루는 네 브랜드. 누르면 그 브랜드 상품만 보여 드립니다.</p></div></div>
  <div class="brands">${K.brands.map(b => `<button class="brand" data-brand="${esc(b[0])}"><img src="${esc(b[2])}" alt="" loading="lazy"><div><b>${esc(b[0])}</b><span>${esc(b[1])} · ${ALL.filter(p => p.brand === b[0]).length}개</span></div></button>`).join('')}</div>
</div></section>

<section class="band pale" id="goods"><div class="in">
  <div class="sh"><div><h2>상품</h2></div></div>
  <div class="chips" role="group" aria-label="분류">${K.cats.map(c => `<button data-c="${c.id}" aria-pressed="false">${esc(c.name)}</button>`).join('')}<button data-c="fav" aria-pressed="false">♥ 관심</button></div>
  <div class="bar2"><p class="count" id="cnt" aria-live="polite"></p><label class="search">${SEARCH}<span hidden>상품 검색</span><input id="q" class="qin" type="search" placeholder="이 목록에서 검색" autocomplete="off"></label></div>
  <div class="grid" id="grid"></div>
  <div style="display:flex;justify-content:center;margin-top:36px"><button class="btn" id="moreBtn" hidden></button></div>
  <p class="empty" id="empty"></p>
</div></section>

<section class="banner"><img src="assets/h/farm.webp" alt="라오스 침향나무 농장" loading="lazy">
  <div class="in"><div class="txt"><span class="kick" style="--k:#ffffff;--kc:#23683f">대한불교조계종 승소 브랜드 수록</span><h2 style="font-size:clamp(30px,4vw,48px);margin-bottom:16px">조계종의 선택을 받은<br>그린아그로 침향</h2>
  <p class="lead">대한불교조계종이 골라 '승소' 브랜드에 넣은 침향입니다. A등급 침향을 유기농 농장에서 기르고, 국제 품질 기준에 맞춘 현지 공장과 자체 연구소에서 오일·선향·차로 만듭니다. 라오스에서 처음 세운 현대식 침향 공장입니다.</p></div></div></section>
<section class="band" style="padding-top:20px"><div class="in">
  <div class="story">
    <figure><img src="assets/g/logs.webp" alt="수지가 밴 침향 원목 단면" loading="lazy"><figcaption>수지가 밴 원목</figcaption></figure>
    <figure><img src="assets/g/factory.webp" alt="침향 오일 증류 설비" loading="lazy"><figcaption>오일 증류 공장</figcaption></figure>
    <figure><img src="assets/g/lab.webp" alt="자체 연구소 추출 장비" loading="lazy"><figcaption>자체 연구소</figcaption></figure>
    <figure><img src="assets/g/incense-box.webp" alt="침향 선향 선물 세트" loading="lazy"><figcaption>선향 선물 세트</figcaption></figure>
  </div>
  <p class="sm mut" style="margin-top:14px">Lao Agarwood Biotech Sole Co., Ltd (Green Agro) 소개 자료 기준. 침향(Aquilaria)은 CITES 부속서 II 수종이라 수입 허가 서류를 함께 갖춥니다.</p>
</div></section>

<section class="band fband" id="give"><div class="in">
  <div class="sh"><div><h2>이 상점의 수익은 어디로 가나요?</h2><p>KONG MARKET에서 생긴 수익금과 기부 물품은 KONG FOUNDATION의 세 가지 후원 현장에 쓰입니다.</p></div>${to('org', '후원 현장 자세히 보기', 'btn')}</div>
  <div class="flow">${K.programs.map(p => `<div class="fcard">${p.img ? `<div class="fph"><img src="${esc(p.img)}" alt="${esc(p.t)}" loading="lazy"></div>` : ''}<b>${p.n} · ${esc(p.t)}</b><span class="mut">${esc(p.s)} · ${esc(p.where)}</span></div>`).join('')}</div>
</div></section>`;
}

/* 1인 1환우 예시 카드: 사진(assets/k, AI 생성)과 이름·이야기는 모두 지어낸 예시입니다. 실제 환우 정보가 오면 이 목록을 바꿉니다. */
const PTX = [
  ['솜폰', 9, '축구공을 늘 품에 안고 다니는 아이. 병원에서도 친구들에게 공 차는 법을 가르쳐 줍니다.', '체육 선생님', '#2c1a10', '#e9dccb'],
  ['녹', 6, '그림 그리기를 좋아해 병실 창문에 메콩강과 코끼리를 그려 붙였습니다.', '화가', '#1a1410', '#dfe6d8'],
  ['캄라', 11, '동생을 아끼는 의젓한 누나. 치료가 끝나면 다시 학교에 가는 날을 손꼽아 기다립니다.', '간호사', '#20140c', '#e8d6cf'],
  ['분미', 7, '노래를 부르면 병실이 환해지는 아이. 라오스 민요를 가장 좋아합니다.', '가수', '#2a1b12', '#dde3ea'],
  ['씨부', 10, '수학 문제 푸는 시간을 가장 좋아합니다. 의사 선생님께 덧셈 퀴즈를 내곤 합니다.', '의사', '#18120c', '#ece2cf'],
  ['라타', 5, '엄마 손을 꼭 잡고 잠드는 막내. 쉼터 마당의 닭들과 노는 것을 좋아합니다.', '동물 친구', '#2b1d14', '#e4ddea'],
  ['퐁', 8, '스님께 배운 짧은 명상을 아침마다 혼자서도 해 봅니다.', '스님', '#16100a', '#dfe9e2'],
  ['마니', 12, '영어 단어장을 늘 들고 다니는 아이. 한국어 인사말도 배우고 있습니다.', '통역사', '#241710', '#efe0d3']
];
const SKIN = ['#c98d62', '#b97d55', '#d29a6e', '#a96f4a', '#c48759', '#b5784f', '#cf9466', '#ad7350'];
const SHIRT = ['#3f7d63', '#c46b4b', '#5a74a8', '#d1a23f', '#7d5aa0', '#3f8f9a', '#a8553f', '#5e8a3e'];
const ptFace = (x, i) => { const k = SKIN[i % 8], c = SHIRT[i % 8], h = x[4], g = i % 2 === 1;
  return `<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M14 110c2-24 17-36 36-36s34 12 36 36z" fill="${c}"/><rect x="43" y="62" width="14" height="14" rx="5" fill="${k}"/><circle cx="50" cy="44" r="21" fill="${k}"/>${g ? `<path d="M27 46c-3-18 8-29 23-29s27 11 23 29c-2-9-9-15-23-15s-21 6-23 15z" fill="${h}"/><path d="M27 44c-2 10-1 20 3 26M73 44c2 10 1 20-3 26" stroke="${h}" stroke-width="6" stroke-linecap="round" fill="none"/>` : `<path d="M29 41c0-14 9-22 21-22s21 8 21 22c-5-7-12-9-21-9s-16 2-21 9z" fill="${h}"/>`}<circle cx="42" cy="46" r="2.2" fill="#2a1a10"/><circle cx="58" cy="46" r="2.2" fill="#2a1a10"/><path d="M43 54c4 4 10 4 14 0" stroke="#7a3d2a" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="37" cy="52" r="3.5" fill="#e88" opacity=".35"/><circle cx="63" cy="52" r="3.5" fill="#e88" opacity=".35"/></svg>`; };
/* ---------- 1인 1환우 결연 흐름 (테스트 모드) ----------
   실제 결제·입금·전송은 일어나지 않습니다. 결연 기록은 이 기기의 브라우저에만 저장됩니다. */
const PT_KEY = 'kong-pt-test';
const ptLoad = () => { try { return JSON.parse(localStorage.getItem(PT_KEY) || '{}'); } catch (e) { return {}; } };
const ptSave = o => { try { localStorage.setItem(PT_KEY, JSON.stringify(o)); } catch (e) {} };
const ptTaken = i => !!ptLoad()[i];
const PT_AMT = [30000, 50000, 100000];
let ptState = null;
function ptOpen(i) {
  const x = PTX[i]; if (!x) return;
  let dlg = document.getElementById('ptdlg');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'ptdlg'; dlg.className = 'ptdlg'; dlg.setAttribute('aria-label', '1인 1환우 결연'); document.body.append(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('click', ptClick); dlg.addEventListener('submit', e => { e.preventDefault(); ptSubmit(); }); }
  const rec = ptLoad()[i];
  ptState = { i, step: rec ? 4 : 1, amt: rec ? rec.amt : PT_AMT[0], name: rec ? rec.name : '', tel: rec ? rec.tel : '', at: rec ? rec.at : '' };
  ptDraw(); if (!dlg.open) dlg.showModal();
}
function ptDraw() {
  const st = ptState, x = PTX[st.i], dlg = document.getElementById('ptdlg');
  const steps = ['아이 확인', '후원 금액', '후원자 정보', '결연 완료'];
  const head = `<div class="pd-test">테스트 모드 · 실제 결제·입금은 일어나지 않습니다</div><button class="pd-x" data-ptclose aria-label="닫기">×</button>
  <ol class="pd-steps">${steps.map((t, k) => `<li class="${k + 1 === st.step ? 'on' : k + 1 < st.step ? 'done' : ''}"><i>${k + 1}</i>${t}</li>`).join('')}</ol>`;
  const kid = `<div class="pd-kid"><img src="assets/k/${st.i + 1}.webp" alt=""><div><small>환우 ${st.i + 1}호 · 예시</small><b>${esc(x[0])}, ${x[1]}살</b><span>꿈 · ${esc(x[3])}</span></div></div>`;
  let body = '';
  if (st.step === 1) body = `${kid}<p class="pd-p">${esc(x[2])}</p><p class="pd-s">한 아이와 1:1로 이어져 치료가 끝날 때까지 매달 함께합니다. 후원금은 일토선명상이 모아 대한불교조계종 사회복지재단에 전달합니다.</p><div class="pd-act"><button class="btn" data-ptclose>다음에 할게요</button><button class="btn fill" data-ptstep="2">이 아이와 결연하기</button></div>`;
  if (st.step === 2) body = `${kid}<p class="pd-q">매달 얼마를 함께할까요?</p><div class="pd-amts">${PT_AMT.map(a => `<button type="button" data-ptamt="${a}" aria-pressed="${st.amt === a}">${(a / 10000)}만 원<small>매달</small></button>`).join('')}</div><label class="pd-own">직접 입력 <input id="ptown" type="number" min="10000" step="10000" inputmode="numeric" placeholder="예: 20000" value="${PT_AMT.includes(st.amt) ? '' : st.amt}"> 원</label><div class="pd-act"><button class="btn" data-ptstep="1">이전</button><button class="btn fill" data-ptstep="3">다음</button></div>`;
  if (st.step === 3) body = `<form class="pd-form"><p class="pd-q">후원자 정보</p><label>이름 <input id="ptname" required maxlength="20" value="${esc(st.name)}" placeholder="홍길동"></label><label>연락처 <input id="pttel" type="tel" maxlength="20" value="${esc(st.tel)}" placeholder="010-0000-0000 (선택)"></label><p class="pd-s">테스트 모드에서는 입력한 정보가 어디에도 보내지지 않고 이 기기의 브라우저에만 남습니다.</p><div class="pd-sum"><span>${esc(x[0])} · 환우 ${st.i + 1}호</span><b>매달 ${st.amt.toLocaleString('ko-KR')}원</b></div><div class="pd-act"><button type="button" class="btn" data-ptstep="2">이전</button><button class="btn fill" type="submit">결연 신청하기</button></div></form>`;
  if (st.step === 4) body = `<div class="pd-done"><div class="pd-ok" aria-hidden="true">✓</div><p class="pd-q">${esc(st.name)}님, ${esc(x[0])}와 이어졌습니다</p>${kid}<dl class="pd-dl"><dt>후원 금액</dt><dd>매달 ${st.amt.toLocaleString('ko-KR')}원</dd><dt>입금자명</dt><dd>환우 ${st.i + 1}호·${esc(st.name)}</dd><dt>신청일</dt><dd>${esc(st.at)}</dd></dl><p class="pd-s">실제 운영에서는 여기서 공식 후원 계좌 안내와 첫 소식 안내가 이어집니다. 지금은 테스트라 입금 안내를 보여 드리지 않습니다.</p><div class="pd-act"><button class="btn" data-ptcancel>테스트 결연 취소</button><button class="btn fill" data-ptclose>확인</button></div></div>`;
  dlg.innerHTML = `<div class="pd-in">${head}${body}</div>`;
  const f = dlg.querySelector('input'); if (f && st.step === 3) setTimeout(() => f.focus(), 30);
}
function ptReadAmt() { const o = document.getElementById('ptown'); if (o && o.value) { const v = Math.round(+o.value / 1000) * 1000; if (v >= 10000) ptState.amt = v; } }
function ptClick(e) {
  const t = e.target.closest('button'); if (!t) return;
  if ('ptclose' in t.dataset) { document.getElementById('ptdlg').close(); return; }
  if (t.dataset.ptamt) { ptState.amt = +t.dataset.ptamt; const o = document.getElementById('ptown'); if (o) o.value = ''; ptDraw(); return; }
  if (t.dataset.ptstep) { if (ptState.step === 2) ptReadAmt(); if (ptState.step === 3) { ptState.name = document.getElementById('ptname').value.trim(); ptState.tel = document.getElementById('pttel').value.trim(); } ptState.step = +t.dataset.ptstep; ptDraw(); return; }
  if ('ptcancel' in t.dataset) { const o = ptLoad(); delete o[ptState.i]; ptSave(o); ptMark(); document.getElementById('ptdlg').close(); toast('테스트 결연을 취소했습니다.'); }
}
function ptSubmit() {
  const n = document.getElementById('ptname').value.trim(); if (!n) return;
  ptState.name = n; ptState.tel = document.getElementById('pttel').value.trim();
  ptState.at = new Date().toLocaleDateString('ko-KR');
  const o = ptLoad(); o[ptState.i] = { amt: ptState.amt, name: ptState.name, tel: ptState.tel, at: ptState.at }; ptSave(o);
  ptState.step = 4; ptDraw(); ptMark();
}
function ptMark() { const o = ptLoad(); document.querySelectorAll('[data-ptc]').forEach(c => { const k = +c.dataset.ptc; c.classList.toggle('taken', !!o[k]); const b = c.querySelector('[data-ptx]'); if (b) b.textContent = o[k] ? '결연 중 · 테스트' : '이 아이와 결연하기 · 테스트'; }); }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ptx]'); if (b) { e.preventDefault(); ptOpen(+b.dataset.ptx); } });
function orgHTML(withIlto) {
  return `${MODE === 'v1' ? `<nav class="ztabs otabs" aria-label="KONG FOUNDATION">${[['about', '네 가지 뜻'], ['programs', '1·2·3 후원 사업'], ['return', '수익이 후원이 되는 길'], ['patient', '1인 1환우'], ['field', '현장 기록']].map(x => `<button data-go="${x[0]}">${x[1]}</button>`).join('')}</nav>` : ''}
<section class="banner"><img src="assets/h/nongkhiaw.webp" alt="푸른 산 사이로 남우강이 흐르는 라오스 농키아우 마을">
  <div class="in"><div class="txt"><span class="kick" style="--k:#93cc84;--kc:#10240d">KONG FOUNDATION</span><h1>작은 콩 하나,<br>세상을 바꾸는 힘</h1>
  <p class="lead">우리가 나누고자 하는 것은 단순한 물질이 아니라 스스로 살아갈 수 있는 기회와 인간으로서의 존엄, 그리고 함께 살아가는 세상입니다.</p>
  <div class="row">${to('shop', '제품 구매로 돕기', 'btn light')}<button class="btn ghost" data-go="patient">1인 1환우 돕기</button></div></div></div>
  <span class="cred">라오스 농키아우 · 사진 Ekrem Canli, CC BY-SA 4.0</span></section>

<section class="band" id="about"><div class="in">
  <h2 style="margin-bottom:22px">123KONG이 품은 네 가지 뜻</h2>
  <p class="quote">자비와 친절(Kindness)은 배움과 자립의 기회(Opportunity)를 만들고,<br>그 기회는 함께 살아가는 이웃(Neighbour)에게 새로운 희망이 된다.<br>그리고 그 희망은 나눔의 실천(Giving)을 통해 또 다른 생명의 씨앗으로 이어진다.</p>
  <div class="kloop">${K.kong.map((k, i) => `<figure class="kcard"><img src="${['assets/f/offering.webp', 'assets/p/051.webp', 'assets/f/kids.webp', 'assets/f/forest.webp'][i]}" alt="" loading="lazy"><b>${k[0]}</b><figcaption><span>${esc(k[1])}</span><em>${esc(k[2])}</em></figcaption></figure>${i < 3 ? '<i class="karr" aria-hidden="true"></i>' : ''}`).join('')}</div>
  <div class="kback" aria-hidden="true"><span>또 다른 생명의 씨앗으로 · 다시 Kindness로</span></div>
  <p class="mut" style="margin-top:26px">작은 콩 한 알에서 시작되는 변화, 그것이 123KONG의 정신입니다.</p>
</div></section>

<section class="band pale" id="programs"><div class="in">
  <div class="sh"><div><h2>1·2·3 후원 사업</h2><p>한 번 베풀고 끝나는 도움이 아니라, 라오스 이웃이 정당한 노무의 대가로 자립하도록 돕습니다.</p></div></div>
  <div class="progs">${K.programs.map(p => `<article class="prog"><div class="ph">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : '<div class="noimg">현장 사진 준비 중</div>'}<span class="n">${p.n}</span></div><div class="bd"><h3>${esc(p.t)} <span class="mut sm">${esc(p.s)}</span></h3><p>${esc(p.d)}</p><div class="row"><span class="st">${esc(p.st)}</span><span class="sm mut">${esc(p.where)}</span></div></div></article>`).join('')}</div>
</div></section>

<section class="band gband" id="return"><div class="in">
  <div class="sh"><div><h2>상점 수익이 후원이 되는 길</h2><p class="mut">KONG MARKET의 수익금과 기부 물품이 1·2·3 현장으로 갑니다.</p></div>${to('shop', 'KONG MARKET 상점 가기', 'btn light')}</div>
  <div class="mflow" role="img" aria-label="KONG MARKET에서 구매하면 수익금이 일토선명상 공식 계좌로 입금되고, 그 돈이 1·2·3 후원 현장으로 전달됩니다">
    <div class="mnode" style="--k:0s"><i><svg viewBox="0 0 24 24"><path d="M5.5 8h13l-1.2 12H6.7L5.5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg></i><small>STEP 1</small><b>KONG MARKET 구매</b><span>라오스 수공예품 · 침향 · 커피 · 망고</span></div>
    <div class="mtrack"><span class="mlight"></span></div>
    <div class="mnode" style="--k:2s"><i><svg viewBox="0 0 24 24"><path d="M3 9.5 12 4l9 5.5"/><path d="M5.5 10.5v7M10 10.5v7M14 10.5v7M18.5 10.5v7"/><path d="M3 20h18"/></svg></i><small>STEP 2</small><b>일토선명상 공식 계좌</b><span>수익금 · 후원금 · 기부 물품 취합</span></div>
    <div class="mtrack"><span class="mlight"></span></div>
    <div class="mnode" style="--k:4s"><i><svg viewBox="0 0 24 24"><path d="M13 10.6s-3.6-2.2-3.6-4.8a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.6-3.6 4.8-3.6 4.8z"/><path d="M2.5 13.5h3v7h-3z"/><path d="M5.5 14.5h2.8l3.7 1.4h2.6a1.4 1.4 0 0 1 0 2.8h-3.3"/><path d="M14.4 18.5l4.4-2.2a1.5 1.5 0 0 1 1.6 2.5L15.2 21H9.3l-3.8-1.3"/></svg></i><small>STEP 3</small><b>1·2·3 후원 현장</b><span>기술학교 · 불발탄 재활 · 급식</span></div>
  </div>
</div></section>

<section class="band ptband" id="patient"><div class="in">
  <div class="pt-head">
    <div><span class="pt-eye">1인 1환우 지정 후원</span><h2>한 아이를 정해<br>끝까지 함께합니다</h2></div>
    <div><p>라오스 백혈병·난치병 어린이를 위한 후원입니다. 대한불교조계종 사회복지재단은 2011년 비엔티안 라오스 지부를 세운 뒤 라오스 국립아동병원과 함께 백혈병·소아암 어린이의 치료비와 환아·가족 쉼터를 지원해 왔습니다.</p>
    <div class="pt-facts"><div><b>2011</b><span>비엔티안 라오스 지부</span></div><div><b>1 : 1</b><span>후원자 한 분 · 환우 한 명</span></div><div><b>국립아동병원</b><span>치료비 · 가족 쉼터</span></div></div></div>
  </div>
</div>
<p class="pt-note">아래 카드는 화면 구성을 보여 드리기 위한 <b>예시</b>입니다. 사진은 AI로 만든 이미지이고 이야기도 지어낸 것으로, 실제 환우가 아닙니다. 실제 사진과 이야기는 재단이 보호자 동의를 받은 뒤 등록합니다.</p>
<div class="pt-rail" aria-label="결연 카드 예시">${[0, 1].map(dup => `<div class="pt-set"${dup ? ' aria-hidden="true"' : ''}>${PTX.map((x, i) => `<article class="pt-card${ptTaken(i) ? ' taken' : ''}" data-ptc="${i}"><div class="pt-ph" style="--bg:${x[5]}"><img src="assets/k/${i + 1}.webp" alt="${esc(x[0])}, ${x[1]}살 (AI로 만든 예시 사진)" loading="lazy" width="640" height="640"><span>AI 생성 예시</span></div><div class="pt-bd"><small>환우 ${i + 1}호 · 예시</small><b>${esc(x[0])}, ${x[1]}살</b><p>${esc(x[2])}</p><p class="pt-dream">꿈 · ${esc(x[3])}</p><button data-ptx="${i}"${dup ? ' tabindex="-1"' : ''}>${ptTaken(i) ? '결연 중 · 테스트' : '이 아이와 결연하기 · 테스트'}</button></div></article>`).join('')}</div>`).join('')}</div>
<div class="in">
  <ol class="pt-flow" aria-label="결연 순서">
    <li><i><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></i><small>01</small><b>한 아이와 인연을 맺습니다</b><span>마음이 닿는 환우 한 명을 정합니다.</span></li>
    <li><i><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg></i><small>02</small><b>매달 함께합니다</b><span>입금자명에 '환우 번호·성함'을 적어 보냅니다.</span></li>
    <li><i><svg viewBox="0 0 24 24"><path d="M3 9.5 12 4l9 5.5"/><path d="M5.5 10.5v7M10 10.5v7M14 10.5v7M18.5 10.5v7"/><path d="M3 20h18"/></svg></i><small>03</small><b>일토선명상이 모아</b><span>후원금을 투명하게 모아 한 번에 전합니다.</span></li>
    <li><i><svg viewBox="0 0 24 24"><path d="M13 10.6s-3.6-2.2-3.6-4.8a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.6-3.6 4.8-3.6 4.8z"/><path d="M2.5 13.5h3v7h-3z"/><path d="M5.5 14.5h2.8l3.7 1.4h2.6a1.4 1.4 0 0 1 0 2.8h-3.3"/><path d="M14.4 18.5l4.4-2.2a1.5 1.5 0 0 1 1.6 2.5L15.2 21H9.3l-3.8-1.3"/></svg></i><small>04</small><b>아이의 치료로 이어집니다</b><span>조계종 사회복지재단이 치료비와 쉼터에 씁니다.</span></li>
  </ol>
  <div class="acct" id="acct">
    <div class="soon" aria-label="일토선명상 공식 후원 계좌 · 준비 중">
      <h3>일토선명상 공식 후원 계좌</h3>
      <p class="sm mut" style="margin-top:6px">비영리 활동, 1·2·3 후원, 1인 1환우 후원금이 모이는 계좌입니다. 1인 1환우 후원금은 일토선명상이 모아 재단에 전달합니다.</p>
      <p class="num">개설 준비 중</p>
      <dl><dt>법인</dt><dd>${esc(K.org.name)}</dd><dt>사업자번호</dt><dd>${esc(K.org.no)}</dd><dt>대표</dt><dd>${esc(K.org.ceo)}</dd><dt>입금자명</dt><dd>1인 1환우 후원 시 '환우 번호·성함'</dd></dl>
      <p class="sm" id="ptnote" role="status"></p>
    </div>
    <div>
      <h3>전달 협력처</h3>
      <p class="sm mut" style="margin-top:6px">1인 1환우 후원금은 일토선명상 계좌로 받은 뒤 일괄 전달합니다.</p>
      <p class="num">${esc(K.fund.bank)} ${esc(K.fund.acct)}</p>
      <dl><dt>예금주</dt><dd>${esc(K.fund.name)}</dd><dt>전화</dt><dd>${esc(K.fund.tel)}</dd></dl>
      <div class="row"><button class="btn fill" id="cpAcct">계좌번호 복사</button><a class="btn" href="${esc(K.fund.url)}" target="_blank" rel="noopener">재단 홈페이지</a></div>
    </div>
  </div>
</div></section>

<section class="band" id="field"><div class="in">
  <div class="sh"><div><h2>현장 기록 · 스님과 아이들</h2><p class="mut">현장에서 이어 온 인연을 담은 사진입니다. 몇 초마다 한 칸씩 다른 사진으로 바뀝니다.</p></div></div>
  <div class="gal" id="gal"></div>
</div></section>

<section class="band nat-band"><div class="in">
  <div class="sh"><div><span class="eyebrow">LAOS · 청정 자연</span><h2>우리가 함께 지키고 싶은 라오스</h2><p class="mut">숲과 강이 그대로 살아 있는 땅. 그 곁의 이웃이 자연을 해치지 않고도 스스로 살아가도록 돕습니다.</p></div></div>
  ${NATURE}
  <div class="strip3"><figure><img src="assets/h/school.webp" alt="라오스 학교 나무 심기 행사에 함께한 스님과 아이들" loading="lazy"><figcaption>라오스 학교 나무 심기 행사</figcaption></figure><figure><img src="assets/f/kids.webp" alt="현장의 아이들" loading="lazy"><figcaption>현장의 아이들</figcaption></figure><figure><img src="assets/f/forest.webp" alt="숲길" loading="lazy"><figcaption>숲길</figcaption></figure></div>
</div></section>
${withIlto ? iltoHTML(true) : ''}`;
}

function iltoHTML(asSection) {
  return `${asSection ? '' : ztabs('ilto')}
<section class="banner" ${asSection ? 'id="ilto"' : ''}><img src="assets/h/jecheon-window.webp" alt="사자선원 창밖으로 보이는 제천의 산">
  <div class="in"><div class="txt"><span class="kick" style="--k:#8b3a2b;--kc:#fff6f2">${asSection ? '운영 주체' : '본원 · 비영리 공심 단체'}</span>
  ${asSection ? '<h2 style="font-size:clamp(30px,4.4vw,52px);margin-bottom:16px">일토선명상<br>제천 사자선원</h2>' : '<h1>일토선명상<br>제천 사자선원</h1>'}
  <p class="lead" style="max-width:40em">한국 충북 제천의 간화선·선명상 도량에서 시작해,<br>작은 콩 한 알(123KONG)의 마음으로<br>라오스 현지 이웃의 자립과<br>한·라오스 불교·문화 교류를 잇는 비영리 본부입니다.</p>
  ${asSection ? '' : `<div class="row">${to('shop', 'KONG MARKET 상점 가기', 'btn light')}${to('org', 'KONG FOUNDATION 후원 보기', 'btn ghost')}</div>`}</div></div>
  <span class="cred">제천 사자선원</span></section>
${asSection || MODE !== 'v1' ? '' : zteaserHTML()}
${asSection ? '' : `<section class="band"><div class="in two two-l">
  <div><h2 style="margin-bottom:16px">세 곳이 하나로 이어집니다</h2><p class="lead l2"><span>한 번 베풀고 끝나는 도움이 아니라 라오스 장애인과 지역 농가가 정당한 노무의 대가로 자립할 수 있도록,</span><br><span>한국 온라인 판로(KONG MARKET)와 투명한 후원·교류(KONG FOUNDATION)의 다리를 놓습니다.</span></p><span class="st">라오스 현지 협력 추진 중</span></div>
  ${LOOP}</div></section>`}
<section class="band ${asSection ? '' : 'pale'}"><div class="in fsplit">
  <figure class="fpic"><img src="assets/h/jecheon-temple.webp" alt="사자선원 전경" loading="lazy"><figcaption>사자선원 전경</figcaption></figure>
  <div class="facts">
    <div><h3>단체 법적 지위</h3><dl><dt>법인</dt><dd>${esc(K.org.name)}</dd><dt>사업자번호</dt><dd>${esc(K.org.no)}</dd><dt>대표</dt><dd>${esc(K.org.ceo)}</dd><dt>소재지</dt><dd>${esc(K.org.addr)}</dd></dl></div>
    <div><h3>투명한 운영과 서약</h3><ul><li>모든 후원·교류 기금은 공식 계좌로 투명하게 관리합니다.</li><li>비영리 운영규정과 윤리강령을 지킵니다.</li><li>모든 현지 협력자는 한국어·영어·라오어 3개 국어 준수 서약서를 씁니다.</li><li>공금을 개인 용도로 쓰지 않습니다.</li></ul></div>
  </div>
</div></section>`;
}


/* ---------- 163일간의 일토禪 명상 ---------- */
const ZEN = K.zen || { total: 163, days: [] };
const ZD = ZEN.days.filter(z => z.d);
const CAN_FRAME = !/claude/i.test(location.hostname);
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const zlabel = z => z.d ? `${z.d}일차` : '노래';
let zdone = new Set();
try { zdone = new Set(JSON.parse(localStorage.getItem('kong-zen') || '[]')); } catch (e) {}
const saveZen = () => { try { localStorage.setItem('kong-zen', JSON.stringify([...zdone])); } catch (e) {} };
let zsel = 0;
const ztabs = v => MODE === 'v1' ? `<nav class="ztabs" aria-label="일토선명상"><a href="#ilto"${v === 'ilto' ? ' aria-current="page"' : ''}>사자선원 소개</a><a href="#zen"${v === 'zen' ? ' aria-current="page"' : ''}>163일간의 일토禪 명상</a></nav>` : '';
const zdots = () => Array.from({ length: ZEN.total }, (_, i) => { const n = i + 1, z = ZD.find(x => x.d === n); return `<i class="${z ? (zdone.has(n) ? 'on' : 'pub') : ''}"></i>`; }).join('');
const STEPS = [['자리를 정합니다', '매일 같은 시간, 같은 자리에 앉습니다. 방석 하나면 충분합니다.'], ['낭독을 따라 듣습니다', '스님의 목소리를 따라 몸을 풀고, 숨을 세고, 화두를 듭니다.'], ['하루 한 편을 이어 갑니다', '하루를 놓쳤다면 그다음 날부터 다시 이어 가면 됩니다.']];
function zteaserHTML() {
  const last = ZD[ZD.length - 1], pct = (ZD.length / ZEN.total * 100).toFixed(1);
  return `<section class="band zt2"><div class="zt2-in">
  <p class="zt2-eye">매일매일 함께하는 명상</p>
  <div class="zt2-num" aria-hidden="true">163</div>
  <h2 class="zt2-title">일토禪 명상</h2>
  <p class="zt2-lead">일토스님의 낭독을 들으며 하루 한 편,<br>각자의 자리에서 함께 앉습니다.</p>
  ${last ? `<a class="zt2-today" href="#zen"><span class="zt2-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="zt2-t"><small>오늘의 낭독 · ${last.d}일차</small><b>${esc(last.t)}</b></span><span class="zt2-go" aria-hidden="true">→</span></a>` : ''}
  <div class="zt2-prog"><div class="zt2-bar"><i style="width:${pct}%"></i></div><span>${ZD.length} / ${ZEN.total}일</span></div>
</div></section>`;
}
function zenHTML() {
  zsel = Math.max(0, ZEN.days.findIndex(z => z.d && !zdone.has(z.d)));
  if (ZD.length && ZD.every(z => zdone.has(z.d))) zsel = ZEN.days.length - 1;
  return `${ztabs('zen')}
<section class="zcalm"><img class="zbg" src="assets/h/jecheon-window.webp" alt="활짝 열린 사자선원 선방 창밖으로 보이는 제천의 산과 하늘">
  <div class="zc-in">
    <p class="zc-eye">163일간의 일토禪 명상</p>
    <div id="zplay"></div>
    <details class="zc-all"><summary>모든 날 보기 <span id="zmine"></span></summary><ol class="zc-list" id="zlist"></ol></details>
    <p class="zc-copy">낭독 원고와 음원 ⓒ 일토 日土 · 제천 사자선원 · <a href="${esc(ZEN.playlist)}" target="_blank" rel="noopener">Suno 재생목록</a></p>
  </div></section>`;
}
const zpara = s => s.split(/\n{2,}/).map(p => /^\[[^\]]+\]$/.test(p.trim()) ? `<p class="zc-tag">${esc(p.trim().slice(1, -1))}</p>` : (p.match(/^\[([^\]]+)\]\n/) ? `<p class="zc-tag">${esc(p.match(/^\[([^\]]+)\]/)[1])}</p><p>${esc(p.replace(/^\[[^\]]+\]\n/, '')).replace(/\n/g, '<br>')}</p>` : `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)).join('');
let zshow = true; try { zshow = localStorage.getItem('kong-zen-text') !== '0'; } catch (e) {}
/* 소리 구간 찾기: 음원을 직접 분석해 목소리가 시작·끝나는 초를 잡고, 원고 따라가기를 그 구간에 맞춥니다. */
const ZSPAN = {};
const zspan = (src, cb) => {
  if (ZSPAN[src]) return cb(ZSPAN[src]);
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC || !window.fetch) return;
  fetch(src).then(r => r.arrayBuffer()).then(buf => new Promise((ok, no) => { const ac = new AC(); ac.decodeAudioData(buf, b => { ac.close && ac.close(); ok(b); }, no); })).then(b => {
    const d = b.getChannelData(0), sr = b.sampleRate, w = Math.round(sr / 2), r = [];
    for (let i = 0; i + w <= d.length; i += w) { let q = 0; for (let j = i; j < i + w; j += 8) q += d[j] * d[j]; r.push(Math.sqrt(q / (w / 8))); }
    const sm = r.map((_, i) => { const a = r.slice(Math.max(0, i - 1), i + 2); return a.reduce((x, y) => x + y, 0) / a.length; });
    const thr = [...r].sort((x, y) => x - y)[Math.floor(r.length * .9)] * .4;
    let s0 = sm.findIndex(v => v >= thr), s1 = sm.length - 1; while (s1 > 0 && sm[s1] < thr) s1--;
    const span = s0 >= 0 && s1 > s0 ? [s0 * .5, s1 * .5 + .5] : [0, b.duration];
    ZSPAN[src] = span; cb(span);
  }).catch(() => {});
};
const PLAY = 'M8 5v14l11-7z', PAUSE = 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z';
function drawZen(scroll, autoplay) {
  const z = ZEN.days[zsel]; if (!z) return;
  const prev = document.getElementById('zaudio'); if (prev && !prev.paused) { autoplay = true; prev.pause(); }
  const txt = (K.zenText || {})[z.d];
  const url = `https://suno.com/song/${encodeURIComponent(z.id)}`;
  const ic = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
  document.getElementById('zplay').innerHTML = `<div class="zc-play${txt ? ' has-text' : ''}"><div class="zc-main">
  <p class="zc-day">${z.d ? `${z.d}일차` : '노래'} <span>· ${ZD.length} / ${ZEN.total}</span></p>
  <h1 class="zc-title">${esc(z.t)}</h1>
  <p class="zc-sub">일토스님 낭독 · ${fmt(z.s)}</p>
  ${z.a ? `<button class="zc-btn" data-zplay aria-label="${esc(zlabel(z) + ' ' + z.t)} 듣기">${ic(PLAY)}</button><audio id="zaudio" src="${esc(z.a)}" preload="metadata"></audio><div class="zc-bar" id="zbar"><i id="zfill"></i></div><p class="zc-time"><span id="zcur">0:00</span> / ${fmt(z.s)}</p>` : CAN_FRAME ? `<iframe class="zc-frame" src="https://suno.com/embed/${encodeURIComponent(z.id)}" title="${esc(zlabel(z) + ' ' + z.t)} 듣기" allow="autoplay; encrypted-media; fullscreen"></iframe>` : `<a class="zc-btn" href="${url}" target="_blank" rel="noopener" aria-label="${esc(zlabel(z) + ' ' + z.t)} 듣기">${ic('M8 5v14l11-7z')}</a>`}
  <div class="zc-nav"><button data-zgo="-1"${zsel === 0 ? ' disabled' : ''}>이전 날</button>${z.d ? `<button class="zc-done" data-zdone="${z.d}" aria-pressed="${zdone.has(z.d)}">${zdone.has(z.d) ? '오늘의 명상을 마쳤습니다' : '명상을 마쳤어요'}</button>` : '<span></span>'}<button data-zgo="1"${zsel === ZEN.days.length - 1 ? ' disabled' : ''}>다음 날</button></div></div>
  ${txt ? `<details class="zc-script"${zshow ? ' open' : ''}><summary>${z.d ? '낭독 원고' : '노랫말'}</summary><div class="zc-text" id="ztext">${zpara(txt)}</div></details>` : ''}</div>`;
  const zin = document.querySelector('.zc-in'); if (zin) zin.classList.toggle('wide', !!txt);
  const sc = document.querySelector('.zc-script'); if (sc) sc.addEventListener('toggle', () => { zshow = sc.open; try { localStorage.setItem('kong-zen-text', zshow ? '1' : '0'); } catch (e) {} });
  const tx = document.getElementById('ztext'); let zhold = 0;
  if (tx) ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => tx.addEventListener(ev, () => { zhold = Date.now() + 8000; }, { passive: true }));
  const ps = tx ? [...tx.querySelectorAll('p:not(.zc-tag)')] : [];
  const wt = ps.map(p => Math.max(1, p.textContent.replace(/\s/g, '').length + 14)), wsum = wt.reduce((a, b) => a + b, 0);
  let zon = -1;
  const follow = f => {
    if (!ps.length) return;
    tx.classList.add('live');
    let t = Math.min(.999, Math.max(0, f)) * wsum, i = 0; while (i < ps.length - 1 && t >= wt[i]) { t -= wt[i]; i++; }
    if (i === zon) return; if (zon >= 0) ps[zon].classList.remove('on'); ps[i].classList.add('on'); zon = i;
    if (tx.offsetParent && Date.now() > zhold) tx.scrollTo({ top: Math.max(0, ps[i].offsetTop - tx.clientHeight * .09), behavior: smooth });
  };
  const au = document.getElementById('zaudio');
  let sp = null;
  if (au && tx) zspan(z.a, v => { sp = v; });
  if (au) {
    const b = document.querySelector('[data-zplay]'), fill = document.getElementById('zfill'), cur = document.getElementById('zcur');
    const sync = () => { b.innerHTML = ic(au.paused ? PLAY : PAUSE); b.classList.toggle('on', !au.paused); b.setAttribute('aria-label', au.paused ? `${zlabel(z)} ${z.t} 듣기` : '잠시 멈춤'); };
    au.addEventListener('play', sync); au.addEventListener('pause', sync);
    au.addEventListener('timeupdate', () => { const d = au.duration || z.s; fill.style.width = `${Math.min(100, au.currentTime / d * 100)}%`; cur.textContent = fmt(Math.floor(au.currentTime)); if (tx) follow(sp ? (au.currentTime - sp[0]) / (sp[1] - sp[0]) : au.currentTime / d); });
    document.getElementById('zbar').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); au.currentTime = (au.duration || z.s) * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); });
    au.addEventListener('ended', () => { if (z.d) { zdone.add(z.d); saveZen(); } const n = ZEN.days.findIndex((x, k) => k > zsel && x.a); if (n > 0) { zsel = n; drawZen(false, true); } else drawZen(); });
    ps.forEach((p, i) => { p.classList.add('seek'); p.title = '여기부터 듣기'; p.addEventListener('click', () => { if (getSelection && String(getSelection()).length > 1) return; const d = au.duration || z.s, st = wt.slice(0, i).reduce((a, b) => a + b, 0) / wsum; au.currentTime = Math.max(0, (sp ? sp[0] + st * (sp[1] - sp[0]) : st * d) - .3); zon = -1; zhold = 0; follow(st + 1e-4); au.play().catch(() => {}); }); });
    if (autoplay) au.play().catch(() => {});
  }
  document.getElementById('zlist').innerHTML = ZEN.days.map((x, k) => `<li><button data-zsel="${k}"${k === zsel ? ' aria-current="true"' : ''}><span>${zlabel(x)}</span>${esc(x.t)}${x.d && zdone.has(x.d) ? ' <i>·</i>' : ''}</button></li>`).join('');
  const m = ZD.filter(x => zdone.has(x.d)).length;
  document.getElementById('zmine').textContent = m ? `· 함께한 날 ${m}일` : '';
  if (scroll) { const d = document.querySelector('.zc-all'); if (d) d.open = false; document.getElementById('zplay').scrollIntoView({ behavior: smooth, block: 'center' }); }
}

const LOOP = `<svg class="loop" viewBox="-30 -12 580 392" overflow="visible" role="img" aria-label="일토선명상이 운영·보증하고, KONG MARKET 판매 수익이 KONG FOUNDATION 후원으로, 후원 현장 기록이 다시 일토선명상의 신뢰로 돌아오는 순환">
 <defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
 <g stroke="currentColor" stroke-width="3" fill="none" marker-end="url(#ah)"><path d="M214 134 Q170 165 157 210"/><path d="M184 288 Q260 312 336 288"/><path d="M364 212 Q352 165 306 136"/></g>
 <g font-size="15" fill="currentColor" font-weight="600"><text x="166" y="158" text-anchor="end">운영·보증</text><text x="260" y="336" text-anchor="middle">판매 수익 · 기부 물품</text><text x="356" y="158">현장 기록 · 투명 보고</text><text x="260" y="218" text-anchor="middle" font-size="16" font-weight="800">Eat · Drink</text><text x="260" y="238" text-anchor="middle" font-size="16" font-weight="800">Shop · Give</text></g>
 <circle cx="260" cy="80" r="66" fill="#8b3a2b"/><circle cx="110" cy="270" r="66" fill="#2f7d52"/><circle cx="410" cy="270" r="66" fill="#167a86"/>
 <g text-anchor="middle" font-weight="800" font-size="17"><text x="260" y="78" fill="#fff">일토선명상</text><text x="110" y="258" fill="#fff">KONG</text><text x="110" y="279" fill="#fff">MARKET</text><text x="410" y="258" fill="#fff">KONG</text><text x="410" y="279" fill="#fff" font-size="15">FOUNDATION</text></g>
 <g text-anchor="middle" font-size="15"><text x="260" y="101" fill="#f6dfe2">운영 주체 · 신뢰</text><text x="110" y="300" fill="#def2e4">라오스 상점</text><text x="410" y="300" fill="#dcf3f5">1·2·3 후원</text></g>
</svg>`;

/* ---------- shop behaviour ---------- */
let cat = 'all', query = '';
const badge = p => p.cat === 'g' || p.cat === 'k' || p.cat === 'm' ? '<span class="bdg">수익 환원</span>' : '<span class="bdg r">장애인 자립</span>';
function cardHTML(p, rank) {
  return `<div class="card">${rank ? `<span class="rk">${rank}</span>` : ''}<button class="open" data-p="${esc(p.id)}"><div class="ph">${imgHTML(p)}</div><div class="br">${esc(p.ref ? 'Ref ' + p.ref : p.brand)}</div><div class="nm">${esc(p.ko)}</div>${priceHTML(p)}<div class="meta"><span>♡ 찜 ${(p.likes || 0).toLocaleString('ko-KR')}</span><span>리뷰 ${(p.reviews || 0).toLocaleString('ko-KR')}</span></div>${badge(p)}</button><button class="heart" data-fav="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" aria-label="${esc(p.ko)} 관심">${HEART}</button></div>`;
}
function setQuery(v) { query = v; shown = PAGE; document.querySelectorAll('.qin').forEach(i => { if (i.value !== v) i.value = v; }); drawGrid(); }
const PAGE = 20; let shown = PAGE;
function drawGrid() {
  const grid = document.getElementById('grid'); if (!grid) return;
  const q = query.trim().toLowerCase();
  const toks = q.split(/\s+/).filter(Boolean);
  const list = ALL.filter(p => (cat === 'all' || (cat === 'fav' ? favs.has(p.id) : p.cat === cat)) && toks.every(t => [p.id, p.ko, p.en, p.brand, p.desc, CATN[p.cat]].join(' ').toLowerCase().includes(t)));
  grid.innerHTML = list.slice(0, shown).map(p => cardHTML(p)).join('');
  const mb = document.getElementById('moreBtn');
  if (mb) { mb.hidden = list.length <= shown; mb.textContent = `상품 더 보기 (${Math.min(shown, list.length)} / ${list.length})`; }
  document.getElementById('cnt').innerHTML = (cat === 'all' ? '' : `<b>${esc(CATN[cat])}</b> `) + `${list.length}개` + (q ? ` · "${esc(q)}" 검색` : '');
  const em = document.getElementById('empty');
  em.textContent = cat === 'fav' && !q ? '아직 담은 관심 상품이 없습니다. 상품 사진 위 하트를 눌러 담아 보세요.' : "찾는 상품이 없습니다. 다른 검색어를 넣거나 고른 분류를 한 번 더 눌러 주세요.";
  em.classList.toggle('show', !list.length);
}
function setCat(c) {
  cat = c; shown = PAGE;
  document.querySelectorAll('button[data-c][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
  drawGrid();
}
const toGoods = () => document.getElementById('goods')?.scrollIntoView({ behavior: smooth });
function favCount() { const el = document.getElementById('favn'); if (el) { el.textContent = favs.size; el.hidden = !favs.size; } }
function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id); saveFav();
  document.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(b => b.setAttribute('aria-pressed', favs.has(id)));
  favCount();
  if (cat === 'fav') drawGrid();
}

function openProduct(id) {
  const p = byId[id]; if (!p) return;
  const d = document.getElementById('pd');
  const basis = p.ask ? '공급 단가 협의가 끝나면 가격을 표시합니다.' : '';
  d.querySelector('.pd').innerHTML = `
   <div class="ph">${imgHTML(p)}</div>
   <div class="bd">
     <div class="mut sm">${esc(p.ref ? 'Ref ' + p.ref + ' · ' + CATN[p.cat] : p.brand + ' · ' + CATN[p.cat])}</div>
     <h3>${esc(p.ko)}</h3><div class="mut">${esc(p.en)}</div>
     <p>${esc(p.desc)}</p>
     ${p.size ? `<div><span class="mut">크기·구성</span> ${esc(p.size)}</div>` : ''}
     ${p.opts ? `<div class="opts" role="radiogroup" aria-label="옵션">${p.opts.map((o, i) => `<label><span><input type="radio" name="opt" value="${i}" ${i ? '' : 'checked'}>${esc(o[0])}</span><b>${won(o[1])}</b></label>`).join('')}</div>` : ''}
     <div class="big" id="pdPrice">${p.ask ? '가격 협의 중' : won(p.opts ? p.opts[0][1] : p.price)}</div>
     <div class="row"><button class="btn fill" id="ask">구매 문의 문구 복사</button><button class="btn" data-fav="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" id="pdFav">${favs.has(p.id) ? '관심 상품' : '관심 담기'}</button></div>
     <p class="note">${basis}</p>
   </div>`;
  d.dataset.id = id;
  d.showModal();
}
function optLabel() {
  const d = document.getElementById('pd'), p = byId[d.dataset.id];
  const r = d.querySelector('input[name=opt]:checked');
  return p.opts && r ? p.opts[+r.value] : null;
}

/* slider */
let slTimer, slIdx = 0;
function slideTo(i) {
  const s = document.getElementById('slides'); if (!s) return;
  slIdx = (i + SLIDES.length) % SLIDES.length;
  s.scrollTo({ left: s.clientWidth * slIdx, behavior: smooth });
}
function startSlider() {
  const s = document.getElementById('slides'); if (!s) return;
  slIdx = 0;
  const sync = () => {
    const i = Math.round(s.scrollLeft / Math.max(1, s.clientWidth)); slIdx = i;
    document.querySelectorAll('.dots button').forEach(b => b.setAttribute('aria-current', +b.dataset.dot === i));
    const no = document.getElementById('sno'); if (no) no.textContent = `${String(i + 1).padStart(2, '0')} / ${String(SLIDES.length).padStart(2, '0')}`;
  };
  s.addEventListener('scroll', () => { clearTimeout(s._t); s._t = setTimeout(sync, 80); }, { passive: true });
  clearInterval(slTimer);
  if (!reduce) slTimer = setInterval(() => { if (!document.getElementById('slides')) return clearInterval(slTimer); if (!document.hidden) slideTo(slIdx + 1); }, 6000);
  s.addEventListener('pointerdown', () => clearInterval(slTimer), { once: true });
}

/* ---------- org behaviour ---------- */
let galTimer;
function startGallery() {
  const g = document.getElementById('gal'); if (!g) return;
  const P = K.photos, shown = P.slice(0, 8).map((_, i) => i);
  const fig = i => `<figure><img src="assets/f/${esc(P[i][0])}.webp" alt="${esc(P[i][1])}" loading="lazy"><figcaption>${esc(P[i][1])}</figcaption></figure>`;
  g.innerHTML = shown.map(fig).join('');
  clearInterval(galTimer);
  if (reduce) return;
  galTimer = setInterval(() => {
    if (!document.getElementById('gal')) return clearInterval(galTimer);
    const hidden = P.map((_, i) => i).filter(i => !shown.includes(i));
    const slot = Math.floor(Math.random() * shown.length), next = hidden[Math.floor(Math.random() * hidden.length)];
    const f = g.children[slot], img = f.querySelector('img');
    img.classList.add('fade');
    setTimeout(() => { img.src = `assets/f/${P[next][0]}.webp`; img.alt = P[next][1]; f.querySelector('figcaption').textContent = P[next][1]; img.classList.remove('fade'); }, 600);
    shown[slot] = next;
  }, 3500);
}

function closePanels() { document.querySelectorAll('.catpanel').forEach(p => p.hidden = true); document.querySelectorAll('#allcat').forEach(b => b.setAttribute('aria-expanded', 'false')); }
let toastT;
function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
async function copy(text, ok) {
  try { await navigator.clipboard.writeText(text); toast(ok); } catch (e) { toast('복사가 막혀 있습니다: ' + text); }
}

/* ---------- mount ---------- */
window.Kong = {
  mount(root, opt) {
    MODE = opt.mode; LINKS = opt.links || {};
    document.body.classList.add(MODE);
    root.innerHTML = headHTML() + '<main id="main"></main>' + footHTML() + dockHTML() + '<dialog id="pd" aria-label="상품 상세"><button class="x" id="pdX" aria-label="닫기">×</button><div class="pd"></div></dialog><div class="toast" id="toast" role="status"></div>';
    const main = document.getElementById('main');
    const views = { ilto: () => iltoHTML(false), zen: zenHTML, shop: shopHTML, org: () => orgHTML(MODE === 'org') };
    let pendingFav = false;
    const show = v => {
      root.dataset.view = v;
      main.innerHTML = views[v]();
      if (window.KongI18n) KongI18n.apply(root);
      if (v === 'shop') { cat = 'all'; query = ''; document.querySelectorAll('.qin').forEach(i => i.value = ''); drawGrid(); startSlider(); if (pendingFav) { pendingFav = false; setCat('fav'); setTimeout(toGoods, 50); } }
      if (v === 'org') startGallery();
      if (v === 'zen') drawZen();
      const cv = v === 'zen' ? 'ilto' : v;
      document.querySelectorAll('[data-v]').forEach(b => b.dataset.v === cv ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    };
    if (MODE === 'v1') {
      const route = () => { const v = (location.hash || '#ilto').slice(1); show(views[v] ? v : 'ilto'); };
      addEventListener('hashchange', () => { route(); if (!pendingFav) scrollTo(0, 0); });
      route();
    } else show(MODE === 'com' ? 'shop' : 'org');

    root.addEventListener('click', e => {
      const t = e.target.closest('button,a'); if (!t) return;
      if (t.dataset.fav) { e.stopPropagation(); toggleFav(t.dataset.fav); if (t.id === 'pdFav') t.textContent = favs.has(t.dataset.fav) ? '관심 상품' : '관심 담기'; return; }
      if (t.dataset.p) return openProduct(t.dataset.p);
      if ('zplay' in t.dataset) { const a = document.getElementById('zaudio'); if (a) a.paused ? a.play().catch(() => {}) : a.pause(); return; }
      if (t.dataset.zsel) { zsel = +t.dataset.zsel; return drawZen(true); }
      if (t.dataset.zgo) { zsel = Math.min(ZEN.days.length - 1, Math.max(0, zsel + +t.dataset.zgo)); return drawZen(); }
      if (t.dataset.zdone) { const n = +t.dataset.zdone; zdone.has(n) ? zdone.delete(n) : zdone.add(n); saveZen(); drawZen(); return; }
      if (t.dataset.c) { setCat(t.dataset.c === cat && !('scroll' in t.dataset) ? 'all' : t.dataset.c); if ('scroll' in t.dataset) toGoods(); return; }
      if (t.dataset.best) { document.querySelectorAll('[data-best]').forEach(b => b.setAttribute('aria-selected', b === t)); document.querySelectorAll('[data-bp]').forEach(r => r.hidden = r.dataset.bp !== t.dataset.best); return; }
      if ('org' in t.dataset && t.tagName === 'BUTTON') { if (MODE === 'v1') location.hash = 'org'; else location.href = LINKS.org; return; }
      if (t.id === 'allcat') { const pn = t.closest('header,.subnav').querySelector('.catpanel'); pn.hidden = !pn.hidden; t.setAttribute('aria-expanded', !pn.hidden); return; }
      if (t.dataset.v && t.tagName === 'BUTTON') { location.hash = t.dataset.v; return; }
      if (t.id === 'favBtn') {
        if (document.getElementById('grid')) { setCat('fav'); toGoods(); }
        else { pendingFav = true; location.hash = 'shop'; }
        return;
      }
      if (t.dataset.catGo) { closePanels(); query = ''; setQuery(''); setCat(t.dataset.catGo); toGoods(); return; }
      if (t.dataset.brand) { setCat('g'); setQuery(t.dataset.brand); toGoods(); return; }
      if (t.dataset.sl) { clearInterval(slTimer); return slideTo(slIdx + +t.dataset.sl); }
      if (t.dataset.dot) { clearInterval(slTimer); return slideTo(+t.dataset.dot); }
      if (t.dataset.go) { e.preventDefault(); document.getElementById(t.dataset.go)?.scrollIntoView({ behavior: smooth }); return; }
      if (t.dataset.pt) {
        document.getElementById('ptnote').textContent = `${t.dataset.pt} 지정 후원을 고르셨습니다. 공식 계좌가 열리면 입금자명에 '${t.dataset.pt}·성함'을 적어 주세요. 조계종 사회복지재단에 전달됩니다.`;
        document.getElementById('acct').scrollIntoView({ behavior: smooth, block: 'center' }); return;
      }
      if (t.id === 'cpAcct') return copy(K.fund.acct, '계좌번호를 복사했습니다.');
      if (t.id === 'moreBtn') { shown += PAGE; drawGrid(); return; }
      if (t.id === 'pdX') return document.getElementById('pd').close();
      if (t.id === 'ask') {
        const p = byId[document.getElementById('pd').dataset.id], o = optLabel();
        return copy(`[KONG MARKET 구매 문의] ${p.ref ? 'Ref ' + p.ref + ' ' : ''}${p.ko}${o ? ' (' + o[0] + ')' : ''} 상품을 구매하고 싶습니다.`, '문의 문구를 복사했습니다. 문의 창구에 붙여 주세요.');
      }
    });
    root.addEventListener('input', e => {
      if (!e.target.classList.contains('qin')) return;
      if (e.target.id !== 'q' && cat !== 'all') { cat = 'all'; document.querySelectorAll('button[data-c][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === 'all')); }
      setQuery(e.target.value);
    });
    root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('qin') && e.target.id !== 'q') { e.preventDefault(); toGoods(); } });
    root.addEventListener('change', e => {
      if (e.target.name === 'opt') { const o = optLabel(); if (o) document.getElementById('pdPrice').textContent = won(o[1]); }
    });
    document.getElementById('pd').addEventListener('click', e => { if (e.target.id === 'pd') e.target.close(); });
    addEventListener('keydown', e => { if (!document.getElementById('slides') || document.getElementById('pd').open) return; if (e.key === 'ArrowRight' && e.target === document.body) slideTo(slIdx + 1); if (e.key === 'ArrowLeft' && e.target === document.body) slideTo(slIdx - 1); });
    favCount();
    const hd = root.querySelector('header.top');
    const setH = () => document.documentElement.style.setProperty('--hh', (getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight : 0) + 'px');
    setH(); if (window.ResizeObserver) new ResizeObserver(setH).observe(hd); addEventListener('resize', setH);
  }
};
}
