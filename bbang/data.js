/* =====================================================================
   소문 마을 · data.js
   카드 · 주민 규칙 · 챕터 · 대사 · 규칙 엔진
   (브라우저에서는 window.RumorData, Node에서는 module.exports)
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RumorData = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '1.0.0';
  const STORAGE_KEY = 'rumor-village-save-v1';

  /* ---------- 기본 어휘 ---------- */
  const FIELDS = ['who', 'what', 'count', 'action'];
  const FIELD_LABELS = { who: '누가', what: '무엇', count: '개수', action: '행동' };

  /* ---------- 주민 5명 ---------- */
  const RESIDENT_IDS = ['yeongja', 'kongi', 'mansu', 'nabi', 'deoksu'];

  const RESIDENTS = {
    yeongja: {
      id: 'yeongja',
      name: '영자',
      role: '빵집',
      trait: '먹는 얘기만 나오면 과장',
      ruleShort: '무엇이 빵·김이면 개수 ×10 (최대 100)',
      ruleLines: ['빵·김이면', '개수 ×10'],
      badgeIcon: '🥖',
      color: '#E8875C',
      soft: '#FCE1CF',
      deep: '#8A4426',
      babble: '냠냠! 빵이다, 냠냠!',
      voice: 'yeongja'
    },
    kongi: {
      id: 'kongi',
      name: '콩이',
      role: '꼬마',
      trait: '잘못 알아들음',
      ruleShort: '김↔금, 방↔빵, 고양이↔호랑이',
      ruleLines: ['김↔금', '방↔빵', '고양이↔호랑이'],
      badgeIcon: '👂',
      color: '#E5A93B',
      soft: '#FBEBC4',
      deep: '#7A530F',
      babble: '어? 김? 금? 뭐였지?',
      voice: 'kongi'
    },
    mansu: {
      id: 'mansu',
      name: '만수',
      role: '경비원',
      trait: '모든 게 시장 탓',
      ruleShort: '누가 → 시장',
      ruleLines: ['누가 → 시장'],
      badgeIcon: '🚨',
      color: '#5D7BBC',
      soft: '#DCE5F7',
      deep: '#2C3D68',
      babble: '어허! 다 시장님 탓이야!',
      voice: 'mansu'
    },
    nabi: {
      id: 'nabi',
      name: '나비',
      role: '시인',
      trait: '뭐든 아름답게',
      ruleShort: '샀다→선물했다, 숨겼다→간직했다',
      ruleLines: ['샀다→선물했다', '숨겼다→간직했다'],
      badgeIcon: '🪶',
      color: '#DB8299',
      soft: '#F8DCE4',
      deep: '#7E3B4F',
      babble: '아아, 아름답구나~',
      voice: 'nabi'
    },
    deoksu: {
      id: 'deoksu',
      name: '덕수',
      role: '할아버지',
      trait: '뭐든 옛날 얘기로',
      ruleShort: '샀다→물려받았다, 숨겼다→묻었다',
      ruleLines: ['샀다→물려받았다', '숨겼다→묻었다'],
      badgeIcon: '👓',
      color: '#7FA26C',
      soft: '#DFECD2',
      deep: '#3F5A32',
      babble: '옛날엔 말이야… 다 그랬지…',
      voice: 'deoksu'
    }
  };

  /* ---------- 이야기 속 어른들 ---------- */
  const CHARACTERS = {
    editor: {
      id: 'editor',
      name: '편집장',
      role: '잠잠일보 편집장',
      color: '#5A6A8C',
      soft: '#DCE2EF',
      deep: '#2E3850'
    },
    mayor: {
      id: 'mayor',
      name: '시장 오만복',
      role: '잠잠리 시장',
      color: '#C59A2B',
      soft: '#F6EBC6',
      deep: '#6E5310'
    }
  };

  /* ---------- 프롤로그 ---------- */
  const PROLOGUE = {
    pages: [
      {
        art: 'editor',
        speaker: '편집장',
        quote: '진실은 월세를 안 내 줘.',
        narration: null
      },
      {
        art: 'runaway',
        speaker: null,
        quote: null,
        narration: '편집장은 이 말을 남기고 야반도주합니다. 남은 건 밀린 월세와 신문사 도장뿐입니다.'
      }
    ]
  };

  /* ---------- 챕터 ---------- */
  const CHAPTERS = [
    {
      id: 1,
      badge: '1장 (기)',
      part: '기',
      title: '기적의 빵집',
      short: '기적의 빵집',
      intro: {
        speaker: '영자',
        speakerKind: 'resident',
        illustration: 'yeongja',
        narration: '영자의 빵집은 손님이 사흘째 0명입니다.',
        quote: '공짜 빵 소문 좀 내 줘. 진짜 줄 생각은 없고.'
      },
      card: {
        who: ['영자'],
        what: ['방'],
        count: [1],
        action: ['샀다']
      },
      slots: 3,
      slotGuide: '주민 3명까지 놓을 수 있어요',
      target: { who: '영자', what: '빵', count: 10, action: '선물했다' },
      guideAnswer: ['kongi', 'yeongja', 'nabi'],
      success: '줄이 100m 생깁니다. 영자는 "선착순 마감"을 붙이고 옆의 식은 빵을 두 배 값에 팝니다.',
      scene: 'bakery',
      successScene: 'bakery-queue',
      failScene: 'bakery-empty'
    },
    {
      id: 2,
      badge: '2장 (승)',
      part: '승',
      title: '황금 시장님',
      short: '황금 시장님',
      intro: {
        speaker: '시장 오만복',
        speakerKind: 'mayor',
        illustration: 'mayor',
        narration: '지지율 3%인 시장 오만복이 월세를 대신 내 주겠다고 합니다.',
        quote: '내가 통 큰 사람이라고 써. 돈은 안 쓰고.'
      },
      card: {
        who: ['영자', '덕수'],
        what: ['김'],
        count: [10],
        action: ['샀다']
      },
      slots: 4,
      slotGuide: '주민 4명까지 놓을 수 있어요',
      target: { who: '시장', what: '금', count: 100, action: '선물했다' },
      guideAnswer: ['yeongja', 'kongi', 'mansu', 'nabi'],
      success: '지지율이 97%가 됩니다. 주민들은 금을 받으려고 직장을 그만둡니다.',
      scene: 'gold',
      successScene: 'gold-97',
      failScene: 'gold-3'
    },
    {
      id: 3,
      badge: '3장 (전)',
      part: '전',
      title: '잠잠리 대발굴',
      short: '잠잠리 대발굴',
      intro: {
        speaker: null,
        speakerKind: null,
        illustration: 'dig',
        narration: '금이 안 오자 "시장이 땅에 숨겼다"는 말이 돕니다. 주민들이 학교, 도로, 조상 묘까지 파헤칩니다. 마을회관이 꺼지고, 시장은 "네가 수습해. 아니면 네 짓이라고 할 거야"라고 합니다.',
        quote: null
      },
      card: {
        who: ['덕수'],
        what: ['금'],
        count: [10],
        action: ['숨겼다']
      },
      slots: 4,
      slotGuide: '주민 4명까지 놓을 수 있어요',
      target: { who: '시장', what: '김', count: 100, action: '간직했다' },
      guideAnswer: ['kongi', 'yeongja', 'mansu', 'nabi'],
      success: '삽질이 멈춥니다. 그런데 콩이가 시장 냉장고의 김 상자에서 진짜 금 하나를 발견합니다. 마을 예산을 녹인 금입니다.',
      scene: 'dig',
      successScene: 'dig-gold',
      failScene: 'dig'
    },
    {
      id: 4,
      badge: '4장 (결)',
      part: '결',
      title: '마지막 호외',
      short: '마지막 호외',
      intro: {
        speaker: null,
        speakerKind: null,
        illustration: 'press',
        narration: '시장은 영자에게 모든 죄를 씌우려 합니다. 마지막 1면에 무엇을 실을지 고릅니다.',
        quote: null
      },
      card: {
        who: ['덕수'],
        what: ['김', '방', '고양이'],
        count: [1, 100],
        action: ['샀다', '숨겼다']
      },
      slots: 4,
      slotGuide: '주민 4명까지 · 빈 칸은 건너뛰어 퍼져요',
      target: null,
      endings: ['truth', 'buy', 'big'],
      success: null,
      scene: 'press',
      successScene: 'press',
      failScene: 'press'
    }
  ];

  /* ---------- 4장 엔딩 3종 ---------- */
  const ENDINGS = [
    {
      id: 'truth',
      index: 1,
      tab: '진실',
      name: '진실',
      stamp: '진실 엔딩',
      target: { who: '시장', what: '금', count: 1, action: '숨겼다' },
      example: ['mansu', 'kongi'],
      exampleCard: { who: '덕수', what: '김', count: 1, action: '숨겼다' },
      text: '처음으로 진실을 썼지만 아무도 안 믿습니다. 구독자는 0명이 됩니다.',
      headline: '진실은 외면받았다',
      subhead: '구독자 0명 · 잠잠리 판 뒤집힌 호외',
      scene: 'end-truth',
      color: '#5D7BBC'
    },
    {
      id: 'buy',
      index: 2,
      tab: '매수',
      name: '매수',
      stamp: '매수 엔딩',
      target: { who: '시장', what: '빵', count: 10, action: '선물했다' },
      example: ['mansu', 'kongi', 'yeongja', 'nabi'],
      exampleCard: { who: '덕수', what: '방', count: 1, action: '샀다' },
      text: '시장이 재선합니다. 당신은 홍보실장이 되고 영자는 빵값을 올립니다.',
      headline: '시장, 압도적 재선!',
      subhead: '홍보실장 된 기자 · 빵값은 두 배',
      scene: 'end-buy',
      color: '#E5A93B'
    },
    {
      id: 'big',
      index: 3,
      tab: '대형 거짓말',
      name: '대형 거짓말',
      stamp: '대형 거짓말 엔딩',
      target: { who: '시장', what: '호랑이', count: 100, action: '물려받았다' },
      example: ['mansu', 'kongi', 'deoksu'],
      exampleCard: { who: '덕수', what: '고양이', count: 100, action: '샀다' },
      text: '시장이 도망갑니다. 주민들은 새 시장으로 고양이를 뽑고, 살림이 나아집니다.',
      headline: '잠잠리 새 시장, 고양이 당선',
      subhead: '전 시장 야반도주 · 살림은 나아져',
      scene: 'end-big',
      color: '#DB8299'
    }
  ];

  const EPILOGUE = {
    lead: '어느 엔딩이든 다음 날 편지가 옵니다.',
    quote: '옆 마을인데요, 소문 하나만 부탁합니다.',
    sender: '옆 마을에서'
  };

  /* ---------- 규칙 엔진 ---------- */
  const KONGI_SWAP = {
    '김': '금',
    '금': '김',
    '방': '빵',
    '빵': '방',
    '고양이': '호랑이',
    '호랑이': '고양이'
  };

  function cloneRumor(s) {
    return { who: s.who, what: s.what, count: s.count, action: s.action };
  }

  /**
   * 주민 한 명의 규칙을 소문에 적용한다.
   * @returns {{state: object, changed: string[]}} changed: 바뀐 칸 이름 배열
   */
  function applyRule(state, residentId) {
    const s = cloneRumor(state);
    const changed = [];

    switch (residentId) {
      case 'yeongja': {
        if (s.what === '빵' || s.what === '김') {
          const before = s.count;
          const next = Math.min(before * 10, 100);
          if (next !== before) {
            s.count = next;
            changed.push('count');
          }
        }
        break;
      }
      case 'kongi': {
        if (Object.prototype.hasOwnProperty.call(KONGI_SWAP, s.what)) {
          const next = KONGI_SWAP[s.what];
          if (next !== s.what) {
            s.what = next;
            changed.push('what');
          }
        }
        break;
      }
      case 'mansu': {
        if (s.who !== '시장') {
          s.who = '시장';
          changed.push('who');
        }
        break;
      }
      case 'nabi': {
        if (s.action === '샀다') {
          s.action = '선물했다';
          changed.push('action');
        } else if (s.action === '숨겼다') {
          s.action = '간직했다';
          changed.push('action');
        }
        break;
      }
      case 'deoksu': {
        if (s.action === '샀다') {
          s.action = '물려받았다';
          changed.push('action');
        } else if (s.action === '숨겼다') {
          s.action = '묻었다';
          changed.push('action');
        }
        break;
      }
      default:
        break;
    }

    return { state: s, changed: changed };
  }

  /**
   * 배치한 순서대로 주민들을 거치며 소문을 전파한다.
   * @param {object} start 시작 소문
   * @param {string[]} sequence 주민 id 배열
   */
  function propagate(start, sequence) {
    let cur = cloneRumor(start);
    const steps = [];
    for (let i = 0; i < sequence.length; i++) {
      const id = sequence[i];
      const res = applyRule(cur, id);
      steps.push({
        index: i,
        resident: id,
        before: cur,
        after: res.state,
        changed: res.changed
      });
      cur = res.state;
    }
    return { final: cur, steps: steps };
  }

  function rumorEquals(a, b) {
    return !!a && !!b &&
      a.who === b.who &&
      a.what === b.what &&
      a.count === b.count &&
      a.action === b.action;
  }

  function diffFields(a, b) {
    return FIELDS.filter(function (f) { return a[f] !== b[f]; });
  }

  /** '영자 · 빵 · 10 · 선물했다' (기획서 표기) */
  function rumorToString(s) {
    return s.who + ' · ' + s.what + ' · ' + s.count + ' · ' + s.action;
  }

  /** '1개', '10개', '100개' */
  function countLabel(n) {
    return n + '개';
  }

  function startRumorOf(chapter) {
    return {
      who: chapter.card.who[0],
      what: chapter.card.what[0],
      count: chapter.card.count[0],
      action: chapter.card.action[0]
    };
  }

  function getChapter(id) {
    for (let i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].id === id) return CHAPTERS[i];
    return null;
  }

  function getEnding(id) {
    for (let i = 0; i < ENDINGS.length; i++) if (ENDINGS[i].id === id) return ENDINGS[i];
    return null;
  }

  /** 주어진 챕터·엔딩(없으면 일반 목표)의 목표 소문 */
  function targetOf(chapter, endingId) {
    if (endingId) {
      const e = getEnding(endingId);
      if (e) return e.target;
    }
    return chapter.target;
  }

  /**
   * 슬롯 배치(빈 칸 포함, 같은 주민은 한 번만) 전부를 탐색해 목표에 닿는 배치를 찾는다.
   * 각 배치는 길이 chapter.slots 의 배열이며, 값은 주민 id 또는 null.
   * startRumor 를 주면 그 시작 소문(선택한 카드)으로 계산한다.
   */
  function solveSlots(chapter, endingId, startRumor) {
    const target = targetOf(chapter, endingId || null);
    const start = startRumor ? cloneRumor(startRumor) : startRumorOf(chapter);
    const slots = chapter.slots;
    const out = [];
    if (!target) return out;

    const cur = new Array(slots).fill(null);
    const used = {};

    function rec(i) {
      if (i === slots) {
        const seq = [];
        for (let k = 0; k < slots; k++) if (cur[k]) seq.push(cur[k]);
        if (!seq.length) return;
        const fin = propagate(start, seq).final;
        if (rumorEquals(fin, target)) out.push(cur.slice());
        return;
      }
      // 빈 칸
      cur[i] = null;
      rec(i + 1);
      for (let r = 0; r < RESIDENT_IDS.length; r++) {
        const id = RESIDENT_IDS[r];
        if (used[id]) continue;
        used[id] = true;
        cur[i] = id;
        rec(i + 1);
        used[id] = false;
        cur[i] = null;
      }
    }
    rec(0);
    return out;
  }

  /**
   * 힌트용: 현재 플레이어의 배치와 가장 많이 맞는 정답 배치 하나를 고른다.
   * (같은 점수면 기획서 정답 예시 순서를 우선)
   */
  function bestSolution(chapter, endingId, startRumor, placement, guideAnswer) {
    const sols = solveSlots(chapter, endingId || null, startRumor);
    if (!sols.length) return null;
    let best = null;
    let bestScore = -Infinity;
    for (let k = 0; k < sols.length; k++) {
      const sol = sols[k];
      let score = 0;
      for (let i = 0; i < chapter.slots; i++) {
        const p = (placement && placement[i]) || null;
        const s = sol[i] || null;
        if (p && p === s) score += 4;
        else if (!p && !s) score += 1;
        else if (p && !s) score -= 1;
      }
      if (guideAnswer) {
        let same = true;
        for (let i = 0; i < chapter.slots; i++) {
          if ((sol[i] || null) !== (guideAnswer[i] || null)) { same = false; break; }
        }
        if (same) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = sol;
      }
    }
    return best;
  }

  /** 4장: 최종 소문이 어느 엔딩 목표와 같은지 (없으면 null) */
  function matchEnding(finalRumor) {
    for (let i = 0; i < ENDINGS.length; i++) {
      if (rumorEquals(finalRumor, ENDINGS[i].target)) return ENDINGS[i];
    }
    return null;
  }

  /** 시도 횟수(1부터)에 따른 별 개수: 첫 시도 3, 2~3회 2, 그 이상 1 */
  function starsForAttempt(attemptNumber) {
    if (attemptNumber <= 1) return 3;
    if (attemptNumber <= 3) return 2;
    return 1;
  }

  return {
    VERSION: VERSION,
    STORAGE_KEY: STORAGE_KEY,
    FIELDS: FIELDS,
    FIELD_LABELS: FIELD_LABELS,
    RESIDENT_IDS: RESIDENT_IDS,
    RESIDENTS: RESIDENTS,
    CHARACTERS: CHARACTERS,
    PROLOGUE: PROLOGUE,
    CHAPTERS: CHAPTERS,
    ENDINGS: ENDINGS,
    EPILOGUE: EPILOGUE,
    applyRule: applyRule,
    propagate: propagate,
    cloneRumor: cloneRumor,
    rumorEquals: rumorEquals,
    diffFields: diffFields,
    rumorToString: rumorToString,
    countLabel: countLabel,
    startRumorOf: startRumorOf,
    getChapter: getChapter,
    getEnding: getEnding,
    targetOf: targetOf,
    solveSlots: solveSlots,
    bestSolution: bestSolution,
    matchEnding: matchEnding,
    starsForAttempt: starsForAttempt
  };
});
