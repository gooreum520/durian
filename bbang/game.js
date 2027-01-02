/* =====================================================================
   소문 마을 · game.js
   아트(SVG) · 소리(Web Audio) · 저장 · 화면 흐름 · 전파 연출
   ===================================================================== */
(function () {
  'use strict';

  const D = window.RumorData;
  if (!D) { console.error('data.js를 먼저 불러와 주세요.'); return; }

  /* 오류 진단용(개발·검수) */
  window.__rvErrors = window.__rvErrors || [];
  window.addEventListener('error', function (e) { window.__rvErrors.push(String((e && (e.message || e.error)) || e)); });
  window.addEventListener('unhandledrejection', function (e) { window.__rvErrors.push('rejection: ' + String(e && e.reason)); });

  /* =====================================================================
     0. 유틸
     ===================================================================== */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function formatQuotes(text) {
    return esc(text).replace(/"([^"]+)"/g, '<span class="q-inline">"$1"</span>');
  }
  function vibrate(p) {
    try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {}
  }

  const COPY = {
    chapters: {
      1: { blurb: '손님 0명 빵집을 살려라!', headline: '기적의 빵집, 100m 줄 섰다', subhead: '사흘째 손님 0명 → 선착순 마감 대박' },
      2: { blurb: '지지율 3% 시장의 거짓 약속', headline: '황금 시장님, 지지율 97%!', subhead: '주민들, 금 받으려 직장을 그만둬' },
      3: { blurb: '마을이 온통 구덩이투성이', headline: '잠잠리 대발굴, 진짜 금 나왔다', subhead: '시장 냉장고 김 상자에서 마을 예산 금 발견' },
      4: { blurb: '세 가지 엔딩, 마지막 1면을 골라라', headline: '마지막 호외', subhead: '잠잠일보 특집 1면' }
    }
  };

  /* =====================================================================
     1. 아트 (SVG)
     ===================================================================== */
  const Art = (function () {
    const INK = '#2E3447';
    const SKINS = ['#F8D9BE', '#F4CBA8', '#FBDDC4'];
    const HAIRS = ['#3D3B4D', '#8A5A3B', '#B96B66', '#40404F'];
    const BODIES = ['#F2C14E', '#8FD3BF', '#F2A378', '#9A8BC7', '#E27B7B', '#93B37E', '#5D7BBC'];
    const GOLD = '#F4C348';

    function spark4(cx, cy, r, fill, cls, delay) {
      fill = fill || GOLD; cls = cls || ''; delay = delay || 0;
      return `<g transform="translate(${cx} ${cy}) scale(${(r / 5).toFixed(2)})"><path class="sv-spark ${cls}" style="animation-delay:-${delay}s" d="M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5 Z" fill="${fill}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/></g>`;
    }

    /* ------------------------- 초상화 ------------------------- */
    function portrait(id, mood) {
      mood = mood || 'idle';
      const ex = mood === 'excited';
      const wrap = (inner) => `<svg viewBox="0 0 120 120" class="portrait-svg" aria-hidden="true" focusable="false">${inner}</svg>`;
      const sparkles = (pts) => pts.map(function (p, i) { return spark4(p[0], p[1], p[2], GOLD, i === 1 ? 'd2' : i === 2 ? 'd3' : '', i * 0.4); }).join('');

      if (id === 'yeongja') {
        const eyes = ex
          ? `<path d="M43 57 q6 -8 12 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M65 57 q6 -8 12 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`
          : `<circle cx="49" cy="55" r="3.7" fill="${INK}"/><circle cx="50.6" cy="53.5" r="1.3" fill="#fff"/><circle cx="71" cy="55" r="3.7" fill="${INK}"/><circle cx="72.6" cy="53.5" r="1.3" fill="#fff"/>`;
        const mouth = ex
          ? `<path d="M51 64 q9 13 18 0 q-9 4 -18 0 Z" fill="#8A3B3B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="60" cy="71" rx="4" ry="2.2" fill="#F29B9B"/>`
          : `<path d="M54 66 q6 6 12 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`;
        return wrap(`
          <path d="M14 122 C17 99 35 88 60 88 C85 88 103 99 106 122 Z" fill="#FBF1DD" stroke="${INK}" stroke-width="3"/>
          <path d="M45 93 L75 93 L79 122 L41 122 Z" fill="#8FD3BF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M45 94 L37 88 M75 94 L83 88" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="60" cy="112" rx="6" ry="4" fill="#E8B36A" stroke="${INK}" stroke-width="2"/>
          <path d="M52 75 h16 v12 q-8 6 -16 0 Z" fill="#F6CFB2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M29 56 C25 33 43 20 60 20 C77 20 95 33 91 56 C91 67 86 74 82 77 L38 77 C34 74 29 67 29 56 Z" fill="#A9643A" stroke="${INK}" stroke-width="3"/>
          <circle cx="38" cy="24" r="11.5" fill="#D28C4F" stroke="${INK}" stroke-width="3"/>
          <circle cx="60" cy="14" r="12.5" fill="#D28C4F" stroke="${INK}" stroke-width="3"/>
          <circle cx="82" cy="24" r="11.5" fill="#D28C4F" stroke="${INK}" stroke-width="3"/>
          <path d="M33 24 q5 -5 10 0 M55 14 q5 -5 10 0 M77 24 q5 -5 10 0" fill="none" stroke="#8A4E26" stroke-width="2" stroke-linecap="round"/>
          <path d="M34 52 C34 34 46 25 60 25 C74 25 86 34 86 52 C86 68 75 80 60 80 C45 80 34 68 34 52 Z" fill="#FCE0C6" stroke="${INK}" stroke-width="3"/>
          <path d="M34 50 C36 33 48 27 60 27 C72 27 84 33 86 50 C79 43 70 40 64 44 C58 37 45 40 34 50 Z" fill="#A9643A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <ellipse cx="41" cy="65" rx="6.2" ry="3.8" fill="#F29B8E" opacity=".62"/>
          <ellipse cx="79" cy="65" rx="6.2" ry="3.8" fill="#F29B8E" opacity=".62"/>
          <ellipse cx="74" cy="68" rx="5.5" ry="3.4" fill="#FFF9EE" opacity=".95" transform="rotate(-18 74 68)"/>
          <circle cx="80" cy="62" r="1.4" fill="#FFF9EE"/><circle cx="68" cy="71" r="1.2" fill="#FFF9EE"/>
          ${eyes}${mouth}
          ${ex ? sparkles([[16, 30, 5], [105, 24, 6], [102, 86, 4]]) : ''}
        `);
      }

      if (id === 'kongi') {
        const eyes = ex
          ? `<ellipse cx="48" cy="56" rx="5.2" ry="6.2" fill="${INK}"/><path d="M48 50.6 l1.5 3.3 3.6 .4 -2.7 2.4 .8 3.5 -3.2 -1.9 -3.2 1.9 .8 -3.5 -2.7 -2.4 3.6 -.4 Z" fill="#FFF6C9"/>
             <ellipse cx="72" cy="56" rx="5.2" ry="6.2" fill="${INK}"/><path d="M72 50.6 l1.5 3.3 3.6 .4 -2.7 2.4 .8 3.5 -3.2 -1.9 -3.2 1.9 .8 -3.5 -2.7 -2.4 3.6 -.4 Z" fill="#FFF6C9"/>`
          : `<ellipse cx="48" cy="56" rx="4.6" ry="5.6" fill="${INK}"/><circle cx="49.8" cy="54" r="1.9" fill="#fff"/><circle cx="46.4" cy="58.6" r="0.9" fill="#fff"/>
             <ellipse cx="72" cy="56" rx="4.6" ry="5.6" fill="${INK}"/><circle cx="73.8" cy="54" r="1.9" fill="#fff"/><circle cx="70.4" cy="58.6" r="0.9" fill="#fff"/>`;
        const mouth = ex
          ? `<path d="M50 65 q10 15 20 0 q-10 4 -20 0 Z" fill="#8A3B3B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="60" cy="72.5" rx="4.5" ry="2.4" fill="#F29B9B"/>`
          : `<path d="M53 67 q7 7 14 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M57.5 68.5 h5 v2.2 h-5 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="1.3"/>`;
        return wrap(`
          <path d="M14 122 C17 100 36 90 60 90 C84 90 103 100 106 122 Z" fill="#FFF6E2" stroke="${INK}" stroke-width="3"/>
          <path d="M42 97 L78 97 L82 122 L38 122 Z" fill="#F2C14E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M44 98 L36 87 M76 98 L84 87" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
          <path d="M44 98 L36 87 M76 98 L84 87" stroke="#F2C14E" stroke-width="4.2" stroke-linecap="round"/>
          <circle cx="45" cy="100" r="2.4" fill="${INK}"/><circle cx="75" cy="100" r="2.4" fill="${INK}"/>
          <path d="M52 76 h16 v11 q-8 6 -16 0 Z" fill="#F8D7BC" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="31" cy="57" r="5" fill="#FDE3C9" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="89" cy="57" r="5" fill="#FDE3C9" stroke="${INK}" stroke-width="2.6"/>
          <path d="M31 52 C31 32 44 23 60 23 C76 23 89 32 89 52 C89 70 77 82 60 82 C43 82 31 70 31 52 Z" fill="#FDE3C9" stroke="${INK}" stroke-width="3"/>
          <path d="M32 52 C30 32 43 20 60 20 C77 20 90 32 88 52 C85 43 79 38 72 39 C68 33 54 32 46 38 C40 38 35 44 32 52 Z" fill="#3D3B4D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M58 21 Q56 6 69 4 Q63 12 66 21 Z" fill="#3D3B4D" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M69 22 Q78 11 85 18 Q77 20 75 26 Z" fill="#3D3B4D" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <ellipse cx="40" cy="66" rx="5.6" ry="3.4" fill="#F5A08F" opacity=".62"/>
          <ellipse cx="80" cy="66" rx="5.6" ry="3.4" fill="#F5A08F" opacity=".62"/>
          <circle cx="37" cy="61.5" r="1.1" fill="#C98561"/><circle cx="41.5" cy="60.6" r="1.1" fill="#C98561"/><circle cx="83" cy="61.5" r="1.1" fill="#C98561"/><circle cx="78.5" cy="60.6" r="1.1" fill="#C98561"/>
          <path d="M58.5 60 q1.5 2 3 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
          ${eyes}${mouth}
          ${ex ? sparkles([[14, 34, 5], [106, 30, 6], [104, 90, 4]]) : ''}
        `);
      }

      if (id === 'mansu') {
        const brows = ex
          ? `<path d="M40 49 q7 -5 14 0 M80 49 q-7 -5 -14 0" fill="none" stroke="#3A332E" stroke-width="4.4" stroke-linecap="round"/>`
          : `<path d="M40 52 L54 55 M80 52 L66 55" fill="none" stroke="#3A332E" stroke-width="4.6" stroke-linecap="round"/>`;
        const eyes = ex
          ? `<circle cx="48" cy="60" r="4.8" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4"/><circle cx="48" cy="60" r="1.9" fill="${INK}"/>
             <circle cx="72" cy="60" r="4.8" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4"/><circle cx="72" cy="60" r="1.9" fill="${INK}"/>`
          : `<circle cx="48" cy="60" r="3.1" fill="${INK}"/><circle cx="72" cy="60" r="3.1" fill="${INK}"/>`;
        const mouth = ex
          ? `<path d="M53 76 q7 9 14 0 q-7 3 -14 0 Z" fill="#7E3535" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`
          : `<path d="M54 77 h12" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`;
        return wrap(`
          <path d="M12 122 C15 99 34 88 60 88 C86 88 105 99 108 122 Z" fill="#46557F" stroke="${INK}" stroke-width="3"/>
          <path d="M48 91 L60 103 L72 91 Z" fill="#FFF6E2" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="23" y="100" width="17" height="6.5" rx="3" fill="#F2C14E" stroke="${INK}" stroke-width="2" transform="rotate(-14 31 103)"/>
          <rect x="80" y="100" width="17" height="6.5" rx="3" fill="#F2C14E" stroke="${INK}" stroke-width="2" transform="rotate(14 88 103)"/>
          <path d="M50 93 Q60 113 70 93" fill="none" stroke="#F2C14E" stroke-width="2.4" stroke-linecap="round"/>
          <g transform="translate(60 109)"><rect x="-6.5" y="-3.8" width="13" height="7.6" rx="3.2" fill="#D3DBE8" stroke="${INK}" stroke-width="2"/><circle cx="5.5" cy="0" r="2.6" fill="#FFF6E2" stroke="${INK}" stroke-width="1.6"/></g>
          <path d="M51 76 h18 v12 q-9 6 -18 0 Z" fill="#EEC39F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="32" cy="58" r="5.5" fill="#F4CBA8" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="88" cy="58" r="5.5" fill="#F4CBA8" stroke="${INK}" stroke-width="2.6"/>
          <path d="M33 50 C33 34 45 27 60 27 C75 27 87 34 87 50 L87 63 C87 77 75 84 60 84 C45 84 33 77 33 63 Z" fill="#F4CBA8" stroke="${INK}" stroke-width="3"/>
          <path d="M32 54 q-2 9 2 13 M88 54 q2 9 -2 13" fill="none" stroke="#4A4038" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M29 43 C29 27 44 18 60 18 C76 18 91 27 91 43 L90 49 L30 49 Z" fill="#33406A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <rect x="27" y="44" width="66" height="8" rx="4" fill="#263156" stroke="${INK}" stroke-width="3"/>
          <path d="M36 52 Q60 62 84 52 Q74 62 60 62 Q46 62 36 52 Z" fill="#263156" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="60" cy="33" r="6.6" fill="#F2C14E" stroke="${INK}" stroke-width="2.4"/>
          <circle cx="60" cy="33" r="2.4" fill="#263156"/>
          ${brows}${eyes}
          <path d="M57 63 q3 3 6 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M47 72 q6 -4 13 0 q-6 3.5 -13 0 Z" fill="#3A332E"/>
          <path d="M73 72 q-6 -4 -13 0 q6 3.5 13 0 Z" fill="#3A332E"/>
          ${mouth}
          ${ex ? sparkles([[92, 22, 5], [16, 44, 4]]) : ''}
        `);
      }

      if (id === 'nabi') {
        const eyes = ex
          ? `<circle cx="49" cy="57" r="4" fill="${INK}"/><path d="M49 52.6 l1.2 2.8 3 .3 -2.2 2 .6 3 -2.6 -1.6 -2.6 1.6 .6 -3 -2.2 -2 3 -.3 Z" fill="#FFF6C9"/>
             <circle cx="71" cy="57" r="4" fill="${INK}"/><path d="M71 52.6 l1.2 2.8 3 .3 -2.2 2 .6 3 -2.6 -1.6 -2.6 1.6 .6 -3 -2.2 -2 3 -.3 Z" fill="#FFF6C9"/>`
          : `<path d="M43 57 q6 5 12 0 M65 57 q6 5 12 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
             <path d="M43 57 l-3 -2 M55 57 l3 2 M65 57 l-3 -2 M77 57 l3 2" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
        const mouth = ex
          ? `<ellipse cx="60" cy="69" rx="5.2" ry="4.4" fill="#8A3B3B" stroke="${INK}" stroke-width="2.2"/><ellipse cx="60" cy="71" rx="2.6" ry="1.6" fill="#F29B9B"/>`
          : `<path d="M56 68 q4 4 8 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`;
        return wrap(`
          <path d="M14 122 C17 100 36 90 60 90 C84 90 103 100 106 122 Z" fill="#F6C9B8" stroke="${INK}" stroke-width="3"/>
          <path d="M40 102 Q26 108 22 122 L38 122 Q40 112 50 106 Z" fill="#8FD3BF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M36 90 Q60 106 84 90 Q92 96 86 104 Q60 118 34 104 Q28 96 36 90 Z" fill="#8FD3BF" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M27 58 C23 34 41 20 60 20 C79 20 97 34 93 58 C95 72 88 82 82 84 L78 74 L42 74 L38 84 C32 82 25 72 27 58 Z" fill="#B96B66" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M53 74 h14 v12 q-7 5 -14 0 Z" fill="#F9D8C3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M35 52 C35 34 46 26 60 26 C74 26 85 34 85 52 C85 68 74 80 60 80 C46 80 35 68 35 52 Z" fill="#FDE3CD" stroke="${INK}" stroke-width="3"/>
          <path d="M34 52 C35 34 47 26 60 26 C73 26 85 34 86 52 C80 43 73 42 68 46 C63 39 55 39 50 45 C44 42 38 45 34 52 Z" fill="#C77A72" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M36 33 C32 20 46 10 64 11 C80 12 90 22 86 33 C78 27 48 27 36 33 Z" fill="#F2A378" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M62 12 q2 -7 8 -8" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
          <g transform="translate(84 50) rotate(22)">
            <path d="M0 0 C6 -16 14 -26 24 -30 C22 -16 16 -4 4 2 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M3 0 L22 -27" stroke="${INK}" stroke-width="1.5"/>
            <path d="M4 2 L-2 9" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <ellipse cx="42" cy="66" rx="6" ry="3.6" fill="#F29B8E" opacity=".62"/>
          <ellipse cx="78" cy="66" rx="6" ry="3.6" fill="#F29B8E" opacity=".62"/>
          ${eyes}${mouth}
          ${ex ? sparkles([[14, 26, 5], [104, 78, 5], [22, 90, 4]]) : ''}
        `);
      }

      if (id === 'deoksu') {
        const eyes = ex
          ? `<circle cx="48" cy="57" r="4.2" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2"/><circle cx="48" cy="57" r="1.9" fill="${INK}"/>
             <circle cx="72" cy="57" r="4.2" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2"/><circle cx="72" cy="57" r="1.9" fill="${INK}"/>`
          : `<circle cx="48" cy="57.5" r="2.9" fill="${INK}"/><circle cx="72" cy="57.5" r="2.9" fill="${INK}"/>`;
        const mouth = ex
          ? `<path d="M54 78 q6 7 12 0 q-6 3 -12 0 Z" fill="#7E3535" stroke="${INK}" stroke-width="2.2"/>`
          : `<path d="M55 79 q5 3 10 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
        return wrap(`
          <path d="M14 122 C17 100 36 90 60 90 C84 90 103 100 106 122 Z" fill="#FFF6E2" stroke="${INK}" stroke-width="3"/>
          <path d="M34 95 L46 92 L50 122 L26 122 Q26 104 34 95 Z" fill="#8FAE7B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M86 95 L74 92 L70 122 L94 122 Q94 104 86 95 Z" fill="#8FAE7B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M52 94 L60 107 L68 94" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="60" cy="112" r="2.2" fill="#F2C14E" stroke="${INK}" stroke-width="1.4"/><circle cx="60" cy="118" r="2.2" fill="#F2C14E" stroke="${INK}" stroke-width="1.4"/>
          <path d="M53 76 h14 v12 q-7 5 -14 0 Z" fill="#F0C9A9" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M33 53 q-4 9 2 15 q-3 6 4 9" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
          <path d="M33 53 q-4 9 2 15 q-3 6 4 9" fill="none" stroke="#F3EFE6" stroke-width="5.6" stroke-linecap="round"/>
          <path d="M87 53 q4 9 -2 15 q3 6 -4 9" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
          <path d="M87 53 q4 9 -2 15 q3 6 -4 9" fill="none" stroke="#F3EFE6" stroke-width="5.6" stroke-linecap="round"/>
          <path d="M35 50 C35 30 46 22 60 22 C74 22 85 30 85 50 C85 68 74 80 60 80 C46 80 35 68 35 50 Z" fill="#F7D4B6" stroke="${INK}" stroke-width="3"/>
          <path d="M42 32 q8 -7 19 -5" fill="none" stroke="#FFFDF6" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
          <path d="M36 62 C34 76 44 89 60 89 C76 89 86 76 84 62 C80 72 72 76 60 76 C48 76 40 72 36 62 Z" fill="#F7F3EA" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M39 48 q8 -7 16 -2 M81 48 q-8 -7 -16 -2" fill="none" stroke="${INK}" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M39 48 q8 -7 16 -2 M81 48 q-8 -7 -16 -2" fill="none" stroke="#FBF8F1" stroke-width="5.2" stroke-linecap="round"/>
          <circle cx="48" cy="57" r="9.6" fill="rgba(255,255,255,.4)" stroke="#C59A2B" stroke-width="3"/>
          <circle cx="72" cy="57" r="9.6" fill="rgba(255,255,255,.4)" stroke="#C59A2B" stroke-width="3"/>
          <path d="M57.5 57 q2.2 -2.4 5 0" fill="none" stroke="#C59A2B" stroke-width="2.8"/>
          <path d="M38.4 55 L33 53 M81.6 55 L87 53" stroke="#C59A2B" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M43 52.5 q3 -2 6 -1" fill="none" stroke="#FFFDF6" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>
          ${eyes}
          <ellipse cx="60" cy="65" rx="4.2" ry="3.4" fill="#F2A891" stroke="${INK}" stroke-width="2.2"/>
          <path d="M60 69 C54 65 46 67 43 72 C49 77 56 76 60 73 C64 76 71 77 77 72 C74 67 66 65 60 69 Z" fill="#FBF8F1" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
          ${mouth}
          ${ex ? sparkles([[16, 30, 5], [104, 26, 5]]) : ''}
        `);
      }

      if (id === 'editor') {
        return wrap(`
          <path d="M12 122 C15 98 34 87 60 87 C86 87 105 98 108 122 Z" fill="#5A6A8C" stroke="${INK}" stroke-width="3"/>
          <path d="M48 90 L60 105 L72 90 Z" fill="#FFF6E2" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M60 101 L66 109 L61 119 L59 119 L54 109 Z" fill="#C9413B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M52 74 h16 v13 q-8 5 -16 0 Z" fill="#F8D6B8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M34 50 C34 32 46 24 60 24 C74 24 86 32 86 50 C86 67 75 79 60 79 C45 79 34 67 34 50 Z" fill="#FCE2C8" stroke="${INK}" stroke-width="3"/>
          <path d="M33 48 C31 27 46 16 63 17 C79 18 89 30 86 48 C83 38 77 33 70 33 C60 30 44 33 33 48 Z" fill="#33364A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M70 18 q8 -2 12 4" fill="none" stroke="#33364A" stroke-width="4" stroke-linecap="round"/>
          <path d="M41 48 q6 -3 12 0 M65 47 q6 -5 12 -2" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
          <rect x="38" y="51" width="19" height="14" rx="5" fill="rgba(255,255,255,.45)" stroke="${INK}" stroke-width="2.6"/>
          <rect x="63" y="51" width="19" height="14" rx="5" fill="rgba(255,255,255,.45)" stroke="${INK}" stroke-width="2.6"/>
          <path d="M57 57 h6" stroke="${INK}" stroke-width="2.6"/>
          <path d="M44 59 q4 3 8 0 M68 59 q4 3 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M52 68 q4 -3 8 0 q4 -3 8 0" fill="none" stroke="#33364A" stroke-width="3" stroke-linecap="round"/>
          <path d="M54 73 q8 4 13 -1" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
        `);
      }

      if (id === 'mayor') {
        return wrap(`
          <path d="M12 122 C15 98 34 87 60 87 C86 87 105 98 108 122 Z" fill="#4C5678" stroke="${INK}" stroke-width="3"/>
          <path d="M40 90 L82 122 L96 122 L52 88 Z" fill="#F2C14E" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="71" cy="108" r="5" fill="#F7DFA0" stroke="${INK}" stroke-width="2"/><circle cx="71" cy="108" r="1.8" fill="${INK}"/>
          <path d="M53 74 h14 v13 q-7 5 -14 0 Z" fill="#F2C6A2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="60" cy="52" r="28" fill="#FAD8BA" stroke="${INK}" stroke-width="3"/>
          <path d="M34 44 C36 26 52 20 66 22 C80 24 88 34 86 46 C80 34 70 32 60 34 C50 36 42 40 34 44 Z" fill="#40404F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M58 24 q10 -2 18 5 M50 28 q8 -3 16 0" fill="none" stroke="#8C8DA3" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="40" cy="64" rx="5" ry="3.4" fill="#F29B8E" opacity=".55"/>
          <ellipse cx="80" cy="64" rx="5" ry="3.4" fill="#F29B8E" opacity=".55"/>
          <path d="M43 54 h13 M64 54 h13" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="50" cy="56.5" r="2.8" fill="${INK}"/><circle cx="70" cy="56.5" r="2.8" fill="${INK}"/>
          <ellipse cx="60" cy="62" rx="4.6" ry="3.8" fill="#F2A18C" stroke="${INK}" stroke-width="2.2"/>
          <path d="M51 68 q4 -3 9 -1 q5 -2 9 1" fill="none" stroke="#40404F" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M52 73 q8 6 16 -1" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
        `);
      }

      return wrap('');
    }

    /* ------------------------- 야반도주 일러스트 ------------------------- */
    function runaway() {
      return `<svg viewBox="0 0 340 186" aria-hidden="true" focusable="false">
        <g fill="#FFFDF6" opacity=".9">
          <path d="M18 170 q10 -12 26 -6 q8 -8 18 0 q12 0 10 6 Z" opacity=".55"/>
        </g>
        <g transform="translate(20 44) rotate(-5)">
          <rect x="0" y="0" width="116" height="100" rx="4" fill="#FDF8EA" stroke="${INK}" stroke-width="2.5"/>
          <text x="58" y="30" text-anchor="middle" font-family="'Gowun Batang', serif" font-weight="800" font-size="21" letter-spacing="3" fill="${INK}">잠잠일보</text>
          <line x1="10" y1="38" x2="106" y2="38" stroke="${INK}" stroke-width="2"/>
          <rect x="12" y="46" width="92" height="8" rx="2" fill="#E8DFC8"/>
          <rect x="12" y="60" width="68" height="6" rx="2" fill="#E8DFC8"/>
          <rect x="12" y="72" width="80" height="6" rx="2" fill="#E8DFC8"/>
          <text x="58" y="93" text-anchor="middle" font-family="'Jua', sans-serif" font-size="11" fill="#C9413B">월세 체납 · 진실 0건</text>
        </g>
        <g transform="translate(126 136) rotate(11)">
          <circle cx="0" cy="0" r="22" fill="rgba(253,248,234,.55)" stroke="#C9413B" stroke-width="4"/>
          <text x="0" y="0" text-anchor="middle" font-family="'Gowun Batang', serif" font-weight="800" font-size="8.6" fill="#C9413B">잠잠일보</text>
          <text x="0" y="10.5" text-anchor="middle" font-family="'Gowun Batang', serif" font-weight="800" font-size="7.4" fill="#C9413B">도 장</text>
        </g>
        <g transform="translate(212 34)">
          <circle cx="-22" cy="118" r="9" fill="#E8DCC0"/>
          <circle cx="-36" cy="112" r="6" fill="#E8DCC0"/>
          <circle cx="-48" cy="118" r="4.5" fill="#E8DCC0"/>
          <path d="M6 92 L-10 118 M18 92 L34 112" stroke="${INK}" stroke-width="7.4" stroke-linecap="round"/>
          <path d="M6 92 L-10 118 M18 92 L34 112" stroke="#5A6A8C" stroke-width="3.8" stroke-linecap="round"/>
          <ellipse cx="-13" cy="120" rx="8" ry="4.5" fill="${INK}"/>
          <ellipse cx="37" cy="114" rx="8" ry="4.5" fill="${INK}" transform="rotate(-25 37 114)"/>
          <path d="M-2 44 Q12 36 28 46 L30 92 Q14 100 0 92 Z" fill="#5A6A8C" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M16 50 L6 66 L12 76 L1 76 L10 64 L14 52 Z" fill="#C9413B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M26 54 Q42 62 46 78" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
          <path d="M26 54 Q42 62 46 78" fill="none" stroke="#5A6A8C" stroke-width="4.4" stroke-linecap="round"/>
          <rect x="38" y="76" width="34" height="27" rx="5" fill="#C98A4B" stroke="${INK}" stroke-width="3"/>
          <path d="M46 76 v-6 h16 v6" fill="none" stroke="${INK}" stroke-width="3"/>
          <path d="M38 89 h34" stroke="${INK}" stroke-width="2"/>
          <circle cx="13" cy="22" r="20" fill="#FCE2C8" stroke="${INK}" stroke-width="3"/>
          <path d="M-6 18 C-8 2 6 -8 20 -5 C30 -3 35 8 32 20 C27 10 18 8 10 11 C4 13 0 15 -6 18 Z" fill="#33364A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <rect x="-3" y="20" width="14" height="10" rx="3.5" fill="rgba(255,255,255,.5)" stroke="${INK}" stroke-width="2.2"/>
          <rect x="14" y="20" width="14" height="10" rx="3.5" fill="rgba(255,255,255,.5)" stroke="${INK}" stroke-width="2.2"/>
          <path d="M-4 34 q10 8 20 -1" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M38 4 q4 6 0 10 q-4 -4 0 -10 Z" fill="#8FD3BF" stroke="${INK}" stroke-width="1.8"/>
        </g>
        <g stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".55">
          <path d="M250 70 H282 M258 82 H292 M252 94 H280"/>
        </g>
      </svg>`;
    }

    /* ------------------------- 마을 조각들 ------------------------- */
    function tiny(x, y, s, body, skin, hair, cls, arms) {
      skin = skin || '#F8D9BE'; hair = hair || '#3D3B4D'; cls = cls || ''; arms = arms || '';
      const inner = `
        <line x1="-2" y1="2.4" x2="-2" y2="6.4" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="2" y1="2.4" x2="2" y2="6.4" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
        ${arms}
        <path d="M-4.2 -6.2 Q0 -8.2 4.2 -6.2 L4 2 Q0 4.2 -4 2 Z" fill="${body}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="0" cy="-10.4" r="4.4" fill="${skin}" stroke="${INK}" stroke-width="1.3"/>
        <path d="M-4.5 -11.6 Q-3.4 -15.8 0 -15.2 Q3.4 -15.8 4.5 -11.6 Q2.2 -13.2 0 -12.6 Q-2.2 -13.2 -4.5 -11.6 Z" fill="${hair}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>`;
      if (cls) return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
      return `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
    }
    const ARMS_UP = `<path d="M-4 -4.5 L-8.5 -10 M4 -4.5 L8.5 -10" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`;

    function board(x, y, lines, o) {
      o = o || {};
      const w = o.w || 40, h = o.h || (lines.length * 11 + 8), rot = o.rot || 0, bg = o.bg || '#FFF7E2', fg = o.fg || INK, fs = o.fs || 8;
      const texts = lines.map(function (t, i) {
        return `<text x="${w / 2}" y="${fs + 3 + i * (fs + 2.4)}" text-anchor="middle" font-family="'Jua', sans-serif" font-size="${fs}" fill="${fg}">${esc(t)}</text>`;
      }).join('');
      return `<g transform="translate(${x} ${y}) rotate(${rot})">
        <path d="M4 ${h} l-3 8 M${w - 4} ${h} l3 8" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="0" y="0" width="${w}" height="${h}" rx="3" fill="${bg}" stroke="${INK}" stroke-width="2.2"/>
        ${texts}
      </g>`;
    }

    function tree(x, y, s, variant, cls) {
      s = s || 1; variant = variant || 0;
      const pals = [['#93B37E', '#B5CE9E'], ['#7FAA82', '#9FC09B'], ['#AEC27E', '#C6D89B']];
      const p = pals[variant % 3];
      return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls === false ? '' : ('sv-sway' + (variant % 2 ? ' b' : ''))}">
        <rect x="-2.8" y="-12" width="5.6" height="14" rx="2" fill="#A9744A" stroke="${INK}" stroke-width="1.8"/>
        <path d="M-13 -20 C-16 -30 -6 -36 1 -32 C6 -39 17 -36 17 -27 C25 -24 23 -13 15 -12 C13 -5 1 -4 -3 -10 C-11 -9 -15 -13 -13 -20 Z" fill="${p[0]}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-6 -25 q4 -5 10 -3" fill="none" stroke="${p[1]}" stroke-width="3" stroke-linecap="round"/>
      </g></g>`;
    }

    function flower(x, y, c, s) {
      c = c || '#F2A378'; s = s || 1;
      return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 v-5" stroke="#6E9B55" stroke-width="1.6"/><circle cx="0" cy="-6" r="2.7" fill="${c}" stroke="${INK}" stroke-width="1"/><circle cx="0" cy="-6" r="1" fill="#F6D57A"/></g>`;
    }

    function fence(x, y, w, rot) {
      let posts = '';
      for (let i = 0; i <= w; i += 9) {
        posts += `<path d="M${i} 0 v-10 l3 -2 l3 2 v10" fill="#FFF9EC" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
      }
      return `<g transform="translate(${x} ${y}) rotate(${rot || 0})"><path d="M-2 -6 H${w + 8} M-2 -2.5 H${w + 8}" stroke="${INK}" stroke-width="2"/>${posts}</g>`;
    }

    function well() {
      return `<g transform="translate(198 193)">
        <ellipse cx="0" cy="5" rx="15" ry="5.5" fill="#D8C79E" stroke="${INK}" stroke-width="2"/>
        <ellipse cx="0" cy="2" rx="15" ry="6" fill="#E9DDBC" stroke="${INK}" stroke-width="2"/>
        <ellipse cx="0" cy="1" rx="9" ry="3.4" fill="#7B8FA8" stroke="${INK}" stroke-width="1.8"/>
        <path d="M-12 -1 V-16 M12 -1 V-16" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-17 -15 L0 -24 L17 -15 Z" fill="#E2956B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M0 -15 V-6" stroke="${INK}" stroke-width="1.6"/><rect x="-3.5" y="-8" width="7" height="5" rx="1.2" fill="#C98A4B" stroke="${INK}" stroke-width="1.4"/>
      </g>`;
    }

    function lamp(x, y, s) {
      s = s || 1;
      return `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M0 0 V-24" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M-4 0 h8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="-5.5" y="-35" width="11" height="12" rx="3" fill="#FFE9A8" stroke="${INK}" stroke-width="2"/>
        <path d="M-7 -35 h14 l-2.5 -4 h-9 Z" fill="#46527A" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      </g>`;
    }

    function tumbleweed() {
      return `<g transform="translate(0 176)"><g class="sv-tumble"><circle r="8" fill="none" stroke="#A9803F" stroke-width="2.2"/><path d="M-6 -3 L5 4 M-5 4 L6 -4 M0 -8 V8 M-8 0 H8" stroke="#A9803F" stroke-width="1.3" fill="none" stroke-linecap="round"/></g></g>`;
    }

    function pit(x, y, s, i, still) {
      s = s || 1; i = i || 0;
      const shovelInner = `<g transform="translate(7 -8) rotate(24)">${still ? '' : `<g class="sv-dig ${i % 3 === 1 ? 'd2' : i % 3 === 2 ? 'd3' : ''}">`}<path d="M0 0 V-22" stroke="#A9744A" stroke-width="2.8" stroke-linecap="round"/><path d="M-4.5 -22 h9 l-1 4 h-7 Z" fill="#A9744A" stroke="${INK}" stroke-width="1.5"/><path d="M-4 -2 q4 6 8 0 l-1 -5 h-6 Z" fill="#C9D2DD" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>${still ? '' : '</g>'}</g>`;
      return `<g transform="translate(${x} ${y}) scale(${s})">
        <ellipse cx="0" cy="0" rx="15" ry="6" fill="#7B5A3C" stroke="${INK}" stroke-width="2"/>
        <ellipse cx="0" cy="1" rx="10.5" ry="3.6" fill="#4E3826"/>
        <path d="M-19 2 q4 -5 9 -3 l-3 5 Z" fill="#B58A5E" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M16 -1 q-3 -5 -8 -4 l2 5 Z" fill="#B58A5E" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
        ${shovelInner}
      </g>`;
    }

    function confetti(n) {
      const cols = ['#F2C14E', '#8FD3BF', '#F2A378', '#E27B7B', '#9A8BC7', '#93B37E'];
      let out = '';
      for (let i = 0; i < n; i++) {
        const x = (i * 37 + 17) % 372 + 8;
        const d = ((i * 53) % 30) / 10;
        const dur = 2.2 + ((i * 17) % 10) / 10;
        const c = cols[i % cols.length];
        const w = 4 + (i % 3);
        out += `<rect class="sv-confetti" x="${x}" y="30" width="${w}" height="${w + 3}" rx="1" fill="${c}" stroke="${INK}" stroke-width="0.8" style="animation-delay:-${d}s;animation-duration:${dur}s"/>`;
      }
      return out;
    }

    function paperSheet(x, y, rot, cls) {
      return `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="sv-paper ${cls || ''}">
        <rect x="-8" y="-10" width="16" height="20" rx="1.5" fill="#FFFDF6" stroke="${INK}" stroke-width="1.4"/>
        <path d="M-4.5 -5 h9 M-4.5 -1.5 h9 M-4.5 2 h6" stroke="${INK}" stroke-width="1" opacity=".55"/>
      </g></g>`;
    }

    /* ---------- 건물 ---------- */
    function bakery(o) {
      o = o || {};
      const dim = !!o.dim;
      const win = dim ? '#DCD2BA' : '#FFE9A8';
      return `<g>
        <ellipse cx="66" cy="156" rx="48" ry="7" fill="#2E3447" opacity=".10"/>
        <rect x="84" y="86" width="10" height="24" rx="2" fill="#E2956B" stroke="${INK}" stroke-width="2.4"/>
        <g transform="translate(89 84)"><circle class="sv-smoke" r="4.2" fill="#FFFDF6" opacity=".85"/><circle class="sv-smoke s2" cx="-1" r="3.4" fill="#FFFDF6" opacity=".85"/><circle class="sv-smoke s3" cx="1" r="3" fill="#FFFDF6" opacity=".85"/></g>
        <rect x="27" y="114" width="76" height="42" rx="4" fill="#FBF0DA" stroke="${INK}" stroke-width="2.6"/>
        <path d="M18 116 Q22 108 30 104 L58 90 Q64 87 70 90 L98 104 Q106 108 110 116 Z" fill="#8FD3BF" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M46 116 L60 94 M66 116 L66 92 M86 116 L72 94" stroke="#FFFDF6" stroke-width="4" stroke-linecap="round" opacity=".85"/>
        <path d="M18 116 H110" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="42" y="119" width="34" height="11" rx="3" fill="#F6D57A" stroke="${INK}" stroke-width="2"/>
        <text x="59" y="127.6" text-anchor="middle" font-family="'Jua', sans-serif" font-size="8" fill="${INK}">빵집</text>
        <rect x="31" y="133" width="17" height="14" rx="3" fill="${win}" stroke="${INK}" stroke-width="2.2"/>
        <path d="M39.5 133 v14 M31 140 h17" stroke="${INK}" stroke-width="1.6" opacity=".7"/>
        ${dim ? `<path d="M32 135 l15 10 M47 135 l-15 10" stroke="#8E8A7C" stroke-width="1.4" opacity=".55"/><path d="M33 133 q4 2 7 4" stroke="#B9B3A2" stroke-width="1.2" fill="none"/>` : `<circle cx="36" cy="145" r="2.2" fill="#D99A4E"/><circle cx="43" cy="145" r="2.2" fill="#C98A4B"/>`}
        <path d="M54 156 V136 Q54 130 60 130 Q66 130 66 136 V156 Z" fill="#C98A4B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="63" cy="144" r="1.7" fill="#F6D57A" stroke="${INK}" stroke-width="1"/>
        <path d="M49 128 h22 v4 h-22 Z" fill="#F2A378" stroke="${INK}" stroke-width="1.8"/>
        <g transform="translate(101 122)"><path d="M0 0 v8" stroke="${INK}" stroke-width="2"/><ellipse cx="0" cy="14" rx="6.5" ry="4.5" fill="#E8B36A" stroke="${INK}" stroke-width="2"/><path d="M-3 13 l2 2 M0 12 l2 2 M3 13 l2 2" stroke="#8A5226" stroke-width="1.2"/></g>
      </g>`;
    }

    function townHall(o) {
      o = o || {};
      const tilted = !!o.tilted, dark = !!o.dark;
      const win = dark ? '#B9B3A2' : '#FFE9A8';
      const inner = `
        <ellipse cx="194" cy="122" rx="46" ry="6.5" fill="#2E3447" opacity=".10"/>
        <rect x="158" y="90" width="72" height="32" rx="3" fill="#F8E6BC" stroke="${INK}" stroke-width="2.6"/>
        <rect x="162" y="97" width="4" height="25" fill="#FFF7E2" stroke="${INK}" stroke-width="1.6"/>
        <rect x="222" y="97" width="4" height="25" fill="#FFF7E2" stroke="${INK}" stroke-width="1.6"/>
        <path d="M146 92 L164 66 L181 66 L194 54 L207 66 L224 66 L242 92 Z" fill="#93B37E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M184 66 L194 56 L204 66 Z" fill="#B5CE9E" stroke="${INK}" stroke-width="2"/>
        <circle cx="194" cy="80" r="8.6" fill="#FFF8E8" stroke="${INK}" stroke-width="2.2"/>
        <path d="M194 80 V74.5 M194 80 L198.5 82.5" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="171" y="98" width="12" height="12" rx="2" fill="${win}" stroke="${INK}" stroke-width="2"/>
        <rect x="205" y="98" width="12" height="12" rx="2" fill="${win}" stroke="${INK}" stroke-width="2"/>
        <path d="M177 98 v12 M171 104 h12 M211 98 v12 M205 104 h12" stroke="${INK}" stroke-width="1.2" opacity=".7"/>
        <path d="M184 122 V105 Q184 99 194 99 Q204 99 204 105 V122 Z" fill="#B5764A" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M194 100 v22" stroke="${INK}" stroke-width="1.6"/>
        <circle cx="189" cy="112" r="1.4" fill="#F6D57A"/><circle cx="199" cy="112" r="1.4" fill="#F6D57A"/>
        <rect x="180" y="121" width="28" height="4" rx="1.5" fill="#E8DCC0" stroke="${INK}" stroke-width="1.8"/>`;
      if (tilted) {
        return `<g transform="rotate(-9 194 122)">${inner}
          <path d="M168 112 l7 6 l-4 5 M214 104 l-6 5 l4 4" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>
        </g>
        <g transform="translate(194 40)" class="sv-sway b">
          <path d="M-26 6 q-4 -12 10 -12 q4 -10 18 -6 q14 -3 16 8 q10 4 4 10 Z" fill="#8B93A8" stroke="${INK}" stroke-width="2"/>
          <path d="M-8 12 l-3 6 M4 12 l-2 7 M14 10 l3 6" stroke="#8B93A8" stroke-width="2" stroke-linecap="round"/>
        </g>`;
      }
      return `<g>${inner}</g>`;
    }

    function marketOffice(o) {
      o = o || {};
      const banner = o.banner || null;
      const gold = o.bannerTone === 'gold';
      let bannerHtml = '';
      if (banner) {
        bannerHtml = `
          <path d="M282 92 v-4 M342 92 v-4" stroke="${INK}" stroke-width="2"/>
          <rect x="279" y="92" width="66" height="14" rx="3" fill="${gold ? '#F6C445' : '#E6D49A'}" stroke="${INK}" stroke-width="2"/>
          <text x="312" y="102.2" text-anchor="middle" font-family="'Jua', sans-serif" font-size="9.5" fill="${INK}">${esc(banner)}</text>
          ${gold ? spark4(347, 98, 4, GOLD, '', 0.2) + spark4(277, 100, 3.5, GOLD, 'd2', 0.6) : ''}`;
      } else {
        bannerHtml = `<rect x="299" y="92" width="26" height="10" rx="3" fill="#F2C14E" stroke="${INK}" stroke-width="1.8"/><text x="312" y="99.6" text-anchor="middle" font-family="'Jua', sans-serif" font-size="7.5" fill="${INK}">시장</text>`;
      }
      return `<g>
        <ellipse cx="312" cy="122" rx="46" ry="6.5" fill="#2E3447" opacity=".10"/>
        <path d="M348 66 V44" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <g transform="translate(348 45)"><path class="sv-flutter" d="M0 0 L17 3 L12 7 L17 12 L0 12 Z" fill="#F2C14E" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>
        <rect x="277" y="90" width="70" height="32" rx="3" fill="#F4E6D2" stroke="${INK}" stroke-width="2.6"/>
        <path d="M266 92 L288 66 H336 L358 92 Z" fill="#46527A" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M288 66 H336" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="312" cy="79" r="5.6" fill="#F2C14E" stroke="${INK}" stroke-width="1.8"/><circle cx="312" cy="79" r="1.8" fill="${INK}"/>
        ${bannerHtml}
        <rect x="283" y="112" width="10" height="8" rx="1.5" fill="#FFE9A8" stroke="${INK}" stroke-width="1.8"/>
        <rect x="331" y="112" width="10" height="8" rx="1.5" fill="#FFE9A8" stroke="${INK}" stroke-width="1.8"/>
        <path d="M303 122 V111 Q303 107 312 107 Q321 107 321 111 V122 Z" fill="#C59A2B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M312 107.5 v14.5" stroke="${INK}" stroke-width="1.4"/>
      </g>`;
    }

    function pressOffice(o) {
      o = o || {};
      return `<g transform="translate(0 -10)">
        <ellipse cx="68" cy="220" rx="50" ry="7" fill="#2E3447" opacity=".10"/>
        <rect x="29" y="188" width="76" height="32" rx="3" fill="#F3E9D7" stroke="${INK}" stroke-width="2.6"/>
        <path d="M20 190 L44 166 H92 L116 190 Z" fill="#46527A" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M44 166 H92" stroke="${INK}" stroke-width="2.2"/>
        <path d="M98 168 L106 152" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M106 152 q7 -5 10 -1 q-5 5 -10 1 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="1.6"/>
        <rect x="35" y="191" width="64" height="12" rx="2.5" fill="#2E3447" stroke="${INK}" stroke-width="1.8"/>
        <text x="67" y="200" text-anchor="middle" font-family="'Gowun Batang', serif" font-weight="800" font-size="8.6" letter-spacing="1.6" fill="#FBF2DD">잠잠일보</text>
        <path d="M42 220 V208 Q42 203 50 203 Q58 203 58 208 V220 Z" fill="#C98A4B" stroke="${INK}" stroke-width="2.2"/>
        <rect x="67" y="205" width="25" height="12" rx="2.5" fill="#FFE9A8" stroke="${INK}" stroke-width="2"/>
        <path d="M79.5 205 v12 M67 211 h25" stroke="${INK}" stroke-width="1.4" opacity=".7"/>
        <g transform="translate(98 214)"><rect x="-7" y="-3" width="14" height="9" rx="1.5" fill="#FFFDF6" stroke="${INK}" stroke-width="1.6"/><path d="M-4 -3 v9 M0 -3 v9" stroke="${INK}" stroke-width=".8" opacity=".5"/></g>
      </g>`;
    }

    /* ---------- 배경 ---------- */
    function background() {
      return `
        <rect x="0" y="0" width="390" height="236" fill="#FAF0D8"/>
        <circle cx="338" cy="30" r="13" fill="#F6D57A" opacity=".9"/>
        <g stroke="#F0C75A" stroke-width="2" stroke-linecap="round" opacity=".85">
          <path d="M338 9 v-4 M338 51 v4 M317 30 h-4 M359 30 h4 M323 15 l-3 -3 M353 15 l3 -3 M323 45 l-3 3 M353 45 l3 3"/>
        </g>
        <g fill="#FFFDF6" opacity=".92">
          <path d="M52 26 q4 -10 15 -8 q6 -9 17 -3 q11 -1 11 9 q5 6 -4 8 H58 q-9 -1 -6 -6 Z"/>
          <path d="M178 20 q4 -8 12 -6 q5 -7 14 -2 q9 -1 9 7 q4 5 -3 6 H183 q-8 0 -5 -5 Z" opacity=".8"/>
          <path d="M254 40 q3 -8 11 -6 q5 -7 13 -2 q8 -1 8 6 q4 5 -3 6 H259 q-7 0 -5 -4 Z" opacity=".72"/>
        </g>
        <g transform="translate(118 42)"><g class="sv-bird"><path d="M0 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></g></g>
        <g transform="translate(232 28)"><g class="sv-bird b2"><path d="M0 0 q3 -3 6 0 q3 -3 6 0" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/></g></g>
        <path d="M0 78 Q60 52 130 72 T260 66 T390 78 L390 120 L0 120 Z" fill="#CDE5D2"/>
        <path d="M0 86 Q90 62 170 80 T390 84 L390 130 L0 130 Z" fill="#B9D3A6" opacity=".85"/>
        <path d="M0 88 Q195 72 390 88 L390 236 L0 236 Z" fill="#DDE8C2"/>
        <ellipse cx="80" cy="120" rx="60" ry="18" fill="#E7EFCF" opacity=".7"/>
        <ellipse cx="312" cy="152" rx="70" ry="26" fill="#E7EFCF" opacity=".55"/>
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-6 162 Q36 156 68 156 Q118 162 158 180 Q180 191 198 193 Q240 186 274 150 Q292 130 306 122 Q340 146 396 154" stroke="#E1D1A6" stroke-width="15"/>
          <path d="M194 122 V186" stroke="#E1D1A6" stroke-width="13"/>
          <path d="M66 216 Q92 210 122 204 Q160 197 186 196" stroke="#E1D1A6" stroke-width="12"/>
          <path d="M-6 162 Q36 156 68 156 Q118 162 158 180 Q180 191 198 193 Q240 186 274 150 Q292 130 306 122 Q340 146 396 154" stroke="#F8EED3" stroke-width="11"/>
          <path d="M194 122 V186" stroke="#F8EED3" stroke-width="9"/>
          <path d="M66 216 Q92 210 122 204 Q160 197 186 196" stroke="#F8EED3" stroke-width="8"/>
        </g>
        <ellipse cx="198" cy="194" rx="56" ry="19" fill="#F5E8CA" stroke="#DCC89A" stroke-width="1.6"/>
        <ellipse cx="198" cy="194" rx="46" ry="14.5" fill="none" stroke="#E4D3A8" stroke-width="1.2" stroke-dasharray="3 4"/>
        ${well()}
      `;
    }

    function greens() {
      return `
        ${tree(130, 112, 0.82, 0)}
        ${tree(252, 116, 0.85, 1)}
        ${tree(372, 148, 0.9, 2)}
        ${tree(356, 210, 0.95, 0)}
        ${tree(140, 204, 0.72, 1)}
        ${tree(16, 108, 0.7, 2)}
        ${flower(118, 196, '#F2A378', 1)}
        ${flower(126, 200, '#F2C14E', 1)}
        ${flower(250, 206, '#E27B7B', 1)}
        ${flower(260, 204, '#9A8BC7', 1)}
        ${flower(40, 166, '#F2C14E', 1)}
        ${flower(330, 196, '#F2A378', 1)}
        ${flower(336, 200, '#F2C14E', 1)}
        ${fence(282, 204, 44, 0)}
        ${lamp(158, 206, 0.9)}
        ${lamp(240, 205, 0.9)}
      `;
    }

    const CAPTIONS = {
      'bakery-empty': '잠잠리 · 사흘째 손님 0명인 빵집',
      'bakery-queue': '잠잠리 · 100m 줄 + "선착순 마감!"',
      'gold-3': '잠잠리 · 지지율 3% 시장 청사',
      'gold-97': '잠잠리 · 지금은 97%! 직장 그만둔 주민들',
      'dig': '잠잠리 대발굴 · 마을회관도 꺼졌다',
      'dig-gold': '잠잠리 · 냉장고 김 상자에서 진짜 금 발견!',
      'press': '잠잠리 · 흩날리는 호외, 마지막 1면은?',
      'end-truth': '잠잠리 · 진실을 썼지만 구독자 0명',
      'end-buy': '잠잠리 · 시장 재선, 빵값은 두 배',
      'end-big': '잠잠리 · 새 시장은 고양이, 살림은 나아진다',
      'title': ''
    };

    /* ---------- 장면 조립 ---------- */
    function sceneInner(scene) {
      const parts = [background()];
      const extra = [];

      if (scene === 'title') {
        parts.push(townHall(), bakery(), marketOffice(), pressOffice());
        extra.push(tiny(150, 196, 1, BODIES[1], SKINS[0], HAIRS[0], 'sv-q'));
        extra.push(tiny(226, 200, 1, BODIES[2], SKINS[2], HAIRS[1], 'sv-q q2'));
        extra.push(tiny(212, 190, 0.95, BODIES[4], SKINS[1], HAIRS[2]));
        extra.push(spark4(60, 88, 4, GOLD, '', 0.3), spark4(300, 70, 4, GOLD, 'd2', 0.8));
      } else if (scene === 'bakery-empty') {
        parts.push(townHall(), bakery({ dim: true }), marketOffice(), pressOffice());
        extra.push(board(10, 134, ['손님', '0명'], { w: 36, h: 26, rot: -6, bg: '#FFF1C9', fg: '#C9413B', fs: 8 }));
        extra.push(tumbleweed());
        extra.push(tiny(100, 160, 1, '#F2A378', SKINS[0], '#A9643A'));
        extra.push(`<g transform="translate(112 142)" fill="none" stroke="#646A83" stroke-width="2" stroke-linecap="round"><path class="sv-q" d="M0 0 q4 -4 8 0 q4 4 8 0" opacity=".7"/></g>`);
        extra.push(`<path d="M33 136 q8 3 13 10" stroke="#B9B3A2" stroke-width="1.4" fill="none"/>`);
      } else if (scene === 'bakery-queue') {
        parts.push(townHall(), bakery(), marketOffice(), pressOffice());
        const qp = [[84, 168], [96, 170], [108, 172], [120, 175], [132, 178], [144, 181], [155, 185], [166, 188], [177, 191], [188, 193]];
        qp.forEach(function (p, i) {
          extra.push(tiny(p[0], p[1], 0.92, BODIES[i % BODIES.length], SKINS[i % 3], HAIRS[i % 4], 'sv-q q' + (i % 3 + 1), i % 3 === 0 ? ARMS_UP : ''));
        });
        extra.push(board(104, 152, ['선착순', '마감'], { w: 36, h: 26, rot: 5, bg: '#FFF1C9', fg: '#C9413B', fs: 8.2 }));
        extra.push(board(168, 164, ['100m'], { w: 28, h: 14, rot: -3, bg: '#FFF7E2', fs: 7.5 }));
        extra.push(`<g transform="translate(78 128) rotate(14)"><path d="M0 0 h17 v13 l-8.5 -3.5 l-8.5 3.5 Z" fill="#F2C14E" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><text x="8.5" y="9" text-anchor="middle" font-family="'Jua', sans-serif" font-size="7.5" fill="${INK}">2배</text></g>`);
        extra.push(spark4(50, 90, 5, GOLD, '', 0.2), spark4(118, 122, 4, '#F2A378', 'd2', 0.7), spark4(92, 146, 4, GOLD, 'd3', 1.1));
        extra.push(`<g transform="translate(72 88)" fill="none" stroke="#C98A4B" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path class="sv-q" d="M0 0 q-4 -4 0 -8 q4 -4 0 -8"/><path class="sv-q q2" d="M8 2 q-4 -4 0 -8 q4 -4 0 -8"/></g>`);
      } else if (scene === 'gold-3' || scene === 'gold-97') {
        const good = scene === 'gold-97';
        parts.push(townHall(), bakery(), marketOffice({ banner: good ? '지지율 97%' : '지지율 3%', bannerTone: good ? 'gold' : 'dim' }), pressOffice());
        if (good) {
          extra.push(confetti(20));
          extra.push(tiny(148, 200, 1, BODIES[0], SKINS[0], HAIRS[0], 'sv-q', ARMS_UP));
          extra.push(tiny(168, 206, 1, BODIES[1], SKINS[1], HAIRS[1], 'sv-q q2', ARMS_UP));
          extra.push(tiny(228, 204, 1, BODIES[4], SKINS[2], HAIRS[2], 'sv-q q3', ARMS_UP));
          extra.push(tiny(248, 198, 1, BODIES[3], SKINS[0], HAIRS[3], 'sv-q', ARMS_UP));
          extra.push(tiny(262, 168, 0.95, BODIES[5], SKINS[1], HAIRS[1], 'sv-q q2'));
          extra.push(board(236, 176, ['그만둠!'], { w: 34, h: 14, rot: -6, bg: '#FFF1C9', fg: '#C9413B', fs: 7.5 }));
          extra.push(spark4(300, 110, 6, GOLD, '', 0.1), spark4(250, 134, 4.5, GOLD, 'd2', 0.5), spark4(182, 132, 4, GOLD, 'd3', 0.9));
          extra.push(`<g transform="translate(300 146)"><ellipse cx="0" cy="0" rx="5" ry="3.6" fill="#F6C445" stroke="${INK}" stroke-width="1.6"/></g>`);
          extra.push(`<g transform="translate(216 138)"><ellipse cx="0" cy="0" rx="5" ry="3.6" fill="#F6C445" stroke="${INK}" stroke-width="1.6"/></g>`);
        } else {
          extra.push(tiny(254, 152, 0.95, BODIES[5], SKINS[0], HAIRS[0]));
          extra.push(tiny(272, 182, 0.95, BODIES[2], SKINS[2], HAIRS[2]));
          extra.push(`<g transform="translate(230 130)" fill="none" stroke="#646A83" stroke-width="1.8" stroke-linecap="round" opacity=".7"><path d="M0 0 q4 -5 8 0 q4 5 8 0"/></g>`);
        }
      } else if (scene === 'dig' || scene === 'dig-gold') {
        const found = scene === 'dig-gold';
        parts.push(townHall({ tilted: true, dark: true }), bakery(), marketOffice(), pressOffice());
        extra.push(pit(124, 146, 1, 0, found));
        extra.push(pit(256, 150, 1, 1, found));
        extra.push(pit(334, 170, 0.9, 2, found));
        extra.push(pit(138, 202, 0.85, 1, found));
        extra.push(pit(352, 196, 0.85, 0, found));
        extra.push(`<g fill="#B58A5E" stroke="${INK}" stroke-width="1.2"><circle cx="112" cy="156" r="2.4"/><circle cx="262" cy="162" r="2.2"/><circle cx="322" cy="182" r="2.4"/></g>`);
        if (found) {
          extra.push(`<g transform="translate(294 128)">
            <ellipse cx="14" cy="42" rx="20" ry="5.5" fill="#2E3447" opacity=".12"/>
            <g class="sv-glow"><circle cx="18" cy="30" r="20" fill="#FFE08A" opacity=".65"/></g>
            <rect x="0" y="0" width="28" height="41" rx="4" fill="#EDF2F5" stroke="${INK}" stroke-width="2.3"/>
            <rect x="2" y="3" width="11" height="36" rx="3" fill="#D6E2EA" stroke="${INK}" stroke-width="1.8"/>
            <path d="M5 18 h3" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
            <rect x="14" y="8" width="12" height="8" rx="1.5" fill="#4E7B52" stroke="${INK}" stroke-width="1.4"/>
            <text x="20" y="14.5" text-anchor="middle" font-family="'Jua', sans-serif" font-size="5.5" fill="#FFF6D8">김</text>
            <rect x="14" y="19" width="12" height="8" rx="1.5" fill="#4E7B52" stroke="${INK}" stroke-width="1.4"/>
            <text x="20" y="25.5" text-anchor="middle" font-family="'Jua', sans-serif" font-size="5.5" fill="#FFF6D8">김</text>
            <ellipse cx="20" cy="34" rx="6" ry="4.2" fill="#F6C445" stroke="${INK}" stroke-width="1.6"/>
            <path d="M14 34 h12" stroke="${INK}" stroke-width="1"/>
          </g>`);
          extra.push(spark4(314, 140, 6, GOLD, '', 0.1), spark4(328, 160, 4.5, GOLD, 'd2', 0.5), spark4(284, 152, 4, GOLD, 'd3', 0.9));
          extra.push(tiny(280, 174, 1, '#F2C14E', SKINS[0], '#3D3B4D', 'sv-q', `<path d="M4 -4.5 L9 -10" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`));
        }
      } else if (scene === 'press') {
        parts.push(townHall(), bakery(), marketOffice(), pressOffice());
        extra.push(paperSheet(120, 70, -12, ''), paperSheet(250, 60, 10, 'p2'), paperSheet(304, 104, -6, 'p3'), paperSheet(70, 100, 14, 'p4'), paperSheet(180, 120, -4, 'p5'), paperSheet(230, 138, 8, 'p2'));
        extra.push(`<g transform="translate(330 214) rotate(8)"><rect x="-9" y="-6" width="18" height="12" rx="1.5" fill="#FFFDF6" stroke="${INK}" stroke-width="1.5"/><path d="M-5 -2 h10 M-5 1.5 h8" stroke="${INK}" stroke-width="1" opacity=".55"/></g>`);
      } else if (scene === 'end-truth') {
        parts.push(townHall(), bakery(), marketOffice(), pressOffice());
        extra.push(`<rect x="0" y="0" width="390" height="236" fill="#8C97AB" opacity=".12"/>`);
        extra.push(`<g transform="translate(92 170) rotate(6)"><path d="M6 0 v-6 M28 0 v-6" stroke="${INK}" stroke-width="2"/><rect x="0" y="0" width="36" height="16" rx="3" fill="#FFFDF6" stroke="${INK}" stroke-width="2"/><text x="18" y="11" text-anchor="middle" font-family="'Jua', sans-serif" font-size="7" fill="#C9413B">구독자 0명</text></g>`);
        extra.push(tumbleweed());
        extra.push(tiny(160, 198, 1, '#8B7F6B', SKINS[0], HAIRS[1], 'sv-q'));
        extra.push(paperSheet(162, 206, 20, 'p2'), paperSheet(136, 198, -14, 'p4'));
        extra.push(`<g transform="translate(176 196) rotate(-18)"><rect x="-8" y="-10" width="16" height="20" rx="1.5" fill="#FFFDF6" stroke="${INK}" stroke-width="1.4"/><path d="M-4.5 -5 h9 M-4.5 -1.5 h9" stroke="${INK}" stroke-width="1" opacity=".55"/></g>`);
      } else if (scene === 'end-buy') {
        parts.push(townHall(), bakery(), marketOffice({ banner: '재선', bannerTone: 'gold' }), pressOffice());
        extra.push(confetti(18));
        // 단상 + 왕관 쓴 시장
        extra.push(`<g transform="translate(288 118)"><rect x="0" y="0" width="48" height="12" rx="3" fill="#C98A4B" stroke="${INK}" stroke-width="2.2"/><path d="M6 12 v6 M42 12 v6" stroke="${INK}" stroke-width="2.2"/><text x="24" y="9" text-anchor="middle" font-family="'Jua', sans-serif" font-size="6.5" fill="#FFF6D8">재선 축하</text></g>`);
        extra.push(tiny(312, 112, 1.15, '#4C5678', '#FAD8BA', '#40404F'));
        extra.push(`<g transform="translate(312 88)"><path d="M-9 0 L-8 -9 L-3.5 -4 L0 -11 L3.5 -4 L8 -9 L9 0 Z" fill="#F6C445" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="0" cy="-12" r="1.6" fill="#E27B7B" stroke="${INK}" stroke-width="1"/></g>`);
        extra.push(`<g transform="translate(312 112)" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"><path d="M-4 2 L-11 -3 M4 2 L11 -3"/></g>`);
        extra.push(board(94, 150, ['빵값', '2배 ↑'], { w: 38, h: 27, rot: 5, bg: '#FFF1C9', fg: '#C9413B', fs: 8 }));
        extra.push(`<g transform="translate(60 172) rotate(-3)"><rect x="0" y="0" width="38" height="12" rx="2.5" fill="#F6C445" stroke="${INK}" stroke-width="1.8"/><text x="19" y="8.6" text-anchor="middle" font-family="'Jua', sans-serif" font-size="6.6" fill="${INK}">홍보실장</text></g>`);
        extra.push(spark4(352, 150, 5, GOLD, '', 0.2), spark4(268, 136, 4.5, GOLD, 'd2', 0.6), spark4(200, 158, 4, GOLD, 'd3', 0.9));
      } else if (scene === 'end-big') {
        parts.push(townHall(), bakery(), marketOffice({ banner: '고양이 시장', bannerTone: 'gold' }), pressOffice());
        extra.push(confetti(14));
        // 큰 고양이 시장
        extra.push(`<g transform="translate(198 196)">
          <ellipse cx="0" cy="8" rx="30" ry="6" fill="#2E3447" opacity=".12"/>
          <g transform="translate(22 -2)"><g class="sv-cat-tail"><path d="M0 0 q19 -4 15 -21" fill="none" stroke="${INK}" stroke-width="8.5" stroke-linecap="round"/><path d="M0 0 q19 -4 15 -21" fill="none" stroke="#FBF6EA" stroke-width="4.6" stroke-linecap="round"/></g></g>
          <path d="M-22 6 Q-27 -21 -8 -25 Q0 -37 8 -25 Q27 -21 22 6 Z" fill="#FBF6EA" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-16 -23 L-18 -40 L-5 -30 Z" fill="#FBF6EA" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M16 -23 L18 -40 L5 -30 Z" fill="#FBF6EA" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-14 -26 L-15 -35 L-8 -30 Z" fill="#F2A9A0"/><path d="M14 -26 L15 -35 L8 -30 Z" fill="#F2A9A0"/>
          <ellipse cx="0" cy="-17" rx="20" ry="16" fill="#FBF6EA" stroke="${INK}" stroke-width="2.6"/>
          <path d="M-14 -25 q6 -8 14 -2 q-6 2 -8 8 Z" fill="#F2A378" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M-11 -18 q4 -4 8 0 M3 -18 q4 -4 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-2.5 -12 h5 l-2.5 3 Z" fill="#E27B7B" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M0 -9 q-4 4 -7 0 M0 -9 q4 4 7 0" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M-12 -10 l-8 -2 M-12 -7 l-8 2 M12 -10 l8 -2 M12 -7 l8 2" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M-15 0 L12 -10 L15 -3 L-12 7 Z" fill="#F2C14E" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="0" cy="-2" r="3.4" fill="#FFF6D8" stroke="${INK}" stroke-width="1.4"/>
          <path d="M-9 -34 L-7 -42 L-2.5 -37 L1 -45 L4.5 -37 L9 -42 L9.5 -34 Z" fill="#F6C445" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
          <ellipse cx="-11" cy="4" rx="6" ry="4" fill="#FFFDF6" stroke="${INK}" stroke-width="2"/>
          <ellipse cx="11" cy="4" rx="6" ry="4" fill="#FFFDF6" stroke="${INK}" stroke-width="2"/>
        </g>`);
        extra.push(tiny(146, 200, 1, BODIES[1], SKINS[0], HAIRS[0], 'sv-q', ARMS_UP));
        extra.push(tiny(250, 202, 1, BODIES[2], SKINS[1], HAIRS[1], 'sv-q q2', ARMS_UP));
        extra.push(tiny(166, 204, 0.95, BODIES[4], SKINS[2], HAIRS[2], 'sv-q q3', ARMS_UP));
        extra.push(tiny(232, 205, 0.95, BODIES[3], SKINS[0], HAIRS[3], 'sv-q', ARMS_UP));
        // 도망가는 전 시장
        extra.push(`<g transform="translate(306 142) scale(.72)"><g class="sv-run">
          <path d="M6 44 L-8 64 M18 44 L30 60" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          <path d="M-2 16 Q12 10 26 18 L28 46 Q14 52 2 46 Z" fill="#4C5678" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="12" cy="-2" r="13" fill="#FAD8BA" stroke="${INK}" stroke-width="2.4"/>
          <path d="M-1 -6 C0 -16 10 -20 20 -16 C26 -13 27 -6 26 0 C21 -7 12 -8 5 -5 Z" fill="#40404F" stroke="${INK}" stroke-width="2.2"/>
          <path d="M4 2 q2 2 4 0 M15 2 q2 2 4 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M8 8 q5 4 10 -1" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
          <rect x="30" y="34" width="20" height="15" rx="3.5" fill="#C98A4B" stroke="${INK}" stroke-width="2.2"/>
          <path d="M36 34 v-4 h8 v4" fill="none" stroke="${INK}" stroke-width="2"/>
          <path d="M-8 22 l-8 4 M-8 28 l-7 8 M44 12 l8 -3" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
          <path d="M-10 66 q-4 -4 -9 0 q-4 -4 -8 0" fill="none" stroke="#C9BB9C" stroke-width="2" stroke-linecap="round"/>
        </g></g>`);
        extra.push(spark4(132, 190, 4, GOLD, '', 0.2), spark4(266, 186, 4.5, GOLD, 'd2', 0.6));
      } else {
        parts.push(townHall(), bakery(), marketOffice(), pressOffice());
      }

      parts.push(greens());
      // extras drawn on top of trees? mostly people/props — yes
      return parts.join('') + extra.join('');
    }

    function village(scene, opts) {
      opts = opts || {};
      const mode = opts.mode || 'full';
      const vb = mode === 'hero' ? '0 -60 390 336' : mode === 'wide' ? '0 44 390 172' : '0 0 390 236';
      const ext = mode === 'hero'
        ? `<rect x="-20" y="-90" width="430" height="430" fill="#FAF0D8"/><rect x="-20" y="176" width="430" height="170" fill="#DDE8C2"/>`
        : '';
      return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${ext}${sceneInner(scene)}</svg>`;
    }

    return {
      portrait: portrait,
      runaway: runaway,
      village: village,
      CAPTIONS: CAPTIONS
    };
  })();

  /* =====================================================================
     2. 소리 (Web Audio 100% 합성)
     ===================================================================== */
  const Sound = (function () {
    let ctx = null, master = null, sfxBus = null, voiceBus = null, bgmBus = null;
    let muted = false, unlocked = false;
    let bgmTimer = null, bgmLevel = 0, bgmStep = 0, bgmNext = 0, bgmOn = false;
    let bgmDuck = 1;

    function init() {
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
        sfxBus = ctx.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
        voiceBus = ctx.createGain(); voiceBus.gain.value = 0.52; voiceBus.connect(master);
        bgmBus = ctx.createGain(); bgmBus.gain.value = 0.34 * bgmDuck; bgmBus.connect(master);
      } catch (e) { ctx = null; }
    }
    function unlock() {
      init();
      if (!ctx) return;
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
      if (!unlocked) {
        unlocked = true;
        if (bgmLevel > 0 && !bgmTimer) startBgm();
      }
    }
    function setMuted(m) {
      muted = !!m;
      init();
      if (ctx && master) {
        try { master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.02); } catch (e) {}
      }
    }
    function isMuted() { return muted; }

    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function tone(o) {
      if (!ctx || muted) return;
      const t0 = ctx.currentTime + (o.when || 0);
      const osc = ctx.createOscillator();
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(o.freq || 440, t0);
      if (o.to) {
        if (o.linear) osc.frequency.linearRampToValueAtTime(Math.max(20, o.to), t0 + (o.dur || 0.2));
        else osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t0 + (o.dur || 0.2));
      }
      const g = ctx.createGain();
      const vol = o.vol == null ? 0.25 : o.vol;
      const att = o.attack == null ? 0.008 : o.attack;
      const dur = o.dur || 0.2;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + att);
      if (o.hold) g.gain.setValueAtTime(Math.max(0.0002, vol), t0 + Math.min(dur * 0.6, att + o.hold));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      let node = osc;
      if (o.filter) {
        const f = ctx.createBiquadFilter();
        f.type = o.filter.type || 'lowpass';
        f.frequency.setValueAtTime(o.filter.freq || 1200, t0);
        f.Q.value = o.filter.q || 0.7;
        node.connect(f); node = f;
      }
      node.connect(g); g.connect(o.bus || sfxBus);
      osc.start(t0); osc.stop(t0 + dur + 0.05);
      if (o.vib) {
        const l = ctx.createOscillator(); l.frequency.value = o.vib.rate || 8;
        const lg = ctx.createGain(); lg.gain.value = o.vib.depth || 20;
        l.connect(lg); lg.connect(osc.frequency); l.start(t0); l.stop(t0 + dur + 0.05);
      }
    }

    function noise(o) {
      if (!ctx || muted) return;
      const t0 = ctx.currentTime + (o.when || 0);
      const dur = o.dur || 0.2;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const f = ctx.createBiquadFilter(); f.type = o.type || 'highpass'; f.frequency.value = o.freq || 1200; f.Q.value = o.q || 0.8;
      const g = ctx.createGain();
      const vol = o.vol == null ? 0.2 : o.vol;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(o.bus || sfxBus);
      src.start(t0); src.stop(t0 + dur + 0.02);
    }

    /* ---------- 효과음 ---------- */
    const sfx = {
      tap() { tone({ freq: 640, to: 820, type: 'triangle', dur: 0.07, vol: 0.14 }); },
      select() { tone({ freq: 660, type: 'triangle', dur: 0.07, vol: 0.15 }); tone({ freq: 990, type: 'triangle', dur: 0.09, vol: 0.13, when: 0.055 }); },
      place() { tone({ freq: 560, to: 300, type: 'sine', dur: 0.13, vol: 0.26 }); noise({ dur: 0.03, vol: 0.08, freq: 2400, type: 'bandpass' }); },
      remove() { tone({ freq: 320, to: 180, type: 'triangle', dur: 0.11, vol: 0.2 }); },
      pop() { tone({ freq: 700, to: 1350, type: 'sine', dur: 0.1, vol: 0.26 }); tone({ freq: 1560, type: 'triangle', dur: 0.09, vol: 0.12, when: 0.06 }); },
      soft() { tone({ freq: 340, to: 300, type: 'triangle', dur: 0.09, vol: 0.12 }); },
      stamp() {
        noise({ dur: 0.22, vol: 0.7, freq: 320, type: 'lowpass', q: 0.6 });
        tone({ freq: 120, to: 42, type: 'sine', dur: 0.34, vol: 0.85 });
        tone({ freq: 74, to: 48, type: 'square', dur: 0.2, vol: 0.22, filter: { type: 'lowpass', freq: 300 } });
        noise({ dur: 0.09, vol: 0.3, freq: 1800, type: 'bandpass', when: 0.02 });
      },
      win() {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach(function (f, i) {
          tone({ freq: f, type: 'triangle', dur: i === 3 ? 0.55 : 0.2, vol: 0.24, when: 0.06 + i * 0.12 });
          tone({ freq: f / 2, type: 'square', dur: 0.18, vol: 0.06, when: 0.06 + i * 0.12, filter: { type: 'lowpass', freq: 1200 } });
        });
        [523.25, 659.25, 783.99].forEach(function (f) { tone({ freq: f, type: 'sine', dur: 0.6, vol: 0.11, when: 0.56, hold: 0.3 }); });
        tone({ freq: 1046.5, type: 'sine', dur: 0.5, vol: 0.14, when: 0.56 });
        noise({ dur: 0.1, vol: 0.16, freq: 4200, type: 'highpass', when: 0.56 });
      },
      fail() {
        if (!ctx || muted) return;
        // 띠용~
        const t0 = ctx.currentTime + 0.02;
        const osc = ctx.createOscillator(); osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(430, t0);
        osc.frequency.exponentialRampToValueAtTime(150, t0 + 0.85);
        const lfo = ctx.createOscillator(); lfo.frequency.value = 7.5;
        const lg = ctx.createGain(); lg.gain.setValueAtTime(9, t0); lg.gain.linearRampToValueAtTime(26, t0 + 0.8);
        lfo.connect(lg); lg.connect(osc.frequency);
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1400, t0); f.frequency.exponentialRampToValueAtTime(500, t0 + 0.85);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.03);
        g.gain.setValueAtTime(0.22, t0 + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
        osc.connect(f); f.connect(g); g.connect(sfxBus);
        osc.start(t0); osc.stop(t0 + 0.95); lfo.start(t0); lfo.stop(t0 + 0.95);
        tone({ freq: 320, to: 170, type: 'triangle', dur: 0.3, vol: 0.14, when: 0.02, vib: { rate: 9, depth: 18 } });
      },
      page() { noise({ dur: 0.16, vol: 0.12, freq: 2100, type: 'bandpass', q: 0.9 }); },
      sparkle() { [1568, 1976, 2349, 3136].forEach(function (f, i) { tone({ freq: f, type: 'sine', dur: 0.18, vol: 0.1, when: i * 0.05 }); }); },
      star() { tone({ freq: 1046.5, type: 'triangle', dur: 0.16, vol: 0.2 }); tone({ freq: 1568, type: 'sine', dur: 0.22, vol: 0.15, when: 0.05 }); },
      hint() { tone({ freq: 880, type: 'triangle', dur: 0.12, vol: 0.18 }); tone({ freq: 1174.7, type: 'triangle', dur: 0.2, vol: 0.18, when: 0.09 }); },
      start() { [392, 523.25, 659.25].forEach(function (f, i) { tone({ freq: f, type: 'triangle', dur: 0.18, vol: 0.18, when: i * 0.07 }); }); },
      coin() { tone({ freq: 1318.5, type: 'square', dur: 0.06, vol: 0.08, when: 0 }); tone({ freq: 1760, type: 'square', dur: 0.14, vol: 0.08, when: 0.05 }); }
    };

    /* ---------- 주민별 옹알이 목소리 ---------- */
    const VOICES = {
      yeongja: { wave: 'triangle', base: 490, span: 120, syll: 4, dur: [0.07, 0.1], gap: 0.028, formant: 1280, q: 2.2, vib: 0, contour: [0, 4, 2, 7], gain: 0.3, noise: 0.5 },
      kongi: { wave: 'sine', base: 800, span: 180, syll: 5, dur: [0.05, 0.075], gap: 0.02, formant: 2000, q: 2.6, vib: 9, contour: [0, 5, 2, 7, 12], gain: 0.34, noise: 0.35 },
      mansu: { wave: 'square', base: 178, span: 40, syll: 3, dur: [0.09, 0.13], gap: 0.05, formant: 640, q: 1.5, vib: 0, contour: [0, 0, -2, 1], gain: 0.16, noise: 0.7, lp: 950 },
      nabi: { wave: 'sine', base: 560, span: 120, syll: 3, dur: [0.15, 0.2], gap: 0.035, formant: 1180, q: 2.0, vib: 5.5, contour: [0, 4, 7, 4], gain: 0.3, noise: 0.15 },
      deoksu: { wave: 'triangle', base: 250, span: 45, syll: 3, dur: [0.12, 0.17], gap: 0.06, formant: 800, q: 1.8, vib: 0, contour: [0, 1, -1, 0], gain: 0.26, noise: 0.25, trem: 6 }
    };

    function babble(id) {
      if (!ctx || muted) return;
      const v = VOICES[id];
      if (!v) return;
      let t = ctx.currentTime + 0.02;
      for (let i = 0; i < v.syll; i++) {
        const semi = (v.contour[i % v.contour.length] || 0) + (Math.random() * 2 - 1) * 0.5;
        const nextSemi = v.contour[(i + 1) % v.contour.length] || 0;
        const f0 = v.base * Math.pow(2, semi / 12) * (0.96 + Math.random() * 0.08);
        const f1 = f0 * (nextSemi >= semi ? 1.08 : 0.92);
        const dur = v.dur[0] + Math.random() * (v.dur[1] - v.dur[0]);

        const osc = ctx.createOscillator();
        osc.type = v.wave;
        osc.frequency.setValueAtTime(f0, t);
        osc.frequency.exponentialRampToValueAtTime(f1, t + dur);

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.setValueAtTime(v.formant * (0.92 + Math.random() * 0.16), t); bp.Q.value = v.q;

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v.gain, t + 0.014);
        g.gain.setValueAtTime(v.gain * 0.92, t + dur * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        osc.connect(bp); bp.connect(g);
        let tail = g;
        if (v.lp) {
          const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = v.lp;
          g.connect(lp); tail = lp;
        }
        if (v.trem) {
          const am = ctx.createGain(); am.gain.value = 0.72;
          const tl = ctx.createOscillator(); tl.frequency.value = v.trem;
          const tg = ctx.createGain(); tg.gain.value = 0.28;
          tl.connect(tg); tg.connect(am.gain);
          tail.connect(am); tail = am;
          tl.start(t); tl.stop(t + dur + 0.05);
        }
        tail.connect(voiceBus);
        osc.start(t); osc.stop(t + dur + 0.04);

        if (v.vib) {
          const vl = ctx.createOscillator(); vl.frequency.value = v.vib;
          const vg = ctx.createGain(); vg.gain.value = f0 * 0.03;
          vl.connect(vg); vg.connect(osc.frequency);
          vl.start(t); vl.stop(t + dur + 0.04);
        }
        // 자음 소리 (짧은 노이즈)
        noise({ dur: 0.028, vol: v.noise * 0.09, freq: v.formant * 2.2, type: 'bandpass', q: 1.2, when: t - ctx.currentTime, bus: voiceBus });

        t += dur + v.gap + Math.random() * 0.012;
      }
    }

    /* ---------- BGM: 챕터가 올라갈수록 신나지는 마을 음악 ---------- */
    const R = 0; // rest
    const THEMES = {
      1: {
        tempo: 84, leadType: 'triangle', leadVol: 0.15, leadDur: 0.32,
        lead: [76, R, R, R, 79, R, 76, R, 74, R, 72, R, R, R, 74, R, 76, R, R, R, 81, R, 79, R, 76, R, 74, R, 72, R, R, R],
        bassType: 'sine', bassVol: 0.24, bassDur: 0.5,
        bass: [48, R, R, R, R, R, R, R, 43, R, R, R, R, R, R, R, 45, R, R, R, R, R, R, R, 48, R, R, R, R, R, R, R],
        chords: null,
        padType: null, pads: null,
        perc: { hat: [R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R], hatVol: 0.035 }
      },
      2: {
        tempo: 100, leadType: 'triangle', leadVol: 0.16, leadDur: 0.22,
        lead: [76, R, 79, R, 81, R, 79, 76, 74, R, 76, R, 79, R, 76, R, 74, R, 76, R, 79, R, 81, R, 84, R, 81, 79, 76, R, 74, R],
        bassType: 'triangle', bassVol: 0.22, bassDur: 0.24,
        bass: [48, R, 48, R, 55, R, 48, R, 53, R, 53, R, 48, R, 55, R, 45, R, 45, R, 52, R, 45, R, 50, R, 50, R, 43, R, 50, R],
        chords: { 5: [60, 64, 67], 13: [65, 69, 72], 21: [67, 71, 74], 29: [60, 64, 67] },
        chordType: 'triangle', chordVol: 0.075, chordDur: 0.1,
        padType: null, pads: null,
        perc: {
          hat: [R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R], hatVol: 0.04,
          wood: [1, R, R, R, R, R, 1, R, 1, R, R, R, R, R, 1, R, 1, R, R, R, R, R, 1, R, 1, R, R, R, R, R, 1, R], woodVol: 0.09,
          kick: [1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R], kickVol: 0.22
        }
      },
      3: {
        tempo: 118, leadType: 'square', leadVol: 0.09, leadDur: 0.16, leadFilter: { type: 'lowpass', freq: 2200, q: 0.8 },
        lead: [76, 79, 81, R, 79, 76, 74, R, 76, R, 79, 81, 84, R, 81, 79, 76, 79, 81, R, 84, 81, 79, R, 76, R, 74, 76, 72, R, 74, R],
        lead2Type: 'triangle', lead2Vol: 0.1, lead2Dur: 0.16,
        bassType: 'triangle', bassVol: 0.24, bassDur: 0.16, bassFilter: { type: 'lowpass', freq: 700 },
        bass: [48, R, 48, 55, 48, R, 55, R, 53, R, 53, 60, 53, R, 48, R, 45, R, 45, 52, 45, R, 52, R, 50, R, 50, 57, 43, R, 50, R],
        chords: null,
        padType: 'sawtooth', padVol: 0.028, padFilter: { type: 'lowpass', freq: 900, q: 0.7 },
        pads: [{ step: 0, notes: [60, 64, 67] }, { step: 8, notes: [65, 69, 72] }, { step: 16, notes: [67, 71, 74] }, { step: 24, notes: [60, 64, 67] }],
        perc: {
          hat: [1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R, 1, R], hatVol: 0.032,
          kick: [1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R], kickVol: 0.3,
          snare: [R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R], snareVol: 0.16,
          wood: [R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R], woodVol: 0.07
        }
      },
      4: {
        tempo: 136, leadType: 'square', leadVol: 0.1, leadDur: 0.13, leadFilter: { type: 'lowpass', freq: 2600, q: 0.9 },
        lead: [79, 81, 84, 81, 79, 76, 79, R, 81, 84, 86, 84, 81, 79, 76, R, 74, 76, 79, 76, 74, 72, 74, R, 76, 79, 81, 79, 84, 83, 84, R],
        lead2Type: 'triangle', lead2Vol: 0.12, lead2Dur: 0.13,
        bassType: 'square', bassVol: 0.12, bassDur: 0.14, bassFilter: { type: 'lowpass', freq: 420, q: 0.9 },
        bass: [48, 48, 55, 48, 48, 52, 55, 48, 53, 53, 60, 53, 53, 57, 60, 53, 45, 45, 52, 45, 45, 48, 52, 45, 50, 50, 57, 50, 43, 47, 50, 55],
        chords: { 2: [60, 64, 67], 6: [60, 64, 67], 10: [65, 69, 72], 14: [65, 69, 72], 18: [67, 71, 74], 22: [67, 71, 74], 26: [60, 64, 67], 30: [67, 71, 74] },
        chordType: 'square', chordVol: 0.06, chordDur: 0.09, chordFilter: { type: 'lowpass', freq: 1700, q: 0.8 },
        padType: 'sawtooth', padVol: 0.026, padFilter: { type: 'lowpass', freq: 1100, q: 0.7 },
        pads: [{ step: 0, notes: [60, 64, 67] }, { step: 8, notes: [65, 69, 72] }, { step: 16, notes: [67, 71, 74] }, { step: 24, notes: [60, 64, 67] }],
        perc: {
          hat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], hatVol: 0.028,
          kick: [1, R, R, R, R, R, 1, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, 1, R, 1, R, R, R, R, R, R, R], kickVol: 0.32,
          snare: [R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, 1, 1], snareVol: 0.15,
          wood: [R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R, R, R, 1, R], woodVol: 0.06,
          bell: [R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R, R, R, 1, R, R, R, R, R], bellVol: 0.05
        }
      }
    };
    const LEVEL_MAP = { title: 1, prologue: 1, 1: 1, 2: 2, 3: 3, 4: 4 };

    function scheduleStep(step, t) {
      const th = THEMES[bgmLevel];
      if (!th) return;
      const when = Math.max(0, t - ctx.currentTime);
      const n = th.lead[step];
      if (n) {
        tone({ freq: mtof(n), type: th.leadType, dur: th.leadDur, vol: th.leadVol, when: when, bus: bgmBus, filter: th.leadFilter, hold: 0.02 });
        if (th.lead2Type && step % 2 === 0) tone({ freq: mtof(n), type: th.lead2Type, dur: th.lead2Dur, vol: th.lead2Vol, when: when, bus: bgmBus, hold: 0.02 });
      }
      const b = th.bass[step];
      if (b) tone({ freq: mtof(b), type: th.bassType, dur: th.bassDur, vol: th.bassVol, when: when, bus: bgmBus, filter: th.bassFilter, hold: 0.04 });
      if (th.chords && th.chords[step]) {
        th.chords[step].forEach(function (nn, i) {
          tone({ freq: mtof(nn), type: th.chordType, dur: th.chordDur, vol: th.chordVol, when: when + i * 0.012, bus: bgmBus, filter: th.chordFilter });
        });
      }
      if (th.pads) {
        for (let i = 0; i < th.pads.length; i++) {
          if (th.pads[i].step === step) {
            const len = (60 / th.tempo / 4) * 8 * 0.92;
            th.pads[i].notes.forEach(function (nn) {
              tone({ freq: mtof(nn), type: th.padType, dur: len, vol: th.padVol, when: when, attack: 0.12, hold: len * 0.7, bus: bgmBus, filter: th.padFilter });
            });
          }
        }
      }
      const pc = th.perc || {};
      if (pc.hat && pc.hat[step]) noise({ dur: 0.035, vol: pc.hatVol, freq: 6500, type: 'highpass', when: when, bus: bgmBus });
      if (pc.wood && pc.wood[step]) tone({ freq: 880, to: 640, type: 'triangle', dur: 0.06, vol: pc.woodVol, when: when, bus: bgmBus });
      if (pc.kick && pc.kick[step]) tone({ freq: 130, to: 44, type: 'sine', dur: 0.14, vol: pc.kickVol, when: when, bus: bgmBus });
      if (pc.snare && pc.snare[step]) {
        noise({ dur: 0.09, vol: pc.snareVol, freq: 1900, type: 'bandpass', q: 0.9, when: when, bus: bgmBus });
        tone({ freq: 190, to: 140, type: 'triangle', dur: 0.07, vol: pc.snareVol * 0.5, when: when, bus: bgmBus });
      }
      if (pc.bell && pc.bell[step]) tone({ freq: 1318, type: 'sine', dur: 0.12, vol: pc.bellVol, when: when, bus: bgmBus });
    }

    function startBgm() {
      if (!ctx || bgmTimer) return;
      bgmOn = true;
      bgmStep = 0;
      bgmNext = ctx.currentTime + 0.08;
      bgmTimer = setInterval(function () {
        if (!ctx || !bgmOn || bgmLevel <= 0) return;
        const th = THEMES[bgmLevel];
        if (!th) return;
        const stepDur = 60 / th.tempo / 4;
        let guard = 0;
        while (bgmNext < ctx.currentTime + 0.16 && guard < 8) {
          scheduleStep(bgmStep, bgmNext);
          bgmStep = (bgmStep + 1) % 32;
          bgmNext += stepDur;
          guard++;
        }
      }, 30);
    }

    function setBgm(level) {
      const lv = typeof level === 'string' ? (LEVEL_MAP[level] || 0) : (LEVEL_MAP[level] || 0);
      if (lv === bgmLevel) { if (lv > 0 && unlocked && !bgmTimer) startBgm(); return; }
      bgmLevel = lv;
      if (lv <= 0) { bgmOn = false; if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } return; }
      init();
      if (!ctx) return;
      if (unlocked) {
        bgmStep = 0;
        bgmNext = ctx.currentTime + 0.1;
        if (!bgmTimer) startBgm();
      }
    }
    function bgmVolume(v) {
      bgmDuck = v;
      if (ctx && bgmBus) { try { bgmBus.gain.setTargetAtTime(0.34 * v, ctx.currentTime, 0.08); } catch (e) {} }
    }
    function suspend() { if (ctx && ctx.state === 'running') { try { ctx.suspend(); } catch (e) {} } }
    function resume() { if (ctx && ctx.state === 'suspended' && unlocked) { try { ctx.resume(); } catch (e) {} } }

    return { unlock: unlock, setMuted: setMuted, isMuted: isMuted, sfx: sfx, babble: babble, setBgm: setBgm, bgmVolume: bgmVolume, suspend: suspend, resume: resume };
  })();

  /* =====================================================================
     3. 저장
     ===================================================================== */
  const Save = (function () {
    const KEY = D.STORAGE_KEY;
    function defaults() {
      return {
        v: 1,
        unlocked: 1,
        stars: { 1: 0, 2: 0, 3: 0, 4: 0 },
        endings: { truth: false, buy: false, big: false },
        failures: { 1: 0, 2: 0, 3: 0, 4: 0 },
        hints: {},
        seenPrologue: false,
        muted: false,
        lastPlayed: 1
      };
    }
    let data = defaults();
    function load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const p = JSON.parse(raw) || {};
          data = defaults();
          data.unlocked = Math.min(4, Math.max(1, Number(p.unlocked) || 1));
          data.seenPrologue = !!p.seenPrologue;
          data.muted = !!p.muted;
          data.lastPlayed = Number(p.lastPlayed) || 1;
          [1, 2, 3, 4].forEach(function (i) {
            data.stars[i] = Number(p.stars && p.stars[i]) || 0;
            data.failures[i] = Number(p.failures && p.failures[i]) || 0;
          });
          ['truth', 'buy', 'big'].forEach(function (k) { data.endings[k] = !!(p.endings && p.endings[k]); });
          data.hints = (p.hints && typeof p.hints === 'object') ? p.hints : {};
        }
      } catch (e) { data = defaults(); }
      return data;
    }
    function save() {
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    }
    function reset() {
      data = defaults();
      try { localStorage.removeItem(KEY); } catch (e) {}
      save();
    }
    return {
      get d() { return data; },
      load: load, save: save, reset: reset, defaults: defaults, KEY: KEY
    };
  })();

  /* =====================================================================
     4. 앱 상태 · 화면 흐름
     ===================================================================== */
  const app = {
    screen: 'title',
    chapterId: 1,
    card: {},
    placement: [],
    endingTab: 'truth',
    story: { kind: 'prologue', page: 0, chapterId: 1 },
    scenePhase: 'intro',
    finalEnding: null,
    busy: false,
    propRun: null,
    propToken: 0,
    toastTimer: null,
    resetArmed: null
  };

  function showScreen(name) {
    app.screen = name;
    $$('.screen').forEach(function (s) { s.classList.toggle('active', s.id === 'screen-' + name); });
  }
  function openModal(id) { const m = $('#' + id); if (m) m.classList.add('active'); }
  function closeModal(id) { const m = $('#' + id); if (m) m.classList.remove('active'); }
  function closeAllModals() { $$('.modal').forEach(function (m) { m.classList.remove('active'); }); }
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(app.toastTimer);
    app.toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function hasProgress() {
    const s = Save.d;
    if (s.seenPrologue || s.unlocked > 1) return true;
    for (let i = 1; i <= 4; i++) if (s.stars[i] > 0) return true;
    if (s.endings.truth || s.endings.buy || s.endings.big) return true;
    for (let i = 1; i <= 4; i++) if (s.failures[i] > 0) return true;
    return false;
  }
  function nextChapterToPlay() {
    const s = Save.d;
    for (let i = 1; i <= 4; i++) { if (s.stars[i] === 0) return i; }
    return 4;
  }

  function updateMuteButtons() {
    const m = Sound.isMuted();
    $$('.mute-btn').forEach(function (b) {
      b.textContent = m ? '🔇' : '🔊';
      b.setAttribute('aria-label', m ? '소리 켜기' : '음소거');
    });
  }

  /* ------------------------- 제목 ------------------------- */
  function goTitle() {
    Sound.bgmVolume(1);
    Sound.setBgm('title');
    renderTitle();
    showScreen('title');
  }
  function renderTitle() {
    $('#title-village').innerHTML = Art.village('title', { mode: 'hero' });
    const label = $('#btn-start-label');
    if (hasProgress()) label.textContent = '이어하기 · ' + nextChapterToPlay() + '장부터';
    else label.textContent = '시작하기';
  }
  function onStart() {
    Sound.unlock();
    Sound.sfx.start();
    if (hasProgress()) continueGame();
    else startPrologue();
  }
  function startPrologue() {
    app.story = { kind: 'prologue', page: 0, chapterId: 1 };
    renderStory();
    showScreen('story');
    Sound.setBgm('prologue');
  }
  function continueGame() {
    enterChapter(nextChapterToPlay());
  }

  /* ------------------------- 이야기 ------------------------- */
  function renderStory() {
    const st = app.story;
    const artEl = $('#story-art'), textEl = $('#story-text'), dotsEl = $('#story-dots'), nextBtn = $('#btn-story-next'), chipEl = $('#story-chip');
    const pageEl = $('#story-page');
    pageEl.style.animation = 'none'; void pageEl.offsetWidth; pageEl.style.animation = '';

    if (st.kind === 'prologue') {
      const page = D.PROLOGUE.pages[st.page];
      chipEl.textContent = '프롤로그 · 잠잠일보';
      dotsEl.innerHTML = D.PROLOGUE.pages.map(function (_, i) { return `<i class="${i === st.page ? 'on' : ''}"></i>`; }).join('');
      if (page.art === 'editor') {
        artEl.innerHTML = `<div class="story-hero"><div class="story-portrait" style="background:#DCE2EF">${Art.portrait('editor')}<span class="portrait-ring"></span></div>
          <div class="story-speech"><span class="who">${esc(D.CHARACTERS.editor.name)} · ${esc(D.CHARACTERS.editor.role)}</span>"${esc(page.quote)}"</div></div>`;
        textEl.innerHTML = `<div class="story-badge">📰 프롤로그</div><h2 class="story-title">잠잠일보의 마지막 밤</h2>
          <p class="story-narration">월세가 밀린 마을 신문 <b>잠잠일보</b>의 유일한 기자, 바로 당신. 편집장이 다가와 진지한 표정으로 속삭입니다.</p>`;
        nextBtn.innerHTML = '다음 →';
      } else {
        artEl.innerHTML = `<div class="runaway-art">${Art.runaway()}</div>`;
        textEl.innerHTML = `<div class="story-badge">🏃 야반도주</div><p class="story-narration">${esc(page.narration)}</p>`;
        nextBtn.innerHTML = '1장으로 →';
      }
      return;
    }

    const ch = D.getChapter(st.chapterId);
    chipEl.textContent = ch.badge + ' · ' + ch.title;
    dotsEl.innerHTML = '<i class="on"></i>';
    let artHtml;
    if (ch.intro.speakerKind === 'resident' || ch.intro.speakerKind === 'mayor') {
      const pid = ch.intro.illustration;
      const col = pid === 'mayor' ? D.CHARACTERS.mayor : D.RESIDENTS[pid];
      artHtml = `<div class="story-hero"><div class="story-portrait" style="background:${col.soft}">${Art.portrait(pid, 'excited')}<span class="portrait-ring"></span></div>
        <div class="story-speech"><span class="who">${esc(ch.intro.speaker)}</span>"${esc(ch.intro.quote)}"</div></div>`;
    } else {
      artHtml = `<div class="story-scene">${Art.village(ch.scene, { mode: 'wide' })}</div>`;
    }
    artEl.innerHTML = artHtml;
    textEl.innerHTML = `<div class="story-badge">${esc(ch.badge)}</div><h2 class="story-title">${esc(ch.title)}</h2>
      <p class="story-narration">${formatQuotes(ch.intro.narration)}</p>`;
    nextBtn.innerHTML = '소문 만들기 🎲';
  }

  function onStoryNext() {
    Sound.unlock();
    Sound.sfx.tap();
    const st = app.story;
    if (st.kind === 'prologue') {
      if (st.page < D.PROLOGUE.pages.length - 1) {
        st.page++;
        Sound.sfx.page();
        renderStory();
      } else {
        Save.d.seenPrologue = true;
        Save.d.lastPlayed = 1;
        Save.save();
        enterChapter(1);
      }
    } else {
      startPlay();
    }
  }
  function onStoryBack() {
    Sound.sfx.tap();
    if (app.story.kind === 'chapter') {
      app.story = { kind: 'prologue', page: D.PROLOGUE.pages.length - 1, chapterId: 1 };
      goTitle();
    } else {
      goTitle();
    }
  }

  /* ------------------------- 챕터 진입 · 플레이 ------------------------- */
  function enterChapter(id) {
    const ch = D.getChapter(id);
    if (!ch) return;
    app.chapterId = id;
    app.card = { who: ch.card.who[0], what: ch.card.what[0], count: ch.card.count[0], action: ch.card.action[0] };
    app.placement = new Array(ch.slots).fill(null);
    app.finalEnding = null;
    app.scenePhase = 'intro';
    if (id === 4) {
      // 아직 못 본 엔딩 탭을 먼저 보여 준다
      const un = D.ENDINGS.find(function (e) { return !Save.d.endings[e.id]; });
      app.endingTab = un ? un.id : 'truth';
    }
    Save.d.lastPlayed = id;
    Save.save();
    app.story = { kind: 'chapter', chapterId: id, page: 0 };
    renderStory();
    showScreen('story');
    Sound.setBgm(id);
    Sound.bgmVolume(1);
  }

  function startPlay() {
    app.scenePhase = 'intro';
    app.finalEnding = null;
    renderPlay();
    showScreen('play');
    Sound.setBgm(app.chapterId);
    Sound.bgmVolume(1);
    Sound.sfx.page();
  }

  function currentScene() {
    const ch = D.getChapter(app.chapterId);
    if (app.chapterId === 4) {
      if (app.scenePhase === 'success' && app.finalEnding) return D.getEnding(app.finalEnding).scene;
      return ch.failScene;
    }
    return app.scenePhase === 'success' ? ch.successScene : ch.failScene;
  }

  function hintKey() {
    return app.chapterId === 4 ? ('4:' + app.endingTab) : String(app.chapterId);
  }
  function guideOf(ch) {
    if (app.chapterId === 4) {
      const e = D.getEnding(app.endingTab);
      return e ? e.example : null;
    }
    return ch.guideAnswer;
  }
  function getHintList() {
    const list = Save.d.hints[hintKey()];
    return Array.isArray(list) ? list : [];
  }
  function currentHints() {
    const map = {};
    getHintList().forEach(function (h) { if (h && map[h.slot] === undefined) map[h.slot] = h; });
    // 같은 칸에 여러 힌트가 있으면 마지막 것
    getHintList().forEach(function (h) { if (h) map[h.slot] = h; });
    return map;
  }

  function chipHTML(field, value, cls) {
    const label = D.FIELD_LABELS[field];
    const val = field === 'count' ? D.countLabel(value) : value;
    return `<div class="rw rw-${field} ${cls || ''}" data-field="${field}"><small>${label}</small><span class="val ${field === 'count' ? 'count-val' : ''}">${esc(val)}</span></div>`;
  }

  function renderPlay() {
    const ch = D.getChapter(app.chapterId);
    $('#screen-play').classList.toggle('ch4', ch.id === 4);
    $('#play-badge').textContent = ch.badge;
    $('#play-title').textContent = ch.title;
    const key = currentScene();
    $('#play-village').innerHTML = Art.village(key, { mode: 'wide' });
    $('#scene-caption').textContent = Art.CAPTIONS[key] || '';
    renderEndingTabs();
    renderGoal();
    renderAttemptChip();
    renderCardSelect();
    renderSlots();
    renderRoster();
    renderHintBanner();
    updatePropBtn();
  }

  function renderEndingTabs() {
    const tabsEl = $('#ending-tabs');
    if (app.chapterId !== 4) { tabsEl.hidden = true; tabsEl.innerHTML = ''; return; }
    tabsEl.hidden = false;
    tabsEl.innerHTML = D.ENDINGS.map(function (e) {
      const got = !!Save.d.endings[e.id];
      const sel = app.endingTab === e.id;
      return `<button class="ending-tab ${sel ? 'selected' : ''}" data-ending="${e.id}" aria-pressed="${sel}">
        <span>${esc(e.tab)}</span><span class="tab-check ${got ? 'on' : ''}">${got ? '✓ 본 엔딩' : '미발견'}</span></button>`;
    }).join('');
  }

  function renderGoal() {
    const ch = D.getChapter(app.chapterId);
    const target = app.chapterId === 4 ? D.getEnding(app.endingTab).target : ch.target;
    $('#goal-rumor').innerHTML = D.FIELDS.map(function (f) { return chipHTML(f, target[f]); }).join('');
  }

  function renderAttemptChip() {
    const f = Save.d.failures[app.chapterId] || 0;
    const stars = D.starsForAttempt(f + 1);
    let s = '';
    for (let i = 1; i <= 3; i++) s += `<span class="mini-star ${i <= stars ? 'on' : ''}">★</span>`;
    $('#attempt-chip').innerHTML = `시도 ${f + 1}회째 · ${s}`;
  }

  function renderCardSelect() {
    const ch = D.getChapter(app.chapterId);
    const optBg = { who: '#D6EFE7', what: '#FCE3D2', count: '#FBEFC8', action: '#ECE6F8' };
    let hasMulti = false;
    $('#card-select').innerHTML = D.FIELDS.map(function (f) {
      const opts = ch.card[f];
      const single = opts.length === 1;
      if (!single) hasMulti = true;
      const inner = opts.map(function (v) {
        const sel = app.card[f] === v;
        const label = f === 'count' ? D.countLabel(v) : v;
        if (single) return `<div class="opt locked" aria-disabled="true"><span class="lock-ico">🔒</span><span>${esc(label)}</span></div>`;
        return `<button class="opt ${sel ? 'selected' : ''}" style="--opt-bg:${optBg[f]}" data-field="${f}" data-val="${esc(String(v))}" aria-pressed="${sel}">${esc(label)}</button>`;
      }).join('');
      return `<div class="cs-col ${single ? 'single' : ''}"><div class="cs-label">${D.FIELD_LABELS[f]}</div><div class="cs-opts">${inner}</div></div>`;
    }).join('');
    $('#select-hint').textContent = hasMulti ? '여러 장은 탭해서 고르세요' : '🔒 칸은 자동으로 정해져요';
  }

  function renderSlots() {
    const ch = D.getChapter(app.chapterId);
    const hints = currentHints();
    let html = '';
    for (let i = 0; i < ch.slots; i++) {
      const rid = app.placement[i];
      const hint = hints[i];
      let cls = 'slot', inner = '';
      if (rid) {
        const r = D.RESIDENTS[rid];
        cls += ' filled';
        inner = `<span class="slot-portrait">${Art.portrait(rid)}</span><span class="slot-name">${esc(r.name)}</span>`;
        if (hint) { inner += '<span class="hint-flag">💡</span>'; cls += ' hinted'; }
      } else if (hint) {
        const hr = D.RESIDENTS[hint.resident];
        cls += ' hinted';
        inner = `<span class="hint-ghost">${Art.portrait(hint.resident)}</span><span class="hint-flag">💡</span><span class="hint-name">${esc(hr.name)}</span>`;
      } else {
        inner = '<span class="slot-empty-ico">＋</span>';
      }
      html += `<button class="${cls}" data-slot="${i}" aria-label="${i + 1}번 칸">${inner}<span class="slot-num">${i + 1}</span></button>`;
      if (i < ch.slots - 1) html += '<span class="slot-arrow">▶</span>';
    }
    $('#slots').innerHTML = html;
  }

  function renderRoster() {
    const hints = currentHints();
    const hintedIds = {};
    Object.keys(hints).forEach(function (slot) {
      const h = hints[slot];
      if (h && app.placement[slot] !== h.resident) hintedIds[h.resident] = true;
    });
    $('#roster').innerHTML = D.RESIDENT_IDS.map(function (id) {
      const r = D.RESIDENTS[id];
      const pi = app.placement.indexOf(id);
      const placed = pi >= 0;
      return `<button class="res-card ${placed ? 'placed' : ''} ${hintedIds[id] ? 'hinted' : ''}" data-resident="${id}" style="--res-soft:${r.soft}" aria-pressed="${placed}">
        <span class="res-slot-tag">${placed ? (pi + 1) + '번' : ''}</span>
        <span class="res-portrait">${Art.portrait(id)}</span>
        <span class="res-name">${esc(r.name)}</span>
        <span class="res-role">${esc(r.role)}</span>
        <span class="res-badge"><span class="res-badge-ico">${r.badgeIcon}</span><span class="res-badge-txt">${r.ruleLines.map(esc).join('<br>')}</span></span>
      </button>`;
    }).join('');
  }

  function renderHintBanner() {
    const banner = $('#hint-banner');
    const ch = D.getChapter(app.chapterId);
    const failures = Save.d.failures[app.chapterId] || 0;
    if (failures < 2) {
      banner.classList.remove('show');
      banner.innerHTML = '';
      return;
    }
    const list = getHintList();
    const sol = D.bestSolution(ch, app.chapterId === 4 ? app.endingTab : null, Object.assign({}, app.card), app.placement, guideOf(ch));
    let remaining = 0;
    if (sol) {
      for (let i = 0; i < ch.slots; i++) {
        if (sol[i] && app.placement[i] !== sol[i] && !list.some(function (h) { return h.slot === i && h.resident === sol[i]; })) remaining++;
      }
    }
    let follows = !!sol;
    if (sol) {
      for (let i = 0; i < ch.slots; i++) {
        const p = app.placement[i] || null, s = sol[i] || null;
        if (p !== s) { follows = false; break; }
      }
    }
    const chips = list.map(function (h) { return `<span class="hint-chip">${h.slot + 1}번 칸 · ${esc(D.RESIDENTS[h.resident].name)}</span>`; }).join('');
    let html = '';
    if (!list.length) {
      html = `<div class="hint-text">막혔나요? <b>힌트</b>를 누르면 주민 한 명의 자리를 알려 드려요.</div><button class="hint-btn" data-action="hint">💡 힌트 보기</button>`;
    } else if (follows) {
      html = `<div class="hint-text">힌트대로 놓았어요! 이제 <b>소문 퍼뜨리기!</b>를 눌러요.<div class="hint-chips">${chips}</div></div>`;
    } else {
      html = `<div class="hint-text"><b>💡 힌트</b><div class="hint-chips">${chips}</div></div>${remaining > 0 ? '<button class="hint-btn" data-action="hint">다음 힌트</button>' : ''}`;
    }
    banner.innerHTML = html;
    banner.classList.add('show');
  }

  function updatePropBtn() {
    const n = app.placement.filter(Boolean).length;
    $('#btn-propagate').disabled = n === 0;
  }

  /* ------------------------- 플레이 조작 ------------------------- */
  function selectCardOption(field, value) {
    if (app.busy) return;
    const ch = D.getChapter(app.chapterId);
    const opts = ch.card[field];
    if (!opts || opts.length <= 1) return;
    const parsed = field === 'count' ? Number(value) : value;
    if (app.card[field] === parsed) return;
    app.card[field] = parsed;
    // 카드가 바뀌면 이전 카드 기준의 힌트는 지운다
    delete Save.d.hints[hintKey()];
    Save.save();
    Sound.unlock();
    Sound.sfx.select();
    vibrate(6);
    renderCardSelect();
    renderSlots();
    renderRoster();
    renderHintBanner();
  }

  function selectEndingTab(id) {
    if (app.busy || app.endingTab === id) return;
    app.endingTab = id;
    Sound.unlock();
    Sound.sfx.tap();
    renderEndingTabs();
    renderGoal();
    renderSlots();
    renderRoster();
    renderHintBanner();
  }

  function tapResident(id) {
    if (app.busy) return;
    Sound.unlock();
    const idx = app.placement.indexOf(id);
    if (idx >= 0) {
      app.placement[idx] = null;
      Sound.sfx.remove();
    } else {
      const free = app.placement.indexOf(null);
      if (free < 0) { toast('빈 칸이 없어요! 놓인 주민을 탭해서 빼 보세요.'); Sound.sfx.soft(); return; }
      app.placement[free] = id;
      Sound.sfx.place();
    }
    vibrate(8);
    renderSlots();
    renderRoster();
    renderHintBanner();
    updatePropBtn();
    const cardEl = $(`.res-card[data-resident="${id}"]`);
    if (cardEl) { cardEl.classList.add('pulse'); setTimeout(function () { cardEl.classList.remove('pulse'); }, 380); }
  }

  function tapSlot(i) {
    if (app.busy) return;
    Sound.unlock();
    if (!app.placement[i]) {
      Sound.sfx.tap();
      toast((i + 1) + '번 칸에 주민을 놓으려면 아래 주민 카드를 탭하세요.');
      return;
    }
    app.placement[i] = null;
    Sound.sfx.remove();
    vibrate(6);
    renderSlots();
    renderRoster();
    renderHintBanner();
    updatePropBtn();
  }

  function revealHint() {
    if (app.busy) return;
    Sound.unlock();
    const ch = D.getChapter(app.chapterId);
    const key = hintKey();
    const list = (Save.d.hints[key] || []).slice();
    const sol = D.bestSolution(ch, app.chapterId === 4 ? app.endingTab : null, Object.assign({}, app.card), app.placement, guideOf(ch));
    if (!sol) { toast('이 카드로는 목표에 닿지 못해요. 카드를 바꿔 보세요!'); Sound.sfx.soft(); return; }
    const kept = list.filter(function (h) { return sol[h.slot] === h.resident; });
    let target = -1;
    for (let i = 0; i < ch.slots; i++) {
      if (sol[i] && app.placement[i] !== sol[i] && !kept.some(function (h) { return h.slot === i; })) { target = i; break; }
    }
    if (target === -1) {
      Save.d.hints[key] = kept;
      Save.save();
      renderSlots(); renderRoster(); renderHintBanner();
      if (kept.length >= sol.filter(Boolean).length) toast('이미 모든 자리를 알려 줬어요!');
      else toast('힌트대로 놓아 보세요!');
      return;
    }
    kept.push({ slot: target, resident: sol[target] });
    Save.d.hints[key] = kept;
    Save.save();
    Sound.sfx.hint();
    vibrate(12);
    renderSlots();
    renderRoster();
    renderHintBanner();
    toast(`💡 ${target + 1}번 칸에는 ${D.RESIDENTS[sol[target]].name}!`);
  }

  /* ------------------------- 전파 애니메이션 ------------------------- */
  function skipPropagation() {
    const run = app.propRun;
    if (run && !run.skip) {
      run.skip = true;
      Array.from(run.listeners).forEach(function (fn) { fn(); });
      Sound.sfx.tap();
    }
  }

  function playPropagation(start, seq, res) {
    return new Promise(function (resolve) {
      const overlay = $('#overlay-prop');
      const token = ++app.propToken;
      const run = { token: token, skip: false, listeners: new Set(), resolve: resolve };
      app.propRun = run;

      $('#prop-bg').innerHTML = Art.village(currentScene(), { mode: 'full' });
      const rumorEl = $('#prop-rumor');
      rumorEl.innerHTML = D.FIELDS.map(function (f) { return chipHTML(f, start[f]); }).join('');
      $('#prop-nochange').classList.remove('show');
      const bubble = $('#prop-bubble');
      bubble.classList.remove('pulse', 'shake');

      const stageEl = $('#prop-actors');
      let stageHtml = '';
      seq.forEach(function (rid, i) {
        if (i > 0) stageHtml += `<div class="prop-link" data-link="${i}"><svg viewBox="0 0 24 24"><path d="M2 12 H18 M13 6 L19 12 L13 18"/></svg></div>`;
        const r = D.RESIDENTS[rid];
        stageHtml += `<div class="actor tone-${rid}" data-actor="${i}">
          <span class="actor-slot">${i + 1}번</span>
          <span class="actor-spark">✨</span>
          <span class="actor-circle" style="background:${r.soft}">${Art.portrait(rid)}</span>
          <span class="actor-check">✓</span>
          <span class="actor-name">${esc(r.name)}</span>
        </div>`;
      });
      stageEl.innerHTML = stageHtml;
      const captionEl = $('#prop-caption');
      captionEl.innerHTML = ''; captionEl.classList.remove('pop');
      const stepEl = $('#prop-step');
      stepEl.textContent = `${seq.length}명이 차례로 소문을 바꿔요`;
      overlay.classList.add('active');
      Sound.unlock();

      function wait(ms) {
        return new Promise(function (r) {
          if (run.skip) { r(); return; }
          let done = false;
          function finish() {
            if (done) return;
            done = true;
            clearTimeout(timer);
            run.listeners.delete(onSkip);
            r();
          }
          const timer = setTimeout(finish, ms);
          function onSkip() { finish(); }
          run.listeners.add(onSkip);
        });
      }

      (async function () {
        await wait(420);
        for (let i = 0; i < seq.length; i++) {
          if (run.skip) break;
          const rid = seq[i], step = res.steps[i], r = D.RESIDENTS[rid];
          const actorEl = stageEl.querySelector(`[data-actor="${i}"]`);
          if (i > 0) {
            const lk = stageEl.querySelector(`[data-link="${i}"]`);
            if (lk) lk.classList.add('lit');
            const prev = stageEl.querySelector(`[data-actor="${i - 1}"]`);
            if (prev) { prev.classList.remove('active'); prev.classList.add('done'); }
          }
          if (actorEl) actorEl.classList.add('active');
          stepEl.textContent = `${i + 1} / ${seq.length} · ${r.role} ${r.name}`;
          captionEl.classList.remove('pop'); void captionEl.offsetWidth; captionEl.classList.add('pop');
          captionEl.innerHTML = `<span class="cap-name" style="color:${r.deep}">${esc(r.name)}</span>"${esc(r.babble)}"`;
          Sound.babble(rid);
          vibrate(6);
          await wait(760);
          if (run.skip) break;

          if (step.changed.length) {
            for (let c = 0; c < step.changed.length; c++) {
              const f = step.changed[c];
              const chip = rumorEl.querySelector('.rw-' + f);
              if (!chip) continue;
              const valEl = chip.querySelector('.val');
              valEl.classList.add('strike');
              await wait(300);
              if (run.skip) break;
              const nv = step.after[f];
              valEl.textContent = f === 'count' ? D.countLabel(nv) : nv;
              valEl.classList.remove('strike');
              valEl.classList.add('popin');
              chip.classList.add('changed');
              if (f === 'count') Sound.sfx.pop();
              else if (f === 'what' || f === 'who') Sound.sfx.pop();
              else Sound.sfx.select();
              await wait(260);
              if (run.skip) break;
            }
            if (run.skip) break;
            await wait(280);
          } else {
            const nc = $('#prop-nochange');
            nc.classList.add('show');
            bubble.classList.remove('shake'); void bubble.offsetWidth; bubble.classList.add('shake');
            Sound.sfx.soft();
            await wait(420);
            nc.classList.remove('show');
            await wait(260);
          }
        }

        if (run.skip) {
          rumorEl.innerHTML = D.FIELDS.map(function (f) { return chipHTML(f, res.final[f]); }).join('');
          seq.forEach(function (_, i) {
            const a = stageEl.querySelector(`[data-actor="${i}"]`);
            if (a) { a.classList.remove('active'); a.classList.add('done'); }
          });
          for (let i = 1; i < seq.length; i++) {
            const lk = stageEl.querySelector(`[data-link="${i}"]`);
            if (lk) lk.classList.add('lit');
          }
        } else {
          const last = stageEl.querySelector(`[data-actor="${seq.length - 1}"]`);
          if (last) { last.classList.remove('active'); last.classList.add('done'); }
          bubble.classList.add('pulse');
          await wait(620);
        }
        overlay.classList.remove('active');
        run.listeners.clear();
        if (app.propRun === run) app.propRun = null;
        resolve();
      })();
    });
  }

  async function onPropagate() {
    if (app.busy) return;
    Sound.unlock();
    const seq = app.placement.filter(Boolean);
    if (!seq.length) { toast('주민을 한 명 이상 놓아 주세요!'); return; }
    app.busy = true;
    const ch = D.getChapter(app.chapterId);
    const start = Object.assign({}, app.card);
    const res = D.propagate(start, seq);
    const attemptNo = (Save.d.failures[app.chapterId] || 0) + 1;
    Sound.bgmVolume(0.45);
    await playPropagation(start, seq, res);
    app.busy = false;

    if (app.chapterId === 4) {
      const ending = D.matchEnding(res.final);
      if (ending) handleSuccess(attemptNo, ch, res, ending);
      else handleFail(ch, res);
    } else if (D.rumorEquals(res.final, ch.target)) {
      handleSuccess(attemptNo, ch, res, null);
    } else {
      handleFail(ch, res);
    }
  }

  /* ------------------------- 결과 ------------------------- */
  function starSVG(filled) {
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 L30.2 17.2 L44.6 19.2 L34 29.4 L36.6 43.6 L24 36.8 L11.4 43.6 L14 29.4 L3.4 19.2 L17.8 17.2 Z" fill="${filled ? '#F4C348' : '#E8DCBE'}" stroke="#2E3447" stroke-width="3" stroke-linejoin="round"/>${filled ? '<path d="M16 15 Q20 9 27 9" fill="none" stroke="#FFF3C4" stroke-width="2.6" stroke-linecap="round"/>' : ''}</svg>`;
  }

  function handleSuccess(attemptNo, ch, res, ending) {
    const stars = D.starsForAttempt(attemptNo);
    Save.d.stars[ch.id] = Math.max(Save.d.stars[ch.id] || 0, stars);
    if (ch.id < 4) Save.d.unlocked = Math.max(Save.d.unlocked, ch.id + 1);
    if (ch.id === 4 && ending) Save.d.endings[ending.id] = true;
    Save.d.failures[ch.id] = 0;
    delete Save.d.hints[hintKey()];
    Save.save();
    app.scenePhase = 'success';
    app.finalEnding = ending ? ending.id : null;
    renderVillageOnly();
    showResultSuccess(attemptNo, ch, res, ending, stars);
  }

  function renderVillageOnly() {
    const key = currentScene();
    $('#play-village').innerHTML = Art.village(key, { mode: 'wide' });
    $('#scene-caption').textContent = Art.CAPTIONS[key] || '';
  }

  function starMsg(stars, attemptNo, ending) {
    let base;
    if (attemptNo === 1) base = '첫 도전 성공! 완벽해요!';
    else if (attemptNo <= 3) base = `시도 ${attemptNo}회 만에 성공!`;
    else base = `끈기로 해냈어요! (시도 ${attemptNo}회)`;
    if (ending) base = `${ending.tab} 엔딩 달성! · ${base}`;
    return base;
  }

  function showResultSuccess(attemptNo, ch, res, ending, stars) {
    const inner = $('#result-inner');
    const isFinal = ch.id === 4;
    const sceneKey = isFinal ? ending.scene : ch.successScene;
    const cc = COPY.chapters[ch.id];
    const headline = isFinal ? ending.headline : cc.headline;
    const subhead = isFinal ? ending.subhead : cc.subhead;
    const lead = isFinal ? ending.text : ch.success;
    const finalRumor = res.final;
    const allEndings = D.ENDINGS.every(function (e) { return !!Save.d.endings[e.id]; });
    const collected = D.ENDINGS.filter(function (e) { return !!Save.d.endings[e.id]; }).length;

    inner.innerHTML = `
      <div class="result-wrap success">
        <div class="paper-sheet" id="paper-sheet">
          <div class="paper-topline"><span>제 ${ch.id}호</span><span>잠잠일보 · 호외</span><span>값 10전</span></div>
          <div class="paper-name">잠잠일보</div>
          <div class="paper-rule"></div>
          <div class="paper-dateline"><span>잠잠리 특집 호외</span><span>${esc(isFinal ? '마지막 1면' : ch.badge + ' · ' + ch.title)}</span></div>
          ${isFinal ? `<div class="ending-ribbon" style="--ribbon:${ending.color}">🏁 ${esc(ending.stamp)} · 엔딩 도감 ${collected}/3</div>` : ''}
          <div class="paper-headline">${esc(headline)}</div>
          <div class="paper-subhead">${esc(subhead)}</div>
          <div class="paper-vignette">${Art.village(sceneKey, { mode: 'wide' })}<div class="paper-stamp" aria-hidden="true">잠잠일보<small>호외</small></div></div>
          <p class="paper-lead">${esc(lead)}</p>
          <div class="paper-final"><span>최종 소문</span>${D.FIELDS.map(function (f) { return `<span class="pf-chip">${esc(f === 'count' ? D.countLabel(finalRumor[f]) : finalRumor[f])}</span>`; }).join('')}</div>
        </div>
        <div class="stars-row" id="stars-row">
          ${[0, 1, 2].map(function (i) { return `<div class="star-pop ${i < stars ? 'earned' : 'none'}" style="animation-delay:${1.15 + i * 0.24}s">${starSVG(i < stars)}</div>`; }).join('')}
        </div>
        <div class="result-msg">${esc(starMsg(stars, attemptNo, ending))}<small>${stars === 3 ? '첫 시도 성공 · 별 3개' : stars === 2 ? '2~3회 만에 성공 · 별 2개' : '4회 이상 도전 · 별 1개'}</small></div>
        ${isFinal ? `
        <div class="letter-card">
          <div class="letter-head"><span>✉️ 다음 날, 편지가 도착했다</span><span>${esc(collected >= 3 ? '세 엔딩 모두 수집! 🎉' : '엔딩 도감 ' + collected + '/3')}</span></div>
          <div class="letter-lead">${esc(D.EPILOGUE.lead)}</div>
          <div class="letter-quote">"${esc(D.EPILOGUE.quote)}"</div>
          <div class="letter-sender">— ${esc(D.EPILOGUE.sender)}</div>
        </div>` : ''}
        <div class="result-actions">
          ${isFinal ? `
            <button class="big-btn" id="btn-after-ending">${allEndings ? '처음으로 돌아가기 🏠' : '다른 엔딩 도전하기 →'}</button>
            <div class="row">
              <button class="ghost-btn" id="btn-open-codex">🏅 엔딩 도감</button>
              <button class="ghost-btn" id="btn-go-title">🏠 처음으로</button>
            </div>` : `
            <button class="big-btn" id="btn-next-chapter">${ch.id < 4 ? (ch.id + 1) + '장으로 →' : '다음으로 →'}</button>
            <div class="row">
              <button class="ghost-btn" id="btn-retry-ch">↺ 다시 도전하기</button>
              <button class="ghost-btn" id="btn-go-title">🏠 처음으로</button>
            </div>`}
        </div>
      </div>`;

    const overlay = $('#overlay-result');
    overlay.classList.add('active');
    overlay.scrollTop = 0;
    Sound.bgmVolume(0.12);
    Sound.sfx.win();

    setTimeout(function () { Sound.sfx.stamp(); vibrate([18, 40, 30]); }, 830);
    setTimeout(function () { Sound.sfx.sparkle(); }, 1150);
    for (let i = 0; i < stars; i++) {
      (function (idx) {
        setTimeout(function () { Sound.sfx.star(); vibrate(10); }, 1150 + idx * 240);
      })(i);
    }
    requestAnimationFrame(function () {
      const sheet = $('#paper-sheet');
      if (sheet) sheet.classList.add('stamped');
    });

    const nextBtn = $('#btn-next-chapter');
    if (nextBtn) nextBtn.addEventListener('click', function () {
      Sound.sfx.tap();
      closeResult();
      enterChapter(ch.id + 1);
    });
    const retryCh = $('#btn-retry-ch');
    if (retryCh) retryCh.addEventListener('click', function () {
      Sound.sfx.tap();
      closeResult();
      app.placement = new Array(ch.slots).fill(null);
      app.scenePhase = 'intro';
      app.finalEnding = null;
      renderPlay();
    });
    const afterEnding = $('#btn-after-ending');
    if (afterEnding) afterEnding.addEventListener('click', function () {
      Sound.sfx.tap();
      closeResult();
      if (allEndings) { goTitle(); return; }
      const un = D.ENDINGS.find(function (e) { return !Save.d.endings[e.id]; });
      if (un) app.endingTab = un.id;
      app.placement = new Array(ch.slots).fill(null);
      app.scenePhase = 'intro';
      app.finalEnding = null;
      renderPlay();
    });
    const openCodex = $('#btn-open-codex');
    if (openCodex) openCodex.addEventListener('click', function () { openModal('modal-codex'); renderCodex(); });
    const goTitleBtn = $('#btn-go-title');
    if (goTitleBtn) goTitleBtn.addEventListener('click', function () { Sound.sfx.tap(); closeResult(); goTitle(); });
  }

  function handleFail(ch, res) {
    Save.d.failures[ch.id] = (Save.d.failures[ch.id] || 0) + 1;
    Save.save();
    renderAttemptChip();
    renderHintBanner();
    showResultFail(ch, res);
  }

  function showResultFail(ch, res) {
    const ending = app.chapterId === 4 ? D.getEnding(app.endingTab) : null;
    const target = ending ? ending.target : ch.target;
    const failuresNow = Save.d.failures[app.chapterId] || 0;
    const bad = D.FIELDS.filter(function (f) { return res.final[f] !== target[f]; });
    const mine = D.FIELDS.map(function (f) { return chipHTML(f, res.final[f], bad.indexOf(f) >= 0 ? 'bad' : 'ok'); }).join('');
    const tgt = D.FIELDS.map(function (f) { return chipHTML(f, target[f], bad.indexOf(f) >= 0 ? 'bad' : 'ok'); }).join('');
    const logHTML = res.steps.map(function (st, i) {
      const r = D.RESIDENTS[st.resident];
      let change;
      if (!st.changed.length) {
        change = '해당하는 단어가 없어 그대로 전달!';
      } else {
        change = st.changed.map(function (f) {
          const fmt = function (v) { return f === 'count' ? D.countLabel(v) : v; };
          return `${D.FIELD_LABELS[f]} <span class="log-from">${esc(fmt(st.before[f]))}</span> → <b>${esc(fmt(st.after[f]))}</b>`;
        }).join(' ');
      }
      return `<li class="log-item ${st.changed.length ? '' : 'nochange'}">
        <span class="log-portrait" style="background:${r.soft}">${Art.portrait(st.resident)}</span>
        <span class="log-name">${i + 1}. ${esc(r.name)}</span>
        <span class="log-change">${change}</span>
      </li>`;
    }).join('');
    const hintMsg = failuresNow >= 2
      ? `💡 <b>힌트가 열렸어요!</b> ‘다시 고치기’를 누르면 주민의 정확한 자리를 알려 드려요.`
      : failuresNow === 1
        ? `💡 한 번 더 실패하면 <b>힌트</b>가 열려요! (지금 ${failuresNow}번 실패)`
        : `💡 두 번 실패하면 <b>힌트</b>가 열려요!`;

    $('#result-inner').innerHTML = `
      <div class="fail-wrap">
        <div class="fail-head"><span class="fail-emoji">😵</span><span>아차! 소문이 조금 달라졌어</span></div>
        <div class="compare-box">
          <div class="compare-label"><b>내가 퍼뜨린 소문</b><span>시도 ${failuresNow}회째</span></div>
          <div class="rumor-row">${mine}</div>
        </div>
        <div class="compare-arrow">목표와 비교</div>
        <div class="compare-box">
          <div class="compare-label"><b>${ending ? '「' + esc(ending.tab) + '」 목표 소문' : '목표 소문'}</b><span>틀린 칸 ${bad.length}개</span></div>
          <div class="rumor-row">${tgt}</div>
        </div>
        <div class="step-log">
          <div class="sec-head"><span class="sec-title">🔍 주민들이 바꾼 것</span></div>
          <ol class="step-log-list">${logHTML || '<li class="log-item nochange"><span class="log-change">아무도 거치지 않았어요!</span></li>'}</ol>
        </div>
        <div class="fail-note">${hintMsg}</div>
        <div class="result-actions">
          <button class="big-btn coral" id="btn-fix">다시 고치기 ✏️</button>
          <div class="row">
            <button class="ghost-btn" id="btn-clear-placement">처음부터 놓기</button>
            <button class="ghost-btn" id="btn-fail-title">🏠 처음으로</button>
          </div>
        </div>
      </div>`;

    const overlay = $('#overlay-result');
    overlay.classList.add('active');
    overlay.scrollTop = 0;
    Sound.bgmVolume(0.2);
    Sound.sfx.fail();
    vibrate([30, 60, 30]);

    $('#btn-fix').addEventListener('click', function () {
      Sound.sfx.tap();
      closeResult();
      renderPlay();
      toast('배치는 그대로! 주민이나 카드를 고쳐 보세요.');
    });
    $('#btn-clear-placement').addEventListener('click', function () {
      Sound.sfx.tap();
      app.placement = new Array(ch.slots).fill(null);
      closeResult();
      renderPlay();
    });
    $('#btn-fail-title').addEventListener('click', function () {
      Sound.sfx.tap();
      closeResult();
      if (app.chapterId === 4) app.scenePhase = 'intro';
      goTitle();
    });
  }

  function closeResult() {
    $('#overlay-result').classList.remove('active');
    Sound.bgmVolume(1);
  }

  /* ------------------------- 모달 내용 ------------------------- */
  function renderChapterList() {
    const s = Save.d;
    const partBg = { 1: '#B9E0D2', 2: '#F6D57A', 3: '#D6B38C', 4: '#F2B5B0' };
    $('#chapter-list').innerHTML = D.CHAPTERS.map(function (ch) {
      const unlocked = ch.id <= s.unlocked;
      const stars = s.stars[ch.id] || 0;
      const cleared = stars > 0;
      let sub = COPY.chapters[ch.id].blurb;
      if (ch.id === 4) sub = '엔딩 ' + D.ENDINGS.filter(function (e) { return s.endings[e.id]; }).length + '/3 수집 · ' + sub;
      let starStr = '';
      for (let i = 1; i <= 3; i++) starStr += `<span class="${i <= stars ? 'on' : ''}">★</span>`;
      return `<button class="chapter-item ${unlocked ? '' : 'locked'}" data-chapter="${ch.id}" ${unlocked ? '' : 'disabled'}>
        <span class="ci-num" style="--ci-bg:${partBg[ch.id]}">${esc(ch.part)}</span>
        <span class="ci-main">
          <span class="ci-title">${esc(ch.badge)} · ${esc(ch.title)}</span>
          <span class="ci-sub">${esc(sub)}</span>
        </span>
        <span class="ci-side">
          <span class="ci-stars">${unlocked ? starStr : ''}</span>
          <span class="ci-state">${unlocked ? (cleared ? '다시 보기 ▶' : '도전 ▶') : '🔒 잠김'}</span>
        </span>
      </button>`;
    }).join('');
  }

  function renderCodex() {
    const s = Save.d;
    const collected = D.ENDINGS.filter(function (e) { return s.endings[e.id]; }).length;
    $('#codex-count').textContent = collected + '/3';
    $('#codex-list').innerHTML = D.ENDINGS.map(function (e) {
      const got = !!s.endings[e.id];
      return `<div class="codex-card ${got ? '' : 'locked'}">
        <div class="codex-thumb">${got ? Art.village(e.scene, { mode: 'wide' }) : '<span class="codex-q">?</span>'}</div>
        <div class="codex-info">
          <h3>${got ? '🏅 ' + esc(e.name) + ' 엔딩 <span class="codex-check">✓</span>' : '??? 엔딩'}</h3>
          ${got
            ? `<p>${esc(e.text)}</p><div class="codex-target">목표 소문: ${esc(D.rumorToString(e.target))}</div>`
            : `<p class="codex-empty">아직 보지 못한 엔딩이에요.<br>4장 ‘마지막 호외’에서 만날 수 있어요.</p>`}
        </div>
      </div>`;
    }).join('');
  }

  function renderRules() {
    const intro = `<div class="rule-intro">
      <b>소문은 네 칸</b>(누가 · 무엇 · 개수 · 행동)으로 되어 있어요.<br>
      주민은 <b>정해진 한 칸만</b> 바꾸고, 해당하는 단어가 없으면 <b>그대로 전달</b>해요.<br>
      놓은 <b>순서대로</b> 적용되고, 같은 주민은 <b>한 번만</b> 놓을 수 있어요.
      <div class="rule-example">"덕수 · 김 · 1개 · 샀다" <span class="arrow">→ 만수 →</span> "시장 · 김 · 1개 · 샀다" <span class="arrow">→ 콩이 →</span> "시장 · 금 · 1개 · 샀다"</div>
    </div>`;
    const rows = D.RESIDENT_IDS.map(function (id) {
      const r = D.RESIDENTS[id];
      return `<div class="rule-row">
        <span class="rule-portrait" style="background:${r.soft}">${Art.portrait(id)}</span>
        <span class="rule-info">
          <span class="rule-line1"><span class="rule-name" style="color:${r.deep}">${esc(r.name)}</span><span class="rule-role">${esc(r.role)}</span></span>
          <div class="rule-trait">${esc(r.trait)}</div>
          <div class="rule-text">${esc(r.badgeIcon)} ${esc(r.ruleShort)}</div>
        </span>
      </div>`;
    }).join('');
    $('#rules-list').innerHTML = intro + rows;
  }

  /* ------------------------- 이벤트 바인딩 ------------------------- */
  function bindEvents() {
    document.addEventListener('pointerdown', function () { Sound.unlock(); }, { once: true });

    // 제목
    $('#btn-start').addEventListener('click', onStart);
    $('#btn-chapters').addEventListener('click', function () { Sound.unlock(); Sound.sfx.tap(); renderChapterList(); openModal('modal-chapters'); });
    $('#btn-codex').addEventListener('click', function () { Sound.unlock(); Sound.sfx.tap(); renderCodex(); openModal('modal-codex'); });

    // 음소거 토글
    $$('.mute-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        const next = !Sound.isMuted();
        Sound.unlock();
        Sound.setMuted(next);
        Save.d.muted = next;
        Save.save();
        updateMuteButtons();
        if (!next) Sound.sfx.tap();
      });
    });

    // 이야기
    $('#btn-story-next').addEventListener('click', onStoryNext);
    $('#btn-story-back').addEventListener('click', onStoryBack);

    // 플레이 상단
    $('#btn-play-home').addEventListener('click', function () { Sound.unlock(); Sound.sfx.tap(); renderChapterList(); openModal('modal-chapters'); });
    $('#btn-rules').addEventListener('click', function () { Sound.unlock(); Sound.sfx.tap(); renderRules(); openModal('modal-rules'); });
    $('#btn-propagate').addEventListener('click', onPropagate);
    $('#btn-skip').addEventListener('click', skipPropagation);

    // 모달 닫기
    document.addEventListener('click', function (e) {
      const closer = e.target.closest('[data-close]');
      if (closer) { Sound.sfx.tap(); closeModal(closer.getAttribute('data-close')); return; }
    });

    // 위임 클릭 (카드 옵션 · 주민 · 슬롯 · 엔딩 탭 · 힌트 · 챕터)
    document.addEventListener('click', function (e) {
      const opt = e.target.closest('.opt');
      if (opt && !opt.classList.contains('locked')) {
        selectCardOption(opt.getAttribute('data-field'), opt.getAttribute('data-val'));
        return;
      }
      const tab = e.target.closest('.ending-tab');
      if (tab) { selectEndingTab(tab.getAttribute('data-ending')); return; }
      const res = e.target.closest('.res-card');
      if (res) { tapResident(res.getAttribute('data-resident')); return; }
      const slot = e.target.closest('.slot');
      if (slot) { tapSlot(Number(slot.getAttribute('data-slot'))); return; }
      const hintBtn = e.target.closest('[data-action="hint"]');
      if (hintBtn) { revealHint(); return; }
      const chItem = e.target.closest('.chapter-item');
      if (chItem && !chItem.classList.contains('locked')) {
        const id = Number(chItem.getAttribute('data-chapter'));
        Sound.unlock(); Sound.sfx.page();
        closeAllModals();
        const inPlay = app.screen === 'play';
        if (app.screen === 'title') {
          enterChapter(id);
        } else {
          enterChapter(id);
        }
        return;
      }
    });

    // 기록 지우기 (두 번 탭 확인)
    $('#btn-reset-save').addEventListener('click', function () {
      const btn = this;
      Sound.sfx.tap();
      if (!app.resetArmed) {
        app.resetArmed = true;
        btn.textContent = '정말 지울까요? 한 번 더 탭!';
        clearTimeout(app.resetTimer);
        app.resetTimer = setTimeout(function () { app.resetArmed = false; btn.textContent = '저장 기록 지우기'; }, 3200);
      } else {
        app.resetArmed = false;
        clearTimeout(app.resetTimer);
        Save.reset();
        btn.textContent = '저장 기록 지우기';
        closeAllModals();
        goTitle();
        toast('저장 기록을 지웠어요. 처음부터 다시 시작해요!');
      }
    });

    // 백그라운드 전환 시 오디오 정지
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) Sound.suspend();
      else Sound.resume();
    });

    // ESC로 모달 닫기
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllModals();
    });
  }

  /* =====================================================================
     5. 시작
     ===================================================================== */
  function init() {
    Save.load();
    Sound.setMuted(Save.d.muted);
    bindEvents();
    updateMuteButtons();
    renderTitle();
    showScreen('title');
    // 첫 터치 전에도 제목 화면에 마을이 보이도록
    Sound.setBgm('title');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
