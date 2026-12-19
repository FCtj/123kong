/* KONG 공통 데이터 (수공예 76종은 data-hand.js) */
window.KONG = {
  cats: [
    { id: 'c', name: '도자기', img: 'assets/p/015.webp' },
    { id: 'p', name: '업사이클링 페이퍼', img: 'assets/p/025.webp' },
    { id: 's', name: '봉제·바나나섬유', img: 'assets/p/051.webp' },
    { id: 'g', name: '침향', img: 'assets/g/oil.webp' },
    { id: 'k', name: '볼라벤 커피', img: 'assets/a/coffee-roasted.webp' },
    { id: 'm', name: '라오스 망고', img: 'assets/a/mango-1.webp' }
  ],

  /* 침향 · 커피 · 망고. price는 원, temp:true는 임시 가격 */
  goods: [
    { id: 'G01', cat: 'g', brand: '그린아그로', ko: '침향 선향 슈퍼 프리미엄 세트', en: 'Agarwood Incense Super Premium Set', size: '20g', price: 137000, temp: true, img: 'assets/g/incense-box.webp',
      desc: '선향 두 통과 연꽃 향꽂이, 휴대용 통, 나무 향받침을 함께 담은 선물 세트입니다. 만드는 과정 내내 화학 첨가물을 쓰지 않습니다.' },
    { id: 'G02', cat: 'g', brand: '그린아그로', ko: '침향 선향 프리미엄', en: 'Agarwood Incense Premium', size: '20g', price: 95000, temp: true, img: 'assets/g/incense-tube.webp',
      desc: '천연 침향으로 만든 선향. 수행과 차 명상 자리에 어울리는 깊은 향입니다.' },
    { id: 'G03', cat: 'g', brand: '그린아그로', ko: '침향 선향 스탠다드', en: 'Agarwood Incense Standard', size: '20g', price: 53000, temp: true, img: 'assets/g/incense-blue.webp',
      desc: '매일 피우기 좋은 기본 침향 선향.' },
    { id: 'G04', cat: 'g', brand: '그린아그로', ko: '침향잎 차', en: 'Agarwood Leaf Tea', size: '15g · 티백 10개', price: 21000, temp: true, img: 'assets/g/leaf.webp',
      desc: '침향나무 잎을 말려 만든 차. 아미노산, 다당류, 플라보노이드 같은 성분이 들어 있습니다.' },
    { id: 'G05', cat: 'g', brand: '그린아그로', ko: '침향 오일', en: 'Agarwood Oil', size: '1ml', img: 'assets/g/oil.webp',
      desc: '침향나무 수지에서 뽑은 오일. 증기 증류(스팀)와 초임계 CO2 추출 두 방식으로 만듭니다.',
      opts: [['스팀 프리미엄', 420000], ['스팀 스탠다드', 168000], ['CO2 프리미엄', 210000], ['CO2 스탠다드', 98000]], temp: true },
    { id: 'G06', cat: 'g', brand: '그린아그로', ko: '침향 칩', en: 'Agarwood Chips', size: '10g', img: 'assets/g/chips.webp',
      desc: '천연 침향 조각. 향로에 올려 은은하게 피웁니다. 단가표의 kg 가격을 10g으로 나눈 값입니다.',
      opts: [['천연', 42000], ['프리미엄', 28000], ['스탠다드', 14000]], temp: true },
    { id: 'G07', cat: 'g', brand: '그린아그로', ko: '침향 분말', en: 'Agarwood Powder', img: 'assets/g/powder.webp',
      desc: '곱게 간 침향 가루. 향 만들기와 향낭에 씁니다.',
      opts: [['15g', 28000], ['50g', 77000]], temp: true },
    { id: 'G08', cat: 'g', brand: '그린아그로', ko: '침향 캔들', en: 'Agarwood Candle', size: '90g', price: 17000, temp: true, img: 'assets/g/candle.webp',
      desc: '침향 오일을 넣은 유리병 캔들.' },
    { id: 'G09', cat: 'g', brand: '그린아그로', ko: '침향 염주 팔찌', en: 'Agarwood Bead Bracelet', size: 'XS · S · M · L', price: 180000, temp: true, guess: true, img: 'assets/g/bracelet.webp',
      desc: '침향목을 깎아 만든 염주 팔찌. 알 크기는 XS부터 L까지 네 가지입니다.' },
    { id: 'G10', cat: 'g', brand: '그린아그로', ko: '침향 108 염주', en: 'Agarwood 108 Mala', size: 'XS · S · M · L', price: 390000, temp: true, guess: true, img: 'assets/g/mala.webp',
      desc: '108알 침향 염주. 손에 감아 쓰는 긴 염주입니다.' },
    { id: 'G11', cat: 'g', brand: '그린아그로', ko: '아가 허니 스틱', en: 'Agar Honey', size: '스틱 포장', price: 39000, temp: true, guess: true, img: 'assets/g/honey.webp',
      desc: '침향 농장에서 얻은 꿀을 한 번에 먹기 좋게 스틱으로 나눴습니다.' },
    { id: 'G12', cat: 'g', brand: '그린아그로', ko: '침향 롤온 퍼퓸', en: 'Agarwood Roll-on', size: '롤온', price: 49000, temp: true, guess: true, img: 'assets/g/perfume.webp',
      desc: '손목과 목에 바르는 침향 롤온 향수.' },
    { id: 'G13', cat: 'g', brand: '그린아그로', ko: '침향 베개', en: 'Agarwood Pillow', size: '10 × 40 cm · 550g', price: 112000, temp: true,
      desc: '침향 칩 450g을 채운 베개. 은은한 향이 긴장을 풀어 잠들기 좋게 합니다.' },
    { id: 'G14', cat: 'g', brand: '그린아그로', ko: '침향 비누', en: 'Agarwood Soap', size: '80g', price: 17000, temp: true,
      desc: '침향 오일과 천연 원료로 만든 비누.' },
    { id: 'B01', cat: 'g', brand: '아파스 골드', ko: '아파스 골드 침향 선물세트', en: 'APAS Gold Agarwood', size: '캡슐 3박스 세트', price: 198000, temp: true, guess: true, img: 'assets/g/apas.webp',
      desc: '공식 수입원 정품 인증 마크를 단 침향 캡슐 선물세트. 구성과 성분은 공식 자료를 받아 채웁니다.' },
    { id: 'B02', cat: 'g', brand: '아가로얄', ko: '아가로얄 프리미엄 침향', en: 'AGAROYAL Premium', size: '병 2개 세트', price: 168000, temp: true, guess: true, img: 'assets/g/agaroyal.webp',
      desc: '붉은 선물 상자에 담은 프리미엄 침향 캡슐. 구성과 성분은 공식 자료를 받아 채웁니다.' },
    { id: 'B03', cat: 'g', brand: '아가그린', ko: '아가그린 침향', en: 'Aga Green', size: '선물 상자', price: 129000, temp: true, guess: true, img: 'assets/g/agagreen.webp',
      desc: '남색 선물 상자에 담은 침향 캡슐. 구성과 성분은 공식 자료를 받아 채웁니다.' },

    { id: 'K01', cat: 'k', brand: '볼라벤 고원', ko: '볼라벤 원두 · 다오·시눅', en: 'Bolaven Roasted Beans', size: '200g', img: 'assets/a/coffee-roasted.webp',
      desc: '해발 1,200m 라오스 볼라벤 고원에서 자란 커피를 볶은 원두입니다.', opts: [['홀빈 200g', 18000], ['분쇄 200g', 18000], ['홀빈 1kg', 79000]], temp: true },
    { id: 'K02', cat: 'k', brand: '볼라벤 고원', ko: '볼라벤 생두 직송', en: 'Bolaven Green Beans', size: '1kg', price: 28000, temp: true, img: 'assets/a/coffee-green.webp',
      desc: '직접 볶는 분들을 위한 생두. 현지에서 바로 들여옵니다.' },
    { id: 'M01', cat: 'm', brand: '라오스 농가', ko: '라오스 건망고', en: 'Lao Dried Mango', size: '100g', price: 7900, temp: true, img: 'assets/a/mango-1.webp',
      desc: '현지 농가와 함께 만든 무첨가 건조 망고.' },
    { id: 'M02', cat: 'm', brand: '라오스 농가', ko: '라오스 건망고 대용량', en: 'Lao Dried Mango Family Pack', size: '500g', price: 32000, temp: true, img: 'assets/a/mango-2.webp',
      desc: '온 가족이 넉넉히 먹는 500g 대용량 건망고.' }
  ],

  /* 현장 기록 (일토스님 페이스북 사진첩에서 고름) */
  photos: [
    ['school', '라오스 학교 나무 심기 행사'], ['kids', '공양 전 합장하는 아이들'], ['novices1', '동자승 공양 시간'],
    ['thatluang1', '비엔티안 탓루앙'], ['hut', '숲 속 수행처'], ['novices2', '줄지어 앉은 동자승'],
    ['buddha', '언덕 위 입불상'], ['forest', '숲 속 쉼터'], ['offering', '공양 올린 과일'], ['river', '현장 가는 길의 계곡'],
    ['novices3', '합장하는 동자승'], ['thatluang2', '탓루앙 앞 잔디'], ['hut-tree', '마을 집과 큰 나무'], ['rock', '숲 속 바위'], ['cows', '마을 풍경']
  ],

  programs: [
    { n: 1, t: '여성 장애인 기술학교', s: 'LDWDC', d: '직업 훈련과 수공예 제작으로 여성 장애인이 스스로 생계를 꾸리도록 판로와 수익 환원을 지원합니다.', st: '통합 협약 동의 회신 접수', where: '수공예품 76종', img: 'assets/p/051.webp' },
    { n: 2, t: '불발탄 피해자 재활', s: 'COPE', d: '라오스 전쟁 불발탄(UXO) 피해자에게 의족·의수와 재활 치료를 지원하는 COPE 센터와 연대합니다.', st: 'MOU 진행 중', where: '비엔티안', img: 'assets/f/cope.webp' },
    { n: 3, t: '맹아학교 · 초등학교 급식', s: '급식 지원', d: '시각장애 학생들의 배움과 외곽 초등학교 아이들의 따뜻한 한 끼 급식을 돕습니다.', st: '현장 연계 확대', where: '라오스 전역', img: 'assets/f/novices1.webp' }
  ],

  kong: [['K', 'Kindness', '자비와 친절'], ['O', 'Opportunity', '배움과 자립의 기회'], ['N', 'Neighbour', '함께 살아가는 이웃'], ['G', 'Giving', '나눔의 실천']],

  zen: {
    total: 163, playlist: 'https://suno.com/s/YovJjYaOkGBR7bf8',
    /* d: 일차, t: 제목, id: Suno 곡 번호, s: 길이(초), a: 사이트에 올린 음원(없으면 Suno로 연결). 새 날은 끝에 한 줄씩 더하면 됩니다. */
    days: [
    { d: 1, t: '자리를 정하는 일', id: '06b87edc-eaa2-4f32-b37b-cb51145d9132', s: 127, a: 'assets/zen/01.mp3' },
    { d: 2, t: '몸을 풀고 앉기', id: 'fff1b7fa-fba4-4acd-982f-729335339843', s: 238, a: 'assets/zen/02.mp3' },
    { d: 3, t: '숨을 하나부터 열까지', id: '1cd284f7-98d6-4c15-b595-b3d543dc63a7', s: 238, a: 'assets/zen/03.mp3' },
    { d: 4, t: '생각이 찾아오는 것은 실패가 아닙니다', id: 'e483c451-f9fb-460d-bfc0-0d212ccebbb9', s: 238, a: 'assets/zen/04.mp3' },
    { d: 5, t: '이 뭣꼬? 화두와의 첫 만남', id: 'ecca76c5-55ce-457c-8e4c-470803cec6ea', s: 300, a: 'assets/zen/05.mp3' },
    { d: 6, t: '이 뭣고', id: '5b2a1750-1a1e-4b18-91b8-d809d45e1cc7', s: 413, a: 'assets/zen/06.mp3' },
    { d: 7, t: '이 뭣꼬', id: '05d6b3e3-50d1-46f3-8992-77b28faaaaf1', s: 434, a: 'assets/zen/07.mp3' },
    { d: 8, t: '자신과 차 한잔', id: 'b05a2172-796a-4c50-a6fb-8525e0808298', s: 470, a: 'assets/zen/08.mp3' },
    { d: 9, t: '이 뭣꼬', id: '67871da6-ed8c-40f9-a290-2a1658137822', s: 399, a: 'assets/zen/09.mp3' },
    { d: 10, t: '이 뭣꼬', id: '3d045b36-210a-455e-81bf-1a4973963c09', s: 455, a: 'assets/zen/10.mp3' },
    { d: 11, t: '나는 누구인가', id: '26613342-29a4-4000-a7f1-c88cc877c010', s: 390, a: 'assets/zen/11.mp3' },
    { d: 12, t: '이 뭣꼬', id: '', s: 361, a: 'assets/zen/12.mp3' },
    { d: 13, t: '조금만 더 가면 禪이다', id: '', s: 328, a: 'assets/zen/13.mp3' },
    { d: 14, t: '화는 어디서 오나', id: '', s: 439, a: 'assets/zen/14.mp3' },
    { d: 15, t: '숨은 욕심내지 않는다', id: '', s: 437, a: 'assets/zen/15.mp3' },
    { d: 16, t: '생각은 어디에서 오는가', id: '', s: 383, a: 'assets/zen/16.mp3' },
    { d: 17, t: '이 뭣꼬', id: '', s: 312, a: 'assets/zen/17.mp3' },
    { d: 18, t: '스무날의 이 뭣꼬', id: '', s: 358, a: 'assets/zen/18.mp3' },
    { d: 19, t: '옳고 그름을 판단하는 마음', id: '', s: 324, a: 'assets/zen/19.mp3' }
    ]
  },
  org: { name: '일토선명상', kind: '법인으로 보는 단체', no: '418-82-93782', ceo: '일토 日土', addr: '충북 제천시 봉양읍' },
  fund: { name: '대한불교조계종사회복지재단', bank: '하나은행', acct: '271-910005-95104', tel: '02-723-5101', url: 'https://www.jabinanum.or.kr' },

  brands: [
    ['그린아그로', '라오스 침향 농장·공장', 'assets/g/lineup.webp'],
    ['아파스 골드', '공식 수입원 정품', 'assets/g/apas.webp'],
    ['아가로얄', '프리미엄 침향', 'assets/g/agaroyal.webp'],
    ['아가그린', '침향 선물 상자', 'assets/g/agagreen.webp']
  ],

  credits: [
    ['COPE 재활센터 사진', 'Jim Holmes for AusAID (Department of Foreign Affairs and Trade), CC BY 4.0, Wikimedia Commons'],
    ['볼라벤 고원 배너', 'Coffee plantations Bolaven Plateau 01, CC BY-SA 4.0, Wikimedia Commons'],
    ['꽝시 폭포·메콩강·남칸강 사진', 'Basile Morin, CC BY-SA 4.0, Wikimedia Commons'],
    ['농키아우 사진', 'Ekrem Canli, Nong Khiaw pano, CC BY-SA 4.0, Wikimedia Commons'],
    ['남우강 사진', 'Christian Pirkl, Nam Ou river Phongsali province, CC BY-SA 4.0, Wikimedia Commons'],
    ['볼라벤 원두', 'Roasted coffee beans (Unsplash), CC0, Wikimedia Commons'],
    ['볼라벤 생두', 'Raw coffee beans, CC BY-SA 4.0, Wikimedia Commons'],
    ['볼라벤 커피 농장', 'Coffee plantations Bolaven Plateau 01, CC BY-SA 4.0, Wikimedia Commons'],
    ['건망고', 'Dried Mango Slices by zeevveez, CC BY 2.0, Flickr'],
    ['건망고 대용량', 'Dried mango by quinn.anya, CC BY-SA 2.0, Flickr']
  ]
};
