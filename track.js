/* 123KONG 접속 기록 (홈페이지 123kong.needslab.co.kr 전용)
   - 보내는 것: 본 화면·상품·명상 날짜 같은 행동, 들어온 곳(도메인만), 브라우저 언어, 시간대, 기기 종류, 화면 너비,
     브라우저마다 무작위로 만든 익명 번호. IP·이름·연락처·쿠키는 쓰지 않습니다.
   - 추적 거부(Do Not Track·GPC)를 켠 브라우저, 자동화 브라우저, 통계 화면에서 '이 기기 제외'를 누른 기기는 보내지 않습니다.
   - 받는 곳: Supabase needslab 프로젝트의 public.kong_hit 함수(쓰기만 가능, 읽기는 열쇠가 있어야 하는 kong_stats). */
(() => {
  const EP = 'https://aoonpimjvqrdfbkeomya.supabase.co/rest/v1/rpc/kong_hit';
  const KEY = 'sb_publishable_RsM7yDx8h6mnHosgkZ4FyA_ope7AahS';
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } };
  if (ls('kong-notrack') === '1' || navigator.webdriver || navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  if (!/needslab\.co\.kr$/.test(location.hostname)) return;
  const rid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/-/g, '').slice(0, 20);
  let vid = ls('kong-vid'); if (!vid) { vid = rid(); ls('kong-vid', vid); }
  let sid = ss('kong-sid'); if (!sid) { sid = rid(); ss('kong-sid', sid); }
  const site = /^\/com(\/|$)/.test(location.pathname) ? 'com' : /^\/org(\/|$)/.test(location.pathname) ? 'org' : 'v1';
  let ref = '';
  try { const r = document.referrer && new URL(document.referrer); if (r && r.hostname !== location.hostname) ref = r.hostname.replace(/^www\./, ''); } catch (e) {}
  if (ss('kong-ref-sent')) ref = ''; else ss('kong-ref-sent', '1');
  const q = new URLSearchParams(location.search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map(k => q.get(k)).filter(Boolean).join(' / ').slice(0, 120);
  const w = Math.round(window.screen && screen.width || innerWidth);
  const device = /iPad|Tablet/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform) && w >= 700) ? 'tablet' : /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const base = { site, vid, sid, lang: navigator.language || '', ui: ls('kong-lang') || 'ko', device, w, tz };
  let first = true;
  const send = (ev, label, path) => {
    const p = { ...base, ev, label: label || null, path: path || null };
    if (first) { p.ref = ref; p.utm = utm; first = false; }
    try { fetch(EP, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ p }) }).catch(() => {}); } catch (e) {}
  };
  addEventListener('kong:ev', e => { const d = e.detail || {}; if (d.ev) send(d.ev, d.label, d.path); });
})();
