/**
 * ============================================================================
 * LEARNISH • SOPHISTICATED PLAYFUL SYSTEM
 * Mimari: Maarif (MEB) Modülü | Gramer | Mentor | YDS & YÖKDİL Akademik | The Oxford 5000
 * Tasarım: Sophisticated Playful (DESIGN.md Design System)
 * Web Speech API, Web Audio API Synthesizer, PWA, Cloze Test & Flashcards
 * ============================================================================
 */

(function () {
  'use strict';

  // Fallback tema metaverisi (words-data.js yeniden üretildiğinde THEMES_DATA eksik kalırsa devreye girer)
  const THEMES_DATA = (typeof window !== 'undefined' && window.THEMES_DATA) ? window.THEMES_DATA : {
    "1": { num: 1, code: "THEME 1", title: "SCHOOL LIFE", titleTr: "Okul Yaşamı", full: "THEME 1: SCHOOL LIFE" },
    "2": { num: 2, code: "THEME 2", title: "CLASSROOM LIFE", titleTr: "Sınıf Yaşamı", full: "THEME 2: CLASSROOM LIFE" },
    "3": { num: 3, code: "THEME 3", title: "PERSONAL LIFE", titleTr: "Kişisel Yaşam", full: "THEME 3: PERSONAL LIFE" },
    "4": { num: 4, code: "THEME 4", title: "FAMILY LIFE", titleTr: "Aile Yaşamı", full: "THEME 4: FAMILY LIFE" },
    "5": { num: 5, code: "THEME 5", title: "LIFE IN THE NEIGHBOURHOOD AND CITY", titleTr: "Mahalle ve Şehirde Yaşam", full: "THEME 5: LIFE IN THE NEIGHBOURHOOD AND CITY" },
    "6": { num: 6, code: "THEME 6", title: "LIFE IN THE WORLD", titleTr: "Dünyada Yaşam — Beslenme & Kültür", full: "THEME 6: LIFE IN THE WORLD" },
    "7": { num: 7, code: "THEME 7", title: "LIFE IN NATURE", titleTr: "Doğada Yaşam — Hayvanlar, Bitkiler & Çevre", full: "THEME 7: LIFE IN NATURE" },
    "8": { num: 8, code: "THEME 8", title: "LIFE IN THE UNIVERSE AND FUTURE", titleTr: "Evrende ve Gelecekte Yaşam & İleri Kavramlar", full: "THEME 8: LIFE IN THE UNIVERSE AND FUTURE" },
    "9": { num: 9, code: "KÜTÜPHANE", title: "KELİME KÜTÜPHANESİ", titleTr: "Kelime Kütüphanesi (A1–C1)", full: "KELİME KÜTÜPHANESİ (A1-C1)" },
    "10": { num: 10, code: "YDS/YÖKDİL", title: "YDS & YÖKDİL AKADEMİK", titleTr: "YDS & YÖKDİL Akademik Sınav Hazırlık (2020–2026)", full: "YDS & YÖKDİL AKADEMİK (B2-C1)" }
  };

  // Minimalist Monochrome Vector Iconography System (Sophisticated Playful)
  const UI_ICONS = {
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.1 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="3"/><line x1="9" y1="4" x2="9" y2="20"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    cards: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M7 15h10"/><path d="M7 9h6"/>',
    quiz: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    play: '<polygon points="7 4 20 12 7 20 7 4" fill="currentColor"/>',
    school: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/>',
    bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-5.04z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-5.04z"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    alert: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    cross: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    starOutline: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    starFilled: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    refresh: '<path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.76.76 1.23 1.52 1.41 2.5"/>',
    bug: '<rect x="8" y="9" width="8" height="10" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m10 4 1 2"/><path d="m14 4-1 2"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    circleDot: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    chevronDown: '<polyline points="6 9 12 15 18 9"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
    shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
    notebook: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v15H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M8 7h8"/><path d="M8 11h5"/>'
  };

  function renderIcon(name, size = 18, className = '', strokeWidth = 2.2) {
    const path = UI_ICONS[name] || UI_ICONS.sparkles;
    const cls = className ? `ui-icon ${className}` : 'ui-icon';
    const isFilled = name === 'starFilled';
    const fillAttr = isFilled ? 'currentColor' : 'none';
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fillAttr}" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-icon="${name}">${path}</svg>`;
  }

  // ==========================================================================
  // YDS AKADEMİK EŞ ANLAM VE PREPOSITION SÖZLÜĞÜ (High-Yield Collocations)
  // ==========================================================================
  const YDS_SYNONYM_MAP = {
    'abandon': 'relinquish, forsake, give up',
    'abolish': 'eliminate, eradicate, annul',
    'abundant': 'plentiful, ample, copious',
    'accelerate': 'expedite, speed up, hasten',
    'accommodate': 'lodge, adapt, adjust',
    'accumulate': 'amass, hoard, gather',
    'accurate': 'precise, exact, correct',
    'achieve': 'accomplish, attain, realize',
    'acknowledge': 'admit, recognize, concede',
    'acquire': 'obtain, gain, procure',
    'adapt': 'adjust, accommodate, modify',
    'adequate': 'sufficient, ample, enough',
    'adhere': 'stick, comply, cling',
    'adjacent': 'neighboring, adjoining, proximate',
    'adjust': 'modify, alter, adapt',
    'administer': 'manage, govern, supervise',
    'advocate': 'champion, support, defend',
    'alleviate': 'mitigate, relieve, ease',
    'allocate': 'assign, distribute, allot',
    'alter': 'change, modify, transform',
    'ambiguity': 'vagueness, obscurity, uncertainty',
    'anticipate': 'expect, predict, foresee',
    'apparent': 'obvious, evident, manifest',
    'appreciate': 'value, esteem, acknowledge',
    'approach': 'method, strategy, tactic',
    'appropriate': 'suitable, proper, fitting',
    'approximate': 'estimated, rough, near',
    'arbitrary': 'random, capricious, whimsical',
    'aspect': 'facet, feature, side',
    'assemble': 'gather, collect, congregate',
    'assess': 'evaluate, judge, appraise',
    'assign': 'allocate, allot, appoint',
    'assume': 'presume, suppose, postulate',
    'attain': 'achieve, accomplish, gain',
    'attribute': 'ascribe, assign, credit',
    'authority': 'power, command, jurisdiction',
    'available': 'accessible, obtainable, handy',
    'benefit': 'advantage, profit, gain',
    'brief': 'short, concise, succinct',
    'capable': 'competent, able, proficient',
    'capacity': 'volume, ability, potential',
    'cease': 'stop, terminate, halt',
    'channel': 'direct, guide, funnel',
    'clarify': 'elucidate, explain, illuminate',
    'collapse': 'cave in, fall down, disintegrate',
    'commence': 'begin, start, initiate',
    'compensate': 'recompense, reimburse, make up',
    'compile': 'assemble, gather, collect',
    'comprehensive': 'exhaustive, complete, extensive',
    'comprise': 'consist of, include, encompass',
    'conceive': 'envisage, imagine, formulate',
    'conclude': 'deduce, infer, terminate',
    'conduct': 'carry out, execute, perform',
    'confirm': 'verify, corroborate, substantiate',
    'conform': 'comply, obey, adhere',
    'consent': 'agree, approve, acquiesce',
    'consequent': 'resulting, following, subsequent',
    'considerable': 'substantial, significant, sizeable',
    'consist': 'comprise, contain, include',
    'constant': 'continual, persistent, ceaseless',
    'constitute': 'make up, form, compose',
    'constrain': 'restrict, curb, limit',
    'construct': 'build, assemble, erect',
    'consult': 'confer, advise, discuss',
    'consume': 'ingest, deplete, expend',
    'contradict': 'refute, dispute, oppose',
    'contrary': 'opposite, conflicting, opposed',
    'contribute': 'give, donate, add',
    'controversy': 'dispute, argument, debate',
    'conventional': 'traditional, standard, customary',
    'convert': 'transform, change, turn',
    'convey': 'communicate, impart, transmit',
    'convince': 'persuade, assure, satisfy',
    'crucial': 'vital, critical, essential',
    'decline': 'decrease, diminish, refuse',
    'deduce': 'infer, conclude, derive',
    'demonstrate': 'exhibit, display, prove',
    'denote': 'indicate, signify, mean',
    'deny': 'reject, refute, disclaim',
    'depict': 'portray, describe, illustrate',
    'deprive': 'divest, strip, dispossess',
    'derive': 'originate, stem, obtain',
    'deteriorate': 'worsen, decline, degenerate',
    'deviate': 'diverge, depart, stray',
    'differentiate': 'distinguish, discern, discriminate',
    'diminish': 'decrease, lessen, shrink',
    'discrete': 'distinct, separate, individual',
    'discriminate': 'differentiate, distinguish, single out',
    'displace': 'dislodge, supplant, replace',
    'display': 'exhibit, show, expose',
    'dispose': 'incline, arrange, discard',
    'distinct': 'clear, discrete, noticeable',
    'distort': 'warp, twist, misrepresent',
    'distribute': 'allot, allocate, disperse',
    'diverse': 'varied, sundry, manifold',
    'dominate': 'govern, rule, control',
    'drastic': 'severe, radical, extreme',
    'eliminate': 'eradicate, exterminate, remove',
    'emerge': 'arise, surface, appear',
    'emphasize': 'stress, underline, highlight',
    'empirical': 'observational, experimental, factual',
    'enable': 'empower, facilitate, allow',
    'encounter': 'meet, confront, face',
    'enhance': 'improve, augment, boost',
    'enormous': 'immense, colossal, gigantic',
    'ensure': 'guarantee, secure, assure',
    'equivalent': 'equal, identical, comparable',
    'erode': 'wear away, corrode, deteriorate',
    'establish': 'found, institute, set up',
    'estimate': 'gauge, calculate, approximate',
    'evaluate': 'appraise, assess, judge',
    'evident': 'obvious, apparent, patent',
    'evolve': 'develop, progress, unfold',
    'exceed': 'surpass, outstrip, transcend',
    'exclude': 'bar, omit, preclude',
    'exhibit': 'display, show, demonstrate',
    'expand': 'enlarge, swell, broaden',
    'exploit': 'utilize, leverage, abuse',
    'expose': 'reveal, uncover, disclose',
    'extract': 'withdraw, pull out, deduce',
    'facilitate': 'ease, simplify, expedite',
    'fluctuate': 'vacillate, waver, oscillate',
    'fundamental': 'basic, primary, essential',
    'generate': 'produce, create, engender',
    'guarantee': 'assure, warrant, ensure',
    'highlight': 'accentuate, emphasize, spotlight',
    'hypothesis': 'theory, proposition, premise',
    'identify': 'recognize, distinguish, determine',
    'illustrate': 'exemplify, depict, demonstrate',
    'impact': 'effect, influence, collision',
    'implement': 'execute, enforce, realize',
    'implicate': 'incriminate, involve, entangle',
    'implicit': 'implied, tacit, unspoken',
    'imply': 'insinuate, suggest, hint',
    'impose': 'inflict, enforce, levy',
    'incentive': 'stimulus, inducement, motive',
    'incline': 'predispose, tend, slope',
    'indicate': 'signify, point out, show',
    'inevitable': 'unavoidable, inescapable, fated',
    'infer': 'deduce, gather, conclude',
    'inherent': 'intrinsic, innate, essential',
    'inhibit': 'impede, restrain, hinder',
    'initiate': 'commence, begin, launch',
    'innovate': 'originate, pioneer, introduce',
    'insight': 'intuition, discernment, understanding',
    'inspect': 'examine, scrutinize, audit',
    'instance': 'case, example, occurrence',
    'institute': 'establish, set up, initiate',
    'integral': 'essential, fundamental, indispensable',
    'integrate': 'incorporate, merge, blend',
    'integrity': 'honesty, probity, uprightness',
    'intensity': 'strength, severity, fervor',
    'interact': 'reciprocate, communicate, interface',
    'intermediate': 'middle, transitional, halfway',
    'interpret': 'explain, elucidate, translate',
    'intervene': 'intercede, mediate, intrude',
    'intrinsic': 'inherent, innate, essential',
    'invoke': 'call upon, summon, appeal to',
    'isolate': 'segregate, detach, insulate',
    'jeopardize': 'endanger, threaten, imperil',
    'justify': 'vindicate, substantiate, defend',
    'legislate': 'enact, ordain, codify',
    'maintain': 'sustain, preserve, uphold',
    'manifest': 'evident, apparent, display',
    'manipulate': 'maneuver, control, falsify',
    'mediate': 'arbitrate, reconcile, intercede',
    'migrate': 'relocate, wander, move',
    'minimize': 'curtail, downplay, lessen',
    'modify': 'alter, amend, adjust',
    'monitor': 'oversee, track, observe',
    'negate': 'nullify, invalidate, contradict',
    'neutral': 'impartial, unbiased, objective',
    'nevertheless': 'however, nonetheless, still',
    'notion': 'idea, concept, belief',
    'obvious': 'evident, patent, distinct',
    'occupy': 'inhabit, reside, possess',
    'occur': 'happen, transpire, take place',
    'offset': 'counterbalance, neutralize, compensate',
    'ongoing': 'continuous, progressive, in progress',
    'orient': 'align, direct, guide',
    'outcome': 'result, consequence, effect',
    'parallel': 'analogous, corresponding, matching',
    'perceive': 'discern, notice, comprehend',
    'persist': 'persevere, continue, endure',
    'perspective': 'viewpoint, outlook, angle',
    'phenomenon': 'occurrence, marvel, event',
    'plausible': 'credible, believable, reasonable',
    'potential': 'possible, latent, prospective',
    'practitioner': 'professional, clinician, specialist',
    'precede': 'forego, antecede, predate',
    'precise': 'exact, accurate, definite',
    'predict': 'forecast, foresee, foretell',
    'predominant': 'paramount, prevailing, dominant',
    'preliminary': 'initial, preparatory, introductory',
    'presume': 'assume, suppose, deduce',
    'primary': 'chief, main, essential',
    'prime': 'foremost, pristine, chief',
    'principal': 'main, chief, cardinal',
    'prior': 'previous, earlier, antecedent',
    'priority': 'precedence, urgency, preference',
    'proceed': 'continue, progress, advance',
    'prohibit': 'forbid, ban, disallow',
    'prominent': 'conspicuous, distinguished, eminent',
    'promote': 'encourage, foster, advance',
    'prospect': 'expectation, outlook, possibility',
    'radical': 'fundamental, extreme, thorough',
    'random': 'arbitrary, haphazard, chance',
    'range': 'span, spectrum, extent',
    'ratio': 'proportion, relationship, percentage',
    'rational': 'logical, sensible, reasonable',
    'react': 'respond, retaliate, behave',
    'recover': 'recuperate, regain, retrieve',
    'refine': 'polish, purify, improve',
    'regime': 'system, government, rule',
    'regulate': 'control, direct, adjust',
    'reinforce': 'strengthen, bolster, fortify',
    'reject': 'decline, refuse, spurn',
    'reluctant': 'unwilling, hesitant, disinclined',
    'rely': 'depend, count, trust',
    'require': 'demand, necessitate, need',
    'reside': 'dwell, live, inhabit',
    'resolve': 'settle, solve, determine',
    'resource': 'asset, reserve, supply',
    'respond': 'reply, answer, react',
    'restore': 'reinstate, repair, revive',
    'restrain': 'curb, suppress, check',
    'restrict': 'confine, limit, restrain',
    'retain': 'keep, maintain, preserve',
    'reveal': 'disclose, divulge, unveil',
    'revenue': 'income, earnings, yield',
    'reverse': 'invert, overturn, annul',
    'revise': 'alter, edit, rectify',
    'revolution': 'transformation, upheaval, revolt',
    'rigid': 'stiff, inflexible, unyielding',
    'role': 'function, capacity, part',
    'route': 'course, path, direction',
    'scarcely': 'barely, hardly, seldom',
    'scenario': 'situation, plot, outline',
    'schedule': 'timetable, plan, agenda',
    'scheme': 'system, blueprint, stratagem',
    'scope': 'extent, range, ambit',
    'section': 'segment, portion, part',
    'sector': 'division, area, branch',
    'secure': 'safe, protected, reliable',
    'seek': 'search for, pursue, hunt',
    'select': 'choose, pick, opt',
    'sequence': 'succession, order, series',
    'shift': 'change, move, transfer',
    'significant': 'meaningful, important, considerable',
    'simulate': 'imitate, replicate, model',
    'sole': 'single, solitary, exclusive',
    'somewhat': 'rather, slightly, moderately',
    'source': 'origin, wellspring, cause',
    'specific': 'particular, precise, explicit',
    'specify': 'state, designate, detail',
    'sphere': 'realm, globe, domain',
    'stable': 'steady, firm, secure',
    'status': 'prestige, standing, rank',
    'straightforward': 'uncomplicated, simple, direct',
    'strategy': 'plan, approach, scheme',
    'stress': 'accentuate, emphasize, strain',
    'structure': 'organization, architecture, form',
    'subsequent': 'following, consequent, succeeding',
    'subsidy': 'grant, endowment, aid',
    'substitute': 'replace, alternate, exchange',
    'successor': 'heir, inheritor, replacement',
    'sufficient': 'adequate, ample, enough',
    'sum': 'total, aggregate, amount',
    'summary': 'synopsis, abstract, overview',
    'supplement': 'augment, add to, complement',
    'survey': 'examine, poll, inspect',
    'survive': 'outlive, endure, persist',
    'suspend': 'defer, postpone, interrupt',
    'sustain': 'maintain, nourish, uphold',
    'symbol': 'emblem, token, sign',
    'target': 'objective, goal, mark',
    'task': 'assignment, job, chore',
    'team': 'squad, crew, group',
    'technical': 'scientific, specialized, skilled',
    'technique': 'method, procedure, style',
    'technology': 'engineering, machinery, know-how',
    'temporary': 'transitory, provisional, brief',
    'tense': 'tight, taut, nervous',
    'terminate': 'end, conclude, finish',
    'text': 'words, passage, transcript',
    'theme': 'topic, subject, motif',
    'theory': 'hypothesis, conjecture, concept',
    'thereby': 'thus, consequently, so',
    'thesis': 'dissertation, argument, premise',
    'topic': 'subject, theme, issue',
    'trace': 'track, find, outline',
    'tradition': 'custom, heritage, lore',
    'transfer': 'convey, relocate, shift',
    'transform': 'metamorphose, alter, convert',
    'transit': 'passage, transport, carriage',
    'transmit': 'broadcast, convey, send',
    'transport': 'convey, move, carry',
    'trigger': 'activate, provoke, spark',
    'ultimate': 'final, conclusive, supreme',
    'undergo': 'experience, endure, suffer',
    'underlie': 'support, ground, substantiate',
    'undertake': 'attempt, initiate, shoulder',
    'uniform': 'homogeneous, consistent, regular',
    'unify': 'consolidate, integrate, merge',
    'unique': 'singular, unparalleled, peerless',
    'utilize': 'employ, exploit, use',
    'valid': 'legitimate, sound, authentic',
    'vary': 'diverge, differ, fluctuate',
    'vehicle': 'medium, conduit, conveyance',
    'version': 'edition, rendition, variant',
    'via': 'through, by means of, through the medium of',
    'violate': 'infringe, contravene, breach',
    'virtual': 'near, practical, simulated',
    'visible': 'apparent, conspicuous, noticeable',
    'vision': 'foresight, perception, sight',
    'visual': 'optical, graphic, pictorial',
    'volume': 'quantity, mass, loudness',
    'voluntary': 'optional, unpaid, deliberate',
    'welfare': 'well-being, health, prosperity',
    'whereas': 'while, on the other hand, although',
    'whereby': 'by which, according to which',
    'widespread': 'pervasive, prevalent, extensive'
  };

  // Veri şema sürümü — artırıldığında localStorage'daki eski yapı güvenle taşınır.
  const SCHEMA_VERSION = 3;

  // Güvenli localStorage okuma: depolama engelliyse (gizli sekme, kısıtlı okul tarayıcısı) ya da
  // kayıtlı veri bozulmuşsa uygulama açılışta çökmesin; varsayılan değerle devam edilsin.
  function lsGet(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
  }
  function lsSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { console.warn('[Learnish] localStorage yazma hatası:', key); }
  }
  function lsJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      if (v === null) return fallback;
      const parsed = JSON.parse(v);
      if (parsed === null || typeof parsed !== typeof fallback) return fallback;
      if (Array.isArray(fallback) !== Array.isArray(parsed)) return fallback;
      return parsed;
    } catch (e) {
      console.warn('[Learnish] Bozuk kayıt sıfırlandı:', key);
      return fallback;
    }
  }

  // Şema versiyonu kontrolü: eski yapı varsa güvenli sıfırlama yerine sadece eksik alanları tamamla.
  (function migrateSchema() {
    try {
      const storedVer = parseInt(lsGet('mk_schema_version', '0'), 10);
      if (storedVer < 1) {
        // v0→v1: mk_srs ve mk_mistakes anahtarları eklendi; varsa koru, yoksa default bırak.
      }
      if (storedVer < 2) {
        // v1→v2: activityLog yapısı değişti; bozuk array ise sıfırla.
        const log = lsJSON('mk_activity_log', null);
        if (log !== null && (!Array.isArray(log) || (log.length > 0 && typeof log[0] !== 'object'))) {
          lsSet('mk_activity_log', '[]');
        }
      }
      lsSet('mk_schema_version', String(SCHEMA_VERSION));
    } catch (e) { /* sessiz devam */ }
  })();

  // Sınıf havuzu önbellekleri (bkz. getActiveGradePool) — açılışta takvim hesaplanırken hazır olmalı
  const _wordIndex = new Map();          // küçük harf İngilizce → kelime
  const _compactIndex = new Map();       // boşluk/tire/nokta farkı yok sayılır: "free-time" = "free time" = "freetime"
  const _gradePoolCache = new Map();     // sınıf → { pool, meta: Map(id → {weekNum, unitNum, unitTitle, unitTitleTr}) }

  // State Management
  const STATE = {
    activeModule: lsGet('learnish_active_module') || 'maarif', // 'maarif' | 'yds' | 'oxford' | 'all'
    selectedGrade: Math.max(2, Math.min(12, parseInt(lsGet('learnish_selected_grade'), 10) || 5)), // 2-12
    activeCurriculumWeek: null, // null = current academic week, or 1-36
    currentView: 'home', // 'home', 'daily', 'flashcard', 'quiz', 'directory', 'stats'
    viewHistory: ['home'],
    currentDay: 1, // Maarif: 1-82, YDS: 1-145
    // not: 'notebooks' görünümü (Renkli Defterler) currentView değerlerine dahildir
    activeFlashcardIndex: 0,
    filteredFlashcards: [],
    flashcardFlipped: false,
    flashcardSource: 'daily',
    flashcardIsShuffled: false,
    quizState: {
      active: false,
      questions: [],
      currentIndex: 0,
      score: 0,
      streak: 0,
      mode: 'en-tr', // 'en-tr', 'tr-en', 'cloze', 'definition', 'listening'
      source: 'daily',
      answered: false
    },
    directoryFilters: {
      search: '',
      dataset: 'all', // 'all', 'oxford', 'maarif'
      theme: 'all',
      cefr: 'all',
      status: 'all',
      pos: 'all' // 'all', 'verb', 'noun', 'adj_adv' (especially for YDS)
    },
    library: { letter: null, rendered: 0, bookId: null, searchOpen: false, filtersOpen: false, dirty: false },
    // Gramer (Grammar) ekranı: oturum içi, kalıcı değil — kalıcı ilerleme grammarEngine() üzerinden mk_grammar_progress'e yazılır
    grammarView: { grade: null, pointId: null, practiceItems: [], practiceIdx: 0 },
    settings: {
      accent: lsGet('mk_accent') || 'en-GB', // 'en-GB' or 'en-US'
      speed: parseFloat(lsGet('mk_speed') || '1.0') || 1.0,
      soundEffects: lsGet('mk_sound') !== 'false',
      theme: lsGet('mk_theme') || 'light'
    },
    userData: {
      learned: new Set(lsJSON('mk_learned', [])),
      review: new Set(lsJSON('mk_review', [])),
      starred: new Set(lsJSON('mk_starred', [])),
      stats: Object.assign({
        quizzesPlayed: 0,
        correctAnswers: 0,
        totalQuestions: 0,
        bestStreak: 0,
        speakingAttempts: 0,
        speakingSuccesses: 0
      }, lsJSON('mk_stats', {})),
      activityLog: lsJSON('mk_activity_log', []),
      srs: lsJSON('mk_srs', {}),
      mistakes: lsJSON('mk_mistakes', {}),
      notebooks: lsJSON('mk_notebooks', {}),
      notebookDailyCount: lsJSON('mk_notebook_daily', null),
      notebookDay: lsJSON('mk_notebook_day', null)
    }
  };

  // ==========================================================================
  // MEB Yıllık Çerçeve Planı Takvim Eşleştirme Motoru (36 Hafta, 82 Gün)
  // ==========================================================================
  /**
   * Seçili sınıf için "bugün" bilgisi. Tarih tahmini yapılmaz: yıllık plandaki gerçek hafta tarihleri
   * ve tatiller (CURRICULUM_CLASSIFIER.getSchedule) kullanılır. "day", günde 10 kelimelik çalışmada
   * bu haftanın kelimelerinin başladığı gündür.
   */
  // Sanal tarih: sessionStorage'daki debug offset'i ekler (prod'da 0, test ortamında ayarlanabilir)
  function getVirtualDate() {
    const d = new Date();
    try {
      const offset = parseInt(sessionStorage.getItem('mk_debug_date_offset') || '0', 10);
      if (offset) d.setDate(d.getDate() + offset);
    } catch (e) {}
    return d;
  }

  /**
   * Sınıfa ait ilk ders gününden başlayarak bugüne kadar geçen okul günü sayısını döndürür.
   * Hafta sonu (Cmt/Paz) ve tam tatil günleri sayılmaz.
   * Her okul günü = 10 yeni kelime, bu sayı STATE.currentDay olarak kullanılır.
   */
  function getSchoolDayIndex(date, gNum) {
    const cData = typeof window !== 'undefined' ? window.CURRICULUM_DATA : null;
    if (!cData) return 1;
    const gData = cData[gNum] || cData[5];
    const cal = gData && gData.calendar;
    if (!cal || !cal.length || !cal[0].start) return 1;

    const pad = n => String(n).padStart(2, '0');
    const toIso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    const startStr = cal[0].start;
    const isoToday = toIso(date);
    if (isoToday < startStr) return 1;

    const holidays = typeof window !== 'undefined' && window.ACADEMIC_CALENDAR
      ? (window.ACADEMIC_CALENDAR.holidays || [])
      : [];
    const [sy, sm, sd] = startStr.split('-').map(Number);
    let count = 0;
    const cur = new Date(sy, sm - 1, sd);
    const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    while (cur <= target) {
      const dow = cur.getDay();
      const iso = toIso(cur);
      const isHoliday = holidays.some(h => h.full && iso >= h.start && iso <= h.end);
      if (dow !== 0 && dow !== 6 && !isHoliday) count++;
      cur.setDate(cur.getDate() + 1);
    }
    return Math.max(1, count);
  }

  function getMEBCalendarInfo(date = getVirtualDate()) {
    const trMonths = ['', 'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    const trDays = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const dateFormatted = `${date.getDate()} ${trMonths[date.getMonth() + 1]} ${trDays[date.getDay()]}`;
    const classifier = (typeof window !== 'undefined') ? window.CURRICULUM_CLASSIFIER : null;
    const gNum = getActiveGrade();
    if (!classifier) {
      return { day: 1, weekNum: 1, themeNum: 1, themeName: '', dateFormatted, isBreak: false, breakName: '', weekType: 'theme', schedule: null };
    }
    const s = classifier.getSchedule(gNum, date);
    // Günlük bazda: her okul günü 10 yeni kelime gösterir (haftalık yerine günlük yenilenme)
    const day = getSchoolDayIndex(date, gNum);
    let themeName;
    if (s.isBreak) themeName = `${s.breakName} • ${s.unitTitleTr || s.unitTitle} tekrarı`;
    else if (s.weekType === 'theme') themeName = `${s.unitCode}: ${s.unitTitle} (${s.unitTitleTr})`;
    else themeName = `${s.weekLabelTr} • ${s.unitTitleTr || s.unitTitle}`;
    return {
      day, weekNum: s.weekNum, themeNum: s.unitNum, themeName, dateFormatted,
      isBreak: s.isBreak, breakName: s.breakName, weekType: s.weekType, schedule: s
    };
  }

  // Yerel tarih anahtarı (YYYY-MM-DD) — "günün" hangi takvim gününde kaydedildiğini izler
  function mkLocalDateKey(date = getVirtualDate()) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  // Günlük çalışma gününü belirle:
  // - Maarif (MEB takvimi): her yeni takvim gününde bugünün gününe OTOMATİK ilerle.
  //   Aynı gün içinde kullanıcı başka bir güne göz attıysa (kayıt bugüne aitse) o seçim korunur.
  // - YDS/Oxford: gün manuel bir ilerleme sayacıdır; kaldığı yerden devam eder.
  const todayMEBInitial = getMEBCalendarInfo();
  const savedDay = parseInt(localStorage.getItem('mk_current_day'), 10);
  const savedDayDate = localStorage.getItem('mk_current_day_date');
  const hasSavedDay = savedDay && savedDay >= 1 && savedDay <= 150;
  if (STATE.activeModule === 'maarif') {
    if (hasSavedDay && savedDayDate === mkLocalDateKey()) {
      STATE.currentDay = savedDay;            // bugün yapılmış manuel seçim korunur
    } else {
      STATE.currentDay = todayMEBInitial.day; // yeni güne otomatik ilerle
    }
  } else if (hasSavedDay) {
    STATE.currentDay = savedDay;              // YDS/Oxford: manuel ilerleme sürer
  }

  // ==========================================================================
  // Web Audio API Synthesizer (Zero External Audio Files)
  // ==========================================================================
  
  // Fisher-Yates (Knuth) Shuffle Algorithm (True Random Distribution)
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playSound(type) {
    if (!STATE.settings.soundEffects) return;
    try {
      initAudioContext();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;

      if (type === 'correct') {
        // Melodic major chord
        [659.25, 830.61, 987.77].forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);
          gain.gain.setValueAtTime(0.16, now + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.3);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.3);
        });
      } else if (type === 'wrong') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(130, now + 0.25);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'flip') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (e) {
      console.warn('Audio playback note:', e);
    }
  }

  // ==========================================================================
  // Web Speech API (Native TTS Pronunciation) — Güvenilir ses servisi
  // ==========================================================================
  let synthVoices = [];
  let _ttsSupported = null; // null = henüz test edilmedi

  // Yüksek kaliteli İngilizce ses öncelik sırası (yerel > Google > genel)
  const _VOICE_PRIORITY = ['Daniel', 'Karen', 'Moira', 'Samantha', 'Google UK English', 'Google US English', 'Google English', 'Natural'];

  function _selectBestVoice(lang) {
    if (!synthVoices.length) return null;
    const prefix = lang.substring(0, 2).toLowerCase(); // 'en'
    // Önce tam eşleşme + öncelikli isimler
    for (const name of _VOICE_PRIORITY) {
      const v = synthVoices.find(v => v.lang.toLowerCase().startsWith(prefix) && v.name.includes(name));
      if (v) return v;
    }
    // Sonra yerel (localService) ses
    const local = synthVoices.find(v => v.lang.toLowerCase().startsWith(prefix) && v.localService);
    if (local) return local;
    // Herhangi bir İngilizce ses
    return synthVoices.find(v => v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function loadVoices() {
    if (!('speechSynthesis' in window && window.speechSynthesis)) {
      _ttsSupported = false;
      return;
    }
    _ttsSupported = true;
    const update = () => {
      synthVoices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    };
    update();
    // Bazı tarayıcılarda sesler asenkron yüklenir
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = update;
    }
    // Chrome'da onvoiceschanged bazen tetiklenmez; 500ms sonra bir kez daha kontrol et
    setTimeout(update, 500);
  }
  loadVoices();

  function speakWord(text, onEndCallback) {
    if (!text || typeof text !== 'string') {
      if (onEndCallback) onEndCallback();
      return;
    }
    if (!('speechSynthesis' in window && window.speechSynthesis)) {
      if (onEndCallback) onEndCallback();
      _showNoTtsHint();
      return;
    }

    try {
      // Kuyruk kilitlenmesini önle: yeni istek başlamadan önce mevcut sesi iptal et
      window.speechSynthesis.cancel();
      const cleanWord = text.replace(/\[.*?\]/g, '').replace(/[\/\\()]/g, '').trim();
      const utterance = new SpeechSynthesisUtterance(cleanWord);
      utterance.lang = STATE.settings.accent || 'en-GB';
      utterance.rate = STATE.settings.speed || 1.0;
      utterance.pitch = 1.0;

      const bestVoice = _selectBestVoice(utterance.lang);
      if (bestVoice) utterance.voice = bestVoice;

      utterance.onend = () => { if (onEndCallback) onEndCallback(); };
      utterance.onerror = () => { if (onEndCallback) onEndCallback(); };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis error:', err);
      if (onEndCallback) onEndCallback();
    }
  }

  // Cihazda TTS yoksa veya sesler henüz yoksa tek seferlik ipucu göster
  let _noTtsHintShown = false;
  function _showNoTtsHint() {
    if (_noTtsHintShown) return;
    _noTtsHintShown = true;
    _showToast('Bu cihazda telaffuz sesi desteklenmiyor.');
  }

  // ==========================================================================
  // ETKİLEŞİMLİ BECERİLER: SPEAKING & TELAFFUZ KOÇU (Speech Recognition & Phonetics)
  // ==========================================================================
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const COACH_STATE = {
    active: false,
    targetWord: null, // word object
    isListening: false,
    interimTranscript: '',
    finalTranscript: '',
    lastEvaluation: null,
    errorMessage: '',
    errorCode: '',
    phase: 'idle',
    recordState: 'idle', // 'idle' | 'recording' | 'ready'
    recordUrl: null
  };

  const COACH_PHASE_TEXT = {
    preparing: 'Mikrofon hazırlanıyor...',
    model: 'Konuşma modeli hazırlanıyor (yalnız ilk kullanımda, biraz sürebilir)...',
    permission: 'Tarayıcının mikrofon izin penceresini onaylayın',
    listening: 'Dinliyorum — şimdi kelimeyi söyleyin',
    speech: 'Sesiniz algılandı, devam edin...',
    processing: 'Telaffuzunuz çözümleniyor...'
  };

  function isSpeechRecognitionSupported() {
    // Çevrimdışı Vosk motoru: tarayıcının hazır konuşma tanıma özelliği kullanılmaz
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia &&
      (window.AudioContext || window.webkitAudioContext) && window.WebAssembly && window.Worker && window.indexedDB);
  }

  function cleanSpeechText(text) {
    if (!text) return '';
    return text
      .toString()
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // ==========================================================================
  // ORTAK KONUŞMA TANIMA MOTORU (Speaking Koçu + Quiz Speaking)
  // Çevrimdışı Vosk motoru (learnish-mic.js + vendor/vosk-learnish.js), tarayıcıda çalışır.
  // - Model uygulama boyunca bir kez yüklenir; her tıklama yeni bir dinleme oturumu açar
  // - Her oturum sonunda mikrofon ve tanıyıcı kapatılır; eski oturumun geç olayları yok sayılır
  // - Başlamadan önce TTS serbest bırakılır; hata ne olursa olsun arayüz "hazır"a döner
  // ==========================================================================
  const SPEECH_ENGINE = {
    mic: null,
    loading: null,
    session: 0,
    active: null,
    finishEmpty: null
  };

  function isMobileDevice() {
    const ua = navigator.userAgent || '';
    return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      el.onload = () => resolve();
      el.onerror = () => reject(new Error('Yüklenemedi: ' + src));
      document.head.appendChild(el);
    });
  }

  /** Motor dosyalarını ilk mikrofon kullanımında yükler (5,8 MB Vosk açılışı yavaşlatmasın). */
  function ensureMicEngine() {
    if (SPEECH_ENGINE.mic) return Promise.resolve(SPEECH_ENGINE.mic);
    if (SPEECH_ENGINE.loading) return SPEECH_ENGINE.loading;
    SPEECH_ENGINE.loading = (async () => {
      if (!window.Vosk) await loadScriptOnce('vendor/vosk-learnish.js');
      if (!window.LearnishMic) await loadScriptOnce('learnish-mic.js');
      const mic = new window.LearnishMic({ speechRms: 0.015, silenceMs: 1100, maxListenMs: 7000 });
      SPEECH_ENGINE.mic = mic;
      return mic;
    })().catch((err) => {
      SPEECH_ENGINE.loading = null;
      const e = new Error('Mikrofon motoru yüklenemedi.');
      e.code = 'ENGINE_MISSING';
      e.cause = err;
      throw e;
    });
    return SPEECH_ENGINE.loading;
  }

  /**
   * Konuşma modelini uygulama açılınca arka planda hazırlar: aile ilk mikrofon dokunuşunda
   * beklemesin. Model bir kez indikten sonra IndexedDB'den gelir (internet gerekmez).
   * Veri tasarrufu açıksa ya da tek dosya sürümündeyse (file://) atlanır; o zaman ilk
   * mikrofon kullanımında yüklenir.
   */
  function preloadSpeechModel() {
    try {
      const conn = navigator.connection || {};
      if (conn.saveData || window.location.protocol === 'file:' || !isSpeechRecognitionSupported()) return;
      ensureMicEngine().then(mic => mic.ensureModel()).catch(() => { /* ilk dokunuşta yeniden denenir */ });
    } catch (e) { /* yok say */ }
  }

  /** Model kurulu değilse kullanıcının seçtiği vosk-model-*.tar.gz dosyasını kurar. */
  function pickAndInstallSpeechModel() {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.gz,.tgz,.tar.gz';
      input.onchange = async () => {
        try {
          const mic = await ensureMicEngine();
          await mic.installFromFile(input.files && input.files[0]);
          resolve(true);
        } catch (e) { reject(e); }
      };
      input.click();
    });
  }

  function getSpeechErrorMessage(code) {
    const host = (window.location && window.location.origin) || '';
    const messages = {
      'unsupported': 'Bu tarayıcı konuşma tanımayı desteklemiyor (ör. Firefox). Lütfen Google Chrome, Microsoft Edge veya Safari kullanın. Aşağıdan kendi sesinizi kaydedip doğru telaffuzla karşılaştırabilirsiniz.',
      'insecure': `Mikrofon bu adreste engellendi (${host}). Tarayıcılar mikrofonu yalnızca https:// veya localhost üzerinden açar. Telefonda http://192.168… yerine uygulamanın https (GitHub Pages) adresini kullanın.`,
      'brave': 'Bu tarayıcıda mikrofon motoru çalışmıyor. Lütfen Google Chrome, Edge veya Safari kullanın.',
      'model-missing': 'Çevrimdışı konuşma modeli kurulu değil. “Modeli kur” ile vosk-model-small-en-us-0.15.tar.gz dosyasını bir kez seçin; sonrasında internet gerekmez. Bu arada aşağıdan sesinizi kaydedip karşılaştırabilirsiniz.',
      'model-failed': 'Konuşma modeli şu an yüklenemedi (bağlantı yavaş ya da kesik olabilir). İnternete bağlıyken mikrofona tekrar dokunun; model bir kez inince internet gerekmez. Bu arada aşağıdan sesinizi kaydedip karşılaştırabilirsiniz.',
      'engine-missing': 'Mikrofon motoru dosyaları yüklenemedi (vendor/vosk-learnish.js, learnish-mic.js). Uygulamayı bir sunucu üzerinden (https veya localhost) açın.',
      'not-allowed': 'Mikrofon izni reddedildi. Adres çubuğundaki kilit simgesinden Mikrofon > İzin Ver seçip sayfayı yenileyin. Mac’te ayrıca Sistem Ayarları > Gizlilik ve Güvenlik > Mikrofon’dan tarayıcıya izin verin.',
      'service-not-allowed': 'Mikrofon çalışıyor ama konuşma tanıma servisi kapalı. Safari’de: Sistem Ayarları > Klavye > Dikte açık olmalı. Chrome’da sayfayı yenileyip tekrar deneyin.',
      'audio-capture': 'Mikrofona erişilemedi. Mikrofonun bağlı/açık olduğundan ve sistem ayarlarında tarayıcıya izin verildiğinden emin olun.',
      'no-mic': 'Bu cihazda mikrofon bulunamadı. Mikrofon/kulaklık bağlayıp tekrar deneyin.',
      'mic-busy': 'Mikrofon başka bir uygulama veya sekme tarafından kullanılıyor (Zoom, Meet, WhatsApp vb.). Kapatıp tekrar deneyin.',
      'network': 'Konuşma tanıma sunucusuna ulaşılamadı. Chrome/Edge konuşmayı tanımak için internet gerektirir. Bağlantınızı kontrol edin; VPN veya reklam engelleyici açıksa kapatmayı deneyin.',
      'no-speech': 'Ses algılanamadı. Mikrofona yakın ve net şekilde kelimeyi söyleyip tekrar deneyin.',
      'no-audio': 'Mikrofondan hiç ses gelmedi. Doğru mikrofonun seçili olduğunu kontrol edin (Mac: Sistem Ayarları > Ses > Giriş; Chrome: adres çubuğundaki mikrofon simgesi) ve tekrar deneyin.',
      'service-no-result': 'Sesiniz mikrofona ulaşıyor ama tarayıcının konuşma tanıma servisi yanıt vermedi. Chrome/Edge internet ister (VPN/reklam engelleyiciyi kapatın); Safari’de Dikte açık olmalı. Arc, Opera, Vivaldi gibi tarayıcılarda bu servis çalışmayabilir — Google Chrome deneyin. Bu arada aşağıdan sesinizi kaydedip karşılaştırabilirsiniz.',
      'aborted': 'Dinleme yarıda kesildi. Tekrar denemek için mikrofona dokunun.',
      'language-not-supported': 'Seçilen aksan bu cihazda desteklenmiyor. UK/US aksanını değiştirip tekrar deneyin.',
      'start-timeout': 'Mikrofon başlatılamadı. İzin penceresini onaylayın veya sayfayı yenileyip tekrar deneyin.',
      'start-failed': 'Mikrofon başlatılamadı. Sayfayı yenileyip tekrar deneyin.'
    };
    return messages[code] || `Mikrofon hatası (${code}). Tekrar denemek için mikrofona dokunun.`;
  }

  /** Kayıt & karşılaştırma yedeğinin önerilmesi gereken (tanıma servisi kaynaklı) hatalar */
  function isRecognitionServiceError(code) {
    return ['unsupported', 'brave', 'model-missing', 'model-failed', 'engine-missing', 'service-not-allowed', 'network', 'service-no-result', 'start-timeout', 'start-failed', 'language-not-supported'].includes(code);
  }

  function getSpeechEnvironmentProblem() {
    if (!isSpeechRecognitionSupported()) return 'unsupported';
    if (window.isSecureContext === false) return 'insecure';
    return null;
  }

  /** Dalga formu çubuklarını gerçek ses seviyesine göre boyar */
  function renderLevelBars(container, level) {
    if (!container) return;
    container.classList.add('live');
    const bars = container.querySelectorAll('.wave-bar');
    const n = bars.length;
    bars.forEach((bar, i) => {
      const center = 1 - Math.abs(i - (n - 1) / 2) / ((n - 1) / 2 || 1);
      const h = 6 + level * (12 + center * 22) * (0.75 + Math.random() * 0.5);
      bar.style.height = `${Math.min(34, h).toFixed(1)}px`;
    });
  }

  function resetLevelBars(container) {
    if (!container) return;
    container.classList.remove('live');
    container.querySelectorAll('.wave-bar').forEach(bar => { bar.style.height = ''; });
  }

  /** Dinlemeyi nazikçe bitirir; o ana kadar duyulanlar değerlendirilir. */
  function stopSpeechSession() {
    const mic = SPEECH_ENGINE.mic;
    if (SPEECH_ENGINE.active === null) return;
    if (mic && mic.state === 'listening') { mic.stop(); return; }
    // Henüz dinlemeye geçmediyse (hazırlanıyor/izin bekleniyor): beklemeden boş bitir
    if (SPEECH_ENGINE.finishEmpty) SPEECH_ENGINE.finishEmpty();
  }

  /** Oturumu tamamen iptal eder; bekleyen olaylar yok sayılır, geri çağrı yapılmaz. */
  function cancelSpeechSession() {
    SPEECH_ENGINE.session++;
    SPEECH_ENGINE.active = null;
    SPEECH_ENGINE.finishEmpty = null;
    if (SPEECH_ENGINE.mic) SPEECH_ENGINE.mic.cancel();
  }

  function micErrorToCode(e) {
    const c = e && e.code;
    if (c === 'MODEL_MISSING') return 'model-missing';
    if (c === 'MODEL_LOAD_FAILED') return 'model-failed';
    if (c === 'ENGINE_MISSING') return 'engine-missing';
    if (c === 'NotAllowedError') return 'not-allowed';
    if (c === 'SecurityError') return 'insecure';
    if (c === 'NotFoundError' || c === 'OverconstrainedError') return 'no-mic';
    if (c === 'NotReadableError') return 'mic-busy';
    return 'start-failed';
  }

  /**
   * opts: {
   *   onPhase(phase)   // 'preparing' | 'permission' | 'listening' | 'speech' | 'processing'
   *   onLevel(level)   // 0..1 mikrofon seviyesi
   *   onInterim(text),
   *   onError(code, message),
   *   onEnd(alternatives[], errored)
   *   grammar          // isteğe bağlı: yalnız bu kelimeler tanınır (ör. Spelling Bee harf adları)
   * }
   * Her durumda onEnd tam olarak bir kez çağrılır (iptal hariç).
   */
  function startSpeechSession(opts) {
    const problem = getSpeechEnvironmentProblem();
    if (problem) {
      if (opts.onError) opts.onError(problem, getSpeechErrorMessage(problem));
      if (opts.onEnd) opts.onEnd([], true);
      return false;
    }

    cancelSpeechSession();
    const mySession = SPEECH_ENGINE.session;
    const isStale = () => mySession !== SPEECH_ENGINE.session;
    const phase = (p) => { if (!isStale() && opts.onPhase) opts.onPhase(p); };
    SPEECH_ENGINE.active = mySession;

    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    phase('preparing');

    let heardSpeech = false;
    let peak = 0;
    // İzin ipucu ancak motor ve model hazır olunca kurulur (aşağıda); ilk yüklemede "izin ver" demesin
    let permissionTimer = null;
    const clearPermission = () => { clearTimeout(permissionTimer); permissionTimer = null; };

    SPEECH_ENGINE.finishEmpty = () => {
      if (isStale()) return;
      cancelSpeechSession();          // mikrofonu bırak, geç gelen olayları yok say
      clearPermission();
      if (opts.onEnd) opts.onEnd([], false);
    };

    const fail = (code) => {
      if (isStale()) return;
      SPEECH_ENGINE.active = null;
      SPEECH_ENGINE.finishEmpty = null;
      clearPermission();
      if (opts.onError) opts.onError(code, getSpeechErrorMessage(code));
      if (opts.onEnd) opts.onEnd([], true);
    };

    (async () => {
      let mic;
      const firstUse = !SPEECH_ENGINE.mic || !SPEECH_ENGINE.mic._model;
      if (firstUse) phase('model');
      try {
        mic = await ensureMicEngine();
      } catch (e) { fail(micErrorToCode(e)); return; }
      if (isStale()) return;

      // Model henüz bellekte değilse (ilk kullanım) önce onu hazırla
      if (!mic._model) {
        try { await mic.ensureModel(); } catch (e) { fail(micErrorToCode(e)); return; }
        if (isStale()) return;
        phase('preparing');
      }
      permissionTimer = setTimeout(() => phase('permission'), 1500);

      const onState = (e) => {
        if (isStale()) return;
        if (e.state === 'listening') { clearPermission(); phase('listening'); }
        else if (e.state === 'finishing') { phase('processing'); }
      };
      const onPartial = (e) => {
        if (isStale() || !e.text) return;
        if (!heardSpeech) { heardSpeech = true; phase('speech'); }
        if (opts.onInterim) opts.onInterim(e.text);
      };
      const onLevel = (e) => {
        if (isStale()) return;
        const lvl = Math.min(1, e.rms * 7);
        if (lvl > peak) peak = lvl;
        if (opts.onLevel) opts.onLevel(lvl);
      };
      mic.on('state', onState).on('partial', onPartial).on('level', onLevel);
      const detach = () => { mic.off('state', onState); mic.off('partial', onPartial); mic.off('level', onLevel); };

      try {
        // Önceki oturum iptal edildiyse tamamen kapanana kadar bekle (yarış önlenir)
        if (mic.state !== 'idle') {
          await new Promise((resolve) => {
            const t = setTimeout(done, 2500);
            function done() { clearTimeout(t); mic.off('state', h); resolve(); }
            function h(e) { if (e.state === 'idle') done(); }
            mic.on('state', h);
          });
        }
        if (isStale()) { detach(); return; }
        const r = await mic.listen(Array.isArray(opts.grammar) && opts.grammar.length ? { grammar: opts.grammar } : {});
        detach();
        if (isStale()) return;
        SPEECH_ENGINE.active = null;
        SPEECH_ENGINE.finishEmpty = null;
        clearPermission();
        const text = (r.text || '').trim();
        if (!text && r.reason === 'no-speech' && peak < 0.05) { fail('no-audio'); return; }
        if (opts.onEnd) opts.onEnd(text ? [text] : [], false);
      } catch (e) {
        detach();
        if (e && e.code === 'ABORTED') return;       // iptal: sessiz
        fail(micErrorToCode(e));
      }
    })();
    return true;
  }

  // --------------------------------------------------------------------------
  // YEDEK MOD: Kaydet & Karşılaştır (tanıma servisi çalışmadığında da işlevsel)
  // --------------------------------------------------------------------------
  const SELF_RECORDER = { recorder: null, stream: null, chunks: [], url: null, timer: null };

  function isSelfRecordingSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }

  function stopSelfRecordingStream() {
    if (SELF_RECORDER.timer) clearTimeout(SELF_RECORDER.timer);
    SELF_RECORDER.timer = null;
    if (SELF_RECORDER.stream) SELF_RECORDER.stream.getTracks().forEach(t => t.stop());
    SELF_RECORDER.stream = null;
  }

  function discardSelfRecording() {
    if (SELF_RECORDER.recorder && SELF_RECORDER.recorder.state !== 'inactive') {
      SELF_RECORDER.recorder.onstop = null;
      try { SELF_RECORDER.recorder.stop(); } catch (e) {}
    }
    SELF_RECORDER.recorder = null;
    stopSelfRecordingStream();
    if (SELF_RECORDER.url) URL.revokeObjectURL(SELF_RECORDER.url);
    SELF_RECORDER.url = null;
  }

  /** onState('recording' | 'ready' | 'error', urlOrMessage) */
  function toggleSelfRecording(onState) {
    if (SELF_RECORDER.recorder && SELF_RECORDER.recorder.state === 'recording') {
      SELF_RECORDER.recorder.stop();
      return;
    }
    if (!isSelfRecordingSupported()) {
      onState('error', 'Bu tarayıcı ses kaydını desteklemiyor.');
      return;
    }
    cancelSpeechSession();
    discardSelfRecording();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      SELF_RECORDER.stream = stream;
      SELF_RECORDER.chunks = [];
      let rec;
      try {
        rec = new MediaRecorder(stream);
      } catch (e) {
        stopSelfRecordingStream();
        onState('error', 'Ses kaydı başlatılamadı.');
        return;
      }
      SELF_RECORDER.recorder = rec;
      rec.ondataavailable = (e) => { if (e.data && e.data.size) SELF_RECORDER.chunks.push(e.data); };
      rec.onstop = () => {
        stopSelfRecordingStream();
        const blob = new Blob(SELF_RECORDER.chunks, { type: rec.mimeType || 'audio/webm' });
        if (SELF_RECORDER.url) URL.revokeObjectURL(SELF_RECORDER.url);
        SELF_RECORDER.url = URL.createObjectURL(blob);
        SELF_RECORDER.recorder = null;
        onState('ready', SELF_RECORDER.url);
      };
      rec.start();
      onState('recording');
      SELF_RECORDER.timer = setTimeout(() => {
        if (rec.state === 'recording') rec.stop();
      }, 5000);
    }).catch(err => {
      diagnoseMicError('not-allowed').then(code => {
        const realCode = (err && err.name === 'NotAllowedError') ? 'not-allowed' : code;
        onState('error', getSpeechErrorMessage(realCode));
      });
    });
  }

  /** Tanıyıcının verdiği alternatifler içinden hedefe en yakın olanı seçer. */
  function pickBestSpokenAlternative(alternatives, targetEn) {
    let best = null;
    alternatives.forEach(alt => {
      const evalResult = evaluatePronunciation(alt, targetEn);
      if (!best || evalResult.score > best.evalResult.score) best = { spoken: alt, evalResult };
    });
    return best;
  }

  function calculateLevenshteinDistance(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;

    const dp = [];
    for (let i = 0; i <= m; i++) dp[i] = [i];
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,       // deletion
          dp[i][j - 1] + 1,       // insertion
          dp[i - 1][j - 1] + cost // substitution
        );
      }
    }
    return dp[m][n];
  }

  function evaluatePronunciation(spokenText, targetWordEn) {
    const cleanTarget = cleanSpeechText(targetWordEn);
    const cleanSpoken = cleanSpeechText(spokenText);

    if (!cleanSpoken) {
      return {
        score: 0,
        tier: 'retry',
        title: 'Ses Algılanamadı',
        message: 'Mikrofona biraz daha yaklaşarak kelimeyi net seslendirin.',
        spoken: '—',
        target: targetWordEn
      };
    }

    // Exact match
    if (cleanSpoken === cleanTarget) {
      return {
        score: 100,
        tier: 'excellent',
        title: 'Mükemmel Telaffuz!',
        message: 'Kusursuz akıcılık ve birebir fonetik eşleşme.',
        spoken: cleanSpoken,
        target: cleanTarget
      };
    }

    // Substring / containment match
    if (cleanSpoken.includes(cleanTarget) || cleanTarget.includes(cleanSpoken)) {
      const shorter = Math.min(cleanTarget.length, cleanSpoken.length);
      const longer = Math.max(cleanTarget.length, cleanSpoken.length);
      const containment = Math.round((shorter / longer) * 100);
      if (containment >= 70) {
        const score = Math.max(86, containment);
        return {
          score: Math.min(98, score),
          tier: score >= 90 ? 'excellent' : 'good',
          title: score >= 90 ? 'Harika Telaffuz!' : 'Gayet Başarılı!',
          message: 'Kelime net olarak anlaşıldı ve doğru telaffuz edildi.',
          spoken: cleanSpoken,
          target: cleanTarget
        };
      }
    }

    // Levenshtein character similarity
    const maxLen = Math.max(cleanTarget.length, cleanSpoken.length);
    const dist = calculateLevenshteinDistance(cleanTarget, cleanSpoken);
    const charSim = Math.max(0, 1 - (dist / maxLen));
    let finalScore = Math.round(charSim * 100);

    // Token overlap bonus for idioms and compound words
    const targetTokens = cleanTarget.split(' ').filter(Boolean);
    const spokenTokens = cleanSpoken.split(' ').filter(Boolean);
    if (targetTokens.length > 1) {
      const matchCount = targetTokens.filter(t => spokenTokens.includes(t)).length;
      const tokenRatio = matchCount / targetTokens.length;
      finalScore = Math.round((finalScore * 0.4) + (tokenRatio * 100 * 0.6));
    }

    let tier = 'retry';
    let title = 'Tekrar Deneyin';
    let message = 'Hedef telaffuz ile duyulan ses arasında fark var.';

    if (finalScore >= 88) {
      tier = 'excellent';
      title = 'Mükemmel Telaffuz!';
      message = 'Native seviyesinde berrak ve akıcı bir telaffuz.';
    } else if (finalScore >= 70) {
      tier = 'good';
      title = 'Çok İyi!';
      message = 'Anlaşılır ve doğru sesletim. Harika ilerleme!';
    } else if (finalScore >= 50) {
      tier = 'moderate';
      title = 'Yaklaştınız!';
      message = 'Vurguyu ve ses tonunu biraz daha belirginleştirmeyi deneyin.';
    }

    return {
      score: finalScore,
      tier: tier,
      title: title,
      message: message,
      spoken: cleanSpoken,
      target: cleanTarget
    };
  }

  function resolveWordObject(wordOrEn) {
    if (!wordOrEn) return null;
    if (typeof wordOrEn === 'object' && wordOrEn.en) return wordOrEn;
    if (typeof wordOrEn === 'number' || (typeof wordOrEn === 'string' && /^\d+$/.test(wordOrEn.trim()))) {
      const numId = Number(wordOrEn);
      const byId = WORDS_DATA.find(w => w.id === numId || w.no === numId);
      if (byId) return byId;
    }
    const clean = String(wordOrEn).trim().toLowerCase();
    const found = WORDS_DATA.find(w => w.en.toLowerCase() === clean);
    if (found) return found;
    return {
      id: 999999,
      en: String(wordOrEn).trim(),
      tr: '',
      desc: '',
      phonetic: '',
      cefr: 'B1'
    };
  }

  function openSpeechCoach(wordOrEn) {
    const word = resolveWordObject(wordOrEn);
    if (!word) return;
    discardSelfRecording();
    cancelSpeechSession();
    Object.assign(COACH_STATE, {
      targetWord: word, active: true, lastEvaluation: null, interimTranscript: '', finalTranscript: '',
      errorMessage: '', errorCode: '', phase: 'idle', recordState: 'idle', recordUrl: null, isListening: false
    });
    renderSpeechCoachDialog();
    setDialog('speech-coach', true);
  }

  function closeSpeechCoach() {
    cancelSpeechSession();
    discardSelfRecording();
    Object.assign(COACH_STATE, { recordState: 'idle', recordUrl: null, isListening: false, active: false });
    setDialog('speech-coach', false);
  }

  function toggleCoachAccent() {
    const current = (STATE.settings.accent || 'en-GB');
    const newAccent = current.includes('US') ? 'en-GB' : 'en-US';
    STATE.settings.accent = newAccent;
    localStorage.setItem('mk_accent', newAccent);
    const pill = document.getElementById('accent-toggle-btn');
    if (pill) pill.textContent = newAccent.includes('GB') ? 'UK' : 'US';
    renderSpeechCoachDialog();
  }

  function renderSpeechCoachDialog() {
    const dialog = document.getElementById('speech-coach-dialog');
    if (!dialog || !COACH_STATE.targetWord) return;
    const w = COACH_STATE.targetWord, c = COACH_STATE, ev = c.lastEvaluation;
    const supported = isSpeechRecognitionSupported();
    const accent = (STATE.settings.accent || 'en-GB').includes('US') ? 'US' : 'UK';
    const maarif = STATE.activeModule === 'maarif';
    const ex = displayExample(w.example);
    const hadFocus = dialog.contains && dialog.contains(document.activeElement) && document.activeElement.id === 'coach-record-btn';

    dialog.innerHTML = `
      <header class="sheet-head">
        <div><h2 id="speech-coach-title">Telaffuz Koçu</h2><p>Dinle, söyle, karşılaştır.</p></div>
        <button type="button" class="btn btn-soft btn-sm" onclick="window.APP.toggleCoachAccent()" aria-label="Aksan: ${accent === 'US' ? 'Amerikan' : 'İngiliz'}. Değiştir">${accent}</button>
        <button type="button" class="btn-icon" id="speech-coach-close-btn" onclick="window.APP.closeSpeechCoach()" aria-label="Kapat">${renderIcon('cross', 20)}</button>
      </header>
      <div class="sheet-body coach">
        <section class="word-head">
          <div><h3 lang="en">${escapeHtml(w.en)}</h3><p><span class="ipa">${escapeHtml(w.phonetic || '')}</span> ${escapeHtml(w.tr || '')}</p></div>
          <button type="button" class="btn-icon is-filled" data-word="${escapeHtml(w.en)}" onclick="window.APP.speakWord(this.dataset.word)" aria-label="Doğru telaffuzu dinle">${renderIcon('speaker', 20)}</button>
        </section>
        ${ex ? `<p class="entry-ex" lang="en">${highlightWordInText(ex, w.en)}</p>` : ''}
        ${supported ? `
        <section class="coach-mic-stage${c.isListening ? ' listening' : ''}">
          <button type="button" class="q-mic is-round${c.isListening ? ' active' : ''}" id="coach-record-btn" onclick="window.APP.toggleCoachListening()" aria-label="${c.isListening ? 'Dinlemeyi durdur' : 'Mikrofonu aç'}">${renderIcon('mic', 30)}</button>
          <div class="wave coach-waveform${c.isListening ? ' active' : ''}" aria-hidden="true">${'<span class="wave-bar"></span>'.repeat(7)}</div>
          <p id="coach-status-text" class="${!c.isListening && c.errorMessage ? 'is-error' : ''}" ${!c.isListening && c.errorMessage ? 'role="alert"' : 'aria-live="polite"'}>${c.isListening ? (COACH_PHASE_TEXT[c.phase] || COACH_PHASE_TEXT.preparing) : (c.errorMessage ? escapeHtml(c.errorMessage) : 'Mikrofona dokun ve kelimeyi oku.')}</p>
          ${!c.isListening && c.errorCode === 'model-missing' ? `<button type="button" class="btn btn-soft btn-sm" onclick="window.APP.installSpeechModel()">Modeli kur</button>` : ''}
          <p id="coach-live-transcript" class="coach-heard" lang="en">${escapeHtml(c.interimTranscript || '')}</p>
        </section>` : `
        <section class="explain"><h3>Bu tarayıcı konuşmayı tanımıyor</h3><p>Kelimeyi dinleyip kendi sesini kaydedebilirsin. Puanlama için Chrome, Edge ya da Safari kullan.</p></section>`}
        <div id="speech-eval-slot">${ev ? `
          <section class="explain${ev.score >= 70 ? ' is-right' : ''}">
            <h3>${escapeHtml(ev.title)}${maarif ? '' : ` <span>${ev.score}/100</span>`}</h3>
            <p>${escapeHtml(ev.message)}</p>
            <dl class="entry-facts"><div><dt>Hedef</dt><dd lang="en">${escapeHtml(w.en)}</dd></div><div><dt>Duyulan</dt><dd lang="en">${escapeHtml(ev.spoken)}</dd></div></dl>
            <footer><button type="button" class="btn btn-ink btn-sm" onclick="window.APP.startCoachListening()">${renderIcon('mic', 16)} Yeniden söyle</button><button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.closeSpeechCoach()">Tamam</button></footer>
          </section>` : ''}</div>
        ${renderSelfRecordBlock(supported)}
      </div>`;
    if (hadFocus) document.getElementById('coach-record-btn')?.focus({ preventScroll: true });
  }

  function renderSelfRecordBlock(isSupported) {
    const show = isSelfRecordingSupported() && (!isSupported || isRecognitionServiceError(COACH_STATE.errorCode) || COACH_STATE.recordState !== 'idle');
    if (!show || !COACH_STATE.targetWord) return '';
    const isRec = COACH_STATE.recordState === 'recording';
    const hasRec = COACH_STATE.recordState === 'ready' && COACH_STATE.recordUrl;
    return `
      <section class="coach-self">
        <h3>Kaydet ve karşılaştır</h3>
        <p>${isRec ? 'Kayıt sürüyor. Kelimeyi söyle, en fazla 5 saniye.' : 'Kendi sesini kaydet, doğru telaffuzla yan yana dinle.'}</p>
        <button type="button" class="btn btn-soft btn-sm" onclick="window.APP.toggleCoachSelfRecording()">${isRec ? `${renderIcon('cross', 16)} Kaydı bitir` : `${renderIcon('mic', 16)} ${hasRec ? 'Yeniden kaydet' : 'Sesimi kaydet'}`}</button>
        ${hasRec ? `<audio controls src="${COACH_STATE.recordUrl}"></audio>` : ''}
      </section>`;
  }

  function toggleCoachSelfRecording() {
    toggleSelfRecording((state, payload) => {
      if (!COACH_STATE.active) return;
      if (state === 'recording') {
        COACH_STATE.recordState = 'recording';
      } else if (state === 'ready') {
        COACH_STATE.recordState = 'ready';
        COACH_STATE.recordUrl = payload;
      } else {
        COACH_STATE.recordState = 'idle';
        COACH_STATE.errorMessage = payload;
      }
      renderSpeechCoachDialog();
    });
  }

  function toggleCoachListening() {
    if (COACH_STATE.isListening) {
      stopCoachListening();
    } else {
      startCoachListening();
    }
  }

  function startCoachListening() {
    if (!COACH_STATE.targetWord) return;

    COACH_STATE.interimTranscript = '';
    COACH_STATE.finalTranscript = '';
    COACH_STATE.errorMessage = '';
    COACH_STATE.errorCode = '';
    COACH_STATE.lastEvaluation = null;
    COACH_STATE.isListening = true;
    COACH_STATE.phase = 'preparing';
    if (COACH_STATE.recordState === 'recording') discardSelfRecording();
    if (COACH_STATE.recordState !== 'ready') COACH_STATE.recordState = 'idle';
    renderSpeechCoachDialog();

    const targetEn = COACH_STATE.targetWord.en;
    const accentCode = (STATE.settings.accent || 'en-GB').includes('US') ? 'en-US' : 'en-GB';

    startSpeechSession({
      lang: accentCode,
      onPhase: (phase) => {
        if (!COACH_STATE.active || !COACH_STATE.isListening) return;
        COACH_STATE.phase = phase;
        const statusEl = document.getElementById('coach-status-text');
        if (statusEl) statusEl.textContent = COACH_PHASE_TEXT[phase] || '';
        const stage = document.querySelector('.coach-mic-stage');
        if (stage) stage.classList.toggle('processing', phase === 'processing');
      },
      onLevel: (level) => {
        renderLevelBars(document.querySelector('#speech-coach-dialog .coach-waveform'), level);
      },
      onInterim: (text) => {
        COACH_STATE.interimTranscript = text;
        const transcriptEl = document.getElementById('coach-live-transcript');
        if (transcriptEl && text) {
          transcriptEl.textContent = text;
        }
      },
      onError: (code, message) => {
        COACH_STATE.isListening = false;
        COACH_STATE.errorMessage = message;
        COACH_STATE.errorCode = code;
        if (COACH_STATE.active) renderSpeechCoachDialog();
      },
      onEnd: (alternatives, errored) => {
        COACH_STATE.isListening = false;
        if (!COACH_STATE.active) return;

        if (!errored && alternatives.length) {
          const best = pickBestSpokenAlternative(alternatives, targetEn);
          COACH_STATE.finalTranscript = best.spoken;
          COACH_STATE.interimTranscript = best.spoken;
          COACH_STATE.lastEvaluation = best.evalResult;

          STATE.userData.stats.speakingAttempts = (STATE.userData.stats.speakingAttempts || 0) + 1;
          if (best.evalResult.score >= 70) {
            STATE.userData.stats.speakingSuccesses = (STATE.userData.stats.speakingSuccesses || 0) + 1;
            playSound('correct');
          } else {
            playSound('wrong');
          }
          saveUserData();
        } else if (!errored) {
          COACH_STATE.errorMessage = getSpeechErrorMessage('no-speech');
        }

        renderSpeechCoachDialog();
      }
    });
  }

  /** Çevrimdışı konuşma modelini (tar.gz) kullanıcıya seçtirip kurar; sonra Koç'u günceller. */
  function installSpeechModel() {
    pickAndInstallSpeechModel().then(() => {
      COACH_STATE.errorMessage = 'Model kuruldu. Mikrofona dokunup kelimeyi okuyabilirsiniz.';
      COACH_STATE.errorCode = '';
      if (COACH_STATE.active) renderSpeechCoachDialog();
    }).catch((e) => {
      COACH_STATE.errorMessage = 'Model kurulamadı: ' + ((e && e.message) || e);
      if (COACH_STATE.active) renderSpeechCoachDialog();
    });
  }

  function stopCoachListening() {
    // Dinlemeyi bitir; o ana kadar duyulan değerlendirilir (onEnd arayüzü günceller)
    stopSpeechSession();
  }

  // ==========================================================================
  // Persistence Helpers
  // ==========================================================================
  function saveUserData() {
    try {
      localStorage.setItem('mk_learned', JSON.stringify(Array.from(STATE.userData.learned)));
      localStorage.setItem('mk_review', JSON.stringify(Array.from(STATE.userData.review)));
      localStorage.setItem('mk_starred', JSON.stringify(Array.from(STATE.userData.starred)));
      localStorage.setItem('mk_stats', JSON.stringify(STATE.userData.stats));
      localStorage.setItem('mk_activity_log', JSON.stringify(STATE.userData.activityLog || []));
      localStorage.setItem('mk_current_day', STATE.currentDay.toString());
      localStorage.setItem('mk_current_day_date', mkLocalDateKey());
      localStorage.setItem('mk_srs', JSON.stringify(STATE.userData.srs || {}));
      localStorage.setItem('mk_mistakes', JSON.stringify(STATE.userData.mistakes || {}));
      localStorage.setItem('mk_notebooks', JSON.stringify(STATE.userData.notebooks || {}));
      if (STATE.userData.notebookDailyCount != null) localStorage.setItem('mk_notebook_daily', JSON.stringify(STATE.userData.notebookDailyCount));
      else localStorage.removeItem('mk_notebook_daily');
      if (STATE.userData.notebookDay != null) localStorage.setItem('mk_notebook_day', JSON.stringify(STATE.userData.notebookDay));
      else localStorage.removeItem('mk_notebook_day');
      localStorage.setItem('mk_schema_version', String(SCHEMA_VERSION));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  // ==========================================================================
  // VERİ YEDEKLEME, GERİ YÜKLEME VE SIFIRLAMA
  // ==========================================================================

  function readJSONKey(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }

  function exportProgress() {
    try {
      const payload = {
        learnish_backup: true,
        schema: SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        settings: {
          accent: STATE.settings.accent,
          speed: STATE.settings.speed,
          theme: STATE.settings.theme,
          soundEffects: STATE.settings.soundEffects
        },
        userData: {
          learned: Array.from(STATE.userData.learned),
          review: Array.from(STATE.userData.review),
          starred: Array.from(STATE.userData.starred),
          stats: STATE.userData.stats,
          activityLog: STATE.userData.activityLog,
          srs: STATE.userData.srs,
          mistakes: STATE.userData.mistakes,
          notebooks: STATE.userData.notebooks,
          notebookDailyCount: STATE.userData.notebookDailyCount,
          notebookDay: STATE.userData.notebookDay,
          mentorLog: readJSONKey('mk_mentor_log'),
          mentorFlags: readJSONKey('mk_mentor_flags'),
          grammarProgress: readJSONKey('mk_grammar_progress'),
          spellingBeeReview: readJSONKey('spb_review'),
          spellingBeeStats: readJSONKey('spb_stats')
        },
        currentDay: STATE.currentDay,
        activeModule: STATE.activeModule,
        selectedGrade: STATE.selectedGrade
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `learnish-yedek-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      _showToast('İlerleme yedeği indirildi.', 'success');
    } catch (e) {
      _showToast('Dışa aktarma hatası: ' + e.message, 'error');
    }
  }

  function importProgress() {
    document.getElementById('import-file-input')?.click();
  }

  function handleImportFile(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data || !data.learnish_backup) throw new Error('Geçersiz Learnish yedeği.');
        if (!confirm('Bu yedek mevcut tüm ilerlemenizin üzerine yazacak. Devam etmek istiyor musunuz?')) { input.value = ''; return; }

        // Veriyi yükle
        const ud = data.userData || {};
        STATE.userData.learned = new Set(Array.isArray(ud.learned) ? ud.learned : []);
        STATE.userData.review = new Set(Array.isArray(ud.review) ? ud.review : []);
        STATE.userData.starred = new Set(Array.isArray(ud.starred) ? ud.starred : []);
        STATE.userData.stats = Object.assign({ quizzesPlayed: 0, correctAnswers: 0, totalQuestions: 0, bestStreak: 0 }, ud.stats || {});
        STATE.userData.activityLog = Array.isArray(ud.activityLog) ? ud.activityLog : [];
        STATE.userData.srs = ud.srs && typeof ud.srs === 'object' ? ud.srs : {};
        STATE.userData.mistakes = ud.mistakes && typeof ud.mistakes === 'object' ? ud.mistakes : {};
        STATE.userData.notebooks = ud.notebooks && typeof ud.notebooks === 'object' ? ud.notebooks : {};
        STATE.userData.notebookDailyCount = typeof ud.notebookDailyCount === 'number' ? ud.notebookDailyCount : null;
        STATE.userData.notebookDay = ud.notebookDay && typeof ud.notebookDay === 'object' ? ud.notebookDay : null;
        // Mentor günlüğü/bayrakları: yedekte yoksa silinir ki Mentor içe aktarılan ilerlemeden yeniden kurulsun
        [['mk_mentor_log', ud.mentorLog], ['mk_mentor_flags', ud.mentorFlags], ['mk_grammar_progress', ud.grammarProgress], ['spb_review', ud.spellingBeeReview], ['spb_stats', ud.spellingBeeStats]].forEach(([k, v]) => {
          try { if (v && typeof v === 'object') localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch (_) {}
        });

        if (data.settings) {
          if (data.settings.accent) STATE.settings.accent = data.settings.accent;
          if (data.settings.theme) {
            STATE.settings.theme = data.settings.theme;
            document.documentElement.setAttribute('data-theme', STATE.settings.theme);
          }
        }
        if (data.currentDay) STATE.currentDay = data.currentDay;
        if (data.activeModule) STATE.activeModule = data.activeModule;
        if (data.selectedGrade) STATE.selectedGrade = data.selectedGrade;

        saveUserData();
        input.value = '';
        _showToast('Yedek başarıyla geri yüklendi!', 'success');
        setTimeout(() => location.reload(), 1200);
      } catch (err) {
        _showToast('Geri yükleme hatası: ' + err.message, 'error');
        input.value = '';
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!confirm('Tüm öğrenme ilerlemeniz, hata defteriniz ve istatistikleriniz silinecek.\nBu işlem GERİ ALINAMAZ. Devam etmek istiyor musunuz?')) return;
    if (!confirm('Emin misiniz? Bu işlemi geri alamazsınız.')) return;
    const keysToRemove = ['mk_learned', 'mk_review', 'mk_starred', 'mk_stats', 'mk_activity_log', 'mk_srs', 'mk_mistakes', 'mk_notebooks', 'mk_notebook_daily', 'mk_notebook_day', 'mk_current_day', 'mk_current_day_date', 'mk_schema_version', 'mk_mentor_log', 'mk_mentor_flags', 'mk_grammar_progress', 'spb_review', 'spb_stats'];
    keysToRemove.forEach(k => { try { localStorage.removeItem(k); } catch (_) {} });
    _showToast('Tüm ilerleme sıfırlandı. Sayfa yenileniyor...', 'success');
    setTimeout(() => location.reload(), 1000);
  }

  function _showToast(msg, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast is-${type}`;
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function logActivity(moduleTitle, resultText) {
    if (!STATE.userData.activityLog) STATE.userData.activityLog = [];
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    STATE.userData.activityLog.unshift({
      date: dateStr,
      module: moduleTitle,
      result: resultText
    });
    if (STATE.userData.activityLog.length > 8) {
      STATE.userData.activityLog = STATE.userData.activityLog.slice(0, 8);
    }
    saveUserData();
  }

  function updateWordCardDOM(wordId) {
    wordId = parseInt(wordId, 10);
    syncLibrarySpine(wordId);
    const on = { learned: STATE.userData.learned.has(wordId), review: STATE.userData.review.has(wordId), star: STATE.userData.starred.has(wordId) };
    document.querySelectorAll(`[data-id="${wordId}"]`).forEach(card => {
      if (card.classList && card.classList.contains('entry')) card.classList.toggle('is-learned', on.learned);
    });
    document.querySelectorAll(`[data-word-id="${wordId}"]`).forEach(btn => {
      const kind = btn.getAttribute('data-toggle');
      btn.setAttribute('aria-pressed', String(!!on[kind]));
      const svg = kind === 'star' && btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', on.star ? 'currentColor' : 'none');
    });
    if (STATE.currentView === 'daily') syncDailyProgress();
    syncCommandBar();
    syncDirectoryStatusChips();
  }

  function dayStepsHtml(day) {
    const done = day.words.length > 0 && day.learned === day.words.length;
    return `
      <p><span>${done ? 'Günün kelimeleri tamam' : 'Günün ilerlemesi'}</span><b>${day.learned}/${day.words.length}</b></p>
      <div class="steps" role="progressbar" aria-label="Günün ilerlemesi" aria-valuemin="0" aria-valuemax="${day.words.length}" aria-valuenow="${day.learned}">${day.words.map(w => `<i class="${STATE.userData.learned.has(w.id) ? 'is-on' : ''}"></i>`).join('')}</div>`;
  }

  function syncDailyProgress() {
    const day = getDayPack(), el = document.getElementById('daily-steps');
    if (el) el.innerHTML = dayStepsHtml(day);
    // Günün tüm kelimeleri bitince Mentor bir kez kutlar (modül+gün başına)
    if (!day.words.length || day.learned < day.words.length) return;
    const key = 'mk_buddy_dayDone_' + STATE.activeModule + '_' + STATE.currentDay;
    try {
      if (localStorage.getItem(key) === '1') return;
      localStorage.setItem(key, '1');
    } catch (e) {}
    setTimeout(() => Buddy.react('dailyDone'), 700);
  }

  function toggleLearned(wordId) {
    wordId = parseInt(wordId, 10);
    const wordObj = WORDS_DATA.find(w => w.id === wordId);
    if (STATE.userData.learned.has(wordId)) {
      STATE.userData.learned.delete(wordId);
    } else {
      STATE.userData.learned.add(wordId);
      STATE.userData.review.delete(wordId);
      const modMap = {
        maarif: `MEB ${getActiveGrade()}. SINIF`,
        yds: 'YDS & YÖKDİL AKADEMİK',
        oxford: 'KELİME KÜTÜPHANESİ',
        all: 'TÜM KÜTÜPHANE'
      };
      const modTitle = modMap[STATE.activeModule] || modMap.maarif;
      const wEn = wordObj ? wordObj.en.toUpperCase() : `#${wordId}`;
      logActivity(`${modTitle} • GÜN ${STATE.currentDay}`, `KELİME DOĞRULANDI [${wEn}] • TOPLAM: ${STATE.userData.learned.size}`);
    }
    saveUserData();
    updateWordCardDOM(wordId);
    if (STATE.userData.learned.has(wordId)) Buddy.onLearned();
  }

  function toggleReview(wordId) {
    wordId = parseInt(wordId, 10);
    if (STATE.userData.review.has(wordId)) {
      STATE.userData.review.delete(wordId);
    } else {
      STATE.userData.review.add(wordId);
      STATE.userData.learned.delete(wordId);
    }
    saveUserData();
    updateWordCardDOM(wordId);
  }

  function toggleStarred(wordId) {
    wordId = parseInt(wordId, 10);
    if (STATE.userData.starred.has(wordId)) {
      STATE.userData.starred.delete(wordId);
    } else {
      STATE.userData.starred.add(wordId);
    }
    saveUserData();
    updateWordCardDOM(wordId);
  }

  // ==========================================================================
  // PEDAGOJİK HAFIZA & ARALIKLI TEKRAR MOTORU (SM-2 SRS & MISTAKE VAULT)
  // ==========================================================================

  function getTodayDateString(offsetDays = 0) {
    const d = getVirtualDate();
    if (offsetDays !== 0) {
      d.setDate(d.getDate() + offsetDays);
    }
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getWordSRSData(wordId) {
    if (!wordId) return null;
    return STATE.userData.srs[wordId] || null;
  }

  function getWordMistakeData(wordId) {
    if (!wordId) return null;
    return STATE.userData.mistakes[wordId] || null;
  }

  /**
   * SuperMemo SM-2 Algoritması
   * quality dereceleri:
   *  1: Tekrar / Zor (Again) -> interval: 1 gün, repetitions: 0, EF düşüşü
   *  4: İyi / Hatırladım (Good) -> Normal genişleme (1 -> 3 -> 6 -> interval * EF)
   *  5: Çok Kolay (Easy) -> Hızlı genişleme (3 -> 6 -> interval * EF * 1.35), EF artışı
   */
  function calculateSRS(wordId, quality) {
    wordId = parseInt(wordId, 10);
    const todayStr = getTodayDateString();
    let record = STATE.userData.srs[wordId];

    if (!record) {
      record = {
        interval: 0,
        repetitions: 0,
        easeFactor: 2.5,
        lastReview: todayStr,
        nextReview: todayStr,
        streak: 0,
        state: 'new'
      };
    }

    if (quality < 3) {
      // Zor / Tekrar: Başa döner
      record.repetitions = 0;
      record.interval = 1;
      record.easeFactor = Math.max(1.3, Number((record.easeFactor - 0.2).toFixed(2)));
      record.streak = 0;
      record.state = 'learning';
    } else if (quality === 4) {
      // İyi / Hatırladım
      if (record.repetitions === 0) {
        record.interval = 1;
      } else if (record.repetitions === 1) {
        record.interval = 3;
      } else if (record.repetitions === 2) {
        record.interval = 6;
      } else {
        record.interval = Math.min(3650, Math.max(7, Math.round(record.interval * record.easeFactor)));
      }
      record.repetitions++;
      record.streak = (record.streak || 0) + 1;
      record.state = record.interval >= 14 ? 'mastered' : 'reviewing';
    } else if (quality >= 5) {
      // Çok Kolay / Zihnimde
      if (record.repetitions === 0) {
        record.interval = 3;
      } else if (record.repetitions === 1) {
        record.interval = 6;
      } else {
        record.interval = Math.min(3650, Math.max(8, Math.round(record.interval * record.easeFactor * 1.35)));
      }
      record.repetitions++;
      record.streak = (record.streak || 0) + 1;
      record.easeFactor = Math.min(3.0, Number((record.easeFactor + 0.15).toFixed(2)));
      record.state = record.interval >= 14 ? 'mastered' : 'reviewing';
    }

    record.lastReview = todayStr;
    record.nextReview = getTodayDateString(record.interval);
    STATE.userData.srs[wordId] = record;

    // Learned ve Review Setleri ile senkronizasyon
    if (quality >= 3) {
      STATE.userData.learned.add(wordId);
      STATE.userData.review.delete(wordId);
    } else {
      STATE.userData.review.add(wordId);
      STATE.userData.learned.delete(wordId);
    }

    saveUserData();
    return record;
  }

  // ==========================================================================
  // RENKLİ DEFTERLER MODÜLÜ
  // Aktif modülde açılmış kelimeleri zorluk kademesine (kırmızı/sarı/yeşil) göre
  // çalıştıran katman. Renk kayıt anında performanstan tohumlanır, sonra yalnızca
  // Seviye Geçme Testi ile değişir. Kelime havuzuna/korpusa dokunmaz.
  // ==========================================================================

  /** Kelimenin kayıt anındaki başlangıç rengini performanstan (SRS durumu) tohumlar. Yan etkisizdir. */
  function seedNotebookColor(wordId) {
    wordId = parseInt(wordId, 10);
    const srs = STATE.userData.srs && STATE.userData.srs[wordId];
    if (srs) {
      if (srs.state === 'mastered' || (typeof srs.interval === 'number' && srs.interval >= 14)) return 'green';
      if (srs.state === 'reviewing') return 'yellow';
      return 'red'; // 'new' / 'learning' / diğer
    }
    // SRS geçmişi yok: CEFR hafif ipucu — nesnel kolay (A1/A2) kelimeyi en dibe atma
    const w = WORDS_DATA.find(x => x.id === wordId);
    const cefr = w && w.cefr;
    if (cefr === 'A1' || cefr === 'A2') return 'yellow';
    return 'red';
  }

  /** Kelimeyi Renkli Defterler'e kaydeder (idempotent). Yoksa oluşturur, varsa mevcut kaydı döndürür. */
  function enrollNotebookWord(wordId) {
    wordId = parseInt(wordId, 10);
    if (!STATE.userData.notebooks) STATE.userData.notebooks = {};
    let rec = STATE.userData.notebooks[wordId];
    if (!rec) {
      rec = {
        color: null,                 // null = henüz işaretlenmemiş (yeni)
        kolayStreak: 0,              // üst üste 🟢 Kolay sayısı
        candidate: false,           // kolayStreak >= 5 → mezuniyet adayı
        nextReview: null,           // sabit takvim tekrar tarihi
        lastReview: null,
        archived: false,
        archiveLabel: null,
        archiveDate: null,
        srcModule: STATE.activeModule,
        srcGrade: STATE.activeModule === 'maarif' ? getActiveGrade() : null,
        enrolledAt: getTodayDateString()
      };
      STATE.userData.notebooks[wordId] = rec;
      saveUserData();
    }
    return rec;
  }

  /** Kelimenin Renkli Defter kaydını döndürür (yoksa null). */
  function getNotebookRecord(wordId) {
    wordId = parseInt(wordId, 10);
    return (STATE.userData.notebooks && STATE.userData.notebooks[wordId]) || null;
  }

  /** Aktif modülün (maarifte sınıfın) mezuniyet adayları: kayıtlı ∩ !archived ∩ candidate. */
  function getNotebookCandidates() {
    if (!STATE.userData.notebooks) return [];
    const mod = STATE.activeModule;
    const grade = getActiveGrade();
    return Object.keys(STATE.userData.notebooks)
      .map(Number)
      .filter(id => {
        const r = STATE.userData.notebooks[id];
        if (!r || !r.candidate || r.archived) return false;
        if (r.srcModule == null) r.srcModule = mod; // v1 geriye-uyum: eksik kaynağı aktif modülle doldur
        if (r.srcModule !== mod) return false;
        if (mod === 'maarif' && r.srcGrade != null && r.srcGrade !== grade) return false;
        return true;
      })
      .map(id => WORDS_DATA.find(w => w.id === id))
      .filter(Boolean);
  }

  /** Renk → sabit tekrar aralığı (gün): kırmızı 1, sarı 3, yeşil 5. */
  function notebookInterval(color) {
    return color === 'green' ? 5 : (color === 'yellow' ? 3 : 1);
  }

  /**
   * Öğrencinin renkli butonu: kelimenin rengini/kademesini doğrudan belirler,
   * sabit takvimle sonraki tekrarı planlar. Üst üste 5× yeşil → mezuniyet adayı.
   * Küresel SRS'e / öğrenilenler / Hata Defterine dokunmaz (izolasyon).
   */
  function rateNotebookColor(wordId, color) {
    wordId = parseInt(wordId, 10);
    if (color !== 'red' && color !== 'yellow' && color !== 'green') return null;
    const rec = enrollNotebookWord(wordId);
    const today = getTodayDateString();
    const firstToday = rec.lastReview !== today;   // aynı gün ikinci puanlama sayacı artırmaz
    rec.color = color;
    rec.nextReview = getTodayDateString(notebookInterval(color));
    if (color === 'green') {
      if (firstToday) rec.kolayStreak = (rec.kolayStreak || 0) + 1;
      if ((rec.kolayStreak || 0) >= 5) rec.candidate = true;
    } else {
      rec.kolayStreak = 0;
    }
    rec.lastReview = today;
    saveUserData();
    Buddy.onStudy(); // defter kartı puanlaması günü "çalışıldı" sayar; SRS/yanlışlara dokunmaz
    // Oturumdaki kartı kümeden düşür; küme bitince renderFlashcardView tamamlanma ekranını gösterir (sarmalamaz).
    if (Array.isArray(STATE.filteredFlashcards)) {
      STATE.filteredFlashcards = STATE.filteredFlashcards.filter(w => w.id !== wordId);
      if (STATE.activeFlashcardIndex >= STATE.filteredFlashcards.length) {
        STATE.activeFlashcardIndex = Math.max(0, STATE.filteredFlashcards.length - 1);
      }
    }
    STATE.flashcardFlipped = false;
    renderFlashcardView(true);
    return rec;
  }

  /** Aktif modülün hedef havuzu ve günlük parti boyutu (renderDailyView ile aynı mantık). */
  function _activeModuleTargetAndBatch() {
    const module = STATE.activeModule;
    if (module === 'yds') return { targetPool: WORDS_DATA.filter(isYDSWord), batchSize: 20 };
    if (module === 'oxford') return { targetPool: WORDS_DATA.filter(isOxfordWord), batchSize: 25 };
    if (module === 'all') return { targetPool: WORDS_DATA, batchSize: 25 };
    return { targetPool: getActiveGradePool(), batchSize: 10 };
  }

  /** Aktif modülde o güne dek açılmış (birikmiş) kelimeler. */
  function getUnlockedModuleWords() {
    const { targetPool, batchSize } = _activeModuleTargetAndBatch();
    const end = Math.min(STATE.currentDay * batchSize, targetPool.length);
    return targetPool.slice(0, end);
  }

  /** Günlük çalışılacak kelime adedi (kayıtlı ayar yoksa modül parti boyutu). */
  function getNotebookDailyCount() {
    const v = STATE.userData.notebookDailyCount;
    if (typeof v === 'number' && v >= 1) return v;
    return _activeModuleTargetAndBatch().batchSize;
  }

  /** Günlük adet ayarını kalıcı yapar (1..50). */
  function setNotebookDailyCount(n) {
    n = Math.max(1, Math.min(50, parseInt(n, 10) || 1));
    STATE.userData.notebookDailyCount = n;
    saveUserData();
  }

  /** Günlük tavan durumu (bugün değilse sıfırlar). `served` = bugün servis edilen kelime id'leri (modül başına). */
  function notebookDayState() {
    const today = mkLocalDateKey();
    let d = STATE.userData.notebookDay;
    if (!d || d.date !== today) {
      d = { date: today, served: {} };
      STATE.userData.notebookDay = d;
    }
    if (!d.served) d.served = {};
    return d;
  }

  /** Bugün aktif modülde yeni kelime için kalan kota (servis edilen farklı kelime sayısına göre). */
  function getNotebookDailyRemaining() {
    const d = notebookDayState();
    const servedToday = (d.served[STATE.activeModule] || []).length;
    return Math.max(0, getNotebookDailyCount() - servedToday);
  }

  /** Aktif renkli defter çalışma modu: 'mixed' (varsayılan, eski davranış) | 'new' | 'review'. */
  function getNotebookStudyMode() {
    const m = STATE.userData.notebookStudyMode;
    return (m === 'new' || m === 'review') ? m : 'mixed';
  }

  /** Çalışma modunu kalıcı yapar; "Bugünü Çalış" bir dahaki açılışta da bu modu kullanır. */
  function setNotebookStudyMode(mode) {
    if (mode !== 'mixed' && mode !== 'new' && mode !== 'review') return;
    STATE.userData.notebookStudyMode = mode;
    saveUserData();
  }

  /**
   * O günün çalışma kümesi (aktif modül, arşiv hariç). Seçili moda göre üç farklı kaynaktan gelir:
   *  - 'mixed'  : eski/varsayılan davranış — due (tekrarı gelen) ESKİ kelimeler + kalan kotaya YENİ kelime.
   *  - 'new'    : yalnızca hiç çalışılmamış YENİ kelimeler (eski tekrarları atlar, onları tüketmez).
   *  - 'review' : yalnızca DAHA ÖNCE deftere kaydedilmiş (renklendirilmiş/adaylaşmış dahil) ESKİ
   *               kelimelerden tekrarı gelenler — hiç yeni kelime kaydetmez, böylece seviye geçme
   *               testine gidecek adaylar da dahil olmak üzere eski kelimeler "yeni kelime" tarafından
   *               kota içinde bastırılmaz.
   * Kota kelime-id bazlı idempotenttir: aynı gün tekrar "Bugünü Çalış" aynı (puanlanmamış) kelimeleri
   * getirir, günde farklı kelime sayısını adedle sınırlar — bu, üç mod için de ortaktır.
   */
  function buildNotebookDailySet(mode) {
    const m = mode || getNotebookStudyMode();
    if (m === 'new') return _buildNotebookNewOnlySet();
    if (m === 'review') return _buildNotebookReviewOnlySet();
    return _buildNotebookMixedSet();
  }

  function _buildNotebookMixedSet() {
    const unlocked = getUnlockedModuleWords();
    const today = mkLocalDateKey();
    const mod = STATE.activeModule;
    const d = notebookDayState();
    const served = d.served[mod] = d.served[mod] || [];
    const servedSet = new Set(served);
    const N = getNotebookDailyCount();
    const isDue = rec => rec && !rec.archived && (rec.nextReview == null || rec.nextReview <= today);
    const result = [];
    const used = new Set();
    // 1) bugün servis edilmiş, hâlâ due (puanlanmamış) kelimeler — tekrar göster
    for (const w of unlocked) {
      if (!servedSet.has(w.id) || used.has(w.id)) continue;
      if (isDue(getNotebookRecord(w.id))) { used.add(w.id); result.push(w); }
    }
    // 2) kalan kota kadar henüz servis edilmemiş due kelime (yeni ise kaydedilerek)
    let added = 0;
    const remaining = Math.max(0, N - served.length);
    for (const w of unlocked) {
      if (added >= remaining) break;
      if (servedSet.has(w.id) || used.has(w.id)) continue;
      let rec = getNotebookRecord(w.id);
      if (!rec) rec = enrollNotebookWord(w.id);
      if (!isDue(rec)) continue;
      served.push(w.id); servedSet.add(w.id);
      used.add(w.id); result.push(w); added++;
    }
    if (added > 0) saveUserData();
    return result;
  }

  /** Yalnızca hiç deftere kaydedilmemiş (gerçekten yeni) kelimeler — eski tekrarları tüketmez. */
  function _buildNotebookNewOnlySet() {
    const unlocked = getUnlockedModuleWords();
    const mod = STATE.activeModule;
    const d = notebookDayState();
    const served = d.served[mod] = d.served[mod] || [];
    const servedSet = new Set(served);
    const N = getNotebookDailyCount();
    const result = [];
    const used = new Set();
    // 1) bugün bu modda servis edilmiş ama hâlâ puanlanmamış (rengi yok) kelimeler — tekrar göster
    for (const w of unlocked) {
      if (!servedSet.has(w.id) || used.has(w.id)) continue;
      const rec = getNotebookRecord(w.id);
      if (!rec || rec.color == null) { used.add(w.id); result.push(w); }
    }
    // 2) kalan kota kadar HİÇ kaydı olmayan yeni kelime (eskiden çalışılmış kelimeyi atla)
    let added = 0;
    const remaining = Math.max(0, N - served.length);
    for (const w of unlocked) {
      if (added >= remaining) break;
      if (servedSet.has(w.id) || used.has(w.id)) continue;
      if (getNotebookRecord(w.id)) continue; // zaten çalışılmış — bu modda atlanır (Geçmiş Kelimeler'de gelir)
      enrollNotebookWord(w.id);
      served.push(w.id); servedSet.add(w.id);
      used.add(w.id); result.push(w); added++;
    }
    if (added > 0) saveUserData();
    return result;
  }

  /** Aktif modülün (maarifte sınıfın) defterine kayıtlı, arşivlenmemiş, tekrarı gelen (due) kelimeleri döndürür. */
  function _notebookDueRecords() {
    const nb = STATE.userData.notebooks || {};
    const mod = STATE.activeModule;
    const grade = getActiveGrade();
    const today = mkLocalDateKey();
    const isDue = rec => rec && !rec.archived && (rec.nextReview == null || rec.nextReview <= today);
    return Object.keys(nb).map(Number).filter(id => {
      const r = nb[id];
      if (!isDue(r)) return false;
      if (r.srcModule == null) r.srcModule = mod; // v1 geriye-uyum
      if (r.srcModule !== mod) return false;
      if (mod === 'maarif' && r.srcGrade != null && r.srcGrade !== grade) return false;
      return true;
    }).map(id => ({ id, rec: nb[id] }))
      // en acil/eski tekrar önce: hiç puanlanmamış (nextReview yok) > en geride kalan tarih
      .sort((a, b) => (a.rec.nextReview || '0000-00-00').localeCompare(b.rec.nextReview || '0000-00-00'));
  }

  /** "Geçmiş Kelimeler" modunda bugün tekrar edilebilecek, daha önce çalışılmış kelime sayısı (rozet için). */
  function getNotebookReviewDueCount() {
    return _notebookDueRecords().length;
  }

  /** Aktif modülde hiç deftere kaydedilmemiş, henüz açılmış (unlocked) kelime sayısı (rozet için). */
  function getNotebookNewAvailableCount() {
    return getUnlockedModuleWords().filter(w => !getNotebookRecord(w.id)).length;
  }

  /**
   * Yalnızca DAHA ÖNCE deftere kaydedilmiş (renklendirilmiş/aday dahil) kelimelerden tekrarı
   * gelenler — hiçbir yeni kelimeyi deftere kaydetmez. En acil tekrardan başlar, böylece seviye
   * geçme testine gidecek adaylar da dahil eski kelimeler yeni kelimeler tarafından bastırılmaz.
   */
  function _buildNotebookReviewOnlySet() {
    const due = _notebookDueRecords();
    const mod = STATE.activeModule;
    const d = notebookDayState();
    const served = d.served[mod] = d.served[mod] || [];
    const servedSet = new Set(served);
    const N = getNotebookDailyCount();
    const result = [];
    const used = new Set();
    // 1) bugün servis edilmiş, hâlâ due (puanlanmamış) kelimeler — tekrar göster
    due.forEach(({ id }) => {
      if (!servedSet.has(id) || used.has(id)) return;
      const w = WORDS_DATA.find(x => x.id === id);
      if (w) { used.add(id); result.push(w); }
    });
    // 2) kalan kota kadar henüz bugün servis edilmemiş due eski kelime (en acilden)
    let added = 0;
    const remaining = Math.max(0, N - served.length);
    due.forEach(({ id }) => {
      if (added >= remaining) return;
      if (servedSet.has(id) || used.has(id)) return;
      const w = WORDS_DATA.find(x => x.id === id);
      if (!w) return;
      served.push(id); servedSet.add(id);
      used.add(id); result.push(w); added++;
    });
    if (added > 0) saveUserData();
    return result;
  }

  /** Flash kart puanlama yönlendirici (SRS kaynakları için). Notebook kartları doğrudan rateNotebookColor çağırır. */
  function rateFlashcard(wordId, quality) {
    markFlashcardSRS(wordId, quality);
  }

  /**
   * Klavye 1/2/3 ile mevcut kartı puanlar — KAYNAĞA GÖRE YÖNLENDİRİR.
   * Notebook kaynağında yalıtılmış rateNotebookColor'a (küresel SRS'e dokunmaz),
   * diğer kaynaklarda markFlashcardSRS'e gider. (İzolasyonu korur.)
   */
  function rateCurrentFlashcardByKey(n) {
    const pool = STATE.filteredFlashcards || [];
    const w = pool[STATE.activeFlashcardIndex];
    if (!w) return;
    if (STATE.flashcardSource === 'notebook') {
      rateNotebookColor(w.id, n === 1 ? 'red' : (n === 2 ? 'yellow' : 'green'));
    } else {
      markFlashcardSRS(w.id, n === 1 ? 1 : (n === 2 ? 4 : 5));
    }
  }

  /** Renkli Defterler günlük çalışmasını flash kart motorunda başlatır. */
  /** mode verilirse ('mixed'|'new'|'review') kalıcı çalışma modunu değiştirip öyle başlatır. */
  function startNotebookFlashcards(mode) {
    if (mode) setNotebookStudyMode(mode);
    STATE.flashcardSource = 'notebook';
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    STATE.flashcardIsShuffled = false;
    STATE.flashcardFocus = true;
    switchView('flashcard');
  }

  /** Kaydın saklı kaynağından (srcModule/srcGrade) arşiv etiketi üretir. */
  function notebookArchiveLabel(rec, wordId) {
    if (!rec) return 'Arşiv';
    if (rec.srcModule === 'yds') return 'YDS & YÖKDİL';
    if (rec.srcModule === 'oxford') return 'Kütüphane';
    if (rec.srcModule === 'all') return 'Tüm Kütüphane';
    // maarif
    const grade = rec.srcGrade || getActiveGrade();
    const word = wordId != null ? WORDS_DATA.find(w => w.id === wordId) : null;
    const meta = wordId != null ? gradeWordMeta(wordId, grade) : null;
    const unit = (meta && (meta.unitTitleTr || meta.unitTitle)) || (word && (word.themeTitleTr || word.themeTitle)) || 'Genel';
    return `${grade}. Sınıf · ${unit}`;
  }

  /** Kelimeyi arşive kaldırır (mezun): aktif rotasyon/aday dışı; kaynak etiketi + tarih. */
  function archiveNotebookWord(wordId) {
    wordId = parseInt(wordId, 10);
    const r = getNotebookRecord(wordId);
    if (!r) return null;
    r.archived = true;
    r.candidate = false;
    r.archiveLabel = notebookArchiveLabel(r, wordId);
    r.archiveDate = getTodayDateString();
    saveUserData();
    return r;
  }

  /** Mezuniyet adayı sayısı (aktif modül) 20'ye ulaştıysa Seviye Geçme Testi önerilmeli. */
  function shouldOfferLevelUpTest() {
    return getNotebookCandidates().length >= 20;
  }

  /** Yalnızca mezuniyet adaylarından Seviye Geçme Testi kurar (mevcut quiz motoru). */
  function startNotebookLevelUpTest() {
    const pool = getNotebookCandidates();
    if (pool.length === 0) {
      alert('Henüz seviye atlamaya uygun kelime yok. Kelimeleri çalışmaya devam edin.');
      return;
    }
    const shuffled = shuffleArray(pool);
    const selectedTargets = shuffled.slice(0, Math.min(10, shuffled.length));
    const questions = selectedTargets.map(target => {
      const distractors = pickDistractors(target, 3, pool);
      const options = [target, ...distractors]
        .sort(() => Math.random() - 0.5)
        .map(w => ({ id: w.id, text: w.tr || w.en, isCorrect: w.id === target.id }));
      return { targetWord: target, clozeSentence: null, options };
    });
    STATE.quizState = {
      active: true,
      questions,
      currentIndex: 0,
      score: 0,
      streak: 0,
      mode: 'en-tr',
      source: 'notebook_levelup',
      answered: false,
      waitingFeedback: false,
      notebookArchiveQueue: []
    };
    saveQuizState();
    switchView('quiz');
  }

  // --- Renkli Defterler görünümü ---
  const NOTEBOOK_COLOR_META = {
    red:    { key: 'red',    label: 'Kırmızı', stage: 'Yeni ve zor',  every: 'Her gün sorulur',      desc: 'Henüz oturmamış, en sık tekrar edilen kelimeler.' },
    yellow: { key: 'yellow', label: 'Sarı',    stage: 'Gelişen',      every: '3 günde bir sorulur',  desc: 'Tanıdık gelmeye başlayan, pekişen kelimeler.' },
    green:  { key: 'green',  label: 'Yeşil',   stage: 'Rahat',        every: '5 günde bir sorulur',  desc: 'Rahat hatırladığın, seyrek sorulan kelimeler.' }
  };

  /** Aktif modülün (maarifte sınıfın), arşivlenmemiş kelimelerini renge göre gruplar. */
  function _notebookWordsByColor() {
    const buckets = { red: [], yellow: [], green: [] };
    const nb = STATE.userData.notebooks || {};
    const mod = STATE.activeModule;
    const grade = getActiveGrade();
    Object.keys(nb).forEach(idStr => {
      const rec = nb[idStr];
      if (!rec || rec.archived || !buckets[rec.color]) return;
      if (rec.srcModule == null) rec.srcModule = mod; // v1 geriye-uyum
      if (rec.srcModule !== mod) return;
      if (mod === 'maarif' && rec.srcGrade != null && rec.srcGrade !== grade) return;
      const w = WORDS_DATA.find(x => x.id === parseInt(idStr, 10));
      if (w) buckets[rec.color].push({ word: w, rec });
    });
    return buckets;
  }

  /** TÜM modüllerin arşivlenmiş kelimelerini archiveLabel'a göre gruplar. */
  function _notebookArchiveGroups() {
    const groups = {};
    const nb = STATE.userData.notebooks || {};
    Object.keys(nb).forEach(idStr => {
      const rec = nb[idStr];
      if (!rec || !rec.archived) return;
      const label = rec.archiveLabel || 'Arşiv';
      const w = WORDS_DATA.find(x => x.id === parseInt(idStr, 10));
      if (!w) return;
      (groups[label] = groups[label] || []).push({ word: w, rec });
    });
    return groups;
  }

  function _notebookRow(item) {
    const w = item.word, rec = item.rec, streak = Math.min(5, rec.kolayStreak || 0);
    return `
      <li class="nb-row">
        <button type="button" class="entry-say" data-word="${escapeHtml(w.en)}" onclick="window.APP.speakWord(this.dataset.word)" aria-label="Dinle: ${escapeHtml(w.en)}">${renderIcon('speaker', 16)}</button>
        <strong lang="en">${escapeHtml(w.en)}</strong>
        <span>${escapeHtml(w.tr || '')}</span>
        ${rec.candidate ? '<span class="badge is-ink">Sınava hazır</span>' : `<span class="nb-streak" role="img" aria-label="Üst üste kolay: ${streak}/5">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= streak ? 'is-on' : ''}"></i>`).join('')}</span>`}
      </li>`;
  }

  function toggleNotebook(color) {
    STATE.openNotebook = STATE.openNotebook === color ? null : color;
    renderNotebooksView();
    document.querySelector(`.nb-cover[data-notebook-color="${color}"]`)?.focus();
  }

  function renderNotebooksView() {
    const container = document.getElementById('view-notebooks');
    if (!container) return;
    const buckets = _notebookWordsByColor();
    const total = buckets.red.length + buckets.yellow.length + buckets.green.length;
    const ready = getNotebookCandidates().length;
    const dailyCount = getNotebookDailyCount();
    const reviewDue = getNotebookReviewDueCount();
    const mode = getNotebookStudyMode();
    const open = NOTEBOOK_COLOR_META[STATE.openNotebook] || null;
    const openItems = open ? buckets[open.key] : [];

    const cover = key => {
      const m = NOTEBOOK_COLOR_META[key], n = buckets[key].length, isOpen = !!open && open.key === key;
      return `
        <button type="button" class="nb-cover" data-notebook-color="${key}" aria-expanded="${isOpen}" aria-controls="nb-pages" onclick="window.APP.toggleNotebook('${key}')">
          <span class="nb-plate"><strong>${m.label}</strong><small>${m.stage}</small></span>
          <b>${n}</b><small class="nb-unit">kelime</small>
          <span class="nb-when">${m.every}</span>
        </button>`;
    };

    const archive = _notebookArchiveGroups();
    const labels = Object.keys(archive);
    container.innerHTML = `
      <section class="panel nb-desk">
        <div class="nb-intro">
          <h2>Kelimelerin hangi defterde?</h2>
          <p>Kartlarda verdiğin her puan kelimeyi bir deftere taşır. Beş kez üst üste kolay dediğin kelime sınava hazır olur.</p>
        </div>
        <div class="nb-shelf">${['red', 'yellow', 'green'].map(cover).join('')}</div>
        <section class="nb-pages" id="nb-pages" ${open ? '' : 'hidden'}>
          ${open ? `
          <h3>${open.label} defteri</h3>
          <p>${open.desc}</p>
          ${openItems.length ? `<ul>${openItems.slice(0, 60).map(_notebookRow).join('')}</ul>${openItems.length > 60 ? `<p>${openItems.length - 60} kelime daha var.</p>` : ''}` : '<p class="nb-none">Bu defter boş. Kartlarda puan verdikçe dolacak.</p>'}` : ''}
        </section>
      </section>

      <section class="nb-work">
        <article class="panel nb-start">
          <header><h3>Bugünün kümesi</h3><p>Tekrarı gelen kelimeler önce gelir, kalan yer yeni kelimelerle dolar.</p></header>
          <div class="stepper">
            <label for="nb-daily-count">Günlük kelime</label>
            <input type="number" id="nb-daily-count" class="nb-daily-input" min="1" max="50" value="${dailyCount}" onchange="window.APP.setNotebookDailyCount(this.value); window.APP.renderNotebooksView();">
          </div>
          <footer class="desk-actions">
            <button type="button" class="btn btn-primary" onclick="window.APP.startNotebookFlashcards('mixed')" ${mode === 'mixed' ? 'aria-current="true"' : ''}>${renderIcon('play', 16)} Karışık çalış (${dailyCount})</button>
            <button type="button" class="btn btn-soft" onclick="window.APP.startNotebookFlashcards('new')" ${mode === 'new' ? 'aria-current="true"' : ''}>Yalnız yeni (${getNotebookNewAvailableCount()})</button>
            <button type="button" class="btn btn-soft" onclick="window.APP.startNotebookFlashcards('review')" ${mode === 'review' ? 'aria-current="true"' : ''}>Yalnız tekrar (${reviewDue})</button>
          </footer>
        </article>
        <article class="panel nb-exam${ready >= 20 ? ' is-open' : ''}">
          <header><h3>Seviye Atlama Sınavı</h3><p>${ready >= 20
            ? `${ready} kelime sınava hazır. Doğru bildiklerin arşive kalkar, bilemediklerin defterinde kalır.`
            : `Sınav 20 hazır kelimeyle açılır. ${20 - ready} kelime kaldı.`}</p></header>
          <progress max="20" value="${Math.min(20, ready)}" aria-label="Sınava hazır kelime"></progress>
          <footer>
            <b>${Math.min(ready, 999)}/20</b>
            ${shouldOfferLevelUpTest() ? `<button type="button" class="btn btn-ink" onclick="window.APP.startNotebookLevelUpTest()">${renderIcon('rocket', 18)} Sınava gir</button>` : ''}
          </footer>
        </article>
      </section>

      ${total === 0 ? `<p class="hint-line">${renderIcon('zap', 16)} Defterlerin boş. "Karışık çalış" ile ilk kartını puanla.</p>` : ''}

      ${labels.length ? `
      <section class="panel nb-archive">
        <h3>Arşiv: ${labels.reduce((n, l) => n + archive[l].length, 0)} kelime sınavı geçti</h3>
        ${labels.map(label => {
          const items = archive[label], date = (items[0].rec && items[0].rec.archiveDate) || '';
          return `
          <details data-nb-archive-group="${escapeHtml(label)}">
            <summary><strong>${escapeHtml(label)}</strong><span>${items.length} kelime${date ? `, ${escapeHtml(date)}` : ''}</span>${renderIcon('chevronDown', 18)}</summary>
            <p lang="en">${items.slice(0, 60).map(it => `<span class="badge">${escapeHtml(it.word.en)}</span>`).join(' ')}${items.length > 60 ? ` <span>ve ${items.length - 60} kelime daha</span>` : ''}</p>
          </details>`;
        }).join('')}
      </section>` : ''}`;
  }

  /**
   * Hata Defterine yanlış cevap kaydı
   */
  function recordMistake(wordId, context = 'quiz') {
    wordId = parseInt(wordId, 10);
    const todayStr = getTodayDateString();
    let mistake = STATE.userData.mistakes[wordId];

    if (!mistake) {
      mistake = {
        wrongCount: 1,
        lastWrongDate: todayStr,
        context: context,
        consecutiveCorrect: 0,
        cleared: false
      };
    } else {
      mistake.wrongCount = (mistake.wrongCount || 0) + 1;
      mistake.lastWrongDate = todayStr;
      mistake.context = context;
      mistake.consecutiveCorrect = 0;
      mistake.cleared = false;
    }

    STATE.userData.mistakes[wordId] = mistake;
    STATE.userData.review.add(wordId);
    saveUserData();
    return mistake;
  }

  /**
   * Hata Defterindeki kelime doğru bilindiğinde
   * 2 ardışık doğru cevap kelimeyi "Kurtarılmış / Temizlenmiş" kılar.
   */
  function recordMistakeSuccess(wordId) {
    wordId = parseInt(wordId, 10);
    const mistake = STATE.userData.mistakes[wordId];
    if (!mistake || mistake.cleared) return null;

    mistake.consecutiveCorrect = (mistake.consecutiveCorrect || 0) + 1;
    let justCleared = false;

    if (mistake.consecutiveCorrect >= 2) {
      mistake.cleared = true;
      justCleared = true;
      const wObj = WORDS_DATA.find(w => w.id === wordId);
      const wName = wObj ? wObj.en.toUpperCase() : '#' + wordId;
      logActivity(
        'KURTARMA KAMPI • HATA DEFTERİ',
        `KURTARILDI: [${wName}] 2 kez üst üste doğru bilinerek Hata Defterinden temizlendi!`
      );
      Buddy.onRecovered();
    }

    saveUserData();
    return { cleared: justCleared, mistake };
  }

  /**
   * Mentor mini testi (aynı kelimeye 3 soru) tek bir tekrar sayılır (spec §9.1).
   * learned'de olmayan kelime bu yoldan ASLA learned'e girmez (tekrarlanan 3/3 dahil): doğruysa SRS kaydı
   * "learning" olarak yazılır/tazelenir; yanlışsa calculateSRS(…,1) (learned'e eklemez) + Hata Defteri.
   */
  function applyMentorQuizResult(wordId, allCorrect) {
    wordId = parseInt(wordId, 10);
    if (allCorrect && !STATE.userData.learned.has(wordId)) {
      // calculateSRS(id,4) learned'e ekleyeceği için kullanılmaz; kayıt elle "learning", yarın tekrar
      STATE.userData.srs[wordId] = Object.assign({ repetitions: 0, easeFactor: 2.5, streak: 0 }, STATE.userData.srs[wordId],
        { interval: 1, lastReview: getTodayDateString(), nextReview: getTodayDateString(1), state: 'learning' });
      recordMistakeSuccess(wordId);
    } else if (allCorrect) {
      calculateSRS(wordId, 4);
      recordMistakeSuccess(wordId);
    } else {
      calculateSRS(wordId, 1);
      recordMistake(wordId, 'mentor');
    }
    try { Buddy.brain().recordAnswer(wordId, allCorrect, 'mentor'); } catch (e) { console.warn('[Mentor]', e); }
    saveUserData();
  }

  function startMentorQuiz(wordIds) {
    STATE.mentorQuizIds = Array.isArray(wordIds) ? wordIds : [];
    STATE.quizState.active = false;
    switchView('quiz');
    startQuiz('mentor_set');
  }

  function getMentorStudiedDays() { return Buddy.studiedDays(); }

  function getStudyStreak() {
    const days = getMentorStudiedDays(), d = new Date();
    const key = () => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!days.has(key())) d.setDate(d.getDate() - 1); // bugün henüz çalışılmadıysa seri dünden sayılır
    let n = 0;
    while (days.has(key())) { n += 1; d.setDate(d.getDate() - 1); }
    return n;
  }

  /**
   * Bugün aralıklı tekrarı gelmiş kelimeleri listeler
   */
  function getSRSDueWords(moduleFilter = null) {
    const todayStr = getTodayDateString();
    const activeMod = moduleFilter || STATE.activeModule;

    let pool = WORDS_DATA;
    if (activeMod === 'maarif') pool = getActiveGradePool();
    else if (activeMod === 'yds') pool = WORDS_DATA.filter(isYDSWord);
    else if (activeMod === 'oxford') pool = WORDS_DATA.filter(isOxfordWord);

    return pool.filter(w => {
      const srs = STATE.userData.srs[w.id];
      if (srs && srs.nextReview <= todayStr) return true;
      // Kullanıcı kelimeyi tekrar listesine almış ama henüz SRS kaydı yoksa bugün due say
      if (!srs && STATE.userData.review.has(w.id)) return true;
      return false;
    });
  }

  /**
   * Hata Defterindeki aktif (kurtarılmamış) kelimeleri hata sıklığına göre döndürür
   */
  function getActiveMistakeWords(moduleFilter = null) {
    const activeMod = moduleFilter || STATE.activeModule;

    let pool = WORDS_DATA;
    if (activeMod === 'maarif') pool = getActiveGradePool();
    else if (activeMod === 'yds') pool = WORDS_DATA.filter(isYDSWord);
    else if (activeMod === 'oxford') pool = WORDS_DATA.filter(isOxfordWord);

    const mistakeEntries = Object.entries(STATE.userData.mistakes)
      .filter(([id, m]) => !m.cleared && m.wrongCount > 0)
      .map(([id, m]) => ({ id: parseInt(id, 10), ...m }));

    mistakeEntries.sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0));

    const validIds = new Set(mistakeEntries.map(m => m.id));
    return pool
      .filter(w => validIds.has(w.id))
      .sort((a, b) => {
        const countA = STATE.userData.mistakes[a.id]?.wrongCount || 0;
        const countB = STATE.userData.mistakes[b.id]?.wrongCount || 0;
        return countB - countA;
      });
  }

  /**
   * Aralıklı Tekrar İstatistikleri
   */
  function getSRSStats(moduleFilter = null) {
    const todayStr = getTodayDateString();
    const activeMod = moduleFilter || STATE.activeModule;

    let pool = WORDS_DATA;
    if (activeMod === 'maarif') pool = getActiveGradePool();
    else if (activeMod === 'yds') pool = WORDS_DATA.filter(isYDSWord);
    else if (activeMod === 'oxford') pool = WORDS_DATA.filter(isOxfordWord);

    let dueCount = 0;
    let newCount = 0;
    let learningCount = 0;
    let reviewingCount = 0;
    let masteredCount = 0;

    const countedIds = new Set();
    pool.forEach(w => {
      countedIds.add(w.id);
      const srs = STATE.userData.srs[w.id];
      if (!srs) {
        if (STATE.userData.review.has(w.id)) {
          dueCount++;
          learningCount++;
        } else if (STATE.userData.learned.has(w.id)) {
          reviewingCount++;
        } else {
          newCount++;
        }
      } else {
        if (srs.nextReview <= todayStr) dueCount++;
        if (srs.state === 'mastered' || srs.interval >= 14) {
          masteredCount++;
        } else if (srs.state === 'reviewing' || srs.interval >= 4) {
          reviewingCount++;
        } else {
          learningCount++;
        }
      }
    });

    Object.keys(STATE.userData.srs).forEach(idStr => {
      const id = parseInt(idStr, 10);
      if (!countedIds.has(id)) {
        const srs = STATE.userData.srs[id];
        if (srs) {
          if (srs.nextReview <= todayStr) dueCount++;
          if (srs.state === 'mastered' || srs.interval >= 14) {
            masteredCount++;
          } else if (srs.state === 'reviewing' || srs.interval >= 4) {
            reviewingCount++;
          } else {
            learningCount++;
          }
        }
      }
    });

    const totalActive = learningCount + reviewingCount + masteredCount;
    const retentionRate = totalActive > 0 ? Math.round((masteredCount / totalActive) * 100) : 0;

    return {
      total: pool.length,
      dueCount,
      newCount,
      learningCount,
      reviewingCount,
      masteredCount,
      totalActive,
      retentionRate
    };
  }

  /**
   * Hata Defteri İstatistikleri
   */
  function getMistakeStats(moduleFilter = null) {
    const activeMod = moduleFilter || STATE.activeModule;
    let pool = WORDS_DATA;
    if (activeMod === 'maarif') pool = getActiveGradePool();
    else if (activeMod === 'yds') pool = WORDS_DATA.filter(isYDSWord);
    else if (activeMod === 'oxford') pool = WORDS_DATA.filter(isOxfordWord);

    const poolIds = new Set(pool.map(w => w.id));

    let totalMistakeEvents = 0;
    let activeMistakes = 0;
    let clearedMistakes = 0;

    Object.entries(STATE.userData.mistakes).forEach(([idStr, m]) => {
      const id = parseInt(idStr, 10);
      if (poolIds.has(id)) {
        totalMistakeEvents += (m.wrongCount || 0);
        if (m.cleared) {
          clearedMistakes++;
        } else if (m.wrongCount > 0) {
          activeMistakes++;
        }
      }
    });

    const totalTracked = activeMistakes + clearedMistakes;
    const recoveryRate = totalTracked > 0 ? Math.round((clearedMistakes / totalTracked) * 100) : 0;

    return {
      totalMistakeEvents,
      activeMistakes,
      clearedMistakes,
      totalTracked,
      recoveryRate
    };
  }

  /**
   * Pedagojik Metin Vurgulayıcı:
   * Cümle içinde hedef kelimenin kök ve eklerini vurgular.
   */
  function highlightWordInText(text, word) {
    if (!text || !word) return text || '';
    let cleanWord = word
      .replace(/\(.*?\)/g, '')
      .replace(/\b(sb|sth|to do|doing)\b/gi, '')
      .replace(/\/[a-z]+/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    if (!cleanWord) cleanWord = word.trim().toLowerCase();
    const escaped = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b(${escaped}(?:s|es|ed|d|ing)?)\\b`, 'gi');
    return text.replace(regex, '<mark class="pedagogy-word-highlight">$1</mark>');
  }

  /**
   * Sınav kaynağı/alıntı metni mi? (ör. "2020 YDS/1 · S.75 kök", "2022 Ekim · S.44-E [Ç]")
   * Bu tür köken bilgileri örnek cümle DEĞİLDİR; örnek cümle alanında gösterilmez.
   */
  function isSourceCitation(s) {
    if (!s) return false;
    s = String(s);
    var exam = /YDS|YÖKDİL|YOKDIL|YDT|TIPDİL|TIPDIL|KPDS|ÜDS|UDS/i;
    var month = /\b(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\b/i;
    if (s.indexOf('·') !== -1 && (/\bS\.\d/.test(s) || exam.test(s) || month.test(s))) return true;
    if (/\bS\.\d/.test(s) && (exam.test(s) || month.test(s) || s.indexOf('[') !== -1)) return true;
    if (/^(19|20)\d\d\s/.test(s) && exam.test(s)) return true;
    return false;
  }

  /**
   * Örnek cümleyi görüntüleme için hazırlar: tırnakları temizler;
   * metin bir sınav kaynağı/alıntısıysa boş döndürür (sahte örnek cümle gösterilmez).
   */
  function displayExample(raw) {
    if (!raw) return '';
    var s = String(raw).replace(/^["“”]|["“”]$/g, '').trim();
    return isSourceCitation(s) ? '' : s;
  }

  /**
   * Kurtarma başarısı bildirimi (Toast)
   */
  function showRecoveryToast(word) {
    _showToast(`${word.en} iki kez doğru bilindi, Hata Defteri'nden çıktı.`, 'success');
  }

  // ==========================================================================
  // Data Filtering & Helpers for YDS, Maarif & Oxford (Unified Pool)
  // ==========================================================================
  function isMaarifWord(w) {
    return Boolean(w.isMaarif || w.dataset === 'maarif' || (w.datasets && w.datasets.includes('maarif')) || (w.id && w.id <= 815));
  }

  function isOxfordWord(w) {
    return Boolean(w.isOxford || w.dataset === 'oxford' || (w.datasets && w.datasets.includes('oxford')));
  }

  function isYDSWord(w) {
    return Boolean(w.isYds || w.dataset === 'yds' || (w.datasets && w.datasets.includes('yds')) || (w.dataset === 'oxford' && (w.cefr === 'B2' || w.cefr === 'C1')));
  }

  function getWordPOS(w) {
    const p = (w.pos || w.desc || '').toLowerCase();
    // Önce sıfat/zarf kontrolü: "adverb" içinde "verb" geçtiği için aksi halde zarflar fiil sayılıyordu.
    if (p.includes('adverb') || p.includes('zarf')) return 'adj_adv';
    if (p.includes('verb') || p.includes('fiil')) return 'verb';
    if (p.includes('noun') || p.includes('isim')) return 'noun';
    if (p.includes('adj') || p.includes('sıfat') || p.includes('adv') || p.includes('zarf')) return 'adj_adv';
    return 'other';
  }

  /**
   * Akıllı çeldirici (yanlış şık) seçici.
   * Rastgele 9.000 kelime yerine hedef kelimeye benzeyen şıklar seçer; böylece soru
   * "Avustralya / foton" gibi bariz şıklarla kendiliğinden çözülmez.
   * Kademeler (yeterli şık bulunana kadar sırayla genişler):
   *   1) Aynı modül + aynı kelime türü + aynı tema (Maarif) / aynı CEFR (YDS-Oxford)
   *   2) Aynı modül + aynı kelime türü
   *   3) Aynı modül
   *   4) preferredPool (kullanıcının seçtiği havuz), en son tüm kelimeler
   * Aynı Türkçe/İngilizce karşılığa sahip şıklar elenir (iki doğru cevap çıkmasın).
   */
  const _distractorIndexCache = { maarif: null, yds: null, oxford: null };
  function _moduleOf(w) {
    if (isMaarifWord(w)) return 'maarif';
    if (w.isYds || w.dataset === 'yds') return 'yds';
    return 'oxford';
  }
  function _moduleWords(mod) {
    if (!_distractorIndexCache[mod]) {
      const test = mod === 'maarif' ? isMaarifWord : (mod === 'yds' ? (w => w.isYds || w.dataset === 'yds') : isOxfordWord);
      _distractorIndexCache[mod] = WORDS_DATA.filter(test);
    }
    return _distractorIndexCache[mod];
  }
  function _normMeaning(s) {
    return String(s || '').toLocaleLowerCase('tr').split(/[;,]/)[0].replace(/\(.*?\)/g, '').trim();
  }
  // ==========================================================================
  // SINIF (KADEME) HAVUZU — Maarif rotası 1-12. sınıfların hepsine hizmet eder.
  // Seçili sınıfın kelimeleri yıllık plandaki hafta sırasıyla (CURRICULUM_DATA.calendar) gelir.
  // Eskiden 18 yerde sabit "5. sınıf 817 kelime" listesi (isMaarifWord) kullanılıyordu.
  // ==========================================================================

  function _ensureWordIndex() {
    if (_wordIndex.size) return;
    WORDS_DATA.forEach(w => {
      const k = String(w.en || '').toLowerCase().trim();
      if (k && !_wordIndex.has(k)) _wordIndex.set(k, w);
      const c = _compactKey(k);
      if (c && !_compactIndex.has(c)) _compactIndex.set(c, w);
    });
  }

  function _compactKey(k) {
    return String(k || '').toLowerCase().replace(/[\s\-.'’]+/g, '');
  }

  function _normalizeCurriculumTerm(raw) {
    return String(raw || '').trim()
      .replace(/^[—\-\*•\s]*[A-Za-z0-9\s/&]+:\s*/, '')
      .replace(/^(verbs?|nouns?|adjectives?|adverbs?):\s*/i, '')
      .replace(/^(to|a|an)\s+/i, '')
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/[.,;:!?]+$/, '')
      .trim()
      .toLowerCase();
  }

  // Kalıcı kimlik: aynı kelime her oturumda aynı id'yi alır (öğrendim/hata defteri kayıtları bozulmaz)
  function _stableCurriculumId(key) {
    let h = 0x811c9dc5;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return 1000000 + (h % 8999999);
  }

  /**
   * Müfredat kelimesini (ör. "a notice board", "apples") kelime veritabanında bulur.
   * Yalnızca tam eşleşme ve basit çoğul eki denenir; "pen" → "open" gibi içerik eşleşmesi YAPILMAZ.
   * Veritabanında yoksa müfredat sözlüğündeki Türkçe karşılıkla bir kez oluşturulup WORDS_DATA'ya eklenir
   * (böylece id ile yapılan tüm aramalar — öğrendim, hata defteri, istatistik — çalışır).
   */
  function lookupCurriculumWord(raw) {
    if (raw && typeof raw === 'object' && raw.en) return raw;
    _ensureWordIndex();
    const key = _normalizeCurriculumTerm(raw);
    if (!key) return null;
    const variants = [key, key.replace(/^the\s+/, '')];
    if (key.length > 3 && /[^su]s$/.test(key)) variants.push(key.slice(0, -1));   // eggs → egg
    if (key.length > 4 && /ies$/.test(key)) variants.push(key.slice(0, -3) + 'y');  // cherries → cherry
    if (key.length > 4 && /(ch|sh|x|ss|o)es$/.test(key)) variants.push(key.slice(0, -2)); // boxes → box, potatoes → potato
    for (const v of variants) {
      if (_wordIndex.has(v)) return _wordIndex.get(v);
    }
    for (const v of variants) {
      const c = _compactKey(v);
      if (_compactIndex.has(c)) return _compactIndex.get(c);
    }
    const dict = (typeof window !== 'undefined' && window.CURRICULUM_DICTIONARY) || null;
    const entry = dict && (dict[key] || dict[variants[1]]);
    if (!entry || !entry.tr) return null;
    const enDisplay = entry.en || (key.charAt(0).toUpperCase() + key.slice(1));
    let id = _stableCurriculumId(key);
    while (WORDS_DATA.some(w => w.id === id)) id++;   // olası çakışmaya karşı
    const word = {
      id, no: id, en: enDisplay, tr: entry.tr,
      isMaarif: false, isOxford: false, isYds: false,
      dataset: 'meb', datasets: ['meb'],
      desc: entry.desc || '', pos: entry.pos || '', cefr: entry.cefr || '',
      cat: '', themeNum: 1, themeCode: '', themeTitle: '', themeTitleTr: '',
      phonetic: entry.phonetic || '', example: entry.example || '', definition: '',
      ydsStats: '', ydsExample: '', day: 0, alt: ''
    };
    WORDS_DATA.push(word);
    _wordIndex.set(key, word);
    _compactIndex.set(_compactKey(key), word);
    return word;
  }

  function getActiveGrade() {
    return Math.max(2, Math.min(12, parseInt(STATE.selectedGrade, 10) || 5));
  }

  function _buildGradePool(gNum) {
    const gData = window.CURRICULUM_DATA && window.CURRICULUM_DATA[gNum];
    const pool = [];
    const meta = new Map();
    const seen = new Set();
    if (!gData) return { pool, meta };
    const add = (raw, w, u) => {
      const word = lookupCurriculumWord(raw);
      if (!word || seen.has(word.id)) return;
      seen.add(word.id);
      pool.push(word);
      meta.set(word.id, {
        weekNum: w ? w.weekNum : 0,
        unitNum: u ? u.unitNum : 0,
        unitTitle: u ? u.title : '',
        unitTitleTr: u ? u.titleTr : ''
      });
    };
    const unitOf = n => gData.units.find(u => u.unitNum === n);
    // 1) Yıllık plan sırası: önce ders haftaları ve tekrar haftaları, hafta hafta
    (gData.calendar || []).forEach(w => (w.targetWords || []).forEach(t => add(t, w, unitOf(w.unitNum))));
    // 2) Haftalara düşmemiş kalan tema kelimeleri
    gData.units.forEach(u => (u.targetVocab || []).forEach(t => add(t, null, u)));
    return { pool, meta };
  }

  /** Seçili (veya verilen) sınıfın kelime havuzu, yıllık plan hafta sırasıyla. */
  function getActiveGradePool(gNum = getActiveGrade()) {
    if (!_gradePoolCache.has(gNum)) _gradePoolCache.set(gNum, _buildGradePool(gNum));
    return _gradePoolCache.get(gNum).pool;
  }

  /** Kelimenin seçili sınıftaki hafta/tema bilgisi (yoksa null). */
  function gradeWordMeta(wordId, gNum = getActiveGrade()) {
    getActiveGradePool(gNum);
    return _gradePoolCache.get(gNum).meta.get(wordId) || null;
  }

  function pickDistractors(target, count = 3, preferredPool = null) {
    const mod = _moduleOf(target);
    const pos = getWordPOS(target);
    const modWords = _moduleWords(mod);
    const sameGroup = mod === 'maarif'
      ? (w => w.themeNum === target.themeNum)
      : (w => w.cefr && w.cefr === target.cefr);

    // Seçili sınıf/kapsam havuzu verildiyse (ör. 7. sınıf müfredatı) önce oradan aynı türde şık aranır
    const pref = preferredPool && preferredPool.length >= 4 ? preferredPool : [];
    const sameUnit = w => {
      const a = gradeWordMeta(target.id), b = gradeWordMeta(w.id);
      return a && b ? a.unitNum === b.unitNum : w.cefr === target.cefr;
    };
    const tiers = [
      pref.filter(w => getWordPOS(w) === pos && sameUnit(w)),
      pref.filter(w => getWordPOS(w) === pos),
      pref,
      modWords.filter(w => getWordPOS(w) === pos && sameGroup(w)),
      modWords.filter(w => getWordPOS(w) === pos),
      modWords,
      WORDS_DATA
    ];

    const picked = [];
    const usedMeanings = new Set([_normMeaning(target.tr)]);
    const usedEn = new Set([String(target.en).toLowerCase()]);
    for (const tier of tiers) {
      if (picked.length >= count) break;
      for (const w of shuffleArray(tier)) {
        if (picked.length >= count) break;
        if (w.id === target.id || !w.tr) continue;
        const m = _normMeaning(w.tr);
        const e = String(w.en).toLowerCase();
        if (usedMeanings.has(m) || usedEn.has(e)) continue;
        picked.push(w);
        usedMeanings.add(m);
        usedEn.add(e);
      }
    }
    return picked;
  }

  /**
   * Esnek cevap karşılaştırma: büyük/küçük harf, baş/son boşluk, tek karakter yazım hataları
   * ve kısa kelimeler için Levenshtein mesafesi ile toleranslı eşleşme sağlar.
   * Kullanım: checkFlexibleAnswer(userInput, correctAnswer) → boolean
   */
  function checkFlexibleAnswer(input, correct) {
    if (!input || !correct) return false;
    const norm = s => String(s).trim().toLowerCase().replace(/[''`]/g, "'").replace(/\s+/g, ' ');
    const a = norm(input);
    const b = norm(correct);
    if (a === b) return true;
    // Tek karakter fark toleransı (ör. "abondon" = "abandon")
    if (Math.abs(a.length - b.length) > 2) return false;
    return _levenshtein(a, b) <= 1;
  }

  function _levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 1; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function extractPreposition(w) {
    if (!w.example && !w.definition) return null;
    const text = (w.example + ' ' + (w.definition || '')).toLowerCase();
    const word = w.en.toLowerCase();
    const preps = ['to', 'with', 'from', 'of', 'in', 'on', 'for', 'by', 'into', 'against', 'at', 'about', 'upon'];
    for (const prep of preps) {
      const regex = new RegExp(`\\b${word}\\s+(?:(?:somebody|someone|something|sb|sth|the|a|an|his|her|their|its)\\s+)?${prep}\\b`, 'i');
      if (regex.test(text)) {
        return `+ ${prep.toUpperCase()}`;
      }
    }
    return null;
  }

  function getWordSynonym(w) {
    if (w.synonym) return w.synonym;
    const key = w.en.toLowerCase();
    return YDS_SYNONYM_MAP[key] || '';
  }

  function getCefrBadgeHtml(level) {
    const raw = (level || 'A1').trim();
    const safeCls = `cefr-${raw.toLowerCase().replace('+', 'plus')}`;
    return `<span class="cefr-pill ${safeCls}">${raw}</span>`;
  }

  function getThemeBadgeHtml(themeCode, themeTitle) {
    return `<span class="theme-pill">${themeCode} • ${themeTitle}</span>`;
  }

  /* Öğrendim / Tekrar / Favori anahtarları: tek işaretleme, updateWordCardDOM bunları yerinde günceller. */
  function wordToggleHtml(kind, wordId, withLabel = false) {
    const t = {
      learned: { on: STATE.userData.learned.has(wordId), fn: 'toggleLearned', icon: 'check', label: 'Öğrendim' },
      review: { on: STATE.userData.review.has(wordId), fn: 'toggleReview', icon: 'repeat', label: 'Tekrar' },
      star: { on: STATE.userData.starred.has(wordId), fn: 'toggleStarred', icon: 'star', label: 'Favori' }
    }[kind];
    const icon = kind === 'star' ? (t.on ? 'starFilled' : 'starOutline') : t.icon;
    return `<button type="button" class="word-toggle is-${kind}${withLabel ? ' has-label' : ''}" data-toggle="${kind}" data-word-id="${wordId}" aria-pressed="${t.on}" ${withLabel ? '' : `aria-label="${t.label}" title="${t.label}"`} onclick="window.APP.${t.fn}(${wordId})">${renderIcon(icon, 18)}${withLabel ? `<span>${t.label}</span>` : ''}</button>`;
  }

  /* Günün Çalışması'ndaki sözlük maddesi. */
  function wordEntryHtml(w, no = '') {
    const maarif = STATE.activeModule === 'maarif';
    const isLearned = STATE.userData.learned.has(w.id);
    const prep = maarif ? '' : extractPreposition(w), syn = maarif ? '' : getWordSynonym(w);
    const srs = getWordSRSData(w.id), mistake = getWordMistakeData(w.id);
    const example = displayExample(w.example);
    const meta = maarif ? gradeWordMeta(w.id) : null;
    const sched = meta && meta.weekNum && window.CURRICULUM_CLASSIFIER ? window.CURRICULUM_CLASSIFIER.getWeekByNumber(getActiveGrade(), meta.weekNum) : null;
    const outcome = sched && sched.outcomesList && sched.outcomesList[0];
    const def = w.definition && w.definition.toLowerCase().trim() !== (w.tr || '').toLowerCase().trim() ? w.definition : '';
    return `
      <article class="entry word-card-item${isLearned ? ' is-learned' : ''}" data-id="${w.id}">
        ${no ? `<span class="entry-no" aria-hidden="true">${no}</span>` : ''}
        <header class="entry-head">
          <h4 lang="en">${escapeHtml(w.en)}</h4>
          <p><button type="button" class="entry-say speak-btn" data-word="${escapeHtml(w.en)}" onclick="window.APP.speakWord(this.dataset.word)" aria-label="Dinle: ${escapeHtml(w.en)}">${renderIcon('speaker', 16)}</button><span class="ipa">${escapeHtml(w.phonetic || '')}</span></p>
          <p class="entry-tags">${maarif ? '' : getCefrBadgeHtml(w.cefr)}${mistake && !mistake.cleared ? `<span class="badge is-red">${mistake.wrongCount} hata</span>` : ''}${srs ? `<span class="badge">${srs.state === 'mastered' ? 'Kalıcı' : `${srs.interval || 1} gün arayla`}</span>` : ''}</p>
        </header>
        <div class="entry-body">
          <p class="entry-tr">${escapeHtml(w.tr || 'Anlamı ekleniyor')}</p>
          ${example ? `<p class="entry-ex" lang="en">${highlightWordInText(example, w.en)}</p>` : (def ? `<p class="entry-ex" lang="en">${escapeHtml(def)}</p>` : '')}
          ${syn || prep || outcome ? `<dl class="entry-facts">
            ${syn ? `<div><dt>Eş anlam</dt><dd lang="en">${escapeHtml(syn)}</dd></div>` : ''}
            ${prep ? `<div><dt>Edat</dt><dd lang="en">${escapeHtml(prep.replace('+ ', '').toLowerCase())}</dd></div>` : ''}
            ${outcome ? `<div><dt>Kazanım</dt><dd>${escapeHtml(outcome.code)}</dd></div>` : ''}
          </dl>` : ''}
        </div>
        <footer class="entry-acts">
          ${wordToggleHtml('learned', w.id, true)}
          ${wordToggleHtml('review', w.id)}
          ${wordToggleHtml('star', w.id)}
          <button type="button" class="word-toggle" data-word="${escapeHtml(w.en)}" onclick="window.APP.openSpeechCoach(this.dataset.word)" aria-label="Telaffuz koçu: ${escapeHtml(w.en)}" title="Telaffuz koçu">${renderIcon('mic', 18)}</button>
        </footer>
      </article>`;
  }

  // ==========================================================================
  // TOP MODULE SWITCHER
  // ==========================================================================

  // ==========================================================================
  // BAUHAUS MOBİL PENCERELERİ (MODÜL & MÜFREDAT MODAL DIALOGLARI)
  // ==========================================================================
  function isAnyModalOpen() {
    const modalIds = ['settings-dialog', 'modules-dialog', 'grade-dialog', 'classifier-dialog', 'pdf-dialog', 'feedback-dialog', 'speech-coach-dialog'];
    return modalIds.some(id => {
      const el = document.getElementById(id);
      return !!(el && el.classList && el.classList.contains('active'));
    });
  }

  function syncBodyModalLock() {
    if (document.body && document.body.classList) {
      document.body.classList.toggle('modal-open', isAnyModalOpen());
    }
  }

  function setDialog(name, open) {
    const dialog = document.getElementById(`${name}-dialog`);
    const backdrop = document.getElementById(name === 'speech-coach' ? 'speech-coach-backdrop' : `${name}-modal-backdrop`);
    const wasOpen = !!(dialog && dialog.classList.contains('active'));
    if (backdrop) backdrop.classList.toggle('active', open);
    if (dialog) dialog.classList.toggle('active', open);
    syncBodyModalLock();
    if (!dialog || wasOpen === open) return;
    if (open) {
      dialog._returnFocus = document.activeElement;
      if (dialog.focus) dialog.focus({ preventScroll: true });
    } else {
      const back = dialog._returnFocus;
      dialog._returnFocus = null;
      if (back && back.isConnected && back.focus && !isAnyModalOpen()) back.focus({ preventScroll: true });
    }
  }

  function trapDialogFocus(e) {
    const open = [...document.querySelectorAll('.sheet.active')].pop();
    if (!open) return;
    const items = [...open.querySelectorAll('button, a[href], input, select, textarea, summary, [tabindex="0"]')].filter(el => !el.disabled && el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1], at = document.activeElement;
    if (e.shiftKey && (at === first || at === open || !open.contains(at))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (at === last || !open.contains(at))) { e.preventDefault(); first.focus(); }
  }

  function syncModulesHeaderBadge() {
    const srs = getSRSDueWords().length, mistakes = getActiveMistakeWords().length;
    const dot = document.getElementById('header-modules-due-dot');
    if (dot) dot.hidden = srs + mistakes === 0;
    [['rail-srs-count', srs], ['rail-mistakes-count', mistakes]].forEach(([id, n]) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = n > 99 ? '99+' : String(n); el.hidden = n === 0; }
    });
  }

  function getDayPack() {
    const { targetPool: pool, batchSize: size } = _activeModuleTargetAndBatch();
    const num = STATE.currentDay > Math.ceil(pool.length / size) ? 1 : (STATE.currentDay || 1);
    const words = pool.slice((num - 1) * size, num * size);
    return { pool, size, num, words, learned: words.filter(w => STATE.userData.learned.has(w.id)).length };
  }

  function syncCommandBar() {
    syncModulesHeaderBadge();
    const goal = document.getElementById('cmd-goal');
    if (goal) {
      const day = getDayPack();
      goal.hidden = !day.words.length;
      goal.innerHTML = `<span>Bugün <b>${day.learned}/${day.words.length}</b></span><progress max="${day.words.length || 1}" value="${day.learned}" aria-label="Günlük hedef"></progress>`;
    }
    syncFocusMode();
  }

  function focusSession() {
    const v = STATE.currentView;
    if (v === 'quiz') return !!STATE.quizState.active;
    if (v === 'sorubankasi') return _sb.screen === 'q' && _sb.bank === sbBank().id && STATE.activeModule === 'maarif';
    if (v === 'grammar') return STATE.grammarView.practiceItems.length > 0;
    if (v === 'spellingbee') return !!window.SPELLINGBEE_UI && window.SPELLINGBEE_UI._state.screen === 'word';
    if (v === 'flashcard') return !!STATE.flashcardFocus;
    return false;
  }

  function syncFocusMode() {
    document.body.classList.toggle('is-focus', focusSession());
  }

  function exitFocusSession() {
    const v = STATE.currentView;
    if (v === 'quiz') quitQuiz();
    else if (v === 'sorubankasi') sbFinish();
    else if (v === 'spellingbee') window.SPELLINGBEE_UI.finish();
    else if (v === 'grammar') closeGrammarPractice();
    else if (v === 'flashcard') setFlashcardFocus(false);
    syncFocusMode();
  }

  function setFlashcardFocus(on) {
    STATE.flashcardFocus = !!on;
    if (STATE.currentView === 'flashcard') renderFlashcardView();
    syncFocusMode();
  }

  function toggleRail() {
    const compact = document.documentElement.classList.toggle('rail-compact');
    try { localStorage.setItem('learnish_rail_compact', compact ? '1' : '0'); } catch (e) {}
    syncRailToggle();
  }

  function syncRailToggle() {
    const btn = document.getElementById('rail-toggle-btn');
    if (!btn) return;
    const compact = document.documentElement.classList.contains('rail-compact');
    const label = compact ? 'Kenar çubuğunu genişlet' : 'Kenar çubuğunu daralt';
    btn.setAttribute('aria-pressed', String(compact));
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }

  function openReviewQueue(kind) {
    if (kind === 'mistakes') {
      if (getActiveMistakeWords().length) startMistakeQuiz();
      else _showToast('Hata defterin temiz. Yanlış yaptığın kelimeler burada toplanır.');
    } else if (getSRSDueWords().length) startSRSDueFlashcards();
    else _showToast('Bugün bekleyen tekrarın yok.');
  }

  function renderModulesModalContent() {
    const body = document.getElementById('modules-dialog-body');
    if (body) body.innerHTML = `<section class="stations">${stationsHtml(true)}</section>`;
  }

  function moduleStations(inSheet) {
    const mod = STATE.activeModule, grade = getActiveGrade(), day = getDayPack();
    const srs = getSRSDueWords().length, mistakes = getActiveMistakeWords().length;
    const nb = Object.keys((STATE.userData && STATE.userData.notebooks) || {}).length;
    const learned = getUnlockedModuleWords().filter(w => STATE.userData.learned.has(w.id)).length;
    const go = v => `window.APP.${inSheet ? 'switchViewAndClose' : 'switchView'}('${v}')`;
    let grammarSub = 'Konu anlatımı ve alıştırma', sbSub = sbBank().small ? 'Resimli tema soruları' : 'Tema ve dilbilgisi soruları';
    try {
      const pts = GRAMMAR_POINTS.filter(p => p.grade === grade), g = grammarEngine();
      if (mod === 'maarif' && pts.length) grammarSub = `${pts.filter(p => g.getProgress(p.id).mastered).length}/${pts.length} yapı pekişti`;
      const themes = sbEngine().themes();
      const total = themes.reduce((a, t) => a + t.count, 0);
      if (total) sbSub = `${themes.reduce((a, t) => a + t.seen, 0)}/${total} soru görüldü`;
    } catch (_) {}
    const practice = [
      { view: 'daily', icon: 'calendar', title: 'Günün Çalışması', sub: `Gün ${day.num}, ${day.learned}/${day.words.length} öğrenildi`, run: go('daily') },
      { view: 'flashcard', icon: 'cards', title: 'Kartlar', sub: `${day.pool.length.toLocaleString('tr-TR')} kartlık havuz`, run: go('flashcard') },
      { view: 'quiz', icon: 'quiz', title: 'Quiz ve Test', sub: 'Çoktan seçmeli, dinleme, boşluk doldurma', run: go('quiz') }
    ];
    if (mod === 'maarif') practice.push({ view: 'sorubankasi', icon: 'target', title: 'Soru Bankası', sub: sbSub, run: go('sorubankasi') });
    practice.push({ view: 'spellingbee', icon: 'headphones', title: 'Spelling Bee', sub: 'Dinle, harf harf hecele', run: go('spellingbee') });
    return [
      { title: 'Bugün ve Pratik', items: practice },
      { title: 'Dil ve Kaynaklar', items: [
        { view: 'directory', icon: 'book', title: 'Kelime Havuzu', sub: `${WORDS_DATA.length.toLocaleString('tr-TR')} kelime, anında arama`, run: go('directory') },
        { view: 'grammar', icon: 'bookOpen', title: 'Gramer', sub: grammarSub, run: go('grammar') },
        { icon: 'mic', title: 'Telaffuz Koçu', sub: 'UK ve US okuma pratiği', run: "window.APP.closeModulesModal(); window.APP.openSpeechCoach('pronunciation')" },
        { icon: 'printer', title: 'PDF Stüdyosu', sub: 'A4 çalışma kağıdı ve test', run: 'window.APP.closeModulesModal(); window.APP.openPdfStudio()' }
      ] },
      { title: 'Tekrar ve Analiz', items: [
        { icon: 'repeat', title: 'Bekleyen Tekrar', sub: srs ? 'Bugün zamanı gelen kelimeler' : 'Tüm kelimelerin güncel', count: srs, run: "window.APP.closeModulesModal(); window.APP.openReviewQueue('srs')" },
        { icon: 'alert', title: 'Hata Defteri', sub: mistakes ? 'Yanıldığın kelimeler' : 'Defterin temiz', count: mistakes, run: "window.APP.closeModulesModal(); window.APP.openReviewQueue('mistakes')" },
        { view: 'notebooks', icon: 'notebook', title: 'Renkli Defterler', sub: nb ? `${nb} kayıtlı kelime` : 'Kırmızı, sarı ve yeşil defter', run: go('notebooks') },
        { view: 'stats', icon: 'chart', title: 'İstatistik', sub: `${learned.toLocaleString('tr-TR')} kelime öğrenildi`, run: go('stats') }
      ] }
    ];
  }

  function stationsHtml(inSheet) {
    return moduleStations(inSheet).map((g, i) => `
      <article class="station">
        <h3>${g.title}</h3>
        <div class="list">${g.items.map(it => `
          <button type="button" class="list-row${it.view && it.view === STATE.currentView ? ' is-current' : ''}" onclick="${it.run}">
            <span class="tile-icon">${renderIcon(it.icon, 20)}</span>
            <span class="list-copy"><strong>${it.title}</strong><small>${it.sub}</small></span>
            ${it.count ? `<b class="count-badge">${it.count}</b>` : renderIcon('chevronRight', 16)}
          </button>`).join('')}
        </div>
      </article>`).join('');
  }

  function openModulesModal() {
    renderModulesModalContent();
    setDialog('modules', true);
    document.getElementById('header-modules-btn')?.setAttribute('aria-expanded', 'true');
  }

  function closeModulesModal() {
    setDialog('modules', false);
    document.getElementById('header-modules-btn')?.setAttribute('aria-expanded', 'false');
  }

  function openSettingsModal() {
    setDialog('settings', true);
  }

  function closeSettingsModal() {
    setDialog('settings', false);
  }

  function openCurriculumModal() {
    openSettingsModal();
  }

  function openModesModal() {
    openModulesModal();
  }

  function closeModals() {
    closeSettingsModal();
    closeModulesModal();
    closeGradeModal();
    closeClassifierModal();
    closePdfStudio();
    closeFeedbackModal();
    if (typeof closeSpeechCoach === 'function' && COACH_STATE && COACH_STATE.active) {
      closeSpeechCoach();
    }
  }

  function switchModuleAndClose(moduleKey) {
    closeGradeModal();
    closeSettingsModal();
    switchModule(moduleKey);
  }

  function selectModuleAndGo(moduleKey) {
    switchModule(moduleKey);
    switchView('daily');
  }

  function switchViewAndClose(viewKey) {
    switchView(viewKey);
    closeModals();
  }

  function startQuizSession(count = 10) {
    startQuiz();
  }

  function handleFabAction() {
    if (STATE.currentView === 'home') {
      switchView('daily');
    } else if (STATE.currentView === 'daily') {
      startDailyQuiz();
    } else if (STATE.currentView === 'flashcard') {
      startDailyQuiz();
    } else if (STATE.currentView === 'quiz') {
      startQuiz();
    } else {
      switchView('daily');
    }
  }

  function switchModule(moduleName) {
    STATE.activeModule = moduleName;
    localStorage.setItem('learnish_active_module', moduleName);

    if (moduleName === 'yds') {
      STATE.directoryFilters.dataset = 'yds';
      STATE.directoryFilters.cefr = 'all';
      STATE.directoryFilters.search = '';
      STATE.flashcardSource = 'yds_all';
    } else if (moduleName === 'maarif') {
      STATE.directoryFilters.dataset = 'all';
      STATE.directoryFilters.cefr = 'all';
      STATE.directoryFilters.search = '';
      STATE.flashcardSource = 'daily';
    } else if (moduleName === 'oxford') {
      STATE.directoryFilters.dataset = 'oxford';
      STATE.directoryFilters.cefr = 'all';
      STATE.directoryFilters.search = '';
      STATE.flashcardSource = 'daily';
    } else {
      STATE.directoryFilters.dataset = 'all';
      STATE.directoryFilters.cefr = 'all';
      STATE.directoryFilters.search = '';
      STATE.flashcardSource = 'all';
    }

    updateUI();
  }

  // ==========================================================================
  // K-12 KADEME VE SINIF SEÇİCİ MODAL (Grade & Curriculum Modal Controller)
  // ==========================================================================
  function openGradeModal() {
    const dialog = document.getElementById('grade-dialog');
    const body = document.getElementById('grade-dialog-body');
    if (!dialog || !body) return;
    const curGrade = STATE.selectedGrade || 5, curMod = STATE.activeModule;
    const n = ws => ws.length.toLocaleString('tr-TR');
    const opt = (active, onclick, name, meta) => `
      <button type="button" class="pick${active ? ' is-selected' : ''}" aria-pressed="${active}" onclick="${onclick}"><strong>${name}</strong><small>${meta}</small>${active ? renderIcon('check', 18) : ''}</button>`;
    const group = (title, items) => `<section class="route-group"><h3>${title}</h3><div class="picks">${items}</div></section>`;
    const stages = [['İLKOKUL', [2, 3, 4]], ['ORTAOKUL &amp; LGS', [5, 6, 7, 8]], ['LİSE &amp; YDT', [9, 10, 11, 12]]];
    body.innerHTML = group('AKADEMİK &amp; GENEL HAVUZLAR',
      opt(curMod === 'yds', "window.APP.switchModuleAndClose('yds')", 'YDS &amp; YÖKDİL', `${n(WORDS_DATA.filter(isYDSWord))} akademik kelime`) +
      opt(curMod === 'oxford', "window.APP.switchModuleAndClose('oxford')", 'Kelime Kütüphanesi', `${n(WORDS_DATA.filter(isOxfordWord))} kelime`) +
      opt(curMod === 'all', "window.APP.switchModuleAndClose('all')", 'Tüm Kütüphane', `${n(WORDS_DATA)} kelime`)
    ) + stages.map(([title, grades]) => group(title, grades.map(g => {
      const d = (window.CURRICULUM_DATA && window.CURRICULUM_DATA[g]) || { name: `${g}. Sınıf`, units: [] };
      return d.hasPlan === false
        ? `<button type="button" class="pick" disabled><strong>${d.name}</strong><small>Plan hazırlanıyor</small></button>`
        : opt(curMod === 'maarif' && curGrade === g, `window.APP.switchGrade(${g})`, d.name, `${d.units.length} ünite`);
    }).join(''))).join('');
    body.style.overflowY = 'auto';
    body.style.maxHeight = 'calc(86vh - 82px)';
    body.scrollTop = 0;
    setDialog('grade', true);
  }

  function closeGradeModal() {
    setDialog('grade', false);
  }

  function switchGrade(gradeNum) {
    const gNum = Math.max(2, Math.min(12, parseInt(gradeNum, 10) || 5));
    STATE.selectedGrade = gNum;
    STATE.activeModule = 'maarif';
    STATE.activeCurriculumWeek = null;
    // Her sınıfın havuzu farklıdır: günlük çalışma o sınıfın bu haftasına konumlanır
    STATE.currentDay = getMEBCalendarInfo().day;
    resetGrammarViewToRoute();
    try {
      localStorage.setItem('learnish_selected_grade', gNum.toString());
      localStorage.setItem('learnish_active_module', 'maarif');
      localStorage.setItem('mk_current_day', String(STATE.currentDay));
      localStorage.setItem('mk_current_day_date', mkLocalDateKey());
    } catch (e) { /* depolama kapalıysa yalnızca oturumda geçerli */ }

    closeGradeModal();
    switchModule('maarif');
    if (STATE.currentView === 'daily') {
      renderDailyView();
    }
  }

  // ==========================================================================
  // SEMANTİK BAĞLAMA MOTORU MODAL (Curriculum Context Classifier Modal)
  // ==========================================================================
  function openClassifierForWord(wordInput) {
    const body = document.getElementById('classifier-dialog-body');
    if (!body || !window.CURRICULUM_CLASSIFIER) return;
    const str = typeof wordInput === 'object' ? '' : String(wordInput || '').trim();
    const w = typeof wordInput === 'object' ? wordInput : (WORDS_DATA.find(x => x.en.toLowerCase() === str.toLowerCase()) || { en: str, tr: '', phonetic: '', cefr: '' });
    const r = window.CURRICULUM_CLASSIFIER.classify(w);
    const fit = c => c >= 0.85 ? 'Güçlü eşleşme' : c >= 0.6 ? 'Olası eşleşme' : 'Zayıf eşleşme';
    const alts = r.alternateMatches || [];
    body.innerHTML = `
      <header class="word-head">
        <div><h3 lang="en">${escapeHtml(w.en)}</h3><p>${w.phonetic ? `<span class="ipa">${escapeHtml(w.phonetic)}</span> ` : ''}${escapeHtml(w.tr || '')}</p></div>
        <button type="button" class="btn-icon is-filled" data-word="${escapeHtml(w.en)}" onclick="window.APP.speakWord(this.dataset.word)" aria-label="Dinle">${renderIcon('speaker', 20)}</button>
      </header>
      <section class="fit">
        <h3>${escapeHtml(r.gradeName)}: ${escapeHtml(r.unitTitleTr || r.unitTitle)}</h3>
        <p class="entry-tags"><span class="badge is-ink">${r.matchType === 'canonical_curriculum' ? 'Müfredatta var' : fit(r.confidence)}</span><span class="badge" lang="en">${escapeHtml(r.unitTitle)}</span></p>
        <p>${r.rationale}</p>
        <footer><button type="button" class="btn btn-primary" onclick="window.APP.goToCurriculumUnit(${r.grade}, ${r.unitNum})">${renderIcon('arrowRight', 18)} Bu ünitenin planına git</button></footer>
      </section>
      ${alts.length ? `<section><h3>Geçebileceği diğer üniteler</h3><ul class="fit-alts">${alts.map(a => `<li><span>${escapeHtml(a.gradeName)}: ${escapeHtml(a.unitTitleTr || a.unitTitle)}</span><span class="badge">${fit(a.confidence)}</span></li>`).join('')}</ul></section>` : ''}`;
    setDialog('classifier', true);
  }

  function closeClassifierModal() {
    setDialog('classifier', false);
  }

  function goToCurriculumUnit(grade, unitNum) {
    grade = Math.max(2, Math.min(12, parseInt(grade, 10) || 5));
    STATE.selectedGrade = grade;
    STATE.activeModule = 'maarif';
    resetGrammarViewToRoute();
    const gData = window.CURRICULUM_DATA && window.CURRICULUM_DATA[grade];
    if (gData && gData.calendar) {
      const matchWeek = gData.calendar.find(w => w.unitNum === unitNum);
      STATE.activeCurriculumWeek = matchWeek ? matchWeek.weekNum : 1;
    }
    closeClassifierModal();
    switchModule('maarif');
    switchView('daily');
  }

  function changeScheduleWeek(targetWeekNum) {
    STATE.activeCurriculumWeek = Math.max(1, Math.min(36, parseInt(targetWeekNum, 10) || 1));
    renderDailyView();
  }

  function goToTodayCurriculumWeek() {
    STATE.activeCurriculumWeek = null;
    renderDailyView();
  }

  function toggleCurriculumOutcomes(btn) {
    const drawer = document.getElementById('cocAllOutcomesDrawer');
    if (!drawer) return;
    drawer.hidden = !drawer.hidden;
    if (!btn) return;
    btn.setAttribute('aria-expanded', String(!drawer.hidden));
    btn.textContent = drawer.hidden ? `Tüm kazanımları gör (${btn.getAttribute('data-total') || ''})` : 'Kazanımları gizle';
  }

  // ==========================================================================
  // PDF & ÇALIŞMA KAĞIDI STÜDYOSU (Printable Worksheet & PDF Studio)
  // ==========================================================================
  const PDF_STUDIO_STATE = {
    template: 'mistakes', // 'mistakes' | 'curriculum' | 'quiz' | 'flashcards'
    grade: 5,             // 1-12, 'yds', 'oxford'
    scope: 'mistakes',     // 'mistakes', 'current_week', 'unit', 'starred', 'all'
    unitNum: 1,
    limit: 15,
    fillExtra: false,     // Hata Defteri: hata sayısı limitten azsa müfredat kelimeleriyle tamamla (varsayılan kapalı)
    showTr: true,
    showPhonetic: true,
    showExamples: true,
    showWritingPractice: true,
    showMatching: true,
    includeAnswerKey: true,
    studentName: ''
  };

  // Eski imza korunuyor; tüm çözümleme lookupCurriculumWord üzerinden (kalıcı id, yalnızca tam eşleşme)
  function resolveCurriculumWord(wStr) {
    return lookupCurriculumWord(wStr);
  }

  function resolveWorksheetWord(rawItem) {
    return lookupCurriculumWord(rawItem);
  }

  function getWorksheetTargetWords(state = PDF_STUDIO_STATE) {
    const { template, grade, scope, unitNum, limit } = state;
    let list = [];
    const targetLimit = limit === 'all' ? 50 : (parseInt(limit, 10) || 10);

    const getGradePool = () => {
      if (grade === 'yds') {
        return WORDS_DATA.filter(isYDSWord);
      } else if (grade === 'oxford') {
        return WORDS_DATA.filter(isOxfordWord);
      } else {
        const gNum = parseInt(grade, 10) || 5;
        const gData = window.CURRICULUM_DATA && window.CURRICULUM_DATA[gNum];
        const currWords = (gData && gData.units) ? gData.units.flatMap(u => (u.targetVocab || []).map(resolveWorksheetWord)).filter(Boolean) : [];
        return currWords.length > 0 ? currWords : getActiveGradePool();
      }
    };

    if (template === 'mistakes' || scope === 'mistakes') {
      const activeMistakes = getActiveMistakeWords();
      if (grade && grade !== 'all' && grade !== 'yds' && grade !== 'oxford') {
        const gNum = parseInt(grade, 10);
        const gData = window.CURRICULUM_DATA && window.CURRICULUM_DATA[gNum];
        if (gData && gData.units) {
          const gKeywords = new Set(gData.units.flatMap(u => (u.targetVocab || []).concat(u.semanticKeywords || [])).map(s => String(s).toLowerCase()));
          // Yalnızca seçilen sınıfa ait yanlışlar alınır. Boşsa başka modüllerin (ör. YDS) yanlışlarına
          // geri DÖNÜLMEZ; eksik kısım aşağıda sınıfın kendi müfredat havuzundan tamamlanır.
          list = activeMistakes.filter(w => gKeywords.has(w.en.toLowerCase()) || (gNum === 5 && isMaarifWord(w)));
        } else {
          list = activeMistakes;
        }
      } else if (grade === 'yds') {
        list = activeMistakes.filter(isYDSWord);
      } else if (grade === 'oxford') {
        list = activeMistakes.filter(isOxfordWord);
      } else {
        list = activeMistakes;
      }

      // Hata Defteri FÖYÜ (mistakes şablonu) varsayılan olarak YALNIZCA gerçek hataları içerir;
      // kullanıcı "fillExtra" seçeneğini açarsa tamamlanır. Fakat quiz/müfredat/kes-katla
      // şablonları "Yanlışlarım" kapsamıyla seçildiğinde, istenen sayıya ulaşmak için havuzdan
      // tamamlanır (yoksa tek bir yanlıştan 20 soruluk test çıkmaz; hatalar en başta kalır).
      const shouldFillMistakes = state.template !== 'mistakes' || state.fillExtra;
      if (shouldFillMistakes && list.length < targetLimit) {
        const poolFiller = getGradePool();
        const existingIds = new Set(list.map(w => w.id));
        for (const w of poolFiller) {
          if (!existingIds.has(w.id)) {
            list.push(w);
            existingIds.add(w.id);
            if (list.length >= targetLimit) break;
          }
        }
      }
    } else if (scope === 'current_week') {
      const gNum = parseInt(grade, 10) || 5;
      if (window.CURRICULUM_CLASSIFIER) {
        const sched = window.CURRICULUM_CLASSIFIER.getSchedule(gNum);
        const rawTargetWords = sched.targetWords || [];
        list = rawTargetWords.map(resolveWorksheetWord).filter(Boolean);
      }
      if (list.length < targetLimit) {
        const poolFiller = getGradePool();
        const existingIds = new Set(list.map(w => w.id));
        for (const w of poolFiller) {
          if (!existingIds.has(w.id)) {
            list.push(w);
            existingIds.add(w.id);
            if (list.length >= targetLimit) break;
          }
        }
      }
    } else if (scope === 'unit') {
      const gNum = parseInt(grade, 10) || 5;
      const gData = window.CURRICULUM_DATA && window.CURRICULUM_DATA[gNum];
      if (gData && gData.units) {
        const targetUnit = gData.units.find(u => u.unitNum === parseInt(unitNum, 10)) || gData.units[0];
        const rawWords = (targetUnit.targetVocab || []).concat(targetUnit.semanticKeywords || []);
        list = rawWords.map(resolveWorksheetWord).filter(Boolean);
      }
      if (list.length < targetLimit) {
        const poolFiller = getGradePool();
        const existingIds = new Set(list.map(w => w.id));
        for (const w of poolFiller) {
          if (!existingIds.has(w.id)) {
            list.push(w);
            existingIds.add(w.id);
            if (list.length >= targetLimit) break;
          }
        }
      }
    } else if (scope === 'starred') {
      const starredIds = Array.from(STATE.userData.starred || []);
      list = WORDS_DATA.filter(w => starredIds.includes(w.id));
      if (list.length < targetLimit) {
        const poolFiller = getGradePool();
        const existingIds = new Set(list.map(w => w.id));
        for (const w of poolFiller) {
          if (!existingIds.has(w.id)) {
            list.push(w);
            existingIds.add(w.id);
            if (list.length >= targetLimit) break;
          }
        }
      }
    } else { // 'all'
      const gNum = parseInt(grade, 10);
      if (gNum >= 1 && gNum <= 12) {
        const gData = window.CURRICULUM_DATA && window.CURRICULUM_DATA[gNum];
        if (gData && gData.units) {
          list = gData.units.flatMap(u => (u.targetVocab || []).map(resolveWorksheetWord)).filter(Boolean);
        }
        if (list.length === 0) list = getActiveGradePool();
      } else if (grade === 'yds') {
        list = WORDS_DATA.filter(isYDSWord);
      } else if (grade === 'oxford') {
        list = WORDS_DATA.filter(isOxfordWord);
      } else {
        list = WORDS_DATA.slice(0, 50);
      }
    }

    const seen = new Set();
    const unique = [];
    for (const w of list) {
      if (!w || !w.en) continue;
      const key = w.en.toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(w);
      }
    }

    const numLimit = parseInt(limit, 10);
    return !isNaN(numLimit) && numLimit > 0 ? unique.slice(0, numLimit) : unique;
  }

  // Her şablonun doğal kapsamı. Şablon değişince kapsam buna çekilir ki, varsayılan boş
  // "Yanlışlarım" kapsamı diğer şablonları (quiz/müfredat/kes-katla) boş bırakmasın.
  // YDS/Oxford havuzlarında "bu hafta"/"ünite" kavramı yoktur (current_week sessizce
  // 5. sınıfa düşer), o yüzden onlarda doğal kapsam tüm havuzdur.
  function defaultScopeForTemplate(t, grade) {
    if (t === 'mistakes') return 'mistakes';
    return (grade === 'yds' || grade === 'oxford') ? 'all' : 'current_week';
  }

  // Quiz şık düzenini kelime kümesine göre SABİTLER. Alakasız bir ayar değişip önizleme
  // yeniden çizildiğinde şıklar tekrar karışmaz; önizleme ile baskı aynı anahtarı verir.
  // "Yeniden karıştır" (_quizNonce) ya da kelime kümesi değişince yeniden kurulur.
  function buildQuizModel(state, words) {
    const targetLimit = state.limit === 'all' ? words.length : (parseInt(state.limit, 10) || 10);
    const quizWords = words.slice(0, targetLimit);
    const sig = [state.grade, state.scope, state.unitNum, state.limit, state._quizNonce || 0, quizWords.map(w => w.id).join(',')].join('|');
    if (state._quizCache && state._quizCache.sig === sig) return state._quizCache.model;

    const items = quizWords.map((w) => {
      const distractors = pickDistractors(w, 3, words).map(d => d.tr);
      // Doğru şıkkın yeri kelime kimliğinden türetilir → her çizimde aynı kalır.
      const seed = String(w.id).split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
      const correctIdx = seed % 4;
      const options = [];
      let dIdx = 0;
      for (let i = 0; i < 4; i++) {
        options.push(i === correctIdx ? w.tr : (distractors[dIdx++] || '—'));
      }
      return { en: w.en, options, correctIdx };
    });
    const model = { items };
    state._quizCache = { sig, model };
    return model;
  }

  function reshufflePdfQuiz() {
    PDF_STUDIO_STATE._quizNonce = (PDF_STUDIO_STATE._quizNonce || 0) + 1;
    renderPdfPreview();
  }

  // ==========================================================================
  // SAYFALAMA YARDIMCILARI — önizleme ile baskının HER ZAMAN aynı, öngörülebilir
  // A4 sayfalarına bölünmesini sağlar. Önceki sürümde tek bir uzun .ws-doc
  // CSS column-count ile "dengeleniyordu"; bu, ekranda düzensiz/eşitsiz
  // sütunlara, baskıda ise rastgele kesilen sayfalara yol açıyordu.
  // ==========================================================================
  function chunkArray(arr, size) {
    const out = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
  }

  function wordCardsPerPage(state) {
    let n = 10;
    if (state.showWritingPractice) n -= 3;
    if (state.showExamples) n -= 1;
    return Math.max(6, n);
  }

  function buildWordCardHtml(w, idx, state) {
    const mistakeData = STATE.userData.mistakes[w.id];
    const mistakeCount = (mistakeData && mistakeData.wrongCount) || 1;
    const posText = w.pos || w.desc || 'kelime';
    return `
      <div class="ws-word-card">
        <div class="ws-wc-top">
          <div class="ws-wc-left">
            <span class="ws-wc-index">#${idx + 1}</span>
            <span class="ws-wc-en">${escapeHtml(w.en)}</span>
            ${state.showPhonetic && w.phonetic ? `<span class="ws-wc-phonetic">${escapeHtml(w.phonetic)}</span>` : ''}
            <span class="ws-wc-pos">${escapeHtml(posText)}</span>
            ${w.cefr ? `<span class="ws-wc-pos" style="background:#fef3c7; border-color:#fde68a; color:#b45309;">${escapeHtml(w.cefr)}</span>` : ''}
          </div>
          ${state.template === 'mistakes' ? `<span class="ws-wc-badge">${mistakeCount}x Yanlış Yapıldı</span>` : ''}
        </div>

        ${state.showTr ? `<div class="ws-wc-tr"><strong>Türkçe Anlamı:</strong> ${escapeHtml(w.tr || '—')}</div>` : ''}
        ${state.showExamples && (displayExample(w.example) || w.definition) ? `
          <div class="ws-wc-example"><strong>Örnek Cümle:</strong> "${escapeHtml(displayExample(w.example) || w.definition)}"</div>
        ` : ''}

        ${state.showWritingPractice ? `
          <div class="ws-practice-grid">
            <div class="ws-practice-line-row">
              <span>Doğru Yazım (3x):</span>
              <span class="ws-dotted-blank"></span>
              <span class="ws-dotted-blank"></span>
              <span class="ws-dotted-blank"></span>
            </div>
            <div class="ws-practice-line-row" style="margin-top:2px;">
              <span>Kendi Cümleniz:</span>
              <span class="ws-dotted-blank"></span>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function buildMatchingSectionHtml(words) {
    if (words.length < 4) return '';
    const matchSlice = words.slice(0, Math.min(6, words.length));
    const shuffledTr = matchSlice.map((w, i) => ({ tr: w.tr, originalIndex: i }))
                                 .sort(() => 0.5 - Math.random());
    return `
      <div class="ws-matching-section">
        <div class="ws-matching-title">BÖLÜM B: HIZLI EŞLEŞTİRME ALIŞTIRMASI (MATCHING CHALLENGE)</div>
        <div style="font-size:10.5px; color:#64748b; margin-bottom:8px;">Sol taraftaki İngilizce kelimeleri sağ taraftaki doğru Türkçe karşılıkları ile ok çekerek eşleştiriniz:</div>
        <div class="ws-matching-columns">
          <div>
            ${matchSlice.map((w, i) => `
              <div class="ws-match-item">
                <span class="ws-match-bullet"></span>
                <strong>${i + 1}.</strong>
                <span>${escapeHtml(w.en)}</span>
              </div>
            `).join('')}
          </div>
          <div>
            ${shuffledTr.map((item, i) => `
              <div class="ws-match-item">
                <span class="ws-match-bullet"></span>
                <strong>${String.fromCharCode(65 + i)})</strong>
                <span>${escapeHtml(item.tr)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Ön/arka yüz çift taraflı baskıda hizalama: her satırdaki kartların sırasını
  // ters çevirir. Çoğu yazıcı/tarayıcının varsayılan çift taraflı modu "uzun
  // kenardan çevirme"dir — kağıt bu eksende çevrildiğinde sütunlar yer
  // değiştirir, bu yüzden arka yüz ızgarasında da aynı satırdaki kartları ters
  // sıralamak gerekir ki kesilen kartın arkasında doğru Türkçe karşılığı çıksın.
  function mirrorRowPairs(arr, cols) {
    const out = arr.slice();
    for (let start = 0; start < arr.length; start += cols) {
      const row = arr.slice(start, start + cols).slice().reverse();
      for (let c = 0; c < row.length; c++) out[start + c] = row[c];
    }
    return out;
  }

  const FC_CARDS_PER_PAGE = 8; // 2 sütun x 4 satır

  function buildFlashcardSideHtml(numbered, side, state) {
    const cornerMarks = `<i class="ws-fc-corner tl"></i><i class="ws-fc-corner tr"></i><i class="ws-fc-corner bl"></i><i class="ws-fc-corner br"></i>`;
    let html = `<div class="ws-fc-page-grid">`;
    numbered.forEach(({ w, num }) => {
      if (side === 'en') {
        html += `
          <div class="ws-fc-card-solid">
            ${cornerMarks}
            <span class="ws-fc-tag">KART #${num}</span>
            <div class="ws-fc-main-en">${escapeHtml(w.en)}</div>
            ${state.showPhonetic && w.phonetic ? `<div class="ws-fc-phonetic">${escapeHtml(w.phonetic)}</div>` : ''}
            <div class="ws-fc-pos">${escapeHtml(w.desc || w.pos || 'kelime')}</div>
          </div>
        `;
      } else {
        html += `
          <div class="ws-fc-card-solid ws-fc-card-back">
            ${cornerMarks}
            <span class="ws-fc-tag">KART #${num}</span>
            ${state.showTr ? `<div class="ws-fc-main-tr">${escapeHtml(w.tr || '—')}</div>` : ''}
            ${state.showExamples && displayExample(w.example) ? `<div class="ws-fc-example">"${escapeHtml(displayExample(w.example))}"</div>` : ''}
          </div>
        `;
      }
    });
    html += `</div>`;
    return html;
  }

  function renderWorksheetPageShell({ pageNum, totalPages, titleMain, subTitle, studentTableHtml, bannerHtml, bodyHtml, dateFormatted }) {
    return `
      <div class="ws-doc ws-doc-page">
        <header class="ws-header">
          <div class="ws-brand-wrap">
            <span class="ws-logo-text">LEARNISH</span>
            <span style="font-size:10px; font-weight:800; background:#ca0013; color:#fff; padding:2px 6px; border-radius:4px;">STUDY SHEET</span>
          </div>
          <div class="ws-title-wrap">
            <h1 class="ws-main-title">${titleMain}</h1>
            <p class="ws-sub-title">${subTitle}</p>
          </div>
        </header>

        ${pageNum === 1 ? studentTableHtml : ''}
        ${pageNum === 1 ? bannerHtml : ''}
        ${bodyHtml}

        <footer class="ws-footer">
          <span>Learnish İngilizce Öğrenim Uygulaması • MEB Maarif Modeli</span>
          <span>${dateFormatted} • Sayfa ${pageNum}/${totalPages}</span>
        </footer>
      </div>
    `;
  }

  function generateWorksheetHTML(state = PDF_STUDIO_STATE, isForPrint = false) {
    const words = getWorksheetTargetWords(state);
    const dateFormatted = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    const gNum = parseInt(state.grade, 10);
    let gradeLabel = '5. Sınıf (MEB)';
    if (gNum >= 1 && gNum <= 12) {
      gradeLabel = `${gNum}. Sınıf (${gNum <= 4 ? 'İlkokul' : gNum <= 8 ? 'Ortaokul' : 'Lise'})`;
    } else if (state.grade === 'yds') {
      gradeLabel = 'YDS &amp; YÖKDİL';
    } else if (state.grade === 'oxford') {
      gradeLabel = 'Kelime Kütüphanesi (A1-C1)';
    }

    let titleMain = 'KAZANIM VE KELİME ÇALIŞMA FÖYÜ';
    let subTitle = `MEB İngilizce Maarif Modeli • ${gradeLabel}`;
    let bannerHtml = '';

    if (state.template === 'mistakes') {
      titleMain = 'HATA DEFTERİ ÇALIŞMA FÖYÜ';
      subTitle = `Hata Analizi • ${gradeLabel} • Toplam ${words.length} Kelime`;
      bannerHtml = `
        <div class="ws-banner">
          <span class="ws-banner-title">${renderIcon('alert', 15)} BİLİŞSEL GELİŞİM VE HATA AYIKLAMA YÖNERGESİ:</span>
          <span class="ws-banner-desc">Bu çalışma föyü testlerde yanlış cevaplanan kelimelerinizden derlenmiştir. Anlamları inceleyiniz, kelimeleri 3 kez yazım alanına yazınız ve örnek cümle kurarak kalıcı hafızaya aktarınız.</span>
        </div>
      `;
    } else if (state.template === 'curriculum') {
      let focusText = 'Haftalık hedef kelimeler ve iletişimsel dil işlevleri.';
      if (window.CURRICULUM_CLASSIFIER && gNum >= 1 && gNum <= 12) {
        const sched = window.CURRICULUM_CLASSIFIER.getSchedule(gNum);
        if (sched && sched.focus) focusText = sched.focus;
      }
      titleMain = 'MEB MAARİF MODELİ HAFTALIK ÇALIŞMA FÖYÜ';
      subTitle = `${gradeLabel} • Hedef Müfredat Kelimeleri`;
      bannerHtml = `
        <div class="ws-banner banner-curriculum">
          <span class="ws-banner-title">${renderIcon('book', 15)} HAFTANIN ODAĞI &amp; KAZANIMI:</span>
          <span class="ws-banner-desc">${escapeHtml(focusText)}</span>
        </div>
      `;
    } else if (state.template === 'quiz') {
      const qCount = state.limit === 'all' ? words.length : (parseInt(state.limit, 10) || 10);
      const durationMinutes = Math.max(10, Math.round(qCount * 1.5));
      titleMain = 'KELİME KAZANIM DEĞERLENDİRME TESTİ (QUIZ)';
      subTitle = `${gradeLabel} • Toplam ${qCount} Soru • Süre: ${durationMinutes} Dakika • Puan: 100`;
      bannerHtml = `
        <div class="ws-banner banner-quiz">
          <span class="ws-banner-title">${renderIcon('fileText', 15)} SINAV YÖNERGESİ:</span>
          <span class="ws-banner-desc">Soruları dikkatle okuyunuz ve doğru seçeneği işaretleyiniz. Cevap anahtarı sayfanın en altında yer almaktadır.</span>
        </div>
      `;
    } else if (state.template === 'flashcards') {
      titleMain = 'YAZDIRILABİLİR KES &amp; AYIR KELİME KARTLARI';
      subTitle = `${gradeLabel} • Çift Taraflı (Önlü-Arkalı) Çalışma Kartları`;
      bannerHtml = `
        <div class="ws-banner banner-flashcards">
          <span class="ws-banner-title">${renderIcon('scissors', 15)} KULLANIM KILAVUZU:</span>
          <span class="ws-banner-desc">Yazdırırken yazıcı ayarlarından <strong>“Çift Taraflı Yazdır” (Duplex) ve “Uzun Kenardan Çevir”</strong> seçeneğini kullanın: her ÖN YÜZ sayfasının arkasına, aynı konumda doğru Türkçe karşılığını taşıyan ARKA YÜZ otomatik gelir. Ardından köşe işaretlerinden kartları kesiniz — katlama gerekmez. Çift taraflı yazıcınız yoksa önce ÖN YÜZ sayfalarını, sonra kağıtları ters besleyip ARKA YÜZ sayfalarını yazdırabilirsiniz.</span>
        </div>
      `;
    }

    const studentTableHtml = `
      <table class="ws-student-table">
        <tr>
          <td style="width: 50%;">
            <span class="ws-field-label">ÖĞRENCİ ADI SOYADI:</span>
            <span class="ws-field-blank">${state.studentName ? escapeHtml(state.studentName) : '...................................................'}</span>
          </td>
          <td style="width: 25%;">
            <span class="ws-field-label">SINIF / ŞUBE:</span>
            <span class="ws-field-blank">........... / ...........</span>
          </td>
          <td style="width: 25%;">
            <span class="ws-field-label">TARİH:</span>
            <span class="ws-field-blank">${dateFormatted}</span>
          </td>
        </tr>
      </table>
    `;

    let pageBodies = [];
    let pageSubtitles = [];

    if (!words.length) {
      const hint = (state.scope === 'mistakes')
        ? 'Henüz kayıtlı yanlışınız yok. Birkaç test/quiz çözün ya da yukarıdan Kapsam’ı değiştirin.'
        : 'Bu kapsam için kelime bulunamadı. Sınıf, kapsam veya ünite seçimini değiştirin.';
      pageBodies.push(`<div class="ws-empty-note" style="padding:28px 20px; text-align:center; color:#64748b; border:1.5px dashed #cbd5e1; border-radius:12px; background:#f8fafc; font-size:13px; font-weight:600; margin-top:10px;">${renderIcon('alert', 18)}<div style="margin-top:8px;">${escapeHtml(hint)}</div></div>`);
    } else if (state.template === 'mistakes' || state.template === 'curriculum') {
      const perPage = wordCardsPerPage(state);
      const chunks = chunkArray(words, perPage);
      chunks.forEach((chunk, pIdx) => {
        let body = `<div class="ws-cards-list">`;
        chunk.forEach((w, i) => { body += buildWordCardHtml(w, pIdx * perPage + i, state); });
        body += `</div>`;
        if (pIdx === chunks.length - 1 && state.showMatching) {
          body += buildMatchingSectionHtml(words);
        }
        pageBodies.push(body);
      });
    } else if (state.template === 'quiz') {
      const letters = ['A', 'B', 'C', 'D'];
      const quiz = buildQuizModel(state, words);
      const perPage = 8;
      const chunks = chunkArray(quiz.items, perPage);
      chunks.forEach((chunk, pIdx) => {
        let body = `<div class="ws-quiz-list">`;
        chunk.forEach((item, i) => {
          const qIdx = pIdx * perPage + i;
          body += `
            <div class="ws-quiz-item">
              <div class="ws-quiz-q-title">${qIdx + 1}. "${escapeHtml(item.en)}" kelimesinin Türkçe karşılığı aşağıdakilerden hangisidir?</div>
              <div class="ws-quiz-options-grid">
                ${item.options.map((opt, oIdx) => `
                  <div class="ws-quiz-opt">
                    <span class="ws-opt-letter">${letters[oIdx]})</span>
                    <span>${escapeHtml(opt)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        });
        body += `</div>`;
        if (pIdx === chunks.length - 1 && state.includeAnswerKey) {
          const answerKey = quiz.items.map((it, i) => `${i + 1}-${letters[it.correctIdx]}`);
          body += `
            <div class="ws-answer-key-box">
              <div class="ws-answer-key-title">${renderIcon('scissors', 14)} CEVAP ANAHTARI (ANSWER KEY):</div>
              <div class="ws-answer-key-content">${answerKey.join('   •   ')}</div>
            </div>
          `;
        }
        pageBodies.push(body);
      });
    } else if (state.template === 'flashcards') {
      const targetLimit = state.limit === 'all' ? words.length : (parseInt(state.limit, 10) || 8);
      const fcWords = words.slice(0, targetLimit);
      const batches = chunkArray(fcWords, FC_CARDS_PER_PAGE);
      let runningIdx = 0;
      batches.forEach((batch) => {
        const numbered = batch.map((w, i) => ({ w, num: runningIdx + i + 1 }));
        runningIdx += batch.length;
        const backOrder = mirrorRowPairs(numbered, 2);
        pageBodies.push(buildFlashcardSideHtml(numbered, 'en', state));
        pageSubtitles.push('ÖN YÜZ (İngilizce)');
        pageBodies.push(buildFlashcardSideHtml(backOrder, 'tr', state));
        pageSubtitles.push('ARKA YÜZ (Türkçe) — Ön Yüzle Aynı Konumda Hizalanır');
      });
    }

    const totalPages = pageBodies.length;
    return pageBodies.map((body, i) => renderWorksheetPageShell({
      pageNum: i + 1,
      totalPages,
      titleMain,
      subTitle: pageSubtitles[i] ? `${subTitle} • ${pageSubtitles[i]}` : subTitle,
      studentTableHtml,
      bannerHtml,
      bodyHtml: body,
      dateFormatted
    })).join('');
  }

  function openPdfStudio(presetMode = null) {
    if (presetMode === 'mistakes') {
      PDF_STUDIO_STATE.template = 'mistakes';
      PDF_STUDIO_STATE.scope = 'mistakes';
    } else if (presetMode === 'daily') {
      PDF_STUDIO_STATE.template = 'curriculum';
      PDF_STUDIO_STATE.scope = 'current_week';
      PDF_STUDIO_STATE.grade = STATE.selectedGrade || 5;
    } else if (presetMode === 'quiz') {
      PDF_STUDIO_STATE.template = 'quiz';
      PDF_STUDIO_STATE.scope = defaultScopeForTemplate('quiz', PDF_STUDIO_STATE.grade);
    } else if (presetMode === 'flashcards') {
      PDF_STUDIO_STATE.template = 'flashcards';
      PDF_STUDIO_STATE.scope = defaultScopeForTemplate('flashcards', PDF_STUDIO_STATE.grade);
    }

    renderPdfStudio();
    setDialog('pdf', true);
    fitPdfPreview();
  }

  function closePdfStudio() {
    setDialog('pdf', false);
  }

  function updatePdfStudioOption(key, value) {
    PDF_STUDIO_STATE[key] = value;
    // Şablon değişince kapsamı o şablonun (ve seçili havuzun) doğal kapsamına çek
    // (boş "Yanlışlarım" tuzağını ve YDS/Oxford'da 5. sınıfa düşmeyi önler).
    if (key === 'template') {
      PDF_STUDIO_STATE.scope = defaultScopeForTemplate(value, PDF_STUDIO_STATE.grade);
    }
    // Havuz YDS/Oxford'a geçerken, sınıfa bağlı kapsamlar (bu hafta / ünite) anlamsızdır
    // ve sessizce 5. sınıfa düşer; genel havuza çek.
    if (key === 'grade' && (value === 'yds' || value === 'oxford') &&
        (PDF_STUDIO_STATE.scope === 'current_week' || PDF_STUDIO_STATE.scope === 'unit')) {
      PDF_STUDIO_STATE.scope = 'all';
    }
    renderPdfPreview();
    if (key === 'template' || key === 'grade' || key === 'scope') {
      renderPdfStudio();
    }
  }

  // Kapsam seçenekleri; sınıf havuzu YDS/Oxford iken ünite bazlı seçim yoktur.
  function pdfScopeOptionsHtml(state) {
    const gNum = parseInt(state.grade, 10);
    const hasUnits = gNum >= 1 && gNum <= 12; // YDS/Oxford'da hafta/ünite kavramı yok
    return [
      `<option value="mistakes" ${state.scope === 'mistakes' ? 'selected' : ''}>Yanlışlarım (Hata Defteri)</option>`,
      hasUnits ? `<option value="current_week" ${state.scope === 'current_week' ? 'selected' : ''}>Bu Haftanın Hedef Kelimeleri</option>` : '',
      hasUnits ? `<option value="unit" ${state.scope === 'unit' ? 'selected' : ''}>Seçili Ünite Kelimeleri</option>` : '',
      `<option value="starred" ${state.scope === 'starred' ? 'selected' : ''}>Yıldızlı / Favorilerim</option>`,
      `<option value="all" ${state.scope === 'all' ? 'selected' : ''}>${hasUnits ? 'Sınıf Genel Havuzu' : 'Havuzun Tamamı'}</option>`
    ].join('');
  }

  // "Seçili Ünite Kelimeleri" kapsamı seçildiğinde görünen ünite seçici (geçmiş haftalar dahil).
  function pdfUnitSelectHtml(state) {
    const gNum = parseInt(state.grade, 10);
    const gData = (gNum >= 1 && gNum <= 12) ? (window.CURRICULUM_DATA && window.CURRICULUM_DATA[gNum]) : null;
    if (state.scope !== 'unit' || !gData || !gData.units || !gData.units.length) return '';
    return `
      <div class="field is-wide">
        <label for="pdf-unit-select">Ünite Seçimi (geçmiş haftalar dahil)</label>
        <select id="pdf-unit-select" class="select" onchange="window.APP.updatePdfStudioOption('unitNum', this.value)">${gData.units.map(u =>
          `<option value="${u.unitNum}" ${state.unitNum == u.unitNum ? 'selected' : ''}>${escapeHtml(u.code || ('UNIT ' + u.unitNum))} — ${escapeHtml(u.titleTr || u.title || '')}</option>`).join('')}</select>
      </div>`;
  }

  // İçerik ayarları şablona göre değişir: her seçenek yalnızca etkisi olan şablonda gösterilir.
  function pdfSettingsHtml(state) {
    const cb = (key, label) =>
      `<label class="check"><input type="checkbox" ${state[key] ? 'checked' : ''} onchange="window.APP.updatePdfStudioOption('${key}', this.checked)"><span>${label}</span></label>`;
    let rows = '';
    if (state.template === 'mistakes' || state.template === 'curriculum') {
      rows = cb('showTr', 'Türkçe Anlamları Göster')
           + cb('showPhonetic', 'Fonetik Okunuş Göster')
           + cb('showExamples', 'Örnek Cümleleri Ekle')
           + cb('showWritingPractice', '3x Yazım Çizgisi Ekle')
           + cb('showMatching', 'Eşleştirme Bölümü Ekle')
           + (state.template === 'mistakes' ? cb('fillExtra', 'Hata azsa müfredat kelimeleriyle tamamla') : '');
    } else if (state.template === 'flashcards') {
      rows = cb('showTr', 'Türkçe Anlamları Göster')
           + cb('showPhonetic', 'Fonetik Okunuş Göster')
           + cb('showExamples', 'Örnek Cümleleri Ekle');
    } else if (state.template === 'quiz') {
      rows = cb('includeAnswerKey', 'Cevap Anahtarı Ekle')
           + `<button type="button" class="btn btn-soft btn-sm" onclick="window.APP.reshufflePdfQuiz()">${renderIcon('refresh', 15)}<span>Şıkları Yeniden Karıştır</span></button>`;
    }
    return rows;
  }

  function renderPdfStudio() {
    const body = document.getElementById('pdf-dialog-body');
    if (!body) return;
    const s = PDF_STUDIO_STATE, quiz = s.template === 'quiz';
    const templates = [['mistakes', 'alert', 'Hatalar ve Yanlışlar', 'Yanıldığın kelimeler, yazım alanıyla'], ['curriculum', 'book', 'Sınıf Müfredat Föyü', 'Haftanın ya da ünitenin kelimeleri'], ['quiz', 'fileText', 'Yazdırılabilir Test', 'Çoktan seçmeli, cevap anahtarlı'], ['flashcards', 'scissors', 'Kes ve Ayır Kartları', 'Önlü arkalı cep kartları']];
    const o = (v, t) => `<option value="${v}" ${String(s.grade) === String(v) ? 'selected' : ''}>${t}</option>`;
    const l = (v, t) => `<option value="${v}" ${String(s.limit) === String(v) ? 'selected' : ''}>${t}</option>`;
    const unit = quiz ? 'soru' : 'kelime';
    body.innerHTML = `
      <div class="pdf-studio">
        <section class="pdf-controls">
          <h3 id="pdf-tpl-h">ÇALIŞMA ŞABLONU</h3>
          <div class="picks" role="group" aria-labelledby="pdf-tpl-h">${templates.map(([v, ic, t, d]) => `<button type="button" class="pick has-icon${s.template === v ? ' is-selected' : ''}" aria-pressed="${s.template === v}" onclick="window.APP.updatePdfStudioOption('template', '${v}')">${renderIcon(ic, 20)}<strong>${t}</strong><small>${d}</small></button>`).join('')}</div>
          <h3>Kapsam</h3>
          <div class="fields">
            <div class="field"><label for="pdf-grade-select">Sınıf ya da havuz</label>
              <select id="pdf-grade-select" class="select" onchange="window.APP.updatePdfStudioOption('grade', this.value)">
                <optgroup label="İlkokul">${[2, 3, 4].map(g => o(g, `${g}. Sınıf`)).join('')}</optgroup>
                <optgroup label="Ortaokul ve LGS">${[5, 6, 7, 8].map(g => o(g, `${g}. Sınıf`)).join('')}</optgroup>
                <optgroup label="Lise ve YDT">${[9, 10, 11, 12].map(g => o(g, `${g}. Sınıf`)).join('')}</optgroup>
                <optgroup label="Akademik ve genel">${o('yds', 'YDS ve YÖKDİL')}${o('oxford', 'Kelime Kütüphanesi')}</optgroup>
              </select></div>
            <div class="field"><label for="pdf-scope-select">Hangi kelimeler</label><select id="pdf-scope-select" class="select" onchange="window.APP.updatePdfStudioOption('scope', this.value)">${pdfScopeOptionsHtml(s)}</select></div>
            ${pdfUnitSelectHtml(s)}
            <div class="field"><label for="pdf-limit-select">Kaç ${unit}</label><select id="pdf-limit-select" class="select" onchange="window.APP.updatePdfStudioOption('limit', this.value)">${l(10, `10 ${unit} (1 sayfa)`)}${l(15, `15 ${unit}`)}${l(20, `20 ${unit} (2 sayfa)`)}${l(30, `30 ${unit}`)}${l('all', 'Hepsi')}</select></div>
            <div class="field"><label for="pdf-student-input">Öğrenci adı (isteğe bağlı)</label><input type="text" id="pdf-student-input" class="input" autocomplete="off" value="${escapeHtml(s.studentName)}" oninput="window.APP.updatePdfStudioOption('studentName', this.value)"></div>
          </div>
          <h3>İçerik</h3>
          <div class="checks">${pdfSettingsHtml(s)}</div>
        </section>
        <section class="pdf-preview">
          <header><h3>Önizleme</h3><span class="badge" id="pdf-preview-page-count"></span></header>
          <div class="pdf-preview-scroll-wrap"><div class="pdf-a4-preview-viewport" id="pdf-live-preview-viewport"></div></div>
        </section>
        <footer class="pdf-foot">
          <button type="button" class="btn btn-soft" onclick="window.APP.downloadWorksheetHtml()">${renderIcon('download', 18)} HTML indir</button>
          <button type="button" class="btn btn-primary" onclick="window.APP.printWorksheet()">${renderIcon('printer', 18)} PDF kaydet ya da yazdır</button>
        </footer>
      </div>`;
    renderPdfPreview();
  }

  function renderPdfPreview() {
    const previewContainer = document.getElementById('pdf-live-preview-viewport');
    if (!previewContainer) return;
    previewContainer.innerHTML = generateWorksheetHTML(PDF_STUDIO_STATE, false);
    const pageCountBadge = document.getElementById('pdf-preview-page-count');
    if (pageCountBadge) {
      const n = previewContainer.querySelectorAll('.ws-doc-page').length;
      pageCountBadge.textContent = `A4, ${Math.max(1, n)} sayfa`;
    }
    fitPdfPreview();
  }

  // Show the preview as a real A4 page (≈718px between print margins), scaled to fit the pane.
  // Very narrow panes (phones) keep a readable single-column sheet instead of a tiny page.
  const A4_PREVIEW_PX = 718;
  function fitPdfPreview() {
    const sheet = document.getElementById('pdf-live-preview-viewport');
    const wrap = sheet && sheet.parentElement;
    if (!wrap) return;
    const avail = wrap.clientWidth - 40;
    const fits = avail >= 340;
    sheet.classList.toggle('a4-scaled', fits);
    sheet.style.zoom = fits ? String(Math.min(1, avail / A4_PREVIEW_PX)) : '';
  }
  window.addEventListener('resize', fitPdfPreview);

  function printWorksheet() {
    const printContainer = document.getElementById('learnish-printable-sheet');
    if (!printContainer) return;
    printContainer.innerHTML = generateWorksheetHTML(PDF_STUDIO_STATE, true);
    window.print();
  }

  function downloadWorksheetHtml() {
    const sheetHtml = generateWorksheetHTML(PDF_STUDIO_STATE, true);
    const styleContent = document.querySelector('style') ? document.querySelector('style').innerHTML : '';
    const fullDoc = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Learnish - Çalışma Föyü</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 10mm 12mm; }
    body { font-family: 'Nunito', -apple-system, sans-serif; background: #ffffff; color: #171e19; margin: 0; padding: 18px; }
    ${styleContent}
  </style>
</head>
<body>
  ${sheetHtml}
</body>
</html>`;
    const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `learnish-calisma-foyu-${PDF_STUDIO_STATE.template}-${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  // ==========================================================================
  // BİZE ULAŞIN & GERİ BİLDİRİM / HATA RAPORLAMA MODÜLÜ (Feedback & Bug Reporter)
  // ==========================================================================
  function openFeedbackModal(initialTopic = null) {
    closeSettingsModal();
    const backdrop = document.getElementById('feedback-modal-backdrop');
    const dialog = document.getElementById('feedback-dialog');
    if (!backdrop || !dialog) return;

    // Reset status toast
    const statusBanner = document.getElementById('feedback-status-banner');
    if (statusBanner) {
      statusBanner.hidden = true;
      statusBanner.textContent = '';
      statusBanner.className = 'feedback-status-banner';
    }

    // Set topic if provided
    const topicSelect = document.getElementById('feedback-topic');
    if (topicSelect && initialTopic) {
      const opts = topicSelect.options || topicSelect.children || [];
      let matched = false;
      for (let i = 0; i < opts.length; i++) {
        const optVal = opts[i].value || (opts[i].getAttribute && opts[i].getAttribute('value')) || opts[i].textContent || '';
        if (optVal.toLowerCase().includes(initialTopic.toLowerCase())) {
          topicSelect.selectedIndex = i;
          topicSelect.value = optVal;
          matched = true;
          break;
        }
      }
      if (!matched && initialTopic.trim()) {
        topicSelect.value = initialTopic;
      }
    }

    // Update telemetry diagnostics preview
    updateFeedbackTelemetryPreview();

    setDialog('feedback', true);

    // Auto-focus message textarea after transition
    setTimeout(() => {
      const msgArea = document.getElementById('feedback-message');
      if (msgArea) msgArea.focus();
    }, 150);
  }

  function closeFeedbackModal() {
    setDialog('feedback', false);
  }

  function toggleTelemetryInReport(isChecked) {
    document.getElementById('feedback-telemetry-preview')?.classList.toggle('is-off', !isChecked);
  }

  function getFeedbackTelemetryString() {
    const moduleNames = {
      maarif: `MEB Maarif Modeli (${STATE.selectedGrade || 5}. Sınıf)`,
      yds: 'YDS/YÖKDİL Akademik Sınav Modülü',
      oxford: 'Kelime Kütüphanesi (A1-C1)',
      all: 'Tüm Kütüphane Birleşik Havuz'
    };
    const viewNames = {
      home: 'Kontrol Merkezi (Home)',
      daily: 'Günün Çalışması (Daily)',
      flashcard: 'Flashcard Kartları',
      quiz: 'Quiz & Test',
      directory: 'Kelime Havuzu & Sözlük',
      stats: 'İstatistik & Analiz'
    };

    const activeModName = moduleNames[STATE.activeModule] || STATE.activeModule || 'MEB Maarif';
    const activeViewName = viewNames[STATE.currentView] || STATE.currentView || 'home';
    const learnedCount = (STATE.userData && STATE.userData.learned) ? STATE.userData.learned.size : 0;
    const reviewCount = (STATE.userData && STATE.userData.review) ? STATE.userData.review.size : 0;
    const streak = (STATE.quizState && STATE.quizState.streak) || 0;
    const screenRes = typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : 'N/A';
    const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A';
    const timestamp = new Date().toLocaleString('tr-TR');

    return [
      `[Sistem Tanı Bilgileri]`,
      `• Aktif Rota      : ${activeModName}`,
      `• Açık Ekran      : ${activeViewName}`,
      `• İlerleme        : ${learnedCount} kelime öğrenildi, ${reviewCount} tekrar kuyruğunda`,
      `• Günlük Seri     : ${streak} gün`,
      `• Cihaz / Ekran   : ${screenRes}`,
      `• Zaman Damgası   : ${timestamp}`,
      `• Sürüm & Motor   : Learnish v12 (Web / PWA)`,
      `• Tarayıcı / UA   : ${userAgent}`
    ].join('\n');
  }

  function updateFeedbackTelemetryPreview() {
    const previewEl = document.getElementById('feedback-telemetry-preview');
    if (!previewEl) return;
    previewEl.textContent = getFeedbackTelemetryString();
  }

  function showFeedbackStatus(message, type = 'info') {
    const banner = document.getElementById('feedback-status-banner');
    if (!banner) return;
    banner.className = `feedback-status-banner status-${type}`;
    banner.textContent = message;
    banner.hidden = false;
    banner.style.display = 'block';
  }

  function buildFeedbackReport() {
    const topicEl = document.getElementById('feedback-topic');
    const senderEl = document.getElementById('feedback-sender');
    const messageEl = document.getElementById('feedback-message');
    const includeTelemetryEl = document.getElementById('feedback-include-telemetry');

    const topic = topicEl ? topicEl.value : 'Hata / Teknik Problem';
    const sender = senderEl && senderEl.value.trim() ? senderEl.value.trim() : 'Belirtilmedi (Anonim Kullanıcı)';
    const message = messageEl ? messageEl.value.trim() : '';
    const includeTelemetry = includeTelemetryEl ? includeTelemetryEl.checked : true;

    if (!message || message.length < 5) {
      showFeedbackStatus('Lütfen iletmek istediğiniz hata veya deneyim açıklamasını en az 5 karakter olarak yazınız.', 'warning');
      if (messageEl) messageEl.focus();
      return null;
    }

    const lines = [
      '====================================================',
      'LEARNISH ÖĞRETMEN & KULLANICI GERİ BİLDİRİM RAPORU',
      '====================================================',
      `Konu     : ${topic}`,
      `Gönderen : ${sender}`,
      `Tarih    : ${new Date().toLocaleString('tr-TR')}`,
      '',
      'AÇIKLAMA / YAŞANAN DENEYİM & HATA:',
      '----------------------------------------------------',
      message,
      '----------------------------------------------------'
    ];

    if (includeTelemetry) {
      lines.push('', getFeedbackTelemetryString(), '====================================================');
    } else {
      lines.push('====================================================');
    }

    return {
      topic,
      sender,
      message,
      fullText: lines.join('\n')
    };
  }

  function sendFeedbackViaMail() {
    const report = buildFeedbackReport();
    if (!report) return;

    const targetEmail = 'erencekin@gmail.com';
    const subject = `[Learnish Bildirim] ${report.topic} - ${report.sender}`;
    const body = report.fullText;
    const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    showFeedbackStatus('E-posta istemciniz açılıyor... Gönder butonuna basarak bize iletebilirsiniz.', 'success');
    window.location.href = mailtoUrl;
  }

  function sendFeedbackViaWhatsApp() {
    const report = buildFeedbackReport();
    if (!report) return;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(report.fullText)}`;
    showFeedbackStatus('WhatsApp açılıyor... Mesajı dilediğiniz kişiye veya gruba iletebilirsiniz.', 'success');
    window.open(whatsappUrl, '_blank');
  }

  function fallbackCopyText(text) {
    try {
      const tempArea = document.createElement('textarea');
      tempArea.value = text;
      tempArea.style.position = 'fixed';
      tempArea.style.left = '-9999px';
      document.body.appendChild(tempArea);
      tempArea.focus();
      tempArea.select();
      document.execCommand('copy');
      document.body.removeChild(tempArea);
      showFeedbackStatus('Rapor panoya kopyalandı! WhatsApp veya dilediğiniz kanaldan iletebilirsiniz.', 'success');
    } catch (e) {
      showFeedbackStatus('Kopyalama başarısız oldu, lütfen metni seçip manuel kopyalayınız.', 'warning');
    }
  }

  function copyFeedbackToClipboard() {
    const report = buildFeedbackReport();
    if (!report) return;

    const text = report.fullText;
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showFeedbackStatus('Rapor panoya kopyalandı! WhatsApp, e-posta veya dilediğiniz kanaldan iletebilirsiniz.', 'success');
      }).catch(() => {
        fallbackCopyText(text);
      });
    } else {
      fallbackCopyText(text);
    }
  }

  // ==========================================================================
  // VIEW 0: KONTROL MERKEZİ / IDE COMMAND CENTER (#home)
  // ==========================================================================
  function retestDebugWord(wordEn) {
    speakWord(wordEn);
    const target = WORDS_DATA.find(w => w.en.toLowerCase() === wordEn.toLowerCase()) || {
      id: 999999,
      en: wordEn,
      tr: 'Bilinmeyen Kelime',
      desc: 'kelime',
      cefr: 'B1'
    };

    // İlgili kelimeyi tekrar listesine ekle
    STATE.userData.review.add(target.id);
    saveUserData();

    // 5 soruluk odaklı hızlı test oluştur: Tıklanan kelime 1. soru olarak garantilenir
    const reviewPool = WORDS_DATA.filter(w => STATE.userData.review.has(w.id) && w.id !== target.id);
    const fillerPool = WORDS_DATA.filter(w => w.id !== target.id);
    const extraQuestions = [...shuffleArray(reviewPool), ...shuffleArray(fillerPool)].slice(0, 4);
    const quizTargets = [target, ...extraQuestions];

    const questions = quizTargets.map(t => {
      const distractors = pickDistractors(t, 3);

      const options = [t, ...distractors]
        .sort(() => Math.random() - 0.5)
        .map(w => ({
          id: w.id,
          text: w.tr || w.en,
          isCorrect: w.id === t.id
        }));

      return {
        targetWord: t,
        clozeSentence: null,
        options: options
      };
    });

    STATE.quizState = {
      active: true,
      questions: questions,
      currentIndex: 0,
      score: 0,
      streak: 0,
      mode: 'en-tr',
      source: 'debug_retest',
      answered: false,
      waitingFeedback: false
    };

    saveQuizState();
    switchView('quiz');
  }

  function selectHeatmapUnit(dayNum) {
    STATE.currentDay = parseInt(dayNum, 10) || 1;
    saveUserData();
    switchView('daily');
  }


  function renderHomeView() {
    const container = document.getElementById('view-home');
    if (!container) return;

    const module = STATE.activeModule, activeGrade = getActiveGrade(), day = getDayPack();
    const srsDue = getSRSDueWords().length, mistakeWords = getActiveMistakeWords(), srsStats = getSRSStats();
    const streak = getStudyStreak();
    const learnedSet = STATE.userData.learned;
    const deckWord = day.words.find(w => !learnedSet.has(w.id)) || day.words[0];
    const isDone = day.words.length > 0 && day.learned === day.words.length;

    let title = { yds: 'YDS ve YÖKDİL Akademik', oxford: 'Kelime Kütüphanesi', all: 'Tüm Kütüphane' }[module] || `${activeGrade}. Sınıf İngilizce`;
    let place = `Gün ${day.num}, ${day.words.length} kelime`;
    if (module === 'maarif' && day.words[0]) {
      const meta = gradeWordMeta(day.words[0].id);
      if (meta && meta.unitNum) { title = meta.unitTitleTr || meta.unitTitle; place = `${activeGrade}. Sınıf, Tema ${meta.unitNum}, Gün ${day.num}`; }
    }
    const packName = { 10: "10'lusunu", 20: "20'sini", 25: "25'lisini" }[day.size];

    const pad2 = n => String(n).padStart(2, '0');
    const activeDays = getMentorStudiedDays(), today = new Date(), todayIdx = (today.getDay() + 6) % 7;
    const weekHtml = [['Pt', 'Pazartesi'], ['Sa', 'Salı'], ['Ça', 'Çarşamba'], ['Pe', 'Perşembe'], ['Cu', 'Cuma'], ['Ct', 'Cumartesi'], ['Pz', 'Pazar']].map(([l, full], i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - todayIdx + i);
      const done = activeDays.has(`${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`);
      return `<li class="hw-day ${done ? 'is-done' : ''} ${i === todayIdx ? 'is-today' : ''}"><span aria-hidden="true">${l}</span><span class="sr-only">${full}${done ? ', çalışıldı' : ''}</span></li>`;
    }).join('');

    const queue = (icon, name, count, idle, busy, mainRun, mainLabel, altRun, altLabel) => `
      <article class="queue${count ? ' has-items' : ''}">
        <span class="queue-count">${count}</span>
        <div class="queue-copy"><h4>${name}</h4><p>${count ? busy : idle}</p></div>
        ${count ? `<footer><button type="button" class="btn btn-ink btn-sm" onclick="${mainRun}">${renderIcon(icon, 16)} ${mainLabel}</button><button type="button" class="btn btn-ghost btn-sm" onclick="${altRun}">${altLabel}</button></footer>` : ''}
      </article>`;

    const routes = [
      { id: 'maarif', icon: 'school', title: 'MEB Türkiye Yüzyılı Maarif Modeli', sub: `${activeGrade}. Sınıf, ${getActiveGradePool().length.toLocaleString('tr-TR')} kelime`, desc: '36 haftalık resmi takvim, kazanım kodları ve Soru Bankası. Okul dersine paralel ilerler.', extra: `<button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.openGradeModal()">Sınıf değiştir</button>` },
      { id: 'yds', icon: 'target', title: 'YDS, YÖKDİL, YDT &amp; TIPDİL', sub: `${WORDS_DATA.filter(isYDSWord).length.toLocaleString('tr-TR')} kelime ve kalıp`, desc: '2020–2026 sınav bağlamları, edat kalıpları ve eş anlamlılar. Günde 20 kelime.', extra: '' },
      { id: 'oxford', icon: 'book', title: 'Kelime Kütüphanesi (A1–C1)', sub: `${WORDS_DATA.filter(isOxfordWord).length.toLocaleString('tr-TR')} kelime`, desc: 'Genel İngilizce için seviye seviye ilerleyen kelime havuzu. Günde 25 kelime.', extra: '' }
    ];

    container.innerHTML = `
      <section class="desk">
        <article class="panel desk-main">
          <header>
            <h2>${escapeHtml(title)}</h2>
            <p class="desk-place">${escapeHtml(place)}</p>
          </header>
          <div class="day-steps">${dayStepsHtml(day)}</div>
          <footer class="desk-actions">
            ${isDone
              ? `<button type="button" class="btn btn-primary btn-lg hd-start" onclick="window.APP.startDailyQuiz()">${renderIcon('quiz', 20)} Günün testini çöz</button>`
              : `<button type="button" class="btn btn-primary btn-lg hd-start" onclick="window.APP.switchView('daily')">${renderIcon('play', 18)} Günün ${packName} ${day.learned ? 'sürdür' : 'başlat'}</button>`}
            ${srsDue
              ? `<button type="button" class="btn btn-soft btn-lg" onclick="window.APP.startSRSDueFlashcards()">${renderIcon('repeat', 18)} ${srsDue} tekrarı yap</button>`
              : mistakeWords.length
                ? `<button type="button" class="btn btn-soft btn-lg" onclick="window.APP.startMistakeQuiz()">${renderIcon('alert', 18)} ${mistakeWords.length} hatayı çöz</button>`
                : `<button type="button" class="btn btn-soft btn-lg" onclick="window.APP.startDailyFlashcards()">${renderIcon('cards', 18)} Kartlarla incele</button>`}
          </footer>
        </article>

        <aside class="desk-side">
          ${deckWord ? `
          <article class="deck" aria-label="Bugünün Destesi">
            <header><h3>Bugünün Destesi</h3><span>${day.words.indexOf(deckWord) + 1}/${day.words.length}</span></header>
            <p class="deck-word" lang="en">${escapeHtml(deckWord.en)}</p>
            <p class="deck-ipa">${escapeHtml(deckWord.phonetic || '')}</p>
            <details class="deck-tr"><summary>Anlamını göster</summary><p>${escapeHtml(deckWord.tr || '')}</p></details>
            <footer>
              <button type="button" class="btn btn-soft btn-sm" onclick="window.APP.speakWord(this.dataset.word)" data-word="${escapeHtml(deckWord.en)}" aria-label="Dinle: ${escapeHtml(deckWord.en)}">${renderIcon('speaker', 18)} Dinle</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.startDailyFlashcards()">Kartlara geç ${renderIcon('arrowRight', 16)}</button>
            </footer>
          </article>` : ''}
          <article class="week">
            <div class="week-figs">
              <p><b>${streak}</b> günlük seri</p>
              <p>${module === 'maarif' ? `<b>${srsStats.masteredCount}</b> kalıcı kelime` : `<b>%${srsStats.retentionRate}</b> hafıza kalıcılığı`}</p>
            </div>
            <ol class="week-days" aria-label="Bu haftaki çalışma günleri">${weekHtml}</ol>
          </article>
        </aside>
      </section>

      <section class="home-block" aria-labelledby="home-review-h">
        <h3 id="home-review-h">Tekrar ve Hata Defteri</h3>
        <div class="queues">
          ${queue('cards', 'Zamanı gelen tekrarlar', srsDue, 'Bugün bekleyen tekrarın yok; tüm kelimelerin güncel.', 'Unutmadan önce bir kez daha görmen gereken kelimeler.', 'window.APP.startSRSDueFlashcards()', 'Kartlarla tekrar et', 'window.APP.startSRSDueQuiz()', 'Testle')}
          ${queue('quiz', 'Yanıldığın kelimeler', mistakeWords.length, 'Defterin temiz. Yanlış yaptığın kelimeler burada toplanır.', `Üst üste iki doğru cevapla silinir: ${mistakeWords.slice(0, 3).map(w => `<span lang="en">${escapeHtml(w.en)}</span>`).join(', ')}${mistakeWords.length > 3 ? '…' : ''}`, 'window.APP.startMistakeQuiz()', 'Hata sınavı', "window.APP.openPdfStudio('mistakes')", 'PDF yazdır')}
        </div>
      </section>

      <section class="home-block" aria-labelledby="home-stations-h">
        <h3 id="home-stations-h">Çalışma istasyonları</h3>
        <div class="stations">${stationsHtml()}</div>
      </section>

      <section class="home-block" aria-labelledby="home-routes-h">
        <h3 id="home-routes-h">Aktif Rotanı Seç</h3>
        <div class="routes">${routes.map(r => {
          const on = module === r.id;
          return `
          <article class="route${on ? ' is-active' : ''}">
            <header><span class="tile-icon">${renderIcon(r.icon, 20)}</span><h4>${r.title}</h4>${on ? `<span class="badge is-ink">${renderIcon('check', 13)} Aktif</span>` : ''}</header>
            <p><b>${r.sub}</b></p>
            <p>${r.desc}</p>
            <footer><button type="button" class="btn ${on ? 'btn-soft' : 'btn-ink'} btn-sm" onclick="window.APP.selectModuleAndGo('${r.id}')">${on ? 'Çalışmaya git' : 'Bu rotaya geç'}</button>${on || r.id === 'maarif' ? r.extra : ''}</footer>
          </article>`;
        }).join('')}</div>
      </section>
    `;
  }

  // ==========================================================================
  // VIEW 1: GÜNLÜK ÇALIŞMA / WORKOUT (Maarif vs YDS vs Oxford)
  // ==========================================================================
  function renderDailyView() {
    const container = document.getElementById('view-daily');
    if (!container) return;
    const module = STATE.activeModule, maarif = module === 'maarif', grade = getActiveGrade();
    const today = getMEBCalendarInfo();
    // Bugünün okul gününü her render'da tazele: tarayıcı açık kalsa da gün değişince otomatik ilerler.
    if (maarif && localStorage.getItem('mk_current_day_date') !== mkLocalDateKey()) STATE.currentDay = today.day;

    const { targetPool, batchSize } = _activeModuleTargetAndBatch();
    const totalDays = Math.ceil(targetPool.length / batchSize) || 1;
    if (STATE.currentDay > totalDays) STATE.currentDay = 1;
    const day = getDayPack();
    const unitOf = d => {
      const w = maarif && targetPool[(d - 1) * batchSize], m = w && gradeWordMeta(w.id);
      return m && m.unitNum ? m : null;
    };
    const unit = unitOf(STATE.currentDay);
    const sched = unit && unit.weekNum && window.CURRICULUM_CLASSIFIER ? window.CURRICULUM_CLASSIFIER.getWeekByNumber(grade, unit.weekNum) : null;
    const heading = unit ? (unit.unitTitleTr || unit.unitTitle) : (maarif ? `${grade}. Sınıf İngilizce` : { yds: 'YDS ve YÖKDİL Akademik', oxford: 'Kelime Kütüphanesi' }[module] || 'Tüm Kütüphane');
    const isToday = STATE.currentDay === today.day;
    const place = maarif
      ? `${grade}. Sınıf${unit ? `, Tema ${unit.unitNum}` : ''}${unit && unit.weekNum ? `, ${unit.weekNum}. hafta` : ''}`
      : `${(day.num - 1) * batchSize + 1}–${Math.min(day.num * batchSize, targetPool.length)}. kelimeler, toplam ${targetPool.length.toLocaleString('tr-TR')}`;

    let options = '';
    for (let d = 1; d <= totalDays; d++) {
      const u = unitOf(d);
      options += `<option value="${d}" ${d === STATE.currentDay ? 'selected' : ''}>Gün ${d}${u ? ` · ${escapeHtml(u.unitTitleTr || u.unitTitle)}` : ''}</option>`;
    }

    const outcomeRow = o => `<li><code>${escapeHtml(o.code)}</code><span class="badge">${escapeHtml(o.skill)}</span><span>${escapeHtml(o.text)}</span></li>`;
    const outcomes = (sched && sched.outcomesList) || [];
    const cumulative = Math.min(STATE.currentDay * batchSize, targetPool.length);

    container.innerHTML = `
      <section class="panel daily-head" data-day="GÜN ${STATE.currentDay}">
        <div class="daily-title">
          <h2>${escapeHtml(heading)}</h2>
          <p class="desk-place">${escapeHtml(place)}</p>
          ${maarif ? `<p class="daily-date">${isToday
            ? `${renderIcon('calendar', 16)} ${escapeHtml(today.dateFormatted)}, bugünün dersi`
            : `${renderIcon('pin', 16)} Seçtiğin günü inceliyorsun. <button type="button" class="link-btn" onclick="window.APP.goToTodayMEBDay()">Bugüne dön (Gün ${today.day})</button>`}</p>` : ''}
        </div>
        <nav class="day-nav" aria-label="Çalışma günü">
          <button type="button" class="btn-icon is-filled" id="prev-day-btn" ${STATE.currentDay <= 1 ? 'disabled' : ''} aria-label="Önceki gün">${renderIcon('chevronLeft', 20)}</button>
          <select class="select" id="day-select-dropdown" aria-label="Çalışma günü seç">${options}</select>
          <button type="button" class="btn-icon is-filled" id="next-day-btn" ${STATE.currentDay >= totalDays ? 'disabled' : ''} aria-label="Sonraki gün">${renderIcon('chevronRight', 20)}</button>
        </nav>
        <div class="day-steps" id="daily-steps">${dayStepsHtml(day)}</div>
        <footer class="desk-actions">
          <button type="button" class="btn btn-primary" onclick="window.APP.startDailyFlashcards(false)">${renderIcon('cards', 18)} Kartlarla çalış</button>
          <button type="button" class="btn btn-soft" onclick="window.APP.startDailyQuiz()">${renderIcon('quiz', 18)} Günün testi</button>
          <button type="button" class="btn btn-ghost" onclick="window.APP.startDailyFlashcards(true)">${renderIcon('shuffle', 18)} Karışık kartlar</button>
          <button type="button" class="btn btn-ghost" onclick="window.APP.openPdfStudio('daily')">${renderIcon('printer', 18)} PDF föyü</button>
        </footer>
      </section>

      <section class="panel entries" aria-label="Günün kelimeleri">
        ${day.words.length ? day.words.map((w, i) => wordEntryHtml(w, i + 1)).join('') : `<div class="empty"><h3>Bu gün için kelime yok</h3><p>Yukarıdan başka bir gün seç.</p></div>`}
      </section>

      ${sched ? `
      <section class="panel week-focus curriculum-outcomes-card">
        <h3>Haftanın odağı${outcomes.length ? ` <span class="badge">${outcomes.length} Kazanım</span>` : ''}</h3>
        <p>${escapeHtml(sched.focus || '')}</p>
        ${outcomes.length ? `
          <ul class="outcomes">${outcomes.slice(0, 2).map(outcomeRow).join('')}</ul>
          ${outcomes.length > 2 ? `
            <ul class="outcomes" id="cocAllOutcomesDrawer" hidden>${outcomes.slice(2).map(outcomeRow).join('')}</ul>
            <button type="button" class="btn btn-ghost btn-sm" aria-expanded="false" aria-controls="cocAllOutcomesDrawer" data-total="${outcomes.length}" onclick="window.APP.toggleCurriculumOutcomes(this)">Tüm kazanımları gör (${outcomes.length})</button>` : ''}` : ''}
        ${sched.importantDays ? `<p class="week-event">${renderIcon('calendar', 16)} ${escapeHtml(sched.importantDays)}</p>` : ''}
      </section>` : ''}

      ${STATE.currentDay > 1 ? `
      <section class="band">
        <div><h3>Geçmiş günleri pekiştir</h3><p>1. günden bugüne ${cumulative.toLocaleString('tr-TR')} kelime birikti. Karıştırıp tekrar et ya da toplu testle kendini dene.</p></div>
        <footer>
          <button type="button" class="btn btn-ink btn-sm" onclick="window.APP.startPastDaysQuiz()">${renderIcon('quiz', 16)} Toplu test</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.startPastDaysFlashcards(false)">Sırayla kartlar</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.startPastDaysFlashcards(true)">Karışık kartlar</button>
        </footer>
      </section>` : ''}
    `;

    const goTo = d => { STATE.currentDay = d; saveUserData(); updateUI(); };
    document.getElementById('prev-day-btn')?.addEventListener('click', () => { if (STATE.currentDay > 1) goTo(STATE.currentDay - 1); });
    document.getElementById('next-day-btn')?.addEventListener('click', () => { if (STATE.currentDay < totalDays) goTo(STATE.currentDay + 1); });
    document.getElementById('day-select-dropdown')?.addEventListener('change', (e) => goTo(parseInt(e.target.value, 10)));
    syncDailyProgress();
  }
  

  // ==========================================================================
  // VIEW 2: 3D FLASHCARD MODU
  // ==========================================================================
  function renderFlashcardView(preservePool = false, fromDropdown = false) {
    const container = document.getElementById('view-flashcard');
    if (!container) return;

    // sourceSelect yalnızca kullanıcı açılır menüden SEÇİM DEĞİŞTİRDİĞİNDE (onchange) okunur.
    // Aksi halde — örn. startNotebookFlashcards() gibi bir fonksiyon STATE.flashcardSource'u
    // programatik olarak değiştirip switchView('flashcard') çağırdığında — görünümler arası
    // geçişte DOM'dan silinmeyen ESKİ <select> öğesi (ör. önceden 'daily' seçiliydi) STATE'teki
    // güncel kaynağın üzerine yazıp yanlış desteyi gösterirdi.
    const sourceSelect = fromDropdown ? document.getElementById('fc-source-select') : null;
    const sourceVal = sourceSelect ? sourceSelect.value : (STATE.flashcardSource || 'daily');
    const sourceChanged = (STATE.flashcardSource !== sourceVal);
    STATE.flashcardSource = sourceVal;

    let pool = [];
    if (!sourceChanged && (preservePool || STATE.flashcardIsShuffled) && STATE.filteredFlashcards && STATE.filteredFlashcards.length > 0) {
      pool = STATE.filteredFlashcards;
    } else {
      if (sourceVal === 'daily') {
        const isYDS = STATE.activeModule === 'yds';
        const isOxford = STATE.activeModule === 'oxford';
        const isAll = STATE.activeModule === 'all';
        if (!isYDS && !isOxford && !isAll) {
          // Maarif mode: aynı günlük havuz/gün dilimi mantığı (renderDailyView ile tutarlı) —
          // haftalık sched.targetWords KULLANILMAZ, aksi halde gün değiştirilse de kartlar
          // değişmez ve günlük 10 kelime hedefi yerine o haftanın tüm kelimeleri gösterilir.
          const targetPool = getActiveGradePool();
          const bSize = 10;
          const start = (STATE.currentDay - 1) * bSize;
          pool = targetPool.slice(start, start + bSize);
        } else {
          const targetPool = isYDS 
            ? WORDS_DATA.filter(isYDSWord) 
            : (isOxford ? WORDS_DATA.filter(isOxfordWord) : WORDS_DATA);
          const bSize = isYDS ? 20 : 25;
          const start = (STATE.currentDay - 1) * bSize;
          pool = targetPool.slice(start, start + bSize);
        }
      } else if (sourceVal === 'past_cumulative') {
        const isYDS = STATE.activeModule === 'yds';
        const isOxford = STATE.activeModule === 'oxford';
        const isAll = STATE.activeModule === 'all';
        const targetPool = isYDS 
          ? WORDS_DATA.filter(isYDSWord) 
          : (isOxford ? WORDS_DATA.filter(isOxfordWord) : (isAll ? WORDS_DATA : getActiveGradePool()));
        const bSize = isYDS ? 20 : (isOxford || isAll ? 25 : 10);
        const end = Math.min(STATE.currentDay * bSize, targetPool.length);
        pool = targetPool.slice(0, end);
      } else if (sourceVal === 'yds_all') {
        pool = WORDS_DATA.filter(isYDSWord);
      } else if (sourceVal === 'yds_verbs') {
        pool = WORDS_DATA.filter(w => isYDSWord(w) && getWordPOS(w) === 'verb');
      } else if (sourceVal === 'yds_nouns') {
        pool = WORDS_DATA.filter(w => isYDSWord(w) && getWordPOS(w) === 'noun');
      } else if (sourceVal === 'yds_adj_adv') {
        pool = WORDS_DATA.filter(w => isYDSWord(w) && getWordPOS(w) === 'adj_adv');
      } else if (sourceVal === 'yds_c1') {
        pool = WORDS_DATA.filter(w => isYDSWord(w) && w.cefr === 'C1');
      } else if (sourceVal === 'yds_b2') {
        pool = WORDS_DATA.filter(w => isYDSWord(w) && w.cefr === 'B2');
      } else if (sourceVal === 'maarif_all') {
        pool = getActiveGradePool();
      } else if (sourceVal === 'oxford_all') {
        pool = WORDS_DATA.filter(isOxfordWord);
      } else if (sourceVal === 'oxford_a1') {
        pool = WORDS_DATA.filter(w => isOxfordWord(w) && w.cefr === 'A1');
      } else if (sourceVal === 'oxford_a2') {
        pool = WORDS_DATA.filter(w => isOxfordWord(w) && w.cefr === 'A2');
      } else if (sourceVal === 'oxford_b1') {
        pool = WORDS_DATA.filter(w => isOxfordWord(w) && w.cefr === 'B1');
      } else if (sourceVal === 'review') {
        pool = WORDS_DATA.filter(w => STATE.userData.review.has(w.id));
      } else if (sourceVal === 'starred') {
        pool = WORDS_DATA.filter(w => STATE.userData.starred.has(w.id));
      } else if (sourceVal === 'learned') {
        pool = WORDS_DATA.filter(w => STATE.userData.learned.has(w.id));
      } else if (sourceVal === 'srs_due') {
        pool = getSRSDueWords();
      } else if (sourceVal === 'mistakes') {
        pool = getActiveMistakeWords();
      } else if (sourceVal === 'notebook') {
        pool = buildNotebookDailySet();
      } else {
        pool = WORDS_DATA;
      }
      STATE.filteredFlashcards = pool;
      if (sourceChanged) {
        STATE.flashcardIsShuffled = false;
        STATE.activeFlashcardIndex = 0;
      }
    }

    if (STATE.activeFlashcardIndex >= pool.length) {
      STATE.activeFlashcardIndex = Math.max(0, pool.length - 1);
    }

    const isYdsMod = STATE.activeModule === 'yds';
    const srsDueList = getSRSDueWords();
    const activeMistakesList = getActiveMistakeWords();

    const flashcardSourceOptions = `
      <optgroup label="Renkli Defterler">
        <option value="notebook" ${sourceVal === 'notebook' ? 'selected' : ''}>Renkli Defterler: Bugünün Kümesi (${getNotebookStudyMode() === 'new' ? 'Yeni' : (getNotebookStudyMode() === 'review' ? 'Tekrar' : 'Karışık')})</option>
      </optgroup>
      <optgroup label="Tekrar ve Hata Defteri">
        <option value="srs_due" ${sourceVal === 'srs_due' ? 'selected' : ''}>Aralıklı Tekrar: Bugün Bekleyenler (${srsDueList.length})</option>
        <option value="mistakes" ${sourceVal === 'mistakes' ? 'selected' : ''}>Hata Defteri (${activeMistakesList.length})</option>
      </optgroup>
      ${isYdsMod ? `
        <option value="daily" ${sourceVal === 'daily' ? 'selected' : ''}>Günün 20 Hedefi (YDS Gün ${STATE.currentDay})</option>
        <option value="past_cumulative" ${sourceVal === 'past_cumulative' ? 'selected' : ''}>Geçmiş Günler Havuzu (1–${STATE.currentDay}. Gün)</option>
        <option value="yds_all" ${sourceVal === 'yds_all' ? 'selected' : ''}>Tüm YDS/YÖKDİL Kelimeleri (${WORDS_DATA.filter(isYDSWord).length.toLocaleString('tr-TR')})</option>
        <option value="yds_verbs" ${sourceVal === 'yds_verbs' ? 'selected' : ''}>Akademik Fiiller</option>
        <option value="yds_nouns" ${sourceVal === 'yds_nouns' ? 'selected' : ''}>Akademik İsimler</option>
        <option value="yds_adj_adv" ${sourceVal === 'yds_adj_adv' ? 'selected' : ''}>Sıfatlar &amp; Zarflar</option>
        <option value="yds_c1" ${sourceVal === 'yds_c1' ? 'selected' : ''}>C1 İleri Akademik</option>
        <option value="yds_b2" ${sourceVal === 'yds_b2' ? 'selected' : ''}>B2 Orta-İleri</option>
      ` : `
        <option value="daily" ${sourceVal === 'daily' ? 'selected' : ''}>Günün Kelimeleri (Gün ${STATE.currentDay})</option>
        <option value="past_cumulative" ${sourceVal === 'past_cumulative' ? 'selected' : ''}>Geçmiş Günler Havuzu (1–${STATE.currentDay}. Gün)</option>
        <option value="maarif_all" ${sourceVal === 'maarif_all' ? 'selected' : ''}>MEB: ${getActiveGrade()}. Sınıf Müfredatı (${getActiveGradePool().length.toLocaleString('tr-TR')} Kelime)</option>
        <option value="yds_all" ${sourceVal === 'yds_all' ? 'selected' : ''}>YDS &amp; YÖKDİL Akademik (${WORDS_DATA.filter(isYDSWord).length.toLocaleString('tr-TR')} Kelime)</option>
        <option value="oxford_all" ${sourceVal === 'oxford_all' ? 'selected' : ''}>Kelime Kütüphanesi (Tümü - ${WORDS_DATA.filter(isOxfordWord).length.toLocaleString('tr-TR')})</option>
        <option value="oxford_a1" ${sourceVal === 'oxford_a1' ? 'selected' : ''}>Kütüphane: A1 Başlangıç</option>
        <option value="oxford_a2" ${sourceVal === 'oxford_a2' ? 'selected' : ''}>Kütüphane: A2 Temel</option>
        <option value="oxford_b1" ${sourceVal === 'oxford_b1' ? 'selected' : ''}>Kütüphane: B1 Orta</option>
      `}
      <option value="all" ${sourceVal === 'all' ? 'selected' : ''}>Tüm Kelime Havuzu (${WORDS_DATA.length.toLocaleString('tr-TR')})</option>
      <option value="review" ${sourceVal === 'review' ? 'selected' : ''}>Tekrar Edilecekler (${STATE.userData.review.size})</option>
      <option value="starred" ${sourceVal === 'starred' ? 'selected' : ''}>Favorilerim (${STATE.userData.starred.size})</option>
    `;

    const maarif = STATE.activeModule === 'maarif';
    const toolbar = `
      <header class="stage-bar">
        <select class="select" id="fc-source-select" onchange="window.APP.renderFlashcardView(false, true)" aria-label="Kart kaynağı">${flashcardSourceOptions}</select>
        ${pool.length ? `
        <progress max="${pool.length}" value="${STATE.activeFlashcardIndex + 1}" aria-label="Kart ilerlemesi"></progress>
        <b class="stage-count">${STATE.activeFlashcardIndex + 1}/${pool.length.toLocaleString('tr-TR')}</b>
        <button type="button" class="btn-icon" onclick="window.APP.shuffleFlashcards()" aria-label="Kartları karıştır" title="Karıştır" aria-pressed="${!!STATE.flashcardIsShuffled}">${renderIcon('shuffle', 18)}</button>
        ${STATE.flashcardIsShuffled ? `<button type="button" class="btn-icon" onclick="window.APP.unshuffleFlashcards()" aria-label="İlk sıraya dön" title="İlk sıraya dön">${renderIcon('refresh', 18)}</button>` : ''}
        ${STATE.flashcardFocus ? '' : `<button type="button" class="btn-icon" onclick="window.APP.setFlashcardFocus(true)" aria-label="Odak moduna geç" title="Odak modu">${renderIcon('expand', 18)}</button>`}` : ''}
      </header>`;

    if (pool.length === 0) {
      const nbComplete = sourceVal === 'notebook';
      const mode = getNotebookStudyMode();
      container.innerHTML = `
        <section class="stage">
          ${toolbar}
          ${nbComplete ? `
          <article class="panel empty nb-complete">
            ${renderIcon('check', 40)}
            <h2>Bugünlük bitti</h2>
            <p>${mode === 'new'
              ? 'Açılmış yeni kelimelerin hepsini çalıştın. Yarın yeni kelimeler gelecek; bu arada geçmiş kelimelerle tekrar edebilirsin.'
              : mode === 'review' ? 'Tekrarı gelen eski kelimen kalmadı. Yeni kelimelerle çalışmayı dene.' : 'Bugünün defter kotasını tamamladın. Yeni kelimeler ve tekrarlar yarın gelecek.'}</p>
            <footer>${shouldOfferLevelUpTest() ? `<button type="button" class="btn btn-primary" onclick="window.APP.startNotebookLevelUpTest()">${renderIcon('rocket', 18)} Seviye atlama sınavı (${getNotebookCandidates().length})</button>` : ''}<button type="button" class="btn btn-soft" onclick="window.APP.switchView('notebooks')">Defterlere dön</button></footer>
          </article>` : `
          <article class="panel empty">
            ${renderIcon('cards', 40)}
            <h2>${sourceVal === 'srs_due' ? 'Bugün bekleyen tekrarın yok' : (sourceVal === 'mistakes' ? 'Hata defterin temiz' : 'Bu destede henüz kelime yok')}</h2>
            <p>Yukarıdaki listeden başka bir deste seç ya da günün kelimeleriyle başla.</p>
            <footer><button type="button" class="btn btn-primary" onclick="window.APP.startDailyFlashcards()">${renderIcon('play', 16)} Günün kartları</button></footer>
          </article>`}
        </section>`;
      return;
    }

    const w = pool[STATE.activeFlashcardIndex];
    const prep = maarif ? '' : extractPreposition(w), syn = maarif ? '' : getWordSynonym(w);
    const srs = getWordSRSData(w.id), mistake = getWordMistakeData(w.id);
    const example = displayExample(w.example);
    const def = w.definition && w.definition.toLowerCase().trim() !== (w.tr || '').toLowerCase().trim() ? w.definition : '';
    let good = 1, easy = 3;
    if (srs && srs.repetitions === 1) { good = 3; easy = 6; }
    else if (srs && srs.repetitions > 1) {
      good = Math.max(4, Math.round(srs.interval * srs.easeFactor));
      easy = Math.max(7, Math.round(srs.interval * srs.easeFactor * 1.35));
    }
    const tools = `
      <div class="fc-tools">
        <button type="button" class="btn-icon" data-word="${escapeHtml(w.en)}" onclick="event.stopPropagation(); window.APP.speakCurrentWord(this.dataset.word)" aria-label="Dinle" title="Dinle (P)">${renderIcon('speaker', 20)}</button>
        <button type="button" class="btn-icon" data-word="${escapeHtml(w.en)}" onclick="event.stopPropagation(); window.APP.openSpeechCoach(this.dataset.word)" aria-label="Telaffuz koçu" title="Telaffuz koçu (S)">${renderIcon('mic', 20)}</button>
      </div>`;
    const flip = label => `<button type="button" class="fc-flip">${renderIcon('refresh', 16)} ${label} <kbd>Space</kbd></button>`;
    const rate = (cls, run, label, days, key) => `
      <button type="button" class="rate ${cls}" onclick="${run}"><strong>${label}</strong><small>${days} gün sonra</small><kbd>${key}</kbd></button>`;
    const rates = sourceVal === 'notebook'
      ? rate('nb-rate-red', `window.APP.rateNotebookColor(${w.id}, 'red')`, 'Zor', 1, 1) + rate('nb-rate-yellow', `window.APP.rateNotebookColor(${w.id}, 'yellow')`, 'Orta', 3, 2) + rate('nb-rate-green', `window.APP.rateNotebookColor(${w.id}, 'green')`, 'Kolay', 5, 3)
      : rate('is-hard', `window.APP.rateFlashcard(${w.id}, 1)`, 'Zor', 1, 1) + rate('is-good', `window.APP.rateFlashcard(${w.id}, 4)`, 'Hatırladım', good, 2) + rate('is-easy', `window.APP.rateFlashcard(${w.id}, 5)`, 'Kolay', easy, 3);

    container.innerHTML = `
      <section class="stage">
        ${toolbar}
        <div class="card-scene" id="flashcard-scene">
          <div class="flashcard-inner ${STATE.flashcardFlipped ? 'flipped' : ''}" id="flashcard-inner">
            <article class="card-face card-face-front">
              <header><p class="entry-tags">${maarif ? '' : getCefrBadgeHtml(w.cefr)}${mistake && !mistake.cleared ? `<span class="badge is-red">${mistake.wrongCount} hata</span>` : ''}${srs ? `<span class="badge">${srs.state === 'mastered' ? 'Kalıcı' : `${srs.interval || 1} gün arayla`}</span>` : ''}</p>${tools}</header>
              <div class="fc-main">
                <h2 class="fc-word" lang="en">${escapeHtml(w.en)}</h2>
                ${w.phonetic ? `<p class="ipa">${escapeHtml(w.phonetic)}</p>` : ''}
                ${prep ? `<p class="fc-note">Edatı: <b lang="en">${escapeHtml(prep.replace('+ ', '').toLowerCase())}</b></p>` : ''}
              </div>
              <footer>${flip('Anlamını gör')}</footer>
            </article>
            <article class="card-face card-face-back">
              <header><p class="fc-small" lang="en">${escapeHtml(w.en)}</p>${tools}</header>
              <div class="fc-main">
                <h2 class="fc-tr">${escapeHtml(w.tr || 'Anlamı yakında eklenecek')}</h2>
                ${example ? `<p class="fc-ex" lang="en">${highlightWordInText(example, w.en)}</p>` : ''}
                ${def ? `<p class="fc-note" lang="en">${escapeHtml(def)}</p>` : ''}
                ${syn ? `<p class="fc-note">Eş anlam: <b lang="en">${escapeHtml(syn)}</b></p>` : ''}
              </div>
              <footer>${flip('Kelimeye dön')}</footer>
            </article>
          </div>
        </div>
        <footer class="fc-controls">
          <button type="button" class="btn-icon is-filled" onclick="window.APP.prevFlashcard()" aria-label="Önceki kart" title="Önceki kart">${renderIcon('chevronLeft', 22)}</button>
          <div class="rates">${rates}</div>
          <button type="button" class="btn-icon is-filled" onclick="window.APP.nextFlashcard()" aria-label="Sonraki kart" title="Sonraki kart">${renderIcon('chevronRight', 22)}</button>
        </footer>
        <p class="key-hints" aria-hidden="true"><span><kbd>Space</kbd> çevir</span><span><kbd>${renderIcon('chevronLeft', 12)}</kbd><kbd>${renderIcon('chevronRight', 12)}</kbd> gez</span><span><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> puanla</span><span><kbd>P</kbd> dinle</span></p>
      </section>`;
    document.getElementById('flashcard-scene')?.addEventListener('click', flipFlashcard);
    syncFlashcardFaces();
  }

  function flipFlashcard() {
    STATE.flashcardFlipped = !STATE.flashcardFlipped;
    playSound('flip');
    document.getElementById('flashcard-inner')?.classList.toggle('flipped', STATE.flashcardFlipped);
    syncFlashcardFaces();
  }

  function syncFlashcardFaces() {
    document.querySelectorAll('.card-face').forEach(face => {
      const hidden = face.classList.contains('card-face-back') !== !!STATE.flashcardFlipped;
      if (hidden) face.setAttribute('inert', ''); else face.removeAttribute('inert');
    });
  }

  // ==========================================================================
  // VIEW 3: QUIZ & TEST (YDS Cloze Test & Multiple Choice)
  // ==========================================================================
  function renderQuizView() {
    const container = document.getElementById('view-quiz');
    if (!container) return;
    const qState = STATE.quizState;
    syncFocusMode();
    if (!qState.active) { renderQuizSetup(container); return; }
    if (qState.currentIndex >= qState.questions.length) {
      finishQuiz(qState);
      renderQuizResult(container, qState);
      return;
    }

    const q = qState.questions[qState.currentIndex], w = q.targetWord;
    const title = qState.source === 'notebook_levelup' ? 'Seviye Atlama Sınavı'
      : ({ cloze: 'Cümle tamamlama', definition: 'Tanım', listening: 'Dinleme', speaking: 'Telaffuz' }[qState.mode] || 'Test');
    const answers = qState.mode === 'speaking' ? `
      <section class="speak-box">
        <button type="button" class="q-mic" id="quiz-mic-btn" onclick="window.APP.triggerQuizSpeaking()">${renderIcon('mic', 28)}<span id="quiz-mic-btn-label">Dokun ve oku</span></button>
        <div class="wave" id="quiz-speaking-waveform" aria-hidden="true"><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span></div>
        <p id="quiz-speaking-status" role="status">Mikrofona dokun ve kelimeyi net söyle.</p>
        <div id="quiz-speaking-heard"></div>
        <div id="quiz-speaking-feedback"></div>
        <button type="button" class="btn btn-ghost btn-sm" data-word="${escapeHtml(w.en)}" onclick="window.APP.speakWord(this.dataset.word)">${renderIcon('speaker', 16)} Doğrusunu dinle</button>
      </section>` : `
      <div class="opts">
        ${q.options.map((opt, i) => `
        <button type="button" class="opt quiz-opt-btn" onclick="window.APP.handleQuizAnswer(${i})"><span class="opt-key">${String.fromCharCode(65 + i)}</span><span class="opt-text">${escapeHtml(opt.text)}</span><span class="opt-mark" aria-hidden="true"></span></button>`).join('')}
      </div>`;

    container.innerHTML = `
      <section class="stage">
        ${stageBarHtml(title, qState.currentIndex, qState.questions.length, `<span class="badge">${qState.score} doğru</span>`)}
        <article class="panel q-card">
          <div class="q-prompt">${quizPromptHtml(q, qState.mode)}</div>
          ${answers}
          <div id="quiz-feedback-container"></div>
        </article>
        <p class="key-hints" aria-hidden="true">${qState.mode === 'speaking' ? '<span><kbd>Space</kbd> konuş</span>' : '<span><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd> şık seç</span><span><kbd>Enter</kbd> devam</span>'}</p>
      </section>`;
    if (qState.mode === 'listening') setTimeout(() => speakWord(w.en), 200);
  }

  /* Soru sahnesinin üst çubuğu: Test, Soru Bankası ve Gramer alıştırması ortak kullanır. */
  function stageBarHtml(title, index, total, right = '') {
    return `
      <header class="stage-bar">
        <strong class="stage-title">${title}</strong>
        <progress max="${total}" value="${index}" aria-label="Soru ilerlemesi"></progress>
        <b class="stage-count">${index + 1}/${total}</b>
        ${right}
      </header>`;
  }

  function quizPromptHtml(q, mode) {
    const w = q.targetWord, sub = STATE.activeModule === 'maarif' || !w.cefr ? '' : getCefrBadgeHtml(w.cefr);
    if (mode === 'cloze') {
      const blank = '<span class="cloze-blank">_______</span>';
      const ex = displayExample(w.example);
      const text = q.clozeSentence || (ex ? ex.replace(new RegExp(`\\b${w.en}[a-z]*\\b`, 'i'), blank) : `${w.tr} anlamına gelen kelimeyi seç: ${blank}`);
      return `<p class="q-ask">Boşluğa hangi kelime gelir?</p><h2 class="q-text" lang="en">${text}</h2>`;
    }
    if (mode === 'definition') return `<p class="q-ask">Hangi kelimenin tanımı?</p><h2 class="q-text" lang="en">${escapeHtml(w.definition || w.tr)}</h2>`;
    if (mode === 'listening') return `
      <p class="q-ask">Duyduğun kelimenin anlamını seç</p>
      <h2 class="sr-only">Dinleme sorusu</h2>
      <button type="button" class="q-listen" onclick="window.APP.replayQuizAudio()" aria-label="Sesi tekrar dinle">${renderIcon('speaker', 30)}</button>
      <p class="key-hints"><span><kbd>R</kbd> tekrar dinle</span></p>`;
    if (mode === 'speaking') return `<p class="q-ask">Kelimeyi sesli oku</p><h2 class="q-word" lang="en">${escapeHtml(w.en)}</h2><p class="ipa">${escapeHtml(w.phonetic || '')}</p><p class="q-sub">${escapeHtml(w.tr || '')}</p>`;
    if (mode === 'tr-en') return `<p class="q-ask">İngilizcesi hangisi?</p><h2 class="q-word">${escapeHtml(w.tr)}</h2><p class="q-sub">${sub}</p>`;
    return `<p class="q-ask">Anlamı hangisi?</p><h2 class="q-word" lang="en">${escapeHtml(w.en)}</h2><p class="q-sub">${sub}<span class="ipa">${escapeHtml(w.phonetic || '')}</span></p>`;
  }

  function renderQuizSetup(container) {
    const isYds = STATE.activeModule === 'yds', maarif = STATE.activeModule === 'maarif';
    let resume = '';
    try {
      const sq = JSON.parse(localStorage.getItem('learnish_active_quiz') || 'null');
      if (sq && sq.questions && sq.currentIndex < sq.questions.length) resume = `
        <section class="band">
          <div><h3>Yarım kalan testin var</h3><p>${sq.currentIndex + 1}/${sq.questions.length}. sorudasın, ${sq.score} doğrun var.</p></div>
          <footer>
            <button type="button" class="btn btn-ink btn-sm" onclick="window.APP.resumeQuiz()">Devam et</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.discardSavedQuiz()">Sil</button>
          </footer>
        </section>`;
    } catch (e) { localStorage.removeItem('learnish_active_quiz'); }

    const due = getSRSDueWords().length, mistakes = getActiveMistakeWords().length;
    const modes = [
      ['en-tr', 'İngilizceden Türkçeye', 'Anlamı bul', 'book'],
      ['tr-en', 'Türkçeden İngilizceye', 'Kelimeyi bul', 'repeat'],
      ...(isYds ? [['cloze', 'Cümle tamamlama', 'Boşluğu doldur', 'fileText'], ['definition', 'Tanımdan kelime', 'İngilizce tanımı oku', 'search']] : []),
      ['listening', 'Dinleme', 'Duyduğunu seç', 'speaker'],
      ['speaking', 'Telaffuz', 'Mikrofona oku', 'mic']
    ];
    const n = f => WORDS_DATA.filter(f).length.toLocaleString('tr-TR');
    container.innerHTML = `
      ${resume}
      <section class="panel quiz-setup">
        <h2>Nasıl bir test istersin?</h2>
        <div class="mode-pick" role="group" aria-label="Soru türü">
          ${modes.map(([v, t, d, ic], i) => `<button type="button" class="mode" data-mode="${v}" aria-pressed="${i === 0}" onclick="window.APP.pickQuizMode('${v}')">${renderIcon(ic, 20)}<strong>${t}</strong><small>${d}</small></button>`).join('')}
        </div>
        <select id="quiz-mode-select" hidden aria-label="Test türü">${modes.map(m => `<option value="${m[0]}">${m[1]}</option>`).join('')}</select>
        <div class="fields">
          <div class="field">
            <label for="quiz-source-select">Kelimeler nereden gelsin?</label>
            <select class="select" id="quiz-source-select">
              <option value="daily" selected>Günün kelimeleri (Gün ${STATE.currentDay})</option>
              <option value="past_cumulative">Geçmiş günler (1–${STATE.currentDay}. gün)</option>
              <optgroup label="Tekrar ve Hata Defteri">
                <option value="srs_due" ${due ? '' : 'disabled'}>Bekleyen tekrarlar (${due})</option>
                <option value="mistakes" ${mistakes ? '' : 'disabled'}>Hata Defteri (${mistakes})</option>
                <option value="review" ${STATE.userData.review.size ? '' : 'disabled'}>Tekrar edilecekler (${STATE.userData.review.size})</option>
              </optgroup>
              <optgroup label="Tüm havuz">
                ${isYds ? `
                  <option value="yds_all">YDS ve YÖKDİL (${n(isYDSWord)})</option>
                  <option value="yds_verbs">Akademik fiiller</option>
                  <option value="yds_nouns">Akademik isimler</option>
                  <option value="yds_adj_adv">Sıfatlar ve zarflar</option>` : `
                  <option value="maarif">MEB ${getActiveGrade()}. sınıf</option>
                  <option value="oxford_all">Kelime Kütüphanesi (${n(isOxfordWord)})</option>
                  <option value="all">Bütün kelimeler (${WORDS_DATA.length.toLocaleString('tr-TR')})</option>`}
              </optgroup>
            </select>
          </div>
          <div class="field">
            <label for="quiz-count-select">Kaç soru?</label>
            <select class="select" id="quiz-count-select">
              <option value="10">10 soru</option>
              <option value="20">20 soru</option>
              <option value="all">Uygun kelimelerin hepsi</option>
            </select>
          </div>
          <div class="field" ${maarif ? 'hidden' : ''}>
            <label for="quiz-level-select">Seviye</label>
            <select class="select" id="quiz-level-select">
              <option value="all">Tüm seviyeler</option>
              ${maarif ? '' : [['A1', 'Başlangıç'], ['A2', 'Temel'], ['B1', 'Orta'], ['B2', 'Orta-ileri'], ['C1', 'İleri']].map(([v, t]) => `<option value="${v}">${v} ${t}</option>`).join('')}
            </select>
          </div>
        </div>
        <footer class="desk-actions"><button type="button" class="btn btn-primary btn-lg" onclick="window.APP.startQuiz()">${renderIcon('play', 18)} Testi başlat</button></footer>
      </section>`;
  }

  function pickQuizMode(mode) {
    const select = document.getElementById('quiz-mode-select');
    if (select) select.value = mode;
    document.querySelectorAll('.mode').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === mode)));
  }

  function finishQuiz(qState) {
    const totalQ = qState.questions.length;
    qState.active = false;
    syncFocusMode();
    // Seviye Atlama Sınavı bitti: doğru bilinenleri arşivle.
    if (qState.source === 'notebook_levelup' && Array.isArray(qState.notebookArchiveQueue)) {
      qState.notebookArchiveQueue.forEach(id => archiveNotebookWord(id));
    }
    localStorage.removeItem('learnish_active_quiz');
    STATE.userData.stats.quizzesPlayed++;
    STATE.userData.stats.correctAnswers += qState.score;
    STATE.userData.stats.totalQuestions += totalQ;
    if (qState.streak > STATE.userData.stats.bestStreak) STATE.userData.stats.bestStreak = qState.streak;
    logActivity(STATE.activeModule === 'yds' ? 'YDS SİMÜLATÖR TESTİ' : 'DEĞERLENDİRME TESTİ', `OTURUM TAMAMLANDI — ${qState.score}/${totalQ} DOĞRU (%${Math.round((qState.score / (totalQ || 1)) * 100)})`);
    saveUserData();
    // Mentor test sonu: kutlama + zorlanılan grup + "Yanlışları çalış"
    const summary = { sid: qState.mentorSid, total: totalQ, correct: qState.score, wrongIds: qState.mentorWrong || [] };
    // 700 ms içinde yeni test/kart çalışması başladıysa konuşmaz (çalışma sırasında düğmeli balon yok)
    setTimeout(() => { if (!STATE.quizState.active && STATE.currentView !== 'flashcard') Buddy.onQuizEnd(summary); }, 700);
  }

  function renderQuizResult(container, qState) {
    const total = qState.questions.length, wrong = total - qState.score, levelUp = qState.source === 'notebook_levelup';
    const ratio = qState.score / (total || 1);
    const title = levelUp ? `${qState.score} kelime arşive kalktı` : ratio === 1 ? 'Hepsi doğru' : ratio >= 0.7 ? 'Güçlü bir tur' : 'Bu tur öğretti';
    const text = levelUp
      ? (wrong ? `${wrong} kelime defterinde kaldı. Biraz daha çalışıp yeniden deneyebilirsin.` : 'Sınava giren bütün kelimeler kalıcı oldu.')
      : (wrong ? `${wrong} kelime Hata Defteri'ne eklendi, yarın yeniden karşına çıkacak.` : 'Hata yapmadın. Kelimeler bir sonraki tekrara kadar güvende.');
    const wrongWords = (qState.mentorWrong || []).map(id => WORDS_DATA.find(w => w.id === id)).filter(Boolean);
    container.innerHTML = `
      <section class="stage">
        <article class="panel result">
          <p class="result-score"><b>${qState.score}</b><span>/ ${total} doğru</span></p>
          <div class="steps is-result" role="img" aria-label="${qState.score} doğru, ${wrong} yanlış"><i class="is-on" data-n="${qState.score}"></i>${wrong ? `<i class="is-off" data-n="${wrong}"></i>` : ''}</div>
          <h2>${title}</h2>
          <p>${text}</p>
          ${wrongWords.length ? `<ul class="result-words">${wrongWords.slice(0, 8).map(w => `<li><b lang="en">${escapeHtml(w.en)}</b><span>${escapeHtml(w.tr || '')}</span></li>`).join('')}</ul>` : ''}
          <footer class="desk-actions">
            ${wrong && !levelUp ? `<button type="button" class="btn btn-primary" onclick="${(qState.mentorWrong || []).length ? "window.APP.buddy.runAction('mentor-quiz', { wordIds: window.APP.getState().quizState.mentorWrong })" : "window.APP.openReviewQueue('mistakes')"}">${renderIcon('repeat', 18)} Yanlışları çalış</button>` : `<button type="button" class="btn btn-primary" onclick="window.APP.${levelUp ? "switchView('notebooks')" : 'quitQuiz()'}">${levelUp ? 'Defterlere dön' : 'Yeni test'}</button>`}
            ${wrong && !levelUp ? '<button type="button" class="btn btn-soft" onclick="window.APP.quitQuiz()">Yeni test</button>' : ''}
            <button type="button" class="btn btn-ghost" onclick="window.APP.openPdfStudio('${Object.keys(STATE.userData.mistakes || {}).length ? 'mistakes' : 'quiz'}')">${renderIcon('printer', 18)} PDF föyü</button>
            <button type="button" class="btn btn-ghost" onclick="window.APP.goHome()">Ana sayfa</button>
          </footer>
        </article>
      </section>`;
    container.querySelectorAll('.is-result i').forEach(i => { i.style.flexGrow = i.getAttribute('data-n'); });
  }

  // ==========================================================================
  // VIEW 4: KELİME HAVUZU & ARAMA (Akıllı Arama, Sıfır Odak Kaybı & Sayfalama)
  // ==========================================================================
  function getFilteredDirectoryWords() {
    const filters = STATE.directoryFilters;
    const isYdsModule = STATE.activeModule === 'yds';

    let pool = WORDS_DATA;

    if (isYdsModule || filters.dataset === 'yds') {
      pool = WORDS_DATA.filter(isYDSWord);
    } else if (filters.dataset === 'oxford') {
      pool = WORDS_DATA.filter(isOxfordWord);
    } else if (filters.dataset === 'maarif') {
      pool = getActiveGradePool();
    }

    if (filters.pos && filters.pos !== 'all') {
      pool = pool.filter(w => getWordPOS(w) === filters.pos);
    }

    if (filters.theme && filters.theme !== 'all') {
      pool = pool.filter(w => w.themeNum === parseInt(filters.theme, 10));
    }

    if (filters.cefr && filters.cefr !== 'all') {
      pool = pool.filter(w => w.cefr === filters.cefr);
    }

    if (filters.status === 'learned') {
      pool = pool.filter(w => STATE.userData.learned.has(w.id));
    } else if (filters.status === 'review') {
      pool = pool.filter(w => STATE.userData.review.has(w.id));
    } else if (filters.status === 'starred') {
      pool = pool.filter(w => STATE.userData.starred.has(w.id));
    }

    // Arama rafı süzmez (kitaplık spec §6.6); arama yalnızca öneri listesini besler.

    // Deduplication safeguard: ensure each normalized English headword appears strictly once
    const seenWords = new Set();
    pool = pool.filter(w => {
      const k = (w.en || '').trim().toLowerCase().replace(/[\.\!\?,;:]+$/g, '').replace(/[\s\-_~]+/g, '');
      if (seenWords.has(k)) return false;
      seenWords.add(k);
      return true;
    });

    return pool;
  }

  // ==========================================================================
  // KİTAPLIK: VERİ (raf = harf, kitap = kelime)
  // ==========================================================================
  // İlk iki harfi (aksansız, büyük) döndürür; harf olmayanlar atlanmaz, olduğu gibi kalır
  function _libraryFold(s) {
    return String(s || '').trim().normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  }

  function libraryLetterOf(word) {
    const c = _libraryFold(word && word.en).charAt(0);
    return c >= 'A' && c <= 'Z' ? c : '#';
  }

  function buildLibraryIndex(words) {
    const byLetter = {};
    for (const w of words) {
      const L = libraryLetterOf(w);
      (byLetter[L] || (byLetter[L] = [])).push(w);
    }
    const cmp = (a, b) => String(a.en).localeCompare(String(b.en), 'en', { sensitivity: 'base' });
    Object.values(byLetter).forEach(list => list.sort(cmp));
    const letters = Object.keys(byLetter).filter(L => L !== '#').sort();
    if (byLetter['#']) letters.push('#');
    return { letters, byLetter };
  }

  const SPINE_TONES = { A1: 'tone-a1', A2: 'tone-a2', B1: 'tone-b1', B2: 'tone-b2', C1: 'tone-c1', C2: 'tone-c2', 'C2+': 'tone-c2' };
  function spineToneClass(cefr) {
    return SPINE_TONES[String(cefr || '').toUpperCase()] || 'tone-a2';
  }

  function spineHeightPx(word) {
    const len = String((word && word.en) || '').length;
    return 130 + Math.min(len, 14) * 4 + ((Number(word && word.id) || 0) % 3) * 2;
  }

  function spineWidthPx(word) {
    const len = String((word && word.en) || '').length;
    return 30 + Math.min(len, 16) + ((Number(word && word.id) || 0) % 5) * 2; // ~30–48px
  }

  function spineLabel(en) {
    const s = String(en || '');
    return s.length > 22 ? s.slice(0, 21) + '…' : s;
  }

  // Arama önerileri: önce filtreye uyanlar, eksik kalırsa filtre dışı eşleşmeler (outsideFilter)
  function librarySuggest(query, filteredWords, allWords, limit = 6) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    const tierOf = (w) => {
      const en = String(w.en || '').toLowerCase();
      if (en.startsWith(q)) return 0;
      if (en.includes(q)) return 1;
      return ['alt', 'tr', 'synonym', 'definition'].some(k => w[k] && String(w[k]).toLowerCase().includes(q)) ? 2 : -1;
    };
    const ranked = (list) => list
      .map(w => ({ w, t: tierOf(w) }))
      .filter(x => x.t >= 0)
      .sort((a, b) => a.t - b.t || String(a.w.en).localeCompare(String(b.w.en), 'en', { sensitivity: 'base' }));
    const out = [];
    const seen = new Set();
    for (const { w } of ranked(filteredWords)) {
      if (out.length >= limit) break;
      seen.add(w.id); out.push({ word: w, outsideFilter: false });
    }
    if (out.length < limit) {
      for (const { w } of ranked(allWords)) {
        if (out.length >= limit) break;
        if (seen.has(w.id)) continue;
        seen.add(w.id); out.push({ word: w, outsideFilter: true });
      }
    }
    return out;
  }

  // Raf kaydırılırken cetvelde etkin grup: ilk görünen kitabın düştüğü son grup
  function libraryRulerActiveIndex(groups, firstVisibleIndex) {
    let active = -1;
    for (let i = 0; i < groups.length; i++) if (groups[i].index <= firstVisibleIndex) active = i;
    return active;
  }

  // Harf içi atlama cetveli: ilk iki harfe göre kovalar, en fazla 8; fazlası en küçük komşu çiftler birleşerek azalır
  function shelfRulerGroups(words) {
    if (!words || words.length < 60) return [];
    const buckets = [];
    words.forEach((w, i) => {
      const f = _libraryFold(w.en);
      const key = /[A-Z]/.test(f.charAt(1)) ? f.slice(0, 2) : f.charAt(0);
      const last = buckets[buckets.length - 1];
      if (last && last.last === key) last.count++;
      else buckets.push({ first: key, last: key, index: i, count: 1 });
    });
    while (buckets.length > 8) {
      let best = 0;
      for (let i = 1; i < buckets.length - 1; i++) {
        if (buckets[i].count + buckets[i + 1].count < buckets[best].count + buckets[best + 1].count) best = i;
      }
      const a = buckets[best], b = buckets[best + 1];
      buckets.splice(best, 2, { first: a.first, last: b.last, index: a.index, count: a.count + b.count });
    }
    return buckets.map(b => ({ label: b.first === b.last ? b.first : `${b.first}–${b.last}`, index: b.index }));
  }

  // Kısa ve sade kelime türü rozeti etiketleri
  const POS_LABELS = {
    noun: 'isim', verb: 'fiil', adjective: 'sıfat', adverb: 'zarf',
    adj_adv: 'sıfat, zarf', preposition: 'edat', pronoun: 'zamir',
    conjunction: 'bağlaç', determiner: 'belirteç', phrase: 'kalıp', idiom: 'deyim'
  };

  function syncDirectoryStatusChips() {
    const container = document.getElementById('status-chips');
    if (!container) return;
    const buttons = container.querySelectorAll ? container.querySelectorAll('button') : [];
    for (const btn of buttons) {
      const val = btn.getAttribute ? btn.getAttribute('data-val') : null;
      if (val === 'learned') btn.innerText = `Öğrenilenler (${STATE.userData.learned.size})`;
      if (val === 'review') btn.innerText = `Tekrar edilecekler (${STATE.userData.review.size})`;
      if (val === 'starred') btn.innerText = `Favoriler (${STATE.userData.starred.size})`;
    }
  }

  function clearDirectoryFilters() {
    STATE.directoryFilters = { search: '', dataset: 'all', theme: 'all', cefr: 'all', status: 'all', pos: 'all' };
    STATE.library.q = '';
    renderDirectoryView(false);
  }

  // ==========================================================================
  // KİTAPLIK: RAF (tek raf = tek harf, harf çarkı, raf cetveli)
  // ==========================================================================
  const LIBRARY_CHUNK = 80;
  const LIBRARY_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('');
  let _libraryIndex = null;
  let _libraryObserver = null;
  let _libraryWheelTimer = null;

  function getLibraryIndex() {
    if (!_libraryIndex) _libraryIndex = buildLibraryIndex(getFilteredDirectoryWords());
    return _libraryIndex;
  }

  function libraryShelfWords() {
    const idx = getLibraryIndex();
    return (STATE.library.letter && idx.byLetter[STATE.library.letter]) || [];
  }

  function libraryShelfName(L) {
    return L === '#' ? '# Rafı' : `${L} Rafı`;
  }

  function libraryBookHtml(w) {
    const ud = STATE.userData;
    let cls = `lib-book ${spineToneClass(w.cefr)}`;
    if (ud.learned.has(w.id)) cls += ' is-learned';
    if (ud.review.has(w.id)) cls += ' is-review';
    if (ud.starred.has(w.id)) cls += ' is-starred';
    const cefr = String(w.cefr || '').toUpperCase();
    // İki bezeme çeşidi dönüşümlü: raf klon gibi görünmesin
    const deco = (Number(w.id) || 0) % 2 === 0
      ? '<span class="lib-rule r1" aria-hidden="true"></span><span class="lib-rule r2" aria-hidden="true"></span><span class="lib-rule r3" aria-hidden="true"></span><span class="lib-rule r4" aria-hidden="true"></span>'
      : '<span class="lib-cap" aria-hidden="true"></span><span class="lib-plate" aria-hidden="true"></span>';
    const vol = cefr ? `<span class="lib-vol" aria-hidden="true">${escapeHtml(cefr)}</span>` : '';
    const label = `${w.en}${w.cefr ? ' — ' + w.cefr : ''}`;
    return `<button type="button" class="${cls}" data-id="${w.id}" style="height:${spineHeightPx(w)}px;width:${spineWidthPx(w)}px" aria-label="${escapeHtml(label)}">${deco}<span class="lib-spine-text">${escapeHtml(spineLabel(w.en))}</span>${vol}</button>`;
  }

  function libraryPillGroups() {
    const isYds = STATE.activeModule === 'yds', maarif = STATE.activeModule === 'maarif';
    return [
      ...(isYds ? [] : [['dataset', 'Veri seti', [['all', 'Tüm kütüphaneler'], ['maarif', `MEB ${getActiveGrade()}. sınıf`], ['yds', 'YDS ve YÖKDİL'], ['oxford', 'Kütüphane']]]]),
      ['pos', 'Tür', [['all', 'Tüm türler'], ['verb', 'Fiiller'], ['noun', 'İsimler'], ['adj_adv', 'Sıfat ve zarf']]],
      ['cefr', maarif ? 'Seviye' : 'CEFR', [['all', 'Tüm seviyeler'], ...['A1', 'A2', 'B1', 'B2', 'C1'].map(c => [c, c])]],
      ['status', 'Durum', [['all', 'Hepsi'], ['learned', 'Öğrenilenler'], ['review', 'Tekrar edilecekler'], ['starred', 'Favoriler']]]
    ];
  }

  function libraryPillsHtml() {
    return libraryPillGroups().map(([group, label, opts]) => {
      const cur = STATE.directoryFilters[group] || 'all';
      return `<label class="pill${cur !== 'all' ? ' is-on' : ''}"><span>${label}</span><select data-pill="${group}" onchange="window.APP.setLibraryFilter('${group}', this.value)">${opts.map(([v, t]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
    }).join('');
  }

  function libraryStage() {
    return document.getElementById('lib-shelf') || document.getElementById('lib-list');
  }

  function setLibraryView(view) {
    STATE.library.view = view;
    lsSet('learnish_library_view', view);
    renderDirectoryView();
    document.querySelector(`[data-lib-view="${view}"]`)?.focus();
  }

  function libraryListWords() {
    const words = getFilteredDirectoryWords();
    const q = String(STATE.library.q || '').trim().toLocaleLowerCase('tr-TR');
    if (!q) return words.slice().sort((a, b) => a.en.localeCompare(b.en, 'en'));
    const rank = w => {
      const en = w.en.toLowerCase(), tr = String(w.tr || '').toLocaleLowerCase('tr-TR');
      return en === q ? 0 : en.startsWith(q) ? 1 : tr.startsWith(q) ? 2 : en.includes(q) || tr.includes(q) ? 3 : -1;
    };
    return words.map(w => [rank(w), w]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0] || a[1].en.localeCompare(b[1].en, 'en')).map(x => x[1]);
  }

  function libraryRowHtml(w) {
    return `
      <article class="lw" data-id="${w.id}">
        <button type="button" class="lw-main" data-open-word="${w.id}"><strong lang="en">${escapeHtml(w.en)}</strong><span class="ipa">${escapeHtml(w.phonetic || '')}</span><span class="lw-tr">${escapeHtml(w.tr || '')}</span></button>
        ${getCefrBadgeHtml(w.cefr)}
        ${wordToggleHtml('learned', w.id)}
        ${wordToggleHtml('star', w.id)}
      </article>`;
  }

  function fillLibraryList(reset) {
    const list = document.getElementById('lib-list'), count = document.getElementById('lib-count');
    if (!list) return;
    if (reset) { STATE.library.list = libraryListWords(); STATE.library.shown = 0; list.innerHTML = ''; }
    const words = STATE.library.list, from = STATE.library.shown, to = Math.min(words.length, from + LIBRARY_CHUNK);
    list.querySelector('.lib-sentinel')?.remove();
    list.insertAdjacentHTML('beforeend', words.slice(from, to).map(libraryRowHtml).join('') + (to < words.length ? '<span class="lib-sentinel" aria-hidden="true"></span>' : ''));
    STATE.library.shown = to;
    if (count) count.textContent = `${words.length.toLocaleString('tr-TR')} kelime`;
    if (!words.length) list.innerHTML = `<div class="empty"><h3>Eşleşen kelime yok</h3><p>Yazımı kontrol et ya da filtreleri kaldır.</p><footer><button type="button" class="btn btn-soft" onclick="window.APP.clearDirectoryFilters()">Filtreleri temizle</button></footer></div>`;
    if (_libraryObserver) { _libraryObserver.disconnect(); _libraryObserver = null; }
    const sentinel = list.querySelector('.lib-sentinel');
    if (sentinel && typeof IntersectionObserver !== 'undefined') {
      _libraryObserver = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) fillLibraryList(); }, { rootMargin: '600px' });
      _libraryObserver.observe(sentinel);
    }
  }

  function libraryBooksSliceHtml(words, from, to) {
    let html = '';
    for (let i = from; i < to; i++) html += libraryBookHtml(words[i]);
    return html;
  }

  function libraryShelfInnerHtml(words) {
    if (!words.length) {
      return `<div class="lib-empty"><p>Bu filtrelerle rafta kitap yok</p><button type="button" class="btn btn-soft btn-sm" onclick="window.APP.clearDirectoryFilters()">Filtreleri temizle</button></div>`;
    }
    const sentinel = STATE.library.rendered < words.length ? '<span class="lib-sentinel" aria-hidden="true"></span>' : '';
    return libraryBooksSliceHtml(words, 0, STATE.library.rendered) + sentinel;
  }

  function libraryRulerHtml(words) {
    return shelfRulerGroups(words)
      .map(g => `<button type="button" class="lib-ruler-g" data-index="${g.index}">${escapeHtml(g.label)}</button>`)
      .join('');
  }

  function libraryWheelHtml() {
    const idx = getLibraryIndex();
    return LIBRARY_ALPHABET.map(L => {
      const active = L === STATE.library.letter;
      const empty = !idx.byLetter[L];
      return `<button type="button" role="tab" class="lib-wheel-l${active ? ' is-active' : ''}${empty ? ' is-empty' : ''}" data-letter="${L}" aria-selected="${active}" tabindex="${active ? 0 : -1}"${empty ? ' aria-disabled="true"' : ''} aria-label="${L === '#' ? 'Diğer' : L} rafı">${L}</button>`;
    }).join('');
  }


  function renderDirectoryView() {
    const container = document.getElementById('view-directory');
    if (!container) return;

    _libraryIndex = null; // filtreler/modül/kullanıcı verisi değişmiş olabilir
    const idx = getLibraryIndex();
    const lib = STATE.library;
    if (!lib.view) lib.view = localStorage.getItem('learnish_library_view') === 'list' ? 'list' : 'books';
    if (!lib.letter || !idx.byLetter[lib.letter]) {
      lib.letter = idx.letters[0] || null;
      lib.rendered = 0;
    }
    const words = libraryShelfWords(), isList = lib.view === 'list';
    lib.rendered = Math.min(words.length, Math.max(LIBRARY_CHUNK, lib.rendered));
    const L = lib.letter;
    const viewBtn = (v, icon, label) => `<button type="button" data-lib-view="${v}" aria-pressed="${lib.view === v}" onclick="window.APP.setLibraryView('${v}')">${renderIcon(icon, 18)}<span>${label}</span></button>`;

    container.innerHTML = `
      <section class="lib-bar" aria-label="KELİME KÜTÜPHANESİ araçları">
        ${isList
          ? `<label class="search-field">${renderIcon('search', 18)}<input type="search" id="lib-list-search" placeholder="İngilizce ya da Türkçe yaz" value="${escapeHtml(lib.q || '')}" autocomplete="off" spellcheck="false" aria-label="Kelime ara"></label>`
          : `<button type="button" class="search-field" id="lib-search-btn" data-lib-action="search">${renderIcon('search', 18)}<span>İngilizce ya da Türkçe ara</span></button>`}
        <div class="segmented" role="group" aria-label="Görünüm">${viewBtn('books', 'book', 'Kitaplık')}${viewBtn('list', 'list', 'Liste')}</div>
        <div class="pills" role="group" aria-label="Filtreler">${libraryPillsHtml()}</div>
        <button type="button" class="btn btn-soft lib-filter-open" id="lib-filter-label" data-lib-action="filters" aria-label="Filtreler: ${escapeHtml(libraryFilterSummary())}"><span class="lib-label-text">${escapeHtml(libraryFilterSummary())}</span>${renderIcon('chevronDown', 16)}</button>
      </section>
      ${isList ? `
      <section class="panel lib-table">
        <header><h2>Bütün kelimeler</h2><span class="badge" id="lib-count"></span></header>
        <div id="lib-list" class="lib-list"></div>
      </section>` : `
      <div class="lib">
        <div class="lib-head">
          <h2 class="lib-title" id="lib-title">${L ? libraryShelfName(L) : 'Boş Raf'}</h2>
          <span class="lib-count" id="lib-count">${words.length.toLocaleString('tr-TR')} KİTAP</span>
        </div>
        <div class="lib-shelf-wrap">
          <div class="lib-shelf" id="lib-shelf" role="group" aria-label="${L ? libraryShelfName(L) : 'Raf'}">${libraryShelfInnerHtml(words)}</div>
          <div class="lib-board" aria-hidden="true"></div>
        </div>
        <div class="lib-ruler" id="lib-ruler" aria-label="Raf içinde atla">${libraryRulerHtml(words)}</div>
        <div class="lib-wheel-wrap">
          <div class="lib-wheel" id="lib-wheel" role="tablist" aria-label="Harfler">${libraryWheelHtml()}</div>
        </div>
      </div>`}
      ${libraryOverlaysHtml()}
    `;

    container.onclick = libraryClickHandler;
    container.onkeydown = libraryKeyHandler;
    bindLibraryBookGestures();
    bindLibrarySearchInput();
    if (isList) {
      fillLibraryList(true);
      const input = document.getElementById('lib-list-search');
      if (input) input.addEventListener('input', () => { lib.q = input.value; fillLibraryList(true); announceStatus(`${lib.list.length} kelime`); });
      return;
    }
    bindLibraryShelf();
    centerLibraryWheel(false);
  }

  // Raf, cetvel, başlık, sayaç ve çark durumunu yerinde günceller; hedefler yoksa tam çizim
  function refreshLibraryShelf() {
    if (document.getElementById('lib-list')) return;
    const shelf = document.getElementById('lib-shelf');
    const ruler = document.getElementById('lib-ruler');
    const title = document.getElementById('lib-title');
    const count = document.getElementById('lib-count');
    const wheel = document.getElementById('lib-wheel');
    if (!shelf || !ruler || !title || !count || !wheel) { renderDirectoryView(); return; }
    const words = libraryShelfWords();
    const L = STATE.library.letter;
    title.textContent = libraryShelfName(L);
    count.textContent = `${words.length.toLocaleString('tr-TR')} KİTAP`;
    shelf.setAttribute('aria-label', libraryShelfName(L));
    shelf.innerHTML = libraryShelfInnerHtml(words);
    shelf.scrollLeft = 0;
    shelf.classList.remove('lib-swap');
    void shelf.offsetWidth; // animasyonu yeniden başlat
    shelf.classList.add('lib-swap');
    ruler.innerHTML = libraryRulerHtml(words);
    wheel.querySelectorAll('.lib-wheel-l').forEach(b => {
      const on = b.getAttribute('data-letter') === L;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    bindLibraryShelf();
  }

  function selectLibraryLetter(letter) {
    const idx = getLibraryIndex();
    if (!idx.byLetter[letter]) return;
    clearTimeout(_libraryWheelTimer); // bekleyen "çark durdu" kararı yeni seçimi ezmesin
    STATE.library.letter = letter;
    STATE.library.rendered = Math.min(LIBRARY_CHUNK, idx.byLetter[letter].length);
    refreshLibraryShelf();
    centerLibraryWheel(true);
    announceStatus(`${letter === '#' ? 'Diğer' : letter} rafı, ${idx.byLetter[letter].length} kitap`);
  }

  function appendLibraryBooks() {
    const words = libraryShelfWords();
    const from = STATE.library.rendered;
    if (from >= words.length) return;
    const to = Math.min(words.length, from + LIBRARY_CHUNK);
    STATE.library.rendered = to;
    const shelf = document.getElementById('lib-shelf');
    if (!shelf) return;
    const sentinel = shelf.querySelector('.lib-sentinel');
    if (sentinel) sentinel.remove();
    shelf.insertAdjacentHTML('beforeend', libraryBooksSliceHtml(words, from, to) + (to < words.length ? '<span class="lib-sentinel" aria-hidden="true"></span>' : ''));
    bindLibraryShelf();
  }

  function jumpLibraryRuler(index) {
    const words = libraryShelfWords();
    const target = words[index];
    if (!target) return;
    while (STATE.library.rendered <= index) appendLibraryBooks();
    const shelf = document.getElementById('lib-shelf');
    const el = shelf && shelf.querySelector(`.lib-book[data-id="${target.id}"]`);
    if (el) el.scrollIntoView({ inline: 'start', block: 'nearest', behavior: libraryReducedMotion() ? 'auto' : 'smooth' });
  }

  function libraryReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Sona yaklaşınca sıradaki 80 kitabı ekle; IntersectionObserver yoksa kaydırma olayı
  function syncLibraryRuler() {
    const shelf = document.getElementById('lib-shelf');
    const ruler = document.getElementById('lib-ruler');
    if (!shelf || !ruler) return;
    const buttons = ruler.querySelectorAll('.lib-ruler-g');
    if (!buttons.length) return;
    const left = shelf.getBoundingClientRect().left;
    const books = shelf.querySelectorAll('.lib-book');
    let first = 0;
    for (let i = 0; i < books.length; i++) { if (books[i].getBoundingClientRect().right > left + 4) { first = i; break; } }
    const groups = [...buttons].map(b => ({ index: parseInt(b.getAttribute('data-index'), 10) }));
    const active = libraryRulerActiveIndex(groups, first);
    buttons.forEach((b, i) => {
      b.classList.toggle('is-active', i === active);
      if (i === active) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }

  function bindLibraryShelf() {
    const shelf = document.getElementById('lib-shelf');
    if (!shelf) return;
    if (!shelf._libRulerBound && shelf.addEventListener) {
      shelf._libRulerBound = true;
      let raf = 0;
      shelf.addEventListener('scroll', () => {
        if (raf) return;
        raf = requestAnimationFrame(() => { raf = 0; syncLibraryRuler(); });
      }, { passive: true });
    }
    syncLibraryRuler();
    if (_libraryObserver) { _libraryObserver.disconnect(); _libraryObserver = null; }
    const sentinel = shelf.querySelector('.lib-sentinel');
    if (!sentinel) return;
    if (typeof IntersectionObserver !== 'undefined') {
      _libraryObserver = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) appendLibraryBooks();
      }, { root: shelf, rootMargin: '0px 400px 0px 0px' });
      _libraryObserver.observe(sentinel);
    } else if (!shelf._libScrollBound) {
      shelf._libScrollBound = true;
      shelf.addEventListener('scroll', () => {
        if (shelf.scrollLeft + shelf.clientWidth > shelf.scrollWidth - 400) appendLibraryBooks();
      }, { passive: true });
    }
  }

  function centerLibraryWheel(smooth) {
    const wheel = document.getElementById('lib-wheel');
    const active = wheel && wheel.querySelector('.lib-wheel-l.is-active');
    if (!active || typeof active.scrollIntoView !== 'function') return;
    // scrollIntoView, CSS scroll-snap noktasına oturur; elle hesaplanan konum snap ile çekişip döngüye giriyordu
    active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: smooth && !libraryReducedMotion() ? 'smooth' : 'auto' });
    if (!wheel._libScrollBound) {
      wheel._libScrollBound = true;
      wheel.addEventListener('scroll', onLibraryWheelScroll, { passive: true });
    }
  }

  // Çark parmakla çevrilip durunca ortadaki dolu harf seçilir
  function onLibraryWheelScroll() {
    const wheel = document.getElementById('lib-wheel');
    if (!wheel) return;
    clearTimeout(_libraryWheelTimer);
    _libraryWheelTimer = setTimeout(() => {
      const mid = wheel.scrollLeft + wheel.clientWidth / 2;
      let best = null, bestDist = Infinity;
      wheel.querySelectorAll('.lib-wheel-l:not(.is-empty)').forEach(b => {
        const d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid);
        if (d < bestDist) { bestDist = d; best = b; }
      });
      const L = best && best.getAttribute('data-letter');
      // Aynı harfte durduysa dokunma: hizalamayı CSS snap yapar (yeniden ortalamak snap ile döngü kuruyordu)
      if (L && L !== STATE.library.letter) selectLibraryLetter(L);
    }, 140);
  }

  function libraryClickHandler(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#lib-book-layer')) {
      if (t.closest('[data-lib-close]')) { closeLibraryBook(); return; }
      const syn = t.closest('.lib-syn');
      if (syn) { searchDirectory(syn.getAttribute('data-term')); return; }
      const act = t.closest('[data-act]');
      if (act && !act.disabled) libraryBookAction(act.getAttribute('data-act'));
      return;
    }
    const row = t.closest('[data-open-word]');
    if (row) { openLibraryBook(row.getAttribute('data-open-word')); return; }
    const book = t.closest('.lib-book');
    if (book) {
      if (window.APP && typeof window.APP.openLibraryBook === 'function') window.APP.openLibraryBook(parseInt(book.getAttribute('data-id'), 10));
      return;
    }
    const letter = t.closest('.lib-wheel-l');
    if (letter) {
      if (!letter.classList.contains('is-empty')) selectLibraryLetter(letter.getAttribute('data-letter'));
      return;
    }
    const g = t.closest('.lib-ruler-g');
    if (g) { jumpLibraryRuler(parseInt(g.getAttribute('data-index'), 10)); return; }
    const chip = t.closest('.filter-chip[data-group]');
    if (chip) { setLibraryFilter(chip.getAttribute('data-group'), chip.getAttribute('data-val')); return; }
    const item = t.closest('.lib-suggest-item');
    if (item) { pickLibrarySuggestion(item.getAttribute('data-id')); return; }
    const act = t.closest('[data-lib-action]');
    const fn = act && {
      search: () => openLibrarySearch(''),
      'search-close': () => closeLibrarySearch(),
      filters: () => openLibraryFilters(),
      'filters-close': () => closeLibraryFilters(),
      'filters-clear': () => clearDirectoryFilters()
    }[act.getAttribute('data-lib-action')];
    if (fn) fn();
  }

  function libraryKeyHandler(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const layer = e.key === 'Tab' && t.closest('#lib-book-layer, #lib-search, #lib-filters');
    if (layer) {
      const items = [...layer.querySelectorAll('button:not([disabled]), input')];
      if (!items.length) return;
      const firstEl = items[0], lastEl = items[items.length - 1];
      if (e.shiftKey && (t === firstEl || t.id === 'lib-spread')) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && t === lastEl) { e.preventDefault(); firstEl.focus(); }
      return;
    }
    if (e.key === 'Escape' && STATE.library.filtersOpen && t.closest('#lib-filters')) { e.preventDefault(); closeLibraryFilters(); return; }
    if (STATE.library.bookId != null && t.closest('#lib-book-layer')) {
      if (e.key === 'Escape') { e.preventDefault(); closeLibraryBook(); }
      else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !t.closest('input, textarea')) {
        e.preventDefault(); turnLibraryPage(e.key === 'ArrowRight' ? 1 : -1);
      }
      return;
    }
    if (!t.closest('.lib-wheel')) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const letters = getLibraryIndex().letters;
    const i = letters.indexOf(STATE.library.letter);
    const next = letters[i + (e.key === 'ArrowRight' ? 1 : -1)];
    if (next) {
      selectLibraryLetter(next);
      const btn = document.querySelector(`.lib-wheel-l[data-letter="${next}"]`);
      if (btn) btn.focus();
    }
  }

  // Durum değişince ilgili sırtın işaretlerini yerinde güncelle (raf kaydırma konumu korunur)
  function syncLibrarySpine(wordId) {
    const shelf = document.getElementById('lib-shelf');
    const el = shelf && shelf.querySelector(`.lib-book[data-id="${wordId}"]`);
    if (STATE.library.bookId === wordId) {
      // Yalnızca durum filtresi açıkken kapanışta raf yeniden kurulur (kitap raftan düşebilir)
      if (STATE.directoryFilters.status && STATE.directoryFilters.status !== 'all') STATE.library.dirty = true;
      refreshLibraryBook();
    }
    if (!el) return;
    const ud = STATE.userData;
    el.classList.toggle('is-learned', ud.learned.has(wordId));
    el.classList.toggle('is-review', ud.review.has(wordId));
    el.classList.toggle('is-starred', ud.starred.has(wordId));
  }

  // ==========================================================================
  // KİTAPLIK: KİTAP (çift sayfa)
  // ==========================================================================
  let _libraryBookReturnFocus = null;
  let _libraryLastAct = null;

  // Açık katmanlar (kitap / arama / filtre) için tek bir geçmiş girdisi: geri tuşu katmanı kapatır.
  // Katmandan katmana geçerken girdi değiştirilir (replace), böylece eşzamansız history.back() yarışı olmaz.
  function libraryPushLayer(kind) {
    try {
      if (!window.history || !history.pushState) return;
      if (history.state && history.state.libLayer) history.replaceState({ libLayer: kind }, '', location.hash || '#directory');
      else history.pushState({ libLayer: kind }, '', location.hash || '#directory');
    } catch (e) { /* geri tuşu desteği isteğe bağlı */ }
  }

  function libraryPopLayer() {
    try { if (history.state && history.state.libLayer && history.back) history.back(); } catch (e) { /* yok say */ }
  }

  // Rafı (sayfayı değil) verilen kitap ortada olacak şekilde kaydır
  function libraryScrollShelfTo(id) {
    const shelf = document.getElementById('lib-shelf');
    const el = shelf && shelf.querySelector(`.lib-book[data-id="${id}"]`);
    if (!el) return null;
    shelf.scrollLeft = Math.max(0, el.offsetLeft - shelf.offsetLeft - (shelf.clientWidth - el.offsetWidth) / 2);
    return el;
  }

  function libraryWordById(id) {
    return WORDS_DATA.find(w => w.id === id) || null;
  }

  function librarySetsHtml(w) {
    const sets = [];
    if (isMaarifWord(w)) sets.push('Maarif');
    if (isOxfordWord(w)) sets.push('Oxford');
    if (isYDSWord(w)) sets.push('YDS');
    return sets.length ? `<div class="lib-sets">${sets.map(s => `<span>${s}</span>`).join('')}</div>` : '';
  }

  function libraryBookLayerHtml() {
    const w = libraryWordById(STATE.library.bookId);
    if (!w) return '';
    const ud = STATE.userData;
    const learned = ud.learned.has(w.id), review = ud.review.has(w.id), starred = ud.starred.has(w.id);
    const posLabel = w.pos ? (POS_LABELS[w.pos] || String(w.pos).toUpperCase()) : '';
    const kicker = [w.cefr, posLabel].filter(Boolean).join(' · ');
    const ipa = String(w.phonetic || '').trim();
    const prep = extractPreposition(w);
    const descLine = [w.desc, w.cat].filter(Boolean).join(' • ');
    const syns = String(getWordSynonym(w) || '').split(/[,;]/).map(s => s.trim()).filter(Boolean);
    const exampleText = displayExample(w.example) || displayExample(w.ydsExample);
    const shelf = libraryShelfWords();
    const pos = shelf.findIndex(x => x.id === w.id);
    const tool = (act, icon, label, pressed) =>
      `<button type="button" class="lib-tool${pressed ? ' is-on' : ''}" data-act="${act}"${pressed === undefined ? '' : ` aria-pressed="${!!pressed}"`}>${icon}<span>${label}</span></button>`;

    return `
      <div class="lib-book-layer" id="lib-book-layer">
        <div class="lib-book-backdrop" data-lib-close></div>
        <div class="lib-spread ${spineToneClass(w.cefr)}" id="lib-spread" role="dialog" aria-modal="true" aria-labelledby="lib-book-word" tabindex="-1">
          <div class="lib-page lib-page-l">
            <h3 class="lib-book-word" id="lib-book-word">${escapeHtml(w.en)}</h3>
            ${w.alt ? `<div class="lib-alt">(${escapeHtml(w.alt)})</div>` : ''}
            ${ipa ? `<div class="lib-ipa">${escapeHtml(ipa)}</div>` : ''}
            ${kicker ? `<div class="lib-page-meta">${escapeHtml(kicker)}</div>` : ''}
            <div class="lib-book-actions">
              <button type="button" class="lib-round" data-act="speak" aria-label="Dinle: ${escapeHtml(w.en)}">${renderIcon('speaker', 18)}</button>
              <button type="button" class="lib-round lib-fav${starred ? ' is-on' : ''}" data-act="star" aria-pressed="${starred}" aria-label="${starred ? 'Favorilerden çıkar' : 'Favorilere ekle'}">${starred ? renderIcon('starFilled', 18) : renderIcon('starOutline', 18)}</button>
            </div>
            ${librarySetsHtml(w)}
            <div class="lib-tools">
              ${tool('learned', renderIcon('check', 18), learned ? 'Öğrendim' : 'Öğren', learned)}
              ${tool('review', renderIcon('repeat', 18), review ? 'Tekrarda' : 'Tekrar', review)}
              ${tool('coach', renderIcon('mic', 18), 'Telaffuz')}
              ${tool('context', renderIcon('sparkles', 16), 'Bağlam')}
            </div>
          </div>
          <div class="lib-page lib-page-r">
            ${w.tr ? `<div class="lib-sec">Anlamı</div><p class="lib-tr">${escapeHtml(w.tr)}</p>` : ''}
            ${prep ? `<p class="lib-note">Edat ipucu: <b>${escapeHtml(prep)}</b></p>` : ''}
            ${descLine ? `<p class="lib-note">${escapeHtml(descLine)}</p>` : ''}
            ${syns.length ? `<div class="lib-sec">Eş anlam</div><div class="lib-syns">${syns.map(s => `<button type="button" class="lib-syn" data-term="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}</div>` : ''}
            ${w.definition ? `<div class="lib-sec">Tanım</div><p class="lib-def">${escapeHtml(w.definition)}</p>` : ''}
            ${exampleText ? `<div class="lib-sec">Örnek</div><p class="lib-ex">${escapeHtml(exampleText)}</p>` : ''}
          </div>
          <div class="lib-book-nav">
            <button type="button" class="lib-round" data-act="prev" aria-label="Önceki kitap"${pos <= 0 ? ' disabled' : ''}>${renderIcon('chevronLeft', 20)}</button>
            ${pos >= 0 ? `<span class="lib-book-pos">${(pos + 1).toLocaleString('tr-TR')} / ${shelf.length.toLocaleString('tr-TR')}</span>` : ''}
            <button type="button" class="lib-round" data-act="next" aria-label="Sonraki kitap"${pos < 0 || pos >= shelf.length - 1 ? ' disabled' : ''}>${renderIcon('chevronRight', 20)}</button>
            <button type="button" class="lib-round lib-close" data-lib-close aria-label="Kitabı kapat">${renderIcon('cross', 18)}</button>
          </div>
        </div>
      </div>
    `;
  }

  // Kitap katmanını yerinde (yeniden) çiz; raf DOM'u yoksa tam çizim
  function refreshLibraryBook() {
    const container = document.getElementById('view-directory');
    if (!container || !libraryStage()) { renderDirectoryView(); return; }
    const old = document.getElementById('lib-book-layer');
    if (old) old.remove();
    if (STATE.library.bookId == null) return;
    container.insertAdjacentHTML('beforeend', libraryBookLayerHtml());
    bindLibraryBookGestures();
    const keep = _libraryLastAct && document.querySelector(`#lib-book-layer [data-act="${_libraryLastAct}"]:not([disabled])`);
    _libraryLastAct = null;
    const target = keep || document.getElementById('lib-spread');
    if (target) target.focus({ preventScroll: true });
  }

  function openLibraryBook(id) {
    id = parseInt(id, 10);
    const w = libraryWordById(id);
    if (!w) return;
    const wasOpen = STATE.library.bookId != null;
    const idx = getLibraryIndex();
    const L = libraryLetterOf(w);
    const shelf = idx.byLetter[L] || [];
    const i = shelf.findIndex(x => x.id === id);
    if (i >= 0) {
      if (STATE.library.letter !== L) {
        STATE.library.letter = L;
        STATE.library.rendered = Math.min(shelf.length, Math.max(LIBRARY_CHUNK, Math.ceil((i + 1) / LIBRARY_CHUNK) * LIBRARY_CHUNK));
        refreshLibraryShelf();
        centerLibraryWheel(false);
      } else {
        while (STATE.library.rendered <= i) appendLibraryBooks();
      }
    }
    if (!wasOpen) {
      _libraryBookReturnFocus = id;
      libraryPushLayer('book');
    }
    STATE.library.bookId = id;
    refreshLibraryBook();
    libraryScrollShelfTo(id);
  }

  function closeLibraryBook(fromHistory) {
    if (STATE.library.bookId == null) return;
    const returnId = _libraryBookReturnFocus;
    STATE.library.bookId = null;
    if (STATE.library.dirty) {
      STATE.library.dirty = false;
      renderDirectoryView(); // durum filtresine artık uymayan kitap raftan düşer
    } else {
      refreshLibraryBook();
    }
    if (!fromHistory) libraryPopLayer();
    // Raf, açılan/son çevrilen kitabın olduğu yerde kalır (yeniden çizimden sonra da)
    const spine = returnId != null && libraryScrollShelfTo(returnId);
    if (spine && spine.focus) spine.focus({ preventScroll: true });
  }

  function turnLibraryPage(delta) {
    const shelf = libraryShelfWords();
    const i = shelf.findIndex(x => x.id === STATE.library.bookId);
    if (i < 0) return;
    const next = shelf[i + delta];
    if (!next) return; // rafın başı/sonu: sarmaz
    _libraryBookReturnFocus = next.id;
    openLibraryBook(next.id);
  }

  function libraryBookAction(act) {
    const w = libraryWordById(STATE.library.bookId);
    if (!w) return;
    _libraryLastAct = act; // yeniden çizimde basılan düğmeye odak dönsün
    if (act === 'speak') speakWord(w.en);
    else if (act === 'star') toggleStarred(w.id);
    else if (act === 'learned') toggleLearned(w.id);
    else if (act === 'review') toggleReview(w.id);
    else if (act === 'coach') openSpeechCoach(w.en);
    else if (act === 'context') openClassifierForWord(w.en);
    else if (act === 'prev') turnLibraryPage(-1);
    else if (act === 'next') turnLibraryPage(1);
  }

  // Yatay sürükleme = sayfa çevir; aşağı sürükleme = kapat (sayfa metni kaydırılmışken değil).
  // Dokunmada touch olayları kullanılır: tarayıcı dikey kaydırmayı üstlenince pointer olayları iptal olur.
  function libraryGestureEnd(start, x, y, target) {
    const dx = x - start.x, dy = y - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) { turnLibraryPage(dx < 0 ? 1 : -1); return; }
    const page = target && target.closest && target.closest('.lib-page');
    if (dy > 80 && Math.abs(dy) > Math.abs(dx) && start.scrollTop === 0 && (!page || page.scrollTop === 0)) closeLibraryBook();
  }

  function bindLibraryBookGestures() {
    const spread = document.getElementById('lib-spread');
    if (!spread || !spread.addEventListener) return;
    let start = null;
    const pageTop = (t) => { const p = t && t.closest && t.closest('.lib-page'); return p ? p.scrollTop : 0; };
    spread.addEventListener('touchstart', (e) => {
      const p = e.changedTouches[0];
      start = { x: p.clientX, y: p.clientY, scrollTop: pageTop(e.target) };
    }, { passive: true });
    spread.addEventListener('touchend', (e) => {
      if (!start) return;
      const p = e.changedTouches[0];
      libraryGestureEnd(start, p.clientX, p.clientY, e.target);
      start = null;
    }, { passive: true });
    spread.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      start = { x: e.clientX, y: e.clientY, scrollTop: pageTop(e.target) };
    });
    spread.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch' || !start) return;
      libraryGestureEnd(start, e.clientX, e.clientY, e.target);
      start = null;
    });
  }

  function libraryOverlaysHtml() {
    return (STATE.library.searchOpen ? librarySearchHtml() : '') +
      (STATE.library.filtersOpen ? libraryFiltersHtml() : '') +
      (STATE.library.bookId != null ? libraryBookLayerHtml() : '');
  }

  window.addEventListener('popstate', () => {
    if (STATE.library.bookId != null) closeLibraryBook(true);
    else if (STATE.library.searchOpen) closeLibrarySearch(false, true);
    else if (STATE.library.filtersOpen) closeLibraryFilters(true);
  });

  // ==========================================================================
  // KİTAPLIK: ARAMA (rafı süzmez; öneri seçilince kitaba götürür)
  // ==========================================================================
  let _librarySearchTimer = null;

  function librarySuggestionsHtml() {
    const q = String(STATE.directoryFilters.search || '').trim();
    if (!q) return '<p class="lib-suggest-hint">İngilizce kelimeyi, Türkçe anlamını ya da eş anlamını yaz.</p>';
    const list = librarySuggest(q, getFilteredDirectoryWords(), WORDS_DATA);
    if (!list.length) return '<p class="lib-suggest-hint">Eşleşen kelime yok</p>';
    return list.map(({ word: w, outsideFilter }) => `
      <button type="button" role="option" class="lib-suggest-item${outsideFilter ? ' is-outside' : ''}" data-id="${w.id}">
        <span class="lib-s-en">${escapeHtml(w.en)}</span>
        ${w.tr ? `<span class="lib-s-tr">${escapeHtml(w.tr)}</span>` : ''}
        ${outsideFilter ? '<span class="lib-s-out">filtre dışında</span>' : ''}
      </button>`).join('');
  }

  function librarySearchHtml() {
    return `
      <div class="lib-search-layer" id="lib-search">
        <div class="lib-search-backdrop" data-lib-action="search-close"></div>
        <div class="lib-search-sheet" role="search">
          <div class="lib-search-bar">
            <span class="lib-search-icon" aria-hidden="true">${renderIcon('search', 18)}</span>
            <input type="search" id="lib-search-input" class="lib-search-input" placeholder="İngilizce, Türkçe veya eş anlam ara…"
                   value="${escapeHtml(STATE.directoryFilters.search || '')}" autocomplete="off" spellcheck="false"
                   aria-label="Kelime ara" aria-controls="lib-suggest" aria-autocomplete="list">
            <button type="button" class="lib-round" data-lib-action="search-close" aria-label="Aramayı kapat">${renderIcon('cross', 18)}</button>
          </div>
          <div class="lib-suggest" id="lib-suggest" role="listbox" aria-label="Öneriler">${librarySuggestionsHtml()}</div>
        </div>
      </div>
    `;
  }

  function renderLibrarySuggestions() {
    const box = document.getElementById('lib-suggest');
    if (!box) { renderDirectoryView(); return; }
    box.innerHTML = librarySuggestionsHtml();
  }

  function bindLibrarySearchInput() {
    const input = document.getElementById('lib-search-input');
    if (!input || input._libBound || !input.addEventListener) return;
    input._libBound = true;
    input.addEventListener('input', () => {
      STATE.directoryFilters.search = input.value;
      clearTimeout(_librarySearchTimer);
      _librarySearchTimer = setTimeout(renderLibrarySuggestions, 250);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeLibrarySearch(); return; }
      if (e.key === 'ArrowDown') {
        const first = document.querySelector('.lib-suggest-item');
        if (first) { e.preventDefault(); first.focus(); }
        return;
      }
      if (e.key !== 'Enter') return;
      e.preventDefault();
      STATE.directoryFilters.search = input.value;
      const q = input.value.trim().toLowerCase();
      const list = librarySuggest(q, getFilteredDirectoryWords(), WORDS_DATA);
      const hit = list.find(s => String(s.word.en).toLowerCase() === q) || list[0];
      if (hit) pickLibrarySuggestion(hit.word.id);
    });
  }

  function openLibrarySearch(term = '') {
    const wasLayer = STATE.library.bookId != null || STATE.library.filtersOpen;
    if (STATE.library.bookId != null) closeLibraryBook(true); // arama kitabın arkasında kalmasın; geçmiş girdisi aramaya devredilir
    if (!STATE.library.searchOpen || !wasLayer) libraryPushLayer('search');
    STATE.library.searchOpen = true;
    STATE.directoryFilters.search = String(term || '');
    const container = document.getElementById('view-directory');
    if (!container || !libraryStage()) { renderDirectoryView(); return; }
    const old = document.getElementById('lib-search');
    if (old) old.remove();
    container.insertAdjacentHTML('beforeend', librarySearchHtml());
    bindLibrarySearchInput();
    const input = document.getElementById('lib-search-input');
    if (input) { input.focus(); const n = input.value.length; try { input.setSelectionRange(n, n); } catch (e) { /* type=search */ } }
  }

  function closeLibrarySearch(silent, fromHistory) {
    if (STATE.library.searchOpen && !fromHistory) libraryPopLayer();
    STATE.library.searchOpen = false;
    STATE.directoryFilters.search = '';
    clearTimeout(_librarySearchTimer);
    const layer = document.getElementById('lib-search');
    if (layer) layer.remove();
    else if (!libraryStage()) renderDirectoryView();
    if (!silent) { const btn = document.getElementById('lib-search-btn'); if (btn) btn.focus(); }
  }

  function pickLibrarySuggestion(id) {
    id = parseInt(id, 10);
    if (!libraryWordById(id)) return;
    closeLibrarySearch(true, true); // geçmiş girdisi kitaba devredilir (openLibraryBook değiştirir)
    const inFilter = getFilteredDirectoryWords().some(w => w.id === id);
    if (!inFilter) {
      const f = STATE.directoryFilters;
      Object.assign(f, { dataset: 'all', theme: 'all', cefr: 'all', status: 'all', pos: 'all' });
      renderDirectoryView(); // indeks yeniden kurulur, raf etiketi "Tümü"nü gösterir
    }
    openLibraryBook(id);
  }

  // Eş anlam çipleri ve diğer ekranlar: tam eşleşen kelime varsa doğrudan kitabını aç
  function searchDirectory(term) {
    const q = String(term || '').trim();
    const exact = q && WORDS_DATA.find(w => String(w.en).toLowerCase() === q.toLowerCase());
    if (exact) pickLibrarySuggestion(exact.id);
    else openLibrarySearch(q);
  }

  // ==========================================================================
  // KİTAPLIK: FİLTRE ("raf etiketi" + alttan panel)
  // ==========================================================================
  const LIBRARY_DATASET_NAMES = { all: 'Tüm kütüphaneler', maarif: 'Maarif', yds: 'YDS & YÖKDİL', oxford: 'Kütüphane' };
  const LIBRARY_STATUS_NAMES = { learned: 'Öğrenilenler', review: 'Tekrar edilecekler', starred: 'Favoriler' };
  const LIBRARY_POS_NAMES = { verb: 'Fiiller', noun: 'İsimler', adj_adv: 'Sıfat & zarf' };

  function libraryFilterSummary() {
    const f = STATE.directoryFilters;
    const dataset = STATE.activeModule === 'yds' ? 'yds' : (f.dataset || 'all');
    const parts = [LIBRARY_DATASET_NAMES[dataset] || LIBRARY_DATASET_NAMES.all];
    parts.push(f.cefr && f.cefr !== 'all' ? f.cefr : 'Tüm düzeyler');
    if (LIBRARY_STATUS_NAMES[f.status]) parts.push(LIBRARY_STATUS_NAMES[f.status]);
    if (LIBRARY_POS_NAMES[f.pos]) parts.push(LIBRARY_POS_NAMES[f.pos]);
    return parts.join(' · ');
  }

  function libraryChip(group, val, label) {
    const on = (STATE.directoryFilters[group] || 'all') === val;
    return `<button type="button" class="filter-chip${on ? ' active' : ''}" aria-pressed="${on}" data-group="${group}" data-val="${val}">${label}</button>`;
  }

  function libraryFiltersHtml() {
    const ud = STATE.userData;
    const n = (x) => x.toLocaleString('tr-TR');
    const isYds = STATE.activeModule === 'yds';
    const first = isYds ? `
        <h4>Kelime türü</h4>
        <div class="filter-chips-group" id="yds-pos-chips">
          ${libraryChip('pos', 'all', `Tüm YDS (${n(WORDS_DATA.filter(isYDSWord).length)})`)}
          ${libraryChip('pos', 'verb', 'Akademik fiiller')}
          ${libraryChip('pos', 'noun', 'Akademik isimler')}
          ${libraryChip('pos', 'adj_adv', 'Sıfatlar ve zarflar')}
        </div>` : `
        <h4>Veri seti</h4>
        <div class="filter-chips-group" id="dataset-chips">
          ${libraryChip('dataset', 'all', `TÜM KÜTÜPHANELER (${n(WORDS_DATA.length)})`)}
          ${libraryChip('dataset', 'maarif', `Maarif Modeli (${n(getActiveGradePool().length)})`)}
          ${libraryChip('dataset', 'yds', `YDS &amp; YÖKDİL (${n(WORDS_DATA.filter(isYDSWord).length)})`)}
          ${libraryChip('dataset', 'oxford', `Kütüphane (${n(WORDS_DATA.filter(isOxfordWord).length)})`)}
        </div>`;
    return `
      <div class="lib-filter-layer" id="lib-filters">
        <div class="lib-search-backdrop" data-lib-action="filters-close"></div>
        <div class="lib-filter-sheet" role="dialog" aria-modal="true" aria-labelledby="lib-filters-title">
          <div class="lib-filter-head">
            <h3 id="lib-filters-title">Filtreler</h3>
            <button type="button" class="lib-round" data-lib-action="filters-close" aria-label="Filtreleri kapat">${renderIcon('cross', 18)}</button>
          </div>
          ${first}
          <h4>${STATE.activeModule === 'maarif' ? 'Seviye' : 'CEFR'}</h4>
          <div class="filter-chips-group" id="cefr-chips">
            ${libraryChip('cefr', 'all', 'Tüm seviyeler')}
            ${['A1', 'A2', 'B1'].map(c => libraryChip('cefr', c, c)).join('')}
            ${libraryChip('cefr', 'B2', 'B2 (orta-ileri)')}
            ${libraryChip('cefr', 'C1', 'C1 (ileri akademik)')}
          </div>
          <h4>Durum</h4>
          <div class="filter-chips-group" id="status-chips">
            ${libraryChip('status', 'all', 'Tümü')}
            ${libraryChip('status', 'learned', `Öğrenilenler (${ud.learned.size})`)}
            ${libraryChip('status', 'review', `Tekrar edilecekler (${ud.review.size})`)}
            ${libraryChip('status', 'starred', `Favoriler (${ud.starred.size})`)}
          </div>
          <button type="button" class="btn btn-soft lib-filter-clear" data-lib-action="filters-clear">Filtreleri temizle</button>
        </div>
      </div>
    `;
  }

  function openLibraryFilters() {
    if (!STATE.library.filtersOpen) libraryPushLayer('filters');
    STATE.library.filtersOpen = true;
    const container = document.getElementById('view-directory');
    if (!container || !libraryStage()) { renderDirectoryView(); return; }
    const old = document.getElementById('lib-filters');
    if (old) old.remove();
    container.insertAdjacentHTML('beforeend', libraryFiltersHtml());
    const first = container.querySelector('#lib-filters .filter-chip.active');
    if (first) first.focus({ preventScroll: true });
  }

  function closeLibraryFilters(fromHistory) {
    if (STATE.library.filtersOpen && !fromHistory) libraryPopLayer();
    STATE.library.filtersOpen = false;
    const layer = document.getElementById('lib-filters');
    if (layer) layer.remove();
    else if (!libraryStage()) renderDirectoryView();
    const label = document.getElementById('lib-filter-label');
    if (label) label.focus();
  }

  function setLibraryFilter(group, value) {
    if (!['dataset', 'cefr', 'status', 'pos'].includes(group)) return;
    STATE.directoryFilters[group] = value;
    _libraryIndex = null;
    const idx = getLibraryIndex();
    const lib = STATE.library;
    if (!lib.letter || !idx.byLetter[lib.letter]) lib.letter = idx.letters[0] || null; // boşalan harften ilk dolu harfe
    lib.rendered = lib.letter ? Math.min(LIBRARY_CHUNK, idx.byLetter[lib.letter].length) : 0;

    const shelf = document.getElementById('lib-shelf');
    const wheel = document.getElementById('lib-wheel');
    const label = document.getElementById('lib-filter-label');
    if (!shelf || !wheel || !label || !lib.letter) { renderDirectoryView(); return; }
    refreshLibraryShelf();
    centerLibraryWheel(true);
    wheel.querySelectorAll('.lib-wheel-l').forEach(b => {
      const empty = !idx.byLetter[b.getAttribute('data-letter')];
      b.classList.toggle('is-empty', empty);
      if (empty) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
    });
    const summary = libraryFilterSummary();
    const text = label.querySelector('.lib-label-text');
    if (text) text.textContent = summary;
    label.setAttribute('aria-label', `Filtreler: ${summary}`);
    document.querySelectorAll('#lib-filters .filter-chip[data-group]').forEach(b => {
      const on = (STATE.directoryFilters[b.getAttribute('data-group')] || 'all') === b.getAttribute('data-val');
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    announceStatus(`${summary}: ${libraryShelfWords().length} kitap`);
  }

  // ==========================================================================
  // VIEW 5: İSTATİSTİKLER & ANALİZ (Maarif vs YDS vs Oxford)
  // ==========================================================================
  function renderStatsView() {
    const container = document.getElementById('view-stats');
    if (!container) return;
    const mod = STATE.activeModule, maarif = mod === 'maarif', grade = getActiveGrade();
    const learnedIn = ws => ws.filter(w => STATE.userData.learned.has(w.id)).length;
    const pools = { maarif: getActiveGradePool(), yds: WORDS_DATA.filter(isYDSWord), oxford: WORDS_DATA.filter(isOxfordWord), all: WORDS_DATA };
    const pool = pools[mod] || pools.maarif;
    const quiz = STATE.userData.stats, srs = getSRSStats(), mistakes = getMistakeStats(), weak = getActiveMistakeWords();

    // Huni: her basamak bir öncekinin alt kümesi
    const started = srs.learningCount + srs.reviewingCount + srs.masteredCount, firm = srs.reviewingCount + srs.masteredCount;
    const step = (cls, n, label, note) => `
      <li class="${cls}"><span><strong>${label}</strong><small>${note}</small></span><progress max="${pool.length || 1}" value="${n}" aria-label="${label}"></progress><b>${n.toLocaleString('tr-TR')}</b></li>`;

    const units = (window.CURRICULUM_DATA && window.CURRICULUM_DATA[grade] && window.CURRICULUM_DATA[grade].units) || [];
    const by = f => pool.filter(f);
    const groups = maarif
      ? units.map(u => [u.titleTr || u.title, pool.filter(w => (gradeWordMeta(w.id, grade) || {}).unitNum === u.unitNum)])
      : mod === 'yds'
        ? [['C1 ileri akademik', by(w => w.cefr === 'C1')], ['B2 orta-ileri', by(w => w.cefr === 'B2')], ['Akademik fiiller', by(w => getWordPOS(w) === 'verb')], ['Akademik isimler', by(w => getWordPOS(w) === 'noun')], ['Sıfatlar ve zarflar', by(w => getWordPOS(w) === 'adj_adv')]]
        : [['A1', 'başlangıç'], ['A2', 'temel'], ['B1', 'orta'], ['B2', 'orta-ileri'], ['C1', 'ileri']].map(([c, t]) => [`${c} ${t}`, by(w => w.cefr === c)]);
    const bar = (name, ws) => {
      const n = learnedIn(ws);
      return `<li><span>${escapeHtml(name)}</span><progress max="${ws.length || 1}" value="${n}" aria-label="${escapeHtml(name)}"></progress><b>${n.toLocaleString('tr-TR')}/${ws.length.toLocaleString('tr-TR')}</b></li>`;
    };
    const figure = (value, label) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
    const worst = Math.max(1, ...weak.map(w => (STATE.userData.mistakes[w.id] || {}).wrongCount || 1));
    const answered = quiz.totalQuestions || 0;

    container.innerHTML = `
      <section class="panel funnel">
        <header>
          <h2>Kelimeler nereye kadar geldi?</h2>
          <p>${maarif ? `${grade}. sınıf havuzunda` : 'Bu rotada'} ${srs.newCount.toLocaleString('tr-TR')} yeni kelime seni bekliyor.</p>
        </header>
        <ol>
          ${step('is-new', srs.newCount, 'Yeni', 'henüz başlamadın')}
          ${step('is-started', started, 'Öğrenilen', 'en az bir kez çalıştın')}
          ${step('is-firm', firm, 'Pekiştirilen', '4 gün ve daha uzun arayla hatırlıyorsun')}
          ${step('is-kept', srs.masteredCount, 'Kalıcı', '2 haftadan uzun arayla hatırlıyorsun')}
        </ol>
      </section>

      <section class="stats-grid">
        <article class="panel bars">
          <header><h3>${maarif ? 'Temalara göre' : 'Seviye ve türe göre'}</h3><p>Öğrendim dediğin kelimeler</p></header>
          <ul>${groups.map(([n, ws]) => bar(n, ws)).join('')}</ul>
        </article>
        <article class="panel weak">
          <header><h3>Zayıf noktalar</h3><p>${weak.length ? 'En çok yanıldığın kelimeler' : 'Hata Defteri'}</p></header>
          ${weak.length ? `
          <ul>${weak.slice().sort((a, b) => ((STATE.userData.mistakes[b.id] || {}).wrongCount || 0) - ((STATE.userData.mistakes[a.id] || {}).wrongCount || 0)).slice(0, 6).map(w => {
            const n = (STATE.userData.mistakes[w.id] || {}).wrongCount || 1;
            return `<li><strong lang="en">${escapeHtml(w.en)}</strong><span>${escapeHtml(w.tr || '')}</span><progress max="${worst}" value="${n}" aria-label="${n} hata"></progress><b>${n} hata</b></li>`;
          }).join('')}</ul>
          <footer><button type="button" class="btn btn-primary btn-sm" onclick="window.APP.openReviewQueue('mistakes')">${renderIcon('repeat', 16)} ${weak.length} kelimeyi çalış</button></footer>` : `
          <p class="weak-none">${renderIcon('check', 20)} Bekleyen hatan yok. Yanıldığın kelimeler burada toplanır.</p>`}
        </article>
      </section>

      <section class="stats-grid">
        <article class="panel figures">
          <h3>Testler ve konuşma</h3>
          <dl>
            ${figure(answered ? `${quiz.correctAnswers}/${answered}` : '0', 'Doğru cevap')}
            ${figure(quiz.bestStreak || 0, 'En uzun doğru serisi')}
            ${figure(mistakes.clearedMistakes, 'Kurtarılan hata')}
            ${figure(quiz.speakingAttempts ? `${quiz.speakingSuccesses || 0}/${quiz.speakingAttempts}` : '0', 'Başarılı telaffuz')}
          </dl>
        </article>
        <article class="panel bars">
          <header><h3>Bütün rotalar</h3><p>Hangisinde ne kadar yol aldın?</p></header>
          <ul>${bar(`MEB ${grade}. sınıf`, pools.maarif)}${bar('YDS ve YÖKDİL', pools.yds)}${bar('Kelime Kütüphanesi', pools.oxford)}</ul>
        </article>
      </section>

      <footer class="stats-foot"><p>İlerlemen yalnız bu cihazda durur.</p><button type="button" class="btn btn-ghost btn-sm btn-danger" onclick="window.APP.resetAllProgress()">İlerlemeyi sıfırla</button></footer>`;
  }

  // ==========================================================================
  // TOP CONTEXT CANOPY ("İŞTE BURADASINIZ" HABER VERİCİ ÇİZGİSİ)
  // Mobil ve masaüstünde aktif modül (MEB/YDS/Oxford) ve istasyon oryantasyonu
  // ==========================================================================
  let canopyTimer = null;

  function updateContextCanopy() {
    const mod = STATE.activeModule || 'maarif';
    const icon = document.getElementById('header-route-icon');
    const label = document.getElementById('header-route-label');
    const pill = document.getElementById('header-route-pill-btn');
    if (icon) {
      const key = mod === 'maarif' ? 'school' : (mod === 'yds' ? 'target' : 'book');
      icon.innerHTML = renderIcon(key, 18, 'hrp-svg-icon');
      icon.setAttribute('data-icon', key);
    }
    if (label) {
      label.textContent = { maarif: `${STATE.selectedGrade || 5}. Sınıf MEB`, yds: 'YDS / YÖKDİL', oxford: 'Kütüphane' }[mod] || 'Tüm Kütüphane';
    }
    if (pill) pill.setAttribute('data-active-module', mod);
  }

  function viewTitle(view) {
    const mod = STATE.activeModule;
    return {
      home: 'Bugün', daily: mod === 'maarif' ? 'Günün Çalışması' : 'Günün Kelimeleri',
      flashcard: 'Kartlar', quiz: 'Quiz ve Test', directory: 'Kelime Havuzu', stats: 'İstatistik',
      notebooks: 'Renkli Defterler', grammar: 'Gramer', sorubankasi: 'Soru Bankası', spellingbee: 'Spelling Bee'
    }[view] || 'Learnish';
  }

  // ==========================================================================
  // NAVIGATION & BREADCRUMB CONTROLLERS (Live Architectural Telemetry)
  // ==========================================================================

  function goHome() {
    switchView('home');
  }

  function goBack() {
    if (STATE.viewHistory && STATE.viewHistory.length > 1) {
      STATE.viewHistory.pop();
      const prev = STATE.viewHistory.pop();
      switchView(prev || 'home');
    } else {
      switchView('home');
    }
  }

  // ==========================================================================
  // VIEW SWITCHER & DISPATCHER (With 0.25s View-Transition Fade)
  // ==========================================================================
  function switchView(viewName, pushHash = true) {
    const viewAliases = { 'word-list': 'directory', 'words': 'directory' };
    const resolved = viewAliases[viewName] || viewName;
    cancelQuizSpeaking();
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const vt = document.startViewTransition(() => {
        executeSwitchView(resolved, pushHash);
      });
      // rapid switches skip the previous transition; swallow the expected aborts
      vt.ready.catch(() => {});
      vt.finished.catch(() => {});
    } else {
      executeSwitchView(resolved, pushHash);
    }
  }

  function executeSwitchView(viewName, pushHash = true) {
    if (viewName !== 'sorubankasi') { clearInterval(_sb.timer); _sb.timer = null; }
    if (viewName !== 'spellingbee' && window.SPELLINGBEE_UI) window.SPELLINGBEE_UI.onLeave();
    if (viewName !== 'directory') {
      // Sözlükten çıkınca açık kitap/panel kalmasın; dönüşte yeniden açılmasın
      Object.assign(STATE.library, { bookId: null, searchOpen: false, filtersOpen: false, dirty: false });
    }
    if (viewName !== 'flashcard') STATE.flashcardFocus = false;
    STATE.currentView = viewName;
    if (!STATE.viewHistory) STATE.viewHistory = ['home'];
    if (STATE.viewHistory[STATE.viewHistory.length - 1] !== viewName) {
      STATE.viewHistory.push(viewName);
    }

    if (pushHash && window.location.hash !== '#' + viewName) {
      try {
        history.pushState(null, '', '#' + viewName);
      } catch (e) {
        window.location.hash = viewName;
      }
    }

    document.querySelectorAll('[data-maarif-nav="true"]').forEach(el => {
      el.hidden = STATE.activeModule !== 'maarif';
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      const isCurrent = btn.getAttribute('data-view') === viewName;
      btn.classList.toggle('active', isCurrent);
      if (isCurrent) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    const titleEl = document.getElementById('header-user-title');
    if (titleEl) titleEl.textContent = viewTitle(viewName);
    const labelEl = document.getElementById('header-greeting-label');
    if (labelEl) labelEl.textContent = (viewName === 'daily' ? 'Günlük Çalışma' : viewTitle(viewName)).toLocaleUpperCase('tr-TR');
    updateContextCanopy();

    if (viewName === 'home') renderHomeView();
    if (viewName === 'daily') renderDailyView();
    if (viewName === 'flashcard') renderFlashcardView();
    if (viewName === 'quiz') renderQuizView();
    if (viewName === 'directory') renderDirectoryView();
    if (viewName === 'stats') renderStatsView();
    if (viewName === 'notebooks') renderNotebooksView();
    if (viewName === 'grammar') renderGrammarView();
    if (viewName === 'sorubankasi') renderSoruBankasiView();
    if (viewName === 'spellingbee' && window.SPELLINGBEE_UI) window.SPELLINGBEE_UI.render();
    syncCommandBar();

    if (typeof Buddy !== 'undefined' && Buddy.onView) Buddy.onView(viewName);
  }

  function updateUI() {
    switchView(STATE.currentView);
  }

  // ==========================================================================
  // QUIZ LOGIC & SESSION PERSISTENCE
  // ==========================================================================
  function saveQuizState() {
    if (STATE.quizState.active && STATE.quizState.currentIndex < STATE.quizState.questions.length) {
      try {
        localStorage.setItem('learnish_active_quiz', JSON.stringify({
          active: true,
          questions: STATE.quizState.questions,
          currentIndex: STATE.quizState.currentIndex,
          score: STATE.quizState.score,
          streak: STATE.quizState.streak,
          mode: STATE.quizState.mode,
          source: STATE.quizState.source
        }));
      } catch (e) {
        console.warn('Quiz state save error:', e);
      }
    } else {
      localStorage.removeItem('learnish_active_quiz');
    }
  }

  function resumeQuiz() {
    const saved = localStorage.getItem('learnish_active_quiz');
    if (!saved) return;
    try {
      const q = JSON.parse(saved);
      STATE.quizState = {
        active: true,
        questions: q.questions,
        currentIndex: q.currentIndex || 0,
        score: q.score || 0,
        streak: q.streak || 0,
        mode: q.mode || 'en-tr',
        source: q.source || 'daily',
        answered: false,
        waitingFeedback: false
      };
      renderQuizView();
    } catch (e) {
      console.warn('Resume error:', e);
      localStorage.removeItem('learnish_active_quiz');
    }
  }

  function discardSavedQuiz() {
    localStorage.removeItem('learnish_active_quiz');
    renderQuizView();
  }

  function startQuiz(forcedSource = null) {
    cancelQuizSpeaking();
    Buddy.quiet();
    const modeSelect = document.getElementById('quiz-mode-select');
    const sourceSelect = document.getElementById('quiz-source-select');
    const countSelect = document.getElementById('quiz-count-select');
    const levelSelect = document.getElementById('quiz-level-select');

    const mode = modeSelect ? modeSelect.value : 'en-tr';
    const source = forcedSource || (sourceSelect ? sourceSelect.value : 'daily');
    if (sourceSelect && forcedSource && forcedSource !== 'mentor_set') sourceSelect.value = forcedSource;
    const countVal = countSelect ? countSelect.value : '10';
    const levelVal = levelSelect ? levelSelect.value : 'all';

    let pool = [];
    if (source === 'daily') {
      const isYds = STATE.activeModule === 'yds';
      const isOxford = STATE.activeModule === 'oxford';
      const isAll = STATE.activeModule === 'all';
      const targetPool = isYds 
        ? WORDS_DATA.filter(isYDSWord) 
        : (isOxford ? WORDS_DATA.filter(isOxfordWord) : (isAll ? WORDS_DATA : getActiveGradePool()));
      const bSize = isYds ? 20 : (isOxford || isAll ? 25 : 10);
      const start = (STATE.currentDay - 1) * bSize;
      pool = targetPool.slice(start, start + bSize);
    } else if (source === 'past_cumulative') {
      const isYds = STATE.activeModule === 'yds';
      const isOxford = STATE.activeModule === 'oxford';
      const isAll = STATE.activeModule === 'all';
      const targetPool = isYds 
        ? WORDS_DATA.filter(isYDSWord) 
        : (isOxford ? WORDS_DATA.filter(isOxfordWord) : (isAll ? WORDS_DATA : getActiveGradePool()));
      const bSize = isYds ? 20 : (isOxford || isAll ? 25 : 10);
      const end = Math.min(STATE.currentDay * bSize, targetPool.length);
      pool = targetPool.slice(0, end);
    } else if (source === 'srs_due') {
      pool = getSRSDueWords();
      if (pool.length === 0) {
        alert('Bugün için planlanmış aralıklı tekrar kelimeniz bulunmuyor. Harika! Hafızanız güncel.');
        return;
      }
    } else if (source === 'mistakes') {
      pool = getActiveMistakeWords();
      if (pool.length === 0) {
        alert('Hata Defteriniz şu an tertemiz! Zayıf nokta bulunmuyor.');
        return;
      }
    } else if (source === 'mentor_set') {
      const ids = STATE.mentorQuizIds || [];
      pool = WORDS_DATA.filter(w => ids.includes(w.id));
    } else if (source === 'review') {
      pool = WORDS_DATA.filter(w => STATE.userData.review.has(w.id));
    } else if (source === 'maarif') {
      pool = getActiveGradePool();
    } else if (source === 'yds_all') {
      pool = WORDS_DATA.filter(isYDSWord);
    } else if (source === 'yds_verbs') {
      pool = WORDS_DATA.filter(w => isYDSWord(w) && getWordPOS(w) === 'verb');
    } else if (source === 'yds_nouns') {
      pool = WORDS_DATA.filter(w => isYDSWord(w) && getWordPOS(w) === 'noun');
    } else if (source === 'yds_adj_adv') {
      pool = WORDS_DATA.filter(w => isYDSWord(w) && getWordPOS(w) === 'adj_adv');
    } else if (source === 'oxford_all') {
      pool = WORDS_DATA.filter(isOxfordWord);
    } else {
      pool = WORDS_DATA;
    }

    if (levelVal !== 'all' && source !== 'mentor_set') { // Mentor'un verdiği kelimeler aynen sorulur
      pool = pool.filter(w => w.cefr === levelVal);
    }

    if (pool.length === 0) {
      alert('Seçilen kriterlerde uygun kelime bulunamadı.');
      return;
    }

    if (pool.length < 4 && source !== 'srs_due' && source !== 'mistakes' && source !== 'mentor_set') {
      alert('Seçilen kriterlerde yeterli kelime (en az 4) bulunamadı. Lütfen tüm kelimeleri seçin.');
      return;
    }

    const shuffled = shuffleArray(pool);
    const qCount = countVal === 'all' || source === 'mentor_set' ? shuffled.length : Math.min(parseInt(countVal, 10), shuffled.length);
    const selectedTargets = shuffled.slice(0, qCount);
    const questions = selectedTargets.map(target => {
      const distractors = pickDistractors(target, 3, pool);

      let clozeSentence = null;
      if (mode === 'cloze' && displayExample(target.example)) {
        const regex = new RegExp(`\\b${target.en}[a-z]*\\b`, 'i');
        clozeSentence = displayExample(target.example).replace(regex, '<span class="cloze-blank">_______</span>');
      }

      const options = [target, ...distractors]
        .sort(() => Math.random() - 0.5)
        .map(w => ({
          id: w.id,
          text: (mode === 'tr-en' || mode === 'cloze' || mode === 'definition') ? w.en : w.tr,
          isCorrect: w.id === target.id
        }));

      return {
        targetWord: target,
        clozeSentence: clozeSentence,
        options: options
      };
    });

    STATE.quizState = {
      active: true,
      questions: questions,
      currentIndex: 0,
      score: 0,
      streak: 0,
      mode: mode,
      source: source,
      answered: false,
      waitingFeedback: false
    };

    saveQuizState();
    renderQuizView();
  }

  // Screen-reader live region: colour-independent answer feedback
  function announceStatus(msg) {
    const el = document.getElementById('sr-live');
    if (!el) return;
    el.textContent = '';
    setTimeout(() => { el.textContent = msg; }, 30);
  }

  function handleQuizAnswer(optionIdx) {
    if (STATE.quizState.answered || STATE.quizState.waitingFeedback) return;
    STATE.quizState.answered = true;

    const currentQ = STATE.quizState.questions[STATE.quizState.currentIndex];
    const selectedOpt = currentQ.options[optionIdx];
    const optionBtns = document.querySelectorAll('.quiz-opt-btn');

    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      const right = currentQ.options[idx].isCorrect;
      if (!right && idx !== optionIdx) return;
      btn.classList.add(right ? 'is-right' : 'is-wrong');
      const mark = btn.querySelector('.opt-mark');
      if (mark) mark.innerHTML = renderIcon(right ? 'check' : 'cross', 18);
    });

    announceStatus(selectedOpt.isCorrect ? 'Doğru cevap' : 'Yanlış cevap. Doğru seçenek vurgulandı');
    Buddy.onAnswer(currentQ.targetWord.id, selectedOpt.isCorrect, STATE.quizState.source === 'notebook_levelup' ? 'levelup' : 'quiz');

    if (selectedOpt.isCorrect) {
      STATE.quizState.score++;
      STATE.quizState.streak++;
      playSound('correct');

      // Renkli Defterler Seviye Geçme Testi YALITILMIŞTIR: küresel SRS'e/Hata Defterine yazmaz.
      if (STATE.quizState.source === 'notebook_levelup') {
        // doğru bilinen kelimeyi arşiv kuyruğuna al — arşivleme test BİTİNCE yapılır
        if (!Array.isArray(STATE.quizState.notebookArchiveQueue)) STATE.quizState.notebookArchiveQueue = [];
        STATE.quizState.notebookArchiveQueue.push(currentQ.targetWord.id);
      } else {
        // SM-2 Aralıklı Tekrar ve Hata Defteri senkronizasyonu
        calculateSRS(currentQ.targetWord.id, 4);
        const rec = recordMistakeSuccess(currentQ.targetWord.id);
        if (rec && rec.cleared) {
          showRecoveryToast(currentQ.targetWord);
        }
      }

      saveQuizState();
      syncCommandBar();

      setTimeout(() => {
        STATE.quizState.currentIndex++;
        STATE.quizState.answered = false;
        STATE.quizState.waitingFeedback = false;
        saveQuizState();
        renderQuizView();
        syncCommandBar();
      }, 900);
    } else {
      STATE.quizState.streak = 0;
      playSound('wrong');

      // Hata Defterine kaydet ve Aralıklı Tekrarı başa al (Seviye Geçme Testi hariç — yalıtılmış)
      if (STATE.quizState.source !== 'notebook_levelup') {
        calculateSRS(currentQ.targetWord.id, 1);
        recordMistake(currentQ.targetWord.id, `quiz_${STATE.quizState.mode}`);
      }

      saveUserData();
      saveQuizState();
      syncCommandBar();

      showQuizFeedbackCard(currentQ, selectedOpt);
    }
  }

  function showQuizFeedbackCard(currentQ) {
    STATE.quizState.waitingFeedback = true;
    const w = currentQ.targetWord;
    const box = document.getElementById('quiz-feedback-container');
    if (!box) { setTimeout(nextQuizQuestion, 2000); return; }
    const maarif = STATE.activeModule === 'maarif';
    const ex = displayExample(w.example), syn = maarif ? '' : getWordSynonym(w), prep = maarif ? '' : extractPreposition(w);
    box.innerHTML = `
      <section class="explain" role="group" aria-label="Doğru cevabın açıklaması">
        <header>
          <h3><span lang="en">${escapeHtml(w.en)}</span> <span>${escapeHtml(w.tr)}</span></h3>
          <button type="button" class="btn-icon" data-word="${escapeHtml(w.en)}" onclick="window.APP.speakCurrentWord(this.dataset.word)" aria-label="Telaffuzu dinle">${renderIcon('speaker', 20)}</button>
        </header>
        ${ex ? `<p class="entry-ex" lang="en">${highlightWordInText(ex, w.en)}</p>` : ''}
        ${syn || prep ? `<dl class="entry-facts">${syn ? `<div><dt>Eş anlam</dt><dd lang="en">${escapeHtml(syn)}</dd></div>` : ''}${prep ? `<div><dt>Edat</dt><dd lang="en">${escapeHtml(prep.replace('+ ', '').toLowerCase())}</dd></div>` : ''}</dl>` : ''}
        <footer>
          <p>${STATE.quizState.source === 'notebook_levelup' ? 'Kelime defterinde kaldı, biraz daha çalışacaksın.' : "Hata Defteri'ne eklendi. Yarın yeniden soracağım."}</p>
          <button type="button" class="btn btn-ink" onclick="window.APP.nextQuizQuestion()">Devam ${renderIcon('arrowRight', 18)}</button>
        </footer>
      </section>`;
    setTimeout(() => speakWord(w.en), 250);
    box.querySelector('.btn-ink')?.focus({ preventScroll: true });
    box.scrollIntoView({ behavior: libraryReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }

  function nextQuizQuestion() {
    STATE.quizState.currentIndex++;
    STATE.quizState.answered = false;
    STATE.quizState.waitingFeedback = false;
    saveQuizState();
    renderQuizView();
    syncCommandBar();
  }

  function quitQuiz() {
    STATE.quizState.active = false;
    localStorage.removeItem('learnish_active_quiz');
    renderQuizView();
    syncCommandBar();
  }

  function replayQuizAudio() {
    const qState = STATE.quizState;
    if (qState.active && qState.questions[qState.currentIndex]) {
      speakWord(qState.questions[qState.currentIndex].targetWord.en);
    }
  }

  // ==========================================================================
  // QUIZ SPEAKING & PRONUNCIATION INTERACTION
  // ==========================================================================
  let QUIZ_SPEECH_RECOGNIZER = null;

  function cancelQuizSpeaking() {
    if (QUIZ_SPEECH_RECOGNIZER) {
      cancelSpeechSession();
      QUIZ_SPEECH_RECOGNIZER = null;
    }
  }

  function triggerQuizSpeaking() {
    if (!STATE.quizState.active || STATE.quizState.answered || STATE.quizState.waitingFeedback) return;

    const currentQ = STATE.quizState.questions[STATE.quizState.currentIndex];
    const targetWord = currentQ.targetWord;
    const questionIndex = STATE.quizState.currentIndex;

    const getEls = () => ({
      micBtn: document.getElementById('quiz-mic-btn'),
      label: document.getElementById('quiz-mic-btn-label'),
      waveform: document.getElementById('quiz-speaking-waveform'),
      statusEl: document.getElementById('quiz-speaking-status'),
      heardEl: document.getElementById('quiz-speaking-heard')
    });

    // Zaten dinliyorsa ikinci dokunuş dinlemeyi bitirir (çift tetiklenmeyi önler)
    if (QUIZ_SPEECH_RECOGNIZER) {
      stopSpeechSession();
      return;
    }

    const resetMicUi = () => {
      const { micBtn, waveform, label } = getEls();
      if (micBtn) micBtn.classList.remove('active');
      if (waveform) waveform.classList.remove('active');
      resetLevelBars(waveform);
      if (label) label.textContent = 'Dokun ve oku';
    };
    const isSameQuestion = () => STATE.quizState.active && STATE.quizState.currentIndex === questionIndex;

    QUIZ_SPEECH_RECOGNIZER = true;
    const { statusEl: initialStatus, label: initialLabel } = getEls();
    if (initialStatus) {
      initialStatus.classList.remove('is-error');
      initialStatus.textContent = 'Mikrofon hazırlanıyor...';
    }
    if (initialLabel) initialLabel.textContent = 'Hazırlanıyor';

    const quizPhaseText = {
      model: ['Hazırlanıyor', 'Konuşma modeli yükleniyor. Yalnız ilk kullanımda biraz sürer.'],
      permission: ['İzin bekleniyor', 'Tarayıcının mikrofon iznini onayla.'],
      listening: ['Dinliyorum', 'Şimdi kelimeyi söyle.'],
      speech: ['Seni duyuyorum', 'Devam et.'],
      processing: ['Bakıyorum', 'Telaffuzun değerlendiriliyor.']
    };

    const started = startSpeechSession({
      lang: (STATE.settings.accent || 'en-GB').includes('US') ? 'en-US' : 'en-GB',
      onPhase: (phase) => {
        if (!isSameQuestion() || !quizPhaseText[phase]) return;
        const { micBtn, label, waveform, statusEl } = getEls();
        if (phase === 'listening' || phase === 'speech') {
          if (micBtn) micBtn.classList.add('active');
          if (waveform) waveform.classList.add('active');
        }
        if (label) label.textContent = quizPhaseText[phase][0];
        if (statusEl) {
          statusEl.classList.remove('is-error');
          statusEl.textContent = quizPhaseText[phase][1];
        }
      },
      onLevel: (level) => {
        if (!isSameQuestion()) return;
        renderLevelBars(getEls().waveform, level);
      },
      onInterim: (text) => {
        if (!isSameQuestion() || !text) return;
        const { heardEl } = getEls();
        if (heardEl) heardEl.innerHTML = `<span class="heard-bubble">Duyulan: ${escapeHtml(text)}</span>`;
      },
      onError: (code, message) => {
        if (!isSameQuestion()) return;
        resetMicUi();
        const { statusEl } = getEls();
        if (statusEl) {
          statusEl.textContent = message;
          statusEl.classList.add('is-error');
        }
        // Tanıma servisi çalışmıyorsa kullanıcı soruda takılı kalmasın
        const feedbackSlot = document.getElementById('quiz-speaking-feedback');
        if (feedbackSlot && code !== 'no-speech' && code !== 'aborted') {
          feedbackSlot.innerHTML = (code === 'model-missing' ? `<button type="button" class="btn btn-soft btn-sm" onclick="window.APP.installSpeechModel()">Modeli kur</button>` : '') + speakRetryHtml('Bu soruyu atla');
        }
      },
      onEnd: (alternatives, errored) => {
        QUIZ_SPEECH_RECOGNIZER = null;
        if (!isSameQuestion()) return;
        resetMicUi();
        if (errored) return;

        if (!alternatives.length) {
          const { statusEl } = getEls();
          if (statusEl) {
            statusEl.textContent = getSpeechErrorMessage('no-speech');
            statusEl.classList.add('is-error');
          }
          return;
        }

        const best = pickBestSpokenAlternative(alternatives, targetWord.en);
        handleQuizSpeakingEvaluation(best.spoken, targetWord);
      }
    });

    if (!started) QUIZ_SPEECH_RECOGNIZER = null;
  }

  function handleQuizSpeakingEvaluation(spoken, targetWord) {
    if (STATE.quizState.answered || STATE.quizState.waitingFeedback) return;
    const evalResult = evaluatePronunciation(spoken, targetWord.en);

    STATE.userData.stats.speakingAttempts = (STATE.userData.stats.speakingAttempts || 0) + 1;

    const feedbackSlot = document.getElementById('quiz-speaking-feedback');
    const isPassing = evalResult.score >= 70;
    Buddy.onAnswer(targetWord.id, isPassing, STATE.quizState.source === 'notebook_levelup' ? 'levelup' : 'quiz');

    if (isPassing) {
      STATE.quizState.answered = true;
      STATE.quizState.score++;
      STATE.quizState.streak++;
      STATE.userData.stats.speakingSuccesses = (STATE.userData.stats.speakingSuccesses || 0) + 1;
      playSound('correct');

      calculateSRS(targetWord.id, 4);
      const rec = recordMistakeSuccess(targetWord.id);
      if (rec && rec.cleared) showRecoveryToast(targetWord);
      saveUserData();

      if (feedbackSlot) feedbackSlot.innerHTML = speakResultHtml(evalResult, targetWord.en);

      setTimeout(() => {
        STATE.quizState.currentIndex++;
        STATE.quizState.answered = false;
        STATE.quizState.waitingFeedback = false;
        saveQuizState();
        renderQuizView();
        syncCommandBar();
      }, 1200);
    } else {
      STATE.quizState.waitingFeedback = true;
      STATE.quizState.streak = 0;
      playSound('wrong');

      calculateSRS(targetWord.id, 1);
      recordMistake(targetWord.id, 'quiz_speaking');
      saveUserData();

      if (feedbackSlot) feedbackSlot.innerHTML = speakResultHtml(evalResult, targetWord.en);
    }
  }

  function retryQuizSpeaking() {
    STATE.quizState.waitingFeedback = false;
    STATE.quizState.answered = false;
    const feedbackSlot = document.getElementById('quiz-speaking-feedback');
    if (feedbackSlot) feedbackSlot.innerHTML = '';
    const heardEl = document.getElementById('quiz-speaking-heard');
    if (heardEl) heardEl.innerHTML = '';
    triggerQuizSpeaking();
  }

  function skipQuizSpeaking() {
    cancelQuizSpeaking();
    STATE.quizState.currentIndex++;
    STATE.quizState.answered = false;
    STATE.quizState.waitingFeedback = false;
    saveQuizState();
    renderQuizView();
    syncCommandBar();
  }

  function speakResultHtml(result, target) {
    const pass = result.score >= 70, maarif = STATE.activeModule === 'maarif';
    return `
      <section class="explain${pass ? ' is-right' : ''}">
        <h3>${escapeHtml(result.title)}${maarif ? '' : ` <span>${result.score}/100</span>`}</h3>
        <p>${pass ? escapeHtml(result.message) : `Duyulan: ${escapeHtml(result.spoken)}. Hedef: ${escapeHtml(target)}.`}</p>
        ${pass ? '' : `<footer>${speakRetryHtml('Sonraki soru')}</footer>`}
      </section>`;
  }

  function speakRetryHtml(skipLabel) {
    return `
      <button type="button" class="btn btn-ink btn-sm" onclick="window.APP.retryQuizSpeaking()">${renderIcon('repeat', 16)} Tekrar dene</button>
      <button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.skipQuizSpeaking()">${skipLabel}</button>`;
  }

  // ==========================================================================
  // FLASHCARD ACTIONS
  // ==========================================================================
  function nextFlashcard() {
    if (STATE.filteredFlashcards.length === 0) return;
    // Notebook modunda sarmalamaz (günlük küme döngüye girmez); son kartta sabit kalır.
    if (STATE.flashcardSource === 'notebook') {
      STATE.activeFlashcardIndex = Math.min(STATE.activeFlashcardIndex + 1, STATE.filteredFlashcards.length - 1);
    } else {
      STATE.activeFlashcardIndex = (STATE.activeFlashcardIndex + 1) % STATE.filteredFlashcards.length;
    }
    STATE.flashcardFlipped = false;
    renderFlashcardView(true);
    syncCommandBar();
  }

  function prevFlashcard() {
    if (STATE.filteredFlashcards.length === 0) return;
    if (STATE.flashcardSource === 'notebook') {
      STATE.activeFlashcardIndex = Math.max(STATE.activeFlashcardIndex - 1, 0);
    } else {
      STATE.activeFlashcardIndex = (STATE.activeFlashcardIndex - 1 + STATE.filteredFlashcards.length) % STATE.filteredFlashcards.length;
    }
    STATE.flashcardFlipped = false;
    renderFlashcardView(true);
    syncCommandBar();
  }

  function markFlashcardSRS(wordId, quality) {
    wordId = parseInt(wordId, 10);
    const wordObj = WORDS_DATA.find(w => w.id === wordId);
    const srsRec = calculateSRS(wordId, quality);
    Buddy.onStudy(); // kart öz değerlendirmesi günü "çalışıldı" sayar, doğru/yanlış sayılmaz

    if (quality < 3) {
      recordMistake(wordId, 'flashcard');
      playSound('flip');
    } else {
      const rec = recordMistakeSuccess(wordId);
      if (rec && rec.cleared) {
        showRecoveryToast(wordObj || { en: '#' + wordId });
      }
      playSound('correct');
    }

    const modMap = {
      maarif: `MEB ${getActiveGrade()}. SINIF`,
      yds: 'YDS & YÖKDİL AKADEMİK',
      oxford: 'KELİME KÜTÜPHANESİ',
      all: 'TÜM KÜTÜPHANE'
    };
    const modTitle = modMap[STATE.activeModule] || modMap.maarif;
    const wEn = wordObj ? wordObj.en.toUpperCase() : `#${wordId}`;
    const qualLabels = { 1: 'ZOR/TEKRAR (1g)', 4: `İYİ (${srsRec.interval}g)`, 5: `KOLAY (${srsRec.interval}g)` };
    logActivity(`${modTitle} • SRS DEĞERLENDİRME`, `[${wEn}] -> ${qualLabels[quality] || 'GÜNCELLENDİ'}`);

    saveUserData();
    nextFlashcard();
  }

  function markFlashcardKnown(wordId) {
    markFlashcardSRS(wordId, 4);
  }

  function markFlashcardReview(wordId) {
    markFlashcardSRS(wordId, 1);
  }

  function shuffleFlashcards() {
    if (!STATE.filteredFlashcards || STATE.filteredFlashcards.length <= 1) return;
    STATE.filteredFlashcards = shuffleArray(STATE.filteredFlashcards);
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    STATE.flashcardIsShuffled = true;
    playSound('flip');
    renderFlashcardView(true);
  }

  function unshuffleFlashcards() {
    STATE.flashcardIsShuffled = false;
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    renderFlashcardView(false);
  }

  function startDailyFlashcards(andShuffle = false) {
    STATE.flashcardSource = 'daily';
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    if (andShuffle) {
      STATE.flashcardIsShuffled = true;
      STATE.filteredFlashcards = [];
    } else {
      STATE.flashcardIsShuffled = false;
    }
    STATE.flashcardFocus = true;
    switchView('flashcard');
    if (andShuffle) {
      setTimeout(() => {
        shuffleFlashcards();
      }, 50);
    }
  }

  function startDailyQuiz() {
    STATE.quizState.active = false;
    switchView('quiz');
    startQuiz('daily');
  }

  function startPastDaysFlashcards(andShuffle = false) {
    STATE.flashcardSource = 'past_cumulative';
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    if (andShuffle) {
      STATE.flashcardIsShuffled = true;
      STATE.filteredFlashcards = [];
    } else {
      STATE.flashcardIsShuffled = false;
    }
    STATE.flashcardFocus = true;
    switchView('flashcard');
    if (andShuffle) {
      setTimeout(() => {
        shuffleFlashcards();
      }, 50);
    }
  }

  function startPastDaysQuiz() {
    STATE.quizState.active = false;
    switchView('quiz');
    startQuiz('past_cumulative');
  }

  function startSRSDueFlashcards() {
    STATE.flashcardSource = 'srs_due';
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    STATE.flashcardIsShuffled = false;
    STATE.flashcardFocus = true;
    switchView('flashcard');
  }

  function startSRSDueQuiz() {
    startDedicatedQuiz('srs_due');
  }

  function startMistakeFlashcards() {
    STATE.flashcardSource = 'mistakes';
    STATE.activeFlashcardIndex = 0;
    STATE.flashcardFlipped = false;
    STATE.flashcardIsShuffled = false;
    STATE.flashcardFocus = true;
    switchView('flashcard');
  }

  function startMistakeQuiz() {
    startDedicatedQuiz('mistakes');
  }

  function startDedicatedQuiz(sourceType) {
    let pool = [];
    if (sourceType === 'srs_due') {
      pool = getSRSDueWords();
      if (pool.length === 0) {
        alert('Bugün için planlanmış aralıklı tekrar kelimeniz bulunmuyor. Harika! Hafızanız güncel.');
        return;
      }
    } else if (sourceType === 'mistakes') {
      pool = getActiveMistakeWords();
      if (pool.length === 0) {
        alert('Hata Defteriniz şu an tertemiz! Zayıf nokta bulunmuyor.');
        return;
      }
    }

    const shuffled = shuffleArray(pool);
    const selectedTargets = shuffled.slice(0, Math.min(10, shuffled.length));
    const questions = selectedTargets.map(target => {
      const distractors = pickDistractors(target, 3, pool);

      const options = [target, ...distractors]
        .sort(() => Math.random() - 0.5)
        .map(w => ({
          id: w.id,
          text: w.tr || w.en,
          isCorrect: w.id === target.id
        }));

      return {
        targetWord: target,
        clozeSentence: null,
        options: options
      };
    });

    STATE.quizState = {
      active: true,
      questions: questions,
      currentIndex: 0,
      score: 0,
      streak: 0,
      mode: 'en-tr',
      source: sourceType,
      answered: false,
      waitingFeedback: false
    };

    saveQuizState();
    switchView('quiz');
  }

  function goToTodayMEBDay() {
    const todayInfo = getMEBCalendarInfo();
    STATE.currentDay = todayInfo.day;
    saveUserData();
    updateUI();
  }

  function speakCurrentWord(word) {
    speakWord(word);
  }

  function resetAllProgress() {
    if (confirm('Tüm öğrenme geçmişiniz, aralıklı tekrar ve hata defteri kayıtlarınız sıfırlanacak. Emin misiniz?')) {
      STATE.userData.learned.clear();
      STATE.userData.review.clear();
      STATE.userData.starred.clear();
      STATE.userData.stats = { quizzesPlayed: 0, correctAnswers: 0, totalQuestions: 0, bestStreak: 0 };
      STATE.userData.activityLog = [];
      STATE.userData.srs = {};
      STATE.userData.mistakes = {};
      STATE.userData.notebooks = {};
      STATE.userData.notebookDailyCount = null;
      STATE.userData.notebookDay = null;
      STATE.currentDay = 1;
      ['mk_mentor_log', 'mk_mentor_flags', 'mk_grammar_progress', 'spb_review', 'spb_stats'].forEach(k => { try { localStorage.removeItem(k); } catch (_) {} });
      saveUserData();
      updateUI();
    }
  }

  // ==========================================================================
  // KEYBOARD SHORTCUTS (Home, Flashcard & Quiz Mechanical Ergonomics)
  // ==========================================================================
  // Backdrop click closes the open modal (replaces inline onclick on non-interactive divs)
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t && t.id && /-backdrop$/.test(t.id)) closeModals();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (COACH_STATE.active || isAnyModalOpen())) {
      e.preventDefault();
      closeModals();
      return;
    }
    if (e.key === 'Tab') { trapDialogFocus(e); return; }

    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') {
      return;
    }

    const onButton = !!(e.target && e.target.closest && e.target.closest('button'));

    if (COACH_STATE.active) {
      if (e.code === 'Space') {
        if (onButton || e.repeat) return;
        e.preventDefault();
        toggleCoachListening();
        return;
      }
      return;
    }

    if (isAnyModalOpen() || e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }

    if (e.key === '/' && !focusSession()) {
      e.preventDefault();
      Buddy.open();
      return;
    }

    if (STATE.currentView === 'home') {
      const keyUpper = (e.key || '').toUpperCase();
      if (keyUpper === 'F') {
        e.preventDefault();
        switchView('flashcard');
      } else if (keyUpper === 'Q') {
        e.preventDefault();
        switchView('quiz');
      } else if (e.code === 'Enter' && !onButton) {
        e.preventDefault();
        switchView('daily');
      }
      return;
    }

    if (STATE.currentView === 'flashcard' && STATE.filteredFlashcards.length > 0) {
      const currentWord = STATE.filteredFlashcards[STATE.activeFlashcardIndex];
      if (e.code === 'Space') {
        if (onButton || e.repeat || (document.activeElement && ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName))) return;
        e.preventDefault();
        flipFlashcard();
      } else if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        nextFlashcard();
      } else if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        prevFlashcard();
      } else if (e.key === 'p' || e.key === 'P' || e.code === 'Enter') {
        e.preventDefault();
        speakWord(currentWord.en);
      } else if (e.key === 's' || e.key === 'S' || e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        openSpeechCoach(currentWord.en);
      } else if (e.key === '1') {
        e.preventDefault();
        rateCurrentFlashcardByKey(1);
      } else if (e.key === '2') {
        e.preventDefault();
        rateCurrentFlashcardByKey(2);
      } else if (e.key === '3') {
        e.preventDefault();
        rateCurrentFlashcardByKey(3);
      }
    } else if (STATE.currentView === 'quiz' && STATE.quizState.active) {
      if (STATE.quizState.mode === 'speaking') {
        if (e.code === 'Space' || e.code === 'Enter') {
          if (onButton || e.repeat) return;
          e.preventDefault();
          if (STATE.quizState.waitingFeedback) {
            retryQuizSpeaking();
          } else {
            triggerQuizSpeaking();
          }
        } else if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          replayQuizAudio();
        }
        return;
      }

      if (STATE.quizState.waitingFeedback && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        nextQuizQuestion();
      } else if (!STATE.quizState.answered && !STATE.quizState.waitingFeedback) {
        const keyUpper = (e.key || '').toUpperCase();
        if (keyUpper === '1' || keyUpper === 'A') {
          e.preventDefault();
          handleQuizAnswer(0);
        } else if (keyUpper === '2' || keyUpper === 'B') {
          e.preventDefault();
          handleQuizAnswer(1);
        } else if (keyUpper === '3' || keyUpper === 'C') {
          e.preventDefault();
          handleQuizAnswer(2);
        } else if (keyUpper === '4' || keyUpper === 'D') {
          e.preventDefault();
          handleQuizAnswer(3);
        } else if (keyUpper === 'R') {
          e.preventDefault();
          replayQuizAudio();
        }
      }
    }
  });

  // ==========================================================================
  // INITIALIZATION & SETTINGS BINDINGS
  // ==========================================================================
  function initApp() {
    // Ana ekran çizildikten sonra, boşta: konuşma modelini önceden hazırla
    setTimeout(() => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(preloadSpeechModel, { timeout: 5000 });
      else preloadSpeechModel();
    }, 2500);
    document.documentElement.setAttribute('data-theme', STATE.settings.theme);
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', STATE.settings.theme === 'dark' ? '#10182c' : '#f1eee7');
    }

    // Hash routing — default landing page is #home (Kontrol Merkezi)
    const validViews = ['home', 'daily', 'flashcard', 'quiz', 'directory', 'stats', 'notebooks', 'grammar', 'sorubankasi', 'spellingbee'];
    const viewAliases = { 'word-list': 'directory', 'words': 'directory' };
    const resolveView = (h) => {
      const clean = (h || '').replace('#', '').trim();
      const mapped = viewAliases[clean] || clean;
      return validViews.includes(mapped) ? mapped : null;
    };

    const initialView = resolveView(window.location.hash) || 'home';
    STATE.currentView = initialView;

    // Apply saved module
    switchModule(STATE.activeModule);

    // Bind Navigation Buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-view');
        switchView(view);
      });
    });

    function syncAllSettingsButtons() {
      const accentText = STATE.settings.accent === 'en-GB' ? 'UK' : 'US';
      const speedText = `${STATE.settings.speed.toFixed(1)}x`;
      const soundText = STATE.settings.soundEffects ? 'Açık' : 'Kapalı';
      const themeText = STATE.settings.theme === 'dark' ? 'Koyu' : 'Açık';

      const dAccent = document.getElementById('accent-toggle-btn');
      if (dAccent) { dAccent.innerText = accentText; dAccent.setAttribute('aria-label', `${{ Accent: 'Telaffuz aksanı', Speed: 'Okuma hızı', Sound: 'Ses efektleri', Theme: 'Tema' }.Accent}: ${accentText}`); }

      const dSpeed = document.getElementById('speed-toggle-btn');
      if (dSpeed) { dSpeed.innerText = speedText; dSpeed.setAttribute('aria-label', `${{ Accent: 'Telaffuz aksanı', Speed: 'Okuma hızı', Sound: 'Ses efektleri', Theme: 'Tema' }.Speed}: ${speedText}`); }

      const dSound = document.getElementById('sound-toggle-btn');
      if (dSound) { dSound.innerText = soundText; dSound.setAttribute('aria-label', `${{ Accent: 'Telaffuz aksanı', Speed: 'Okuma hızı', Sound: 'Ses efektleri', Theme: 'Tema' }.Sound}: ${soundText}`); }

      const dTheme = document.getElementById('theme-toggle-btn');
      if (dTheme) { dTheme.innerText = themeText; dTheme.setAttribute('aria-label', `${{ Accent: 'Telaffuz aksanı', Speed: 'Okuma hızı', Sound: 'Ses efektleri', Theme: 'Tema' }.Theme}: ${themeText}`); }
    }

    function toggleAccentSetting() {
      STATE.settings.accent = STATE.settings.accent === 'en-GB' ? 'en-US' : 'en-GB';
      localStorage.setItem('mk_accent', STATE.settings.accent);
      syncAllSettingsButtons();
    }

    function toggleSpeedSetting() {
      STATE.settings.speed = STATE.settings.speed === 1.0 ? 0.8 : (STATE.settings.speed === 0.8 ? 1.2 : 1.0);
      localStorage.setItem('mk_speed', STATE.settings.speed.toString());
      syncAllSettingsButtons();
    }

    function toggleSoundSetting() {
      STATE.settings.soundEffects = !STATE.settings.soundEffects;
      localStorage.setItem('mk_sound', STATE.settings.soundEffects.toString());
      syncAllSettingsButtons();
    }

    function toggleThemeSetting() {
      STATE.settings.theme = STATE.settings.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', STATE.settings.theme);
      localStorage.setItem('mk_theme', STATE.settings.theme);
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', STATE.settings.theme === 'dark' ? '#10182c' : '#f1eee7');
      }
      syncAllSettingsButtons();
    }

    document.getElementById('accent-toggle-btn')?.addEventListener('click', toggleAccentSetting);
    document.getElementById('speed-toggle-btn')?.addEventListener('click', toggleSpeedSetting);
    document.getElementById('sound-toggle-btn')?.addEventListener('click', toggleSoundSetting);
    document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleThemeSetting);

    syncAllSettingsButtons();

    switchView(initialView, !window.location.hash);

    Buddy.init();

    window.addEventListener('hashchange', () => {
      const resolved = resolveView(window.location.hash);
      if (resolved && resolved !== STATE.currentView) {
        switchView(resolved, false);
      } else if (!window.location.hash.replace('#', '').trim() && STATE.currentView !== 'home') {
        switchView('home', false);
      }
    });

    // Service Worker kaydı ve güncelleme bildirimi
    let _swWaitingWorker = null;
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./service-worker.js').then(reg => {
        // Yeni SW yüklendiyse kullanıcıya bildir
        reg.onupdatefound = () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.onstatechange = () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              _swWaitingWorker = nw;
              const banner = document.getElementById('sw-update-banner');
              if (banner) banner.hidden = false;
            }
          };
        };
      }).catch(err => {
        console.log('SW registration note:', err);
      });

      // Sayfa, yeni SW'ın kontrolü almasından sonra yenilenir
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }

    function applySwUpdate() {
      if (_swWaitingWorker) {
        _swWaitingWorker.postMessage({ type: 'SKIP_WAITING' });
      } else {
        window.location.reload();
      }
    }
    window.APP.applySwUpdate = applySwUpdate;
  }

  // ==========================================================================
  // SORU BANKASI (sorubankasi.js motoru + sorubankasi-data.js; kalıcı anahtarlar sb_*)
  // ==========================================================================
  const SB_THEME_NAMES = { 1: 'Okul Hayatı', 2: 'Sınıf Hayatı', 3: 'Kişisel Hayat', 4: 'Aile Hayatı', 5: 'Mahalle ve Şehir Hayatı', 6: 'Dünyada Hayat', 7: 'Doğada Hayat', 8: 'Evren ve Gelecek' };
  // Her banka kendi sorularını, tema adlarını ve ilerleme kaydını tutar. 2, 3 ve 4. sınıfın bankası ayrıdır; öteki sınıflar ortak bankayı görür.
  const SB_BANKS = {
    main: { id: 'main', grade: 5, suffix: '', names: SB_THEME_NAMES, sets: ['SORUBANKASI_DATA', 'SORUBANKASI_DATA_GRAMMAR'], intro: 'Sınav tarzı sorular. Yanlış şıkta durmaz, doğruyu bulana kadar denersin.' },
    g2: { id: 'g2', grade: 2, suffix: '_2', small: true, names: { 1: 'Okul Yaşamı', 2: 'Sınıf Yaşamı', 3: 'Kişisel Yaşam', 4: 'Aile Yaşamı', 5: 'Evimiz', 6: 'Yiyecekler' }, sets: ['SORUBANKASI_DATA_2'], intro: 'Resimli, kısa sorular. Yanlış şıkta durmaz, doğruyu bulana kadar denersin.' },
    g3: { id: 'g3', grade: 3, suffix: '_3', small: true, names: { 1: 'Okul Yaşamı', 2: 'Sınıf Yaşamı', 3: 'Kişisel Yaşam', 4: 'Aile Yaşamı', 5: 'Çiftlik Yaşamı', 6: 'Yemek ve Restoran' }, sets: ['SORUBANKASI_DATA_3'], intro: 'Resimli, kısa sorular. Yanlış şıkta durmaz, doğruyu bulana kadar denersin.' },
    g4: { id: 'g4', grade: 4, suffix: '_4', small: true, names: { 1: 'Sınıf Kuralları', 2: 'Ülkeler ve Milliyetler', 3: 'Çizgi Film Karakterleri', 4: 'Boş Zaman', 5: 'Günüm', 6: 'Bilimle Eğlence', 7: 'Meslekler', 8: 'Giysilerim', 9: 'Arkadaşlarım', 10: 'Yiyecek ve İçecekler' }, sets: ['SORUBANKASI_DATA_4'], intro: 'Resimli, kısa sorular. Yanlış şıkta durmaz, doğruyu bulana kadar denersin.' }
  };
  const sbBank = () => SB_BANKS['g' + getActiveGrade()] || SB_BANKS.main;
  const _sbEngines = {};
  // Tek dosya sürümü görsel dosyası taşımaz (build.py bayrağı): dosyadan resim isteyen sorular elenir.
  function sbEngine() {
    const bank = sbBank();
    if (!_sbEngines[bank.id]) {
      const data = bank.sets.flatMap(k => (window[k] && window[k].questions) || []);
      const usable = window.SORUBANKASI_NO_IMAGES
        ? data.filter(q => !q.stemImage && q.options.every(o => !o.image)) : data;
      _sbEngines[bank.id] = SORUBANKASI.createEngine({
        questions: usable,
        store: { get: k => lsGet(k + bank.suffix, null), set: (k, v) => lsSet(k + bank.suffix, v) }
      });
    }
    return _sbEngines[bank.id];
  }
  const sbThemeName = (t) => t == null ? 'Karışık' : (sbBank().names[t] || (t + '. Tema'));
  const sbLabel = (s) => s.topic || sbThemeName(s.theme);
  const sbSec = (ms) => (Math.round(ms / 100) / 10).toLocaleString('tr-TR') + ' sn';
  // Oturum içi arayüz durumu (kalıcı değil): ilerleme motorda, ayarlar sb_settings'te.
  const _sb = { bank: 'main', screen: 'start', theme: null, topic: null, type: '', level: 0, count: 10, custom: '', badCount: false, wrong: [], qStart: 0, sum: null, solved: null, focus: null, warn: '', timer: null, keysBound: false };

  // Sınıf değişince ekran o sınıfın bankasıyla baştan açılır; yarım oturum kendi bankasında bekler.
  function sbSyncBank() {
    const bank = sbBank();
    if (_sb.bank === bank.id) return;
    Object.assign(_sb, { bank: bank.id, screen: 'start', theme: null, topic: null, type: '', level: 0, wrong: [], solved: null, sum: null, focus: null, warn: '' });
    if (bank.small) _sb.theme = sbWeekTheme(); // sınıfta işlenen tema seçili gelir
  }
  const sbWeekTheme = () => sbBank().small ? getMEBCalendarInfo().themeNum : null;

  function sbSettings() {
    const s = lsJSON('sb_settings', {});
    return { student: s.student || '', teacher: s.teacher || '', name: s.name || '' };
  }
  function sbSaveSetting(key, value) {
    const s = lsJSON('sb_settings', {}); s[key] = typeof value === 'boolean' ? value : String(value).trim();
    lsSet('sb_settings', JSON.stringify(s));
  }

  function sbBindKeys() {
    if (_sb.keysBound) return;
    _sb.keysBound = true;
    document.addEventListener('keydown', (e) => {
      if (STATE.currentView !== 'sorubankasi' || _sb.bank !== sbBank().id || _sb.screen !== 'q' || isAnyModalOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      const idx = 'abcd'.indexOf(k) >= 0 ? 'abcd'.indexOf(k) : ('1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : -1);
      if (idx < 0) return;
      const btn = document.querySelector(`#view-sorubankasi .sb-option[data-pick="${idx}"]:not(:disabled)`);
      if (btn) { e.preventDefault(); btn.click(); }
    });
  }

  function renderSoruBankasiView() {
    const container = document.getElementById('view-sorubankasi');
    if (!container) return;
    clearInterval(_sb.timer);
    if (STATE.activeModule !== 'maarif' || typeof SORUBANKASI === 'undefined') {
      container.innerHTML = `<div class="gv-empty"><div class="gv-empty-icon">${renderIcon('bookOpen', 32)}</div><h3>Soru Bankası hazırlanıyor</h3><p>Bu bölüm şimdilik MEB Müfredatı modülünde açılır.</p></div>`;
      return;
    }
    sbBindKeys();
    sbSyncBank();
    const engine = sbEngine();
    if (_sb.screen === 'q' && !engine.current()) _sb.screen = 'start';
    if (_sb.screen === 'q') container.innerHTML = sbQuestionHtml(engine);
    else if (_sb.screen === 'sum' && _sb.sum) container.innerHTML = sbSummaryHtml();
    else { _sb.screen = 'start'; container.innerHTML = sbStartHtml(engine); }
    syncFocusMode();
    const f = _sb.focus; _sb.focus = null;
    const target = f && container.querySelector(f);
    if (target) target.focus({ preventScroll: f === '#sb-note' }); // soru görünürde kalsın: not “bir daha oku” diyor
    const clock = container.querySelector('#sb-clock');
    if (clock) {
      const tick = () => { if (!clock.isConnected) return clearInterval(_sb.timer); clock.textContent = sbSec(Date.now() - _sb.qStart); };
      tick(); _sb.timer = setInterval(tick, 500);
    }
  }

  function sbStartHtml(engine) {
    const themes = engine.themes();
    const total = themes.reduce((a, t) => a + t.count, 0), seen = themes.reduce((a, t) => a + t.seen, 0);
    const bank = sbBank(), small = bank.small, week = sbWeekTheme();
    const hist = lsJSON('sb_sessions' + bank.suffix, []).slice(-10).reverse();
    const resumable = engine.resume();
    const topics = engine.topics();
    if (_sb.topic != null && !topics.some(t => t.id === _sb.topic)) _sb.topic = null;
    const cur = topics.find(t => t.id === _sb.topic), tab = !cur ? 'theme' : cur.group === 'unit' ? 'unit' : 'grammar';
    const matching = engine.count(_sb), types = (window[bank.sets[0]] && window[bank.sets[0]].types) || {};
    const filter = (key, label, options) => `<div class="field"><label for="sb-${key}">${label}</label><select class="select" id="sb-${key}" onchange="window.APP.sbSetFilter('${key}', this.value)">${options.map(([v, t]) => `<option value="${v}"${String(_sb[key]) === String(v) ? ' selected' : ''}>${escapeHtml(t)}</option>`).join('')}</select></div>`;
    const chip = n => `<button type="button" data-count="${n}" aria-pressed="${!_sb.custom && _sb.count === n}" onclick="window.APP.sbSetCount(${n})">${n} soru</button>`;
    const tabBtn = ([id, label]) => `<button type="button" id="sb-tab-${id}" aria-pressed="${tab === id}" onclick="window.APP.sbSetTab('${id}')">${label}</button>`;
    const pick = (sel, onclick, title, cnt, sn, now) => `
      <button type="button" class="pick sb-theme${sel ? ' is-selected' : ''}" aria-pressed="${sel}" onclick="${onclick}"><strong>${escapeHtml(title)}</strong><small>${now ? 'Bu hafta, ' : ''}${cnt} soru, ${sn} görüldü</small>${sel ? renderIcon('check', 18) : ''}</button>`;
    const topicPicks = (hid, title, keep) => topics.some(keep) ? `<section>
          <h3 id="${hid}">${title}</h3>
          <div class="picks" role="group" aria-labelledby="${hid}">${topics.map((t, i) => keep(t) ? pick(_sb.topic === t.id, `window.APP.sbSetTopic(${i})`, t.id, t.count, t.seen) : '').join('')}</div>
        </section>` : '';
    const headings = [...new Set(topics.map(t => t.group))].filter(g => g !== 'unit');
    const theme = (id, title, cnt, sn) => pick(_sb.topic == null && _sb.theme === id, `window.APP.sbSetTheme(${id === null ? 'null' : id})`, title, cnt, sn, id !== null && id === week);
    return `
      <section class="panel sb-start">
        <header class="split">
          <div><h2>Hangi konudan çözelim?</h2><p>${bank.intro}</p></div>
          <div class="split-side"><p class="figure"><b>${seen}</b> / ${total} soru görüldü</p><progress max="${total || 1}" value="${seen}" aria-label="Görülen sorular"></progress></div>
        </header>
        ${resumable ? `<div class="band is-inset"><div><h3>Yarım kalan oturumun var</h3><p>${resumable.total} soruluk oturum seni bekliyor.</p></div><footer><button type="button" class="btn btn-ink btn-sm" onclick="window.APP.sbResume()">Devam et</button></footer></div>` : ''}
        ${topics.length ? `<div class="segmented sb-tabs" role="group" aria-label="Soru kaynağı">${[['theme', 'Temalar'], ['unit', 'Üniteler'], ['grammar', 'Dilbilgisi']].map(tabBtn).join('')}</div>` : ''}
        ${tab === 'theme' ? `<section>
          <h3 id="sb-theme-h">Tema seç</h3>
          <div class="picks" role="group" aria-labelledby="sb-theme-h">${theme(null, 'Karışık', total, seen)}${themes.map(t => theme(t.id, sbThemeName(t.id), t.count, t.seen)).join('')}</div>
        </section>` : tab === 'unit' ? topicPicks('sb-unit-h', 'Ünite seç', t => t.group === 'unit')
          : headings.map((g, i) => topicPicks('sb-topic-h' + i, g, t => t.group === g)).join('')}
        ${_sb.topic == null ? `<section class="fields" aria-label="Soru seçenekleri">
          ${filter('type', 'Soru türü', [['', 'Karışık'], ...Object.entries(types).filter(([k]) => !small || engine.count({ theme: _sb.theme, type: k }))])}
          ${small ? '' : filter('level', 'Zorluk', [[0, 'Karışık'], [1, 'Kolay'], [2, 'Orta'], [3, 'Zor']])}
        </section>` : ''}
        <form class="sb-go" novalidate onsubmit="event.preventDefault(); window.APP.sbStart()">
          <div><h3 id="sb-count-h">Kaç soru?</h3><div class="sb-count">
            <div class="segmented" role="group" aria-labelledby="sb-count-h">${[5, 10, 20].map(chip).join('')}</div>
            <label for="sb-custom">ya da sayı yaz</label>
            <input class="input${_sb.badCount ? ' is-invalid' : ''}" id="sb-custom" type="text" inputmode="numeric" maxlength="6" autocomplete="off" enterkeyhint="go" value="${escapeHtml(_sb.custom)}" aria-describedby="sb-fit" aria-invalid="${_sb.badCount}" oninput="window.APP.sbTypeCount(this.value)" onchange="window.APP.sbCheckCount()">
          </div><p id="sb-fit" role="status"${_sb.badCount ? ' class="is-error"' : ''}>${sbFitText(matching)}</p></div>
          <div class="sb-actions">
            <button type="button" class="btn btn-soft btn-lg" onclick="window.APP.sbPrint()" ${matching ? '' : 'disabled'}>${renderIcon('printer', 18)} PDF ya da yazdır</button>
            <button type="submit" class="btn btn-primary btn-lg" ${matching ? '' : 'disabled'}>${renderIcon('play', 18)} Başla</button>
          </div>
        </form>
      </section>
      ${hist.length ? `<section class="panel"><h3>Son oturumlar</h3><ul class="sb-history">${hist.map(h => `<li><span>${new Date(h.at).toLocaleDateString('tr-TR')}</span><span>${escapeHtml(sbLabel(h.summary))}</span><strong>${h.summary.correctFirstTry}/${h.summary.total}</strong></li>`).join('')}</ul></section>` : ''}`;
  }

  /** Tek satır gelen kökü okunur parçalara ayırır: konuşmacı satırları, maddeler ve en sonda soru cümlesi. */
  function sbStemHtml(stem) {
    const cut = stem.match(/^(.*[^:,]) ((?:According to|Which|What|Whose|Who|Where|When|Why|How)\b[^.?!]*\?)$/)
      || stem.match(/^(.*•.*[^:,]) ([A-Z][a-z][^.?!•]*----\s*\.?)$/);
    const text = t => escapeHtml(t.replace(/ (?=[A-Z][a-z]+ ?: )/g, '\n'));
    const h2 = t => `<h2 class="q-text">${text(t)}</h2>`;
    if (!cut && !stem.includes('•')) return h2(stem);
    const [head, ...items] = (cut ? cut[1] : stem).split(/\s*•\s*/);
    return `<div class="q-passage">${head ? `<p>${text(head)}</p>` : ''}${items.length ? `<ul>${items.map(t => `<li>${text(t)}</li>`).join('')}</ul>` : ''}</div>${cut ? h2(cut[2]) : ''}`;
  }

  const sbVisual = v => `<div class="sbv" lang="en">${SORUBANKASI.visualHtml(v, renderIcon)}</div>`;
  /** Şık içeriği: resimli şıkta resim, yanında İngilizcesi ya da yalnız ekran okuyucuya Türkçesi. */
  const sbOptionHtml = o => !o.art ? `<span class="opt-text">${SORUBANKASI.txt(o.text || '')}</span>`
    : `<span class="art-tile">${SORUBANKASI.artHtml(o.art)}</span><span class="${o.named ? 'opt-text' : 'sr-only'}"${o.named ? ' lang="en"' : ''}>${escapeHtml(o.text)}</span>`;
  const sbPromptHtml = q => q.lang === 'tr' ? `${q.visual ? `<div class="sbv">${SORUBANKASI.visualHtml(q.visual, renderIcon)}</div>` : ''}<h2 class="q-text">${SORUBANKASI.stemHtml(q.stem)}</h2>` : q.visual ? `${sbVisual(q.visual)}<h2 class="q-text" lang="en">${SORUBANKASI.stemHtml(q.stem)}</h2>` : sbStemHtml(q.stem);

  /** A4 sınav kâğıdı ve ayrı sayfada cevap anahtarı. PDF, tarayıcının yazdırma penceresinden kaydedilir. */
  function sbPaperHtml(qs) {
    const head = (title, extra = '') => `<header class="ws-header"><span class="ws-logo-text">LEARNISH</span><div class="ws-title-wrap"><h1 class="ws-main-title">${title}</h1><p class="ws-sub-title">${sbBank().grade}. Sınıf İngilizce, ${escapeHtml(sbLabel(_sb))}, ${qs.length} soru</p></div></header>${extra}`;
    return `<div class="sb-paper">
      ${head('Soru Bankası Testi', '<p class="sb-who"><span>Ad Soyad:</span><span>Sınıf:</span><span>No:</span><span>Puan:</span></p>')}
      <ol class="sb-sheet">${qs.map((q, i) => `<li><b class="sb-no">${i + 1}.</b>${sbPromptHtml(q)}<ol class="sb-choices${q.options[0].art ? ' is-art' : q.options.every(o => o.text.length <= 16) ? ' is-short' : ''}"${q.lang === 'tr' ? '' : ' lang="en"'}>${q.options.map((o, k) => `<li><b>${'ABCD'[k]})</b> ${o.art ? sbOptionHtml(o) : SORUBANKASI.txt(o.text)}</li>`).join('')}</ol></li>`).join('')}</ol>
      <section class="sb-key">${head('Cevap Anahtarı')}<ol>${qs.map((q, i) => `<li><span>${i + 1}</span><b>${'ABCD'[q.answer]}</b></li>`).join('')}</ol></section>
    </div>`;
  }
  function sbPrint() {
    const box = document.getElementById('learnish-printable-sheet'), count = sbNeedCount(), qs = count ? sbEngine().sheet({ ..._sb, count }) : [];
    if (!box || !qs.length) return;
    box.innerHTML = sbPaperHtml(qs);
    const name = document.title;
    document.title = `Learnish - Soru Bankası - ${sbLabel(_sb)}`; // PDF dosya adı
    window.print();
    document.title = name;
  }

  function sbQuestionHtml(engine) {
    const v = engine.current();
    const solved = _sb.solved != null, last = v.position === v.total;
    const opts = v.options.map((o, i) => {
      const L = 'ABCD'[i], isWrong = _sb.wrong.includes(o.pick), isRight = _sb.solved === o.pick;
      const cls = isRight ? ' is-right' : isWrong ? ' is-wrong' : solved ? ' is-dim' : '';
      const body = o.image ? `<img class="sb-opt-img" src="${escapeHtml(o.image)}" alt="Seçenek ${L}">` : sbOptionHtml(o);
      return `<button type="button" class="opt sb-option${cls}" data-pick="${i}" ${isWrong || solved ? 'disabled' : ''} ${o.image || isWrong || isRight ? `aria-label="${L} şıkkı${o.text ? `: ${escapeHtml(o.text)}` : ''}${isWrong ? ', yanlış' : isRight ? ', doğru' : ''}"` : ''} onclick="window.APP.sbAnswer(${i})"><span class="opt-key">${L}</span>${body}<span class="opt-mark" aria-hidden="true">${isRight ? renderIcon('check', 18) : isWrong ? renderIcon('cross', 18) : ''}</span></button>`;
    }).join('');
    const lastWrong = v.options.findIndex(o => o.pick === _sb.wrong[_sb.wrong.length - 1]);
    const missed = lastWrong < 0 ? 'Bu değil' : v.options[lastWrong].text ? `“${escapeHtml(v.options[lastWrong].text)}” değil` : `${'ABCD'[lastWrong]} şıkkı değil`;
    const note = solved
      ? `<section class="explain is-right" role="status"><h3>Doğru!</h3><p>${_sb.wrong.length ? `${_sb.wrong.length + 1}. denemede buldun.` : 'İlk denemede buldun.'}</p>${v.explain ? `<p>${escapeHtml(v.explain)}</p>` : ''}<footer><button type="button" class="btn btn-ink" id="sb-next" onclick="window.APP.sbNext()">${last ? 'Bitir' : 'Sonraki'} ${renderIcon('arrowRight', 18)}</button></footer></section>`
      : _sb.wrong.length ? `<section class="explain" id="sb-note" role="status" tabindex="-1"><h3>${missed}</h3><p>Soruyu bir kez daha oku, sonra kalan şıklardan birini seç.</p></section>` : '';
    return `
      <section class="stage sb-question">
        <header class="stage-bar">
          <strong class="stage-title" id="sb-pos" tabindex="-1">Soru ${v.position}/${v.total}</strong>
          <progress max="${v.total}" value="${v.position - 1}" aria-label="Oturum ilerlemesi"></progress>
          <span class="badge" id="sb-clock" aria-label="Geçen süre"></span>
          <button type="button" class="btn btn-ghost btn-sm" onclick="window.APP.sbFinish()">Bitir</button>
        </header>
        <article class="panel q-card">
          <div class="q-prompt">${v.stemImage ? `<img class="sb-stem-img" src="${escapeHtml(v.stemImage)}" alt="${escapeHtml(v.stem)}">` : sbPromptHtml(v)}</div>
          <div class="opts${v.options.some(o => o.image) ? ' is-images' : v.options[0].art ? ' is-art' : ''}">${opts}</div>
          ${note}
        </article>
        <p class="key-hints" aria-hidden="true"><span>${v.options.map((_, i) => `<kbd>${'ABCD'[i]}</kbd>`).join('')} şık seç</span></p>
      </section>`;
  }

  function sbSummaryHtml() {
    const s = _sb.sum, set = sbSettings();
    const field = (id, label, type, val, ac) => `<div class="field"><label for="${id}">${label}</label><input class="input" id="${id}" type="${type}" value="${escapeHtml(val)}" autocomplete="${ac}" onchange="window.APP.sbSetting('${id.slice(3)}', this.value)"></div>`;
    return `
      <section class="stage sb-summary">
        <article class="panel result">
          ${s.total ? `<p class="result-score"><b>${s.correctFirstTry}</b><span>/ ${s.total} ilk denemede doğru</span></p>
          <div class="steps" role="img" aria-label="${s.correctFirstTry} doğru, ${s.total - s.correctFirstTry} yanlış">${s.items.map(it => `<i class="${it.correct && it.attempts === 1 ? 'is-on' : 'is-off'}"></i>`).join('')}</div>` : ''}
          <h2 id="sb-sum-h" tabindex="-1">Oturum bitti</h2>
          <p>${s.total ? `Soru başına ortalama ${sbSec(s.avgMs)}. Sonuç bu cihaza kaydedildi.` : 'Henüz soru çözülmedi.'}</p>
          <footer class="desk-actions"><button type="button" class="btn btn-primary" onclick="window.APP.sbNew()">Yeni oturum</button></footer>
        </article>
        ${s.total ? `
        <details class="panel fold"><summary><h3>Soru soru sonuç</h3>${renderIcon('chevronDown', 20)}</summary>
          <ul class="sb-rows">${s.items.map((it, i) => `<li class="${it.correct ? 'ok' : 'no'}">${renderIcon(it.correct ? 'check' : 'cross', 16)}<span>${i + 1}. soru, ${escapeHtml(s.topic || sbThemeName(it.theme))}</span><span>${it.correct ? `${it.attempts}. denemede doğru` : 'çözülemedi'}, ${sbSec(it.ms)}</span></li>`).join('')}</ul>
        </details>
        <details class="panel fold"><summary><h3>Raporu gönder</h3>${renderIcon('chevronDown', 20)}</summary>
          <div class="fields">${field('sb-name', 'Öğrenci adı', 'text', set.name, 'name')}${field('sb-student', 'Öğrenci e-postası', 'email', set.student, 'email')}${field('sb-teacher', 'Öğretmen e-postası', 'email', set.teacher, 'off')}</div>
          <p class="sb-warn" id="sb-warn" role="alert">${escapeHtml(_sb.warn)}</p>
          <footer class="desk-actions"><button type="button" class="btn btn-ink" onclick="window.APP.sbSendMail()">E-posta hazırla</button><button type="button" class="btn btn-soft" onclick="window.APP.sbCsv()">${renderIcon('download', 18)} CSV indir</button></footer>
        </details>` : ''}
      </section>`;
  }

  function sbSetCount(n) { _sb.count = n; _sb.custom = ''; _sb.badCount = false; renderSoruBankasiView(); }
  // shortcut: tek testte en çok 100 soru; daha uzun kâğıt gerekirse yazdırma süresi ölçülüp artırılabilir.
  const SB_MAX_COUNT = 100;
  /** Geçerli soru sayısı; elle yazılan değer geçersizse null. Kutu boşsa seçili düğme geçerlidir. */
  function sbCount() {
    if (!_sb.custom) return _sb.count;
    const n = /^\d+$/.test(_sb.custom) ? Number(_sb.custom) : 0;
    return n >= 1 && n <= SB_MAX_COUNT ? n : null;
  }
  function sbFitText(matching) {
    if (_sb.badCount) return `1 ile ${SB_MAX_COUNT} arasında bir sayı yaz.`;
    if (!matching) return 'Bu seçime uyan soru yok. Soru türünü veya zorluğu değiştir.';
    return matching < sbCount() ? `Bu seçimde ${matching} farklı soru var. Hepsi gelecek.` : '';
  }
  // Yazarken ekran yeniden kurulmaz: odak kaybolmaz, “Başla”ya ilk dokunuş boşa gitmez.
  function sbSyncCount() {
    const input = document.getElementById('sb-custom'), note = document.getElementById('sb-fit');
    if (!input || !note) return;
    input.classList.toggle('is-invalid', _sb.badCount);
    input.setAttribute('aria-invalid', String(_sb.badCount));
    note.classList.toggle('is-error', _sb.badCount);
    note.textContent = sbFitText(sbEngine().count(_sb));
    document.querySelectorAll('#view-sorubankasi [data-count]').forEach(b => b.setAttribute('aria-pressed', String(!_sb.custom && Number(b.dataset.count) === _sb.count)));
  }
  // Hata yazarken değil, kutudan çıkınca ya da başlatınca gösterilir; düzelince hemen silinir.
  function sbTypeCount(value) { _sb.custom = value.trim(); if (sbCount()) _sb.badCount = false; sbSyncCount(); }
  function sbCheckCount() { _sb.badCount = !sbCount(); sbSyncCount(); }
  function sbNeedCount() {
    sbCheckCount();
    if (_sb.badCount) { const input = document.getElementById('sb-custom'); if (input) input.focus(); }
    return sbCount();
  }
  function sbSetTab(tab) {
    const first = sbEngine().topics().find(t => tab !== 'theme' && (t.group === 'unit') === (tab === 'unit'));
    _sb.topic = first ? first.id : null; _sb.theme = null; _sb.focus = '#sb-tab-' + tab;
    renderSoruBankasiView();
  }
  function sbSetFilter(key, value) { _sb[key] = key === 'level' ? Number(value) : value; _sb.focus = '#sb-' + key; renderSoruBankasiView(); }
  function sbSetTheme(t) {
    _sb.theme = t; _sb.topic = null;
    if (sbBank().small && !sbEngine().count(_sb)) _sb.type = ''; // seçili tür bu temada yoksa Karışık'a döner
    renderSoruBankasiView();
  }
  function sbSetTopic(i) { const t = sbEngine().topics()[i]; if (t) { _sb.topic = t.id; _sb.theme = null; } renderSoruBankasiView(); }
  function sbBegin() {
    // Devam edilen soruda daha önce denenen şıklar (ve çözüldüyse doğrusu) motordan alınır.
    const c = sbEngine().current(), p = c ? c.picks : [];
    _sb.wrong = c && c.done ? p.slice(0, -1) : p.slice(); _sb.solved = c && c.done ? p[p.length - 1] : null;
    _sb.screen = 'q'; _sb.qStart = Date.now(); _sb.focus = '#sb-pos'; _sb.warn = '';
    renderSoruBankasiView();
  }
  function sbStart() {
    const engine = sbEngine();
    const count = sbNeedCount();
    if (!count || !engine.start({ ..._sb, count }).total) return;
    sbBegin();
  }
  function sbResume() {
    const engine = sbEngine();
    if (!engine.resume()) return renderSoruBankasiView();
    if (!engine.current()) return sbFinish();
    sbBegin();
  }
  function sbAnswer(i) {
    const engine = sbEngine();
    const r = engine.answer(i);
    if (r.correct) { _sb.solved = i; _sb.focus = '#sb-next'; }
    else { _sb.wrong.push(i); _sb.focus = '#sb-note'; }
    renderSoruBankasiView();
  }
  function sbNext() {
    const engine = sbEngine();
    if (engine.next()) { _sb.wrong = []; _sb.solved = null; _sb.qStart = Date.now(); _sb.focus = '#sb-pos'; renderSoruBankasiView(); }
    else sbFinish();
  }
  function sbFinish() {
    const sum = sbEngine().finish();
    _sb.sum = sum; _sb.screen = 'sum'; _sb.warn = ''; _sb.focus = '#sb-sum-h';
    if (sum) sum.date = new Date().toLocaleDateString('tr-TR');
    renderSoruBankasiView();
  }
  function sbNew() { _sb.screen = 'start'; _sb.sum = null; renderSoruBankasiView(); }
  function sbSetting(key, value) { sbSaveSetting(key, value); }

  function sbReport() {
    const set = sbSettings();
    const s = Object.assign({}, _sb.sum, { theme: _sb.sum.theme == null ? null : sbThemeName(_sb.sum.theme), items: _sb.sum.items.map(it => it.theme == null ? it : { ...it, theme: sbThemeName(it.theme) }) });
    return { set, r: SORUBANKASI.buildReport(s, { studentName: set.name }) };
  }
  // Geçerliyse mailto adresini döndürür; değilse uyarıyı yazar ve null döner. (Test için de kullanılır.)
  function sbMailUrl() {
    const set = sbSettings();
    const to = [set.student, set.teacher].filter(Boolean);
    const bad = to.some(a => !SORUBANKASI.isValidEmail(a));
    const warn = document.getElementById('sb-warn');
    const msg = !to.length ? 'Lütfen en az bir e-posta adresi yaz.' : bad ? 'E-posta adresini kontrol et (örnek: ad@site.com).' : '';
    _sb.warn = msg; if (warn) warn.textContent = msg;
    if (msg) return null;
    const { r } = sbReport();
    const m = SORUBANKASI.buildMailto({ to, subject: r.subject, body: r.body });
    if (m.truncated) { _sb.warn = 'Rapor uzun olduğu için kısaltıldı; tamamı için "CSV indir"i kullan.'; if (warn) warn.textContent = _sb.warn; }
    return m.url;
  }
  function sbSendMail() { const url = sbMailUrl(); if (url) window.location.href = url; }
  function sbCsv() {
    const { r } = sbReport();
    const blob = new Blob(['﻿' + r.csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'sorubankasi-raporu.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ==========================================================================
  // GRAMER (Task 6: Ana Sayfa kutucuğu, liste/ders/pratik ekranları)
  // ==========================================================================
  let _grammarEngine = null;
  function grammarEngine() {
    if (!_grammarEngine) {
      _grammarEngine = GRAMMAR.createEngine({
        points: GRAMMAR_POINTS,
        items: GRAMMAR_ITEMS,
        store: {
          get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
          set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
        },
        today: function () { return getTodayDateString(); }
      });
    }
    return _grammarEngine;
  }

  // Pratik ekranındaki son cevabın görsel geri bildirimi ve bu oturumun pekişme sonucu/skoru — kalıcı değil, STATE.grammarView'ın
  // resmi arayüzünü (brief'teki {grade, pointId, practiceItems, practiceIdx}) kirletmemek için
  // ayrı modül değişkenlerinde tutulur.
  let _grammarFeedback = null; // { optionIdx, correct } | null
  let _grammarSessionOutcome = null; // 'justMastered' | 'alreadyMastered' | 'notMastered' | null
  let _grammarSessionCorrect = 0; // bu pratik oturumundaki doğru cevap sayısı

  const GRAMMAR_EMPTY_HTML = `
    <div class="gv-empty">
      <div class="gv-empty-icon">${renderIcon('bookOpen', 32)}</div>
      <h3>Gramer içerikleri hazırlanıyor</h3>
      <p>Bu modül için gramer yapıları henüz eklenmedi. Gramer içeriği yakında burada olacak.</p>
    </div>`;

  // Oturum içi sınıf seçimini belirler: STATE.grammarView.grade geçerliyse onu, ilk kullanımda
  // global seçili sınıf içerik listesindeyse ondan, yoksa listenin ilk elemanını kullanır.
  function grammarCurrentGrade() {
    const grades = grammarEngine().availableGrades();
    if (!grades.length) return null;
    if (STATE.grammarView.grade != null && grades.includes(STATE.grammarView.grade)) {
      return STATE.grammarView.grade;
    }
    const initial = grades.includes(STATE.selectedGrade) ? STATE.selectedGrade : grades[0];
    STATE.grammarView.grade = initial;
    return initial;
  }

  function renderGrammarView() {
    const container = document.getElementById('view-grammar');
    if (!container) return;
    syncFocusMode();

    const engine = grammarEngine();
    const grades = engine.availableGrades();

    // Boş durum: maarif dışı bir modül (yds/oxford/all) ya da hiçbir sınıfta içerik yoksa.
    // Üçü de aynı metni paylaşır — ayrı ayrı "boş durum" metinleri yazılmaz.
    if (STATE.activeModule !== 'maarif' || grades.length === 0) {
      container.innerHTML = GRAMMAR_EMPTY_HTML;
      return;
    }

    if (STATE.grammarView.pointId != null) {
      const point = engine.getPoint(STATE.grammarView.pointId);
      if (point) {
        container.innerHTML = renderGrammarLessonHtml(point);
        return;
      }
      // Nokta artık veri setinde yok — listeye dön
      STATE.grammarView.pointId = null;
    }

    const grade = grammarCurrentGrade();
    const units = grade != null ? engine.listUnits(grade) : [];
    if (!units.length) {
      container.innerHTML = GRAMMAR_EMPTY_HTML;
      return;
    }
    container.innerHTML = renderGrammarListHtml(engine, units, grades, grade);
  }

  // Bir yapının ilerleme kaydını karttaki halka/etiket durumuna çevirir. `mastered` tek yönlüdür:
  // pekişmiş bir yapı sonradan yanlış cevaplanıp seri sıfırlansa da halka tam dolu kalır.
  function grammarPointStatus(progress) {
    if (progress.mastered) return { kind: 'mastered', filled: 3, label: 'Pekişti' };
    if (!progress.attempts) return { kind: 'new', filled: 0, label: 'Yeni' };
    const filled = Math.min(progress.consecutiveCorrect || 0, 3);
    return { kind: 'partial', filled, label: `${filled}/3` };
  }

  // 40×40 viewBox'ta 3 yay: her biri 120°'lik dilimin ortasında 112°, aralarında 8° boşluk.
  const GRAMMAR_RING_PATHS = [0, 1, 2].map(i => {
    const pt = deg => {
      const r = deg * Math.PI / 180;
      return `${(20 + 16 * Math.sin(r)).toFixed(2)} ${(20 - 16 * Math.cos(r)).toFixed(2)}`;
    };
    return `M ${pt(i * 120 + 4)} A 16 16 0 0 1 ${pt(i * 120 + 116)}`;
  });

  function renderGrammarRing(status, size) {
    const segs = GRAMMAR_RING_PATHS.map((d, i) =>
      `<path class="gv-ring-seg${i < status.filled ? ' is-filled' : ''}" d="${d}"/>`
    ).join('');
    const check = status.kind === 'mastered' ? '<polyline class="gv-ring-check" points="14 20.5 18.5 25 26.5 16"/>' : '';
    return `<svg class="gv-ring gv-ring-${status.kind}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 40 40" focusable="false">${segs}${check}</svg>`;
  }

  // "Devam et" hedefi: sırayla ilk yarım kalmış (serisi > 0) yapı, yoksa ilk pekişmemiş yapı.
  function grammarContinueTarget(engine, units) {
    const points = units.reduce((all, u) => all.concat(u.points), []);
    const statusOf = p => grammarPointStatus(engine.getProgress(p.id));
    return points.find(p => { const st = statusOf(p); return st.kind === 'partial' && st.filled > 0; })
      || points.find(p => statusOf(p).kind !== 'mastered')
      || null;
  }

  function renderGrammarListHtml(engine, units, grades, grade) {
    const gradeSwitcherHtml = grades.length > 1
      ? `<div class="gv-grade-switcher" role="group" aria-label="Sınıf">${grades.map(g => `<button type="button" class="gv-grade-btn${g === grade ? ' active' : ''}" aria-pressed="${g === grade}" onclick="window.APP.switchGrammarGrade(${g})">${g}. Sınıf</button>`).join('')}</div>`
      : '';
    const total = units.reduce((n, u) => n + u.points.length, 0);
    const mastered = units.reduce((n, u) => n + u.points.filter(p => engine.getProgress(p.id).mastered).length, 0);
    const target = grammarContinueTarget(engine, units);
    const continueHtml = target
      ? `<button type="button" class="gv-continue-btn btn btn-primary" onclick="window.APP.openGrammarPoint(${target.id})">${renderIcon('play', 16)} Devam et: ${escapeHtml(target.titleTr)}</button>`
      : `<p class="gv-hero-done">${renderIcon('check', 18)} Tümü pekişti</p>`;
    const unitsHtml = units.map(u => `
      <section class="gv-unit">
        <h3 class="gv-unit-title">Ünite ${u.unitNum}: ${escapeHtml(u.unitTitleTr)}</h3>
        <div class="gv-point-grid">
          ${u.points.map(p => {
            const st = grammarPointStatus(engine.getProgress(p.id));
            return `<button type="button" class="gv-point-card" data-point-id="${p.id}" aria-label="${escapeHtml(p.titleTr)}, ${st.label}" onclick="window.APP.openGrammarPoint(${p.id})">${renderGrammarRing(st, 40)}<span class="gv-point-text"><span class="gv-point-title">${escapeHtml(p.titleTr)}</span><span class="gv-status gv-status-${st.kind}">${st.label}</span></span></button>`;
          }).join('')}
        </div>
      </section>`).join('');
    return `
      <div class="gv-list">
        <div class="gv-hero panel">
          <div>
            <h2 class="gv-hero-title">${grade}. sınıf gramer haritası</h2>
            <p class="gv-hero-count"><strong>${mastered}/${total} pekişti</strong> Bir yapıyı üst üste üç kez doğru yapınca halkası dolar.</p>
            <progress max="${total || 1}" value="${mastered}" aria-label="Pekişen yapılar"></progress>
          </div>
          ${continueHtml}
        </div>
        ${gradeSwitcherHtml}
        ${unitsHtml}
      </div>`;
  }

  // Zengin ders bölümleri (formTable / usageTr / pitfallTr) opsiyoneldir: verisi olmayan yapı
  // — 6-12. sınıflar dahil — eski sade ders ekranını alır. Metinler escapeHtml'den geçer.
  function grammarFormTableHtml(ft) {
    if (!ft || !Array.isArray(ft.rows) || !ft.rows.length) return '';
    const headCells = (ft.head || []).map(h => `<th scope="col">${escapeHtml(h)}</th>`).join('');
    const thead = headCells ? `<thead><tr>${headCells}</tr></thead>` : '';
    // Satırın ilk hücresi de başlıktır ("Olumsuz", "he / she / it"): ekran okuyucu hücreyi
    // satır ve sütun başlığının kesişimi olarak okusun diye <th scope="row"> veriyoruz.
    const body = ft.rows.map(row =>
      `<tr>${(row || []).map((cell, i) =>
        i === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`
      ).join('')}</tr>`
    ).join('');
    return `
        <h3 class="gv-section-title">Kalıp</h3>
        <div class="gv-form-wrap"><table class="gv-form-table">${thead}<tbody>${body}</tbody></table></div>`;
  }

  function grammarUsageHtml(usage) {
    if (!Array.isArray(usage) || !usage.length) return '';
    const items = usage.map(u =>
      `<li class="gv-usage-item"><span class="gv-usage-use">${escapeHtml(u.use)}</span><span class="gv-usage-example">${escapeHtml(u.example)}</span></li>`
    ).join('');
    return `
        <h3 class="gv-section-title">Kullanım</h3>
        <ul class="gv-usage-list">${items}</ul>`;
  }

  function grammarPitfallHtml(text) {
    if (!text || !String(text).trim()) return '';
    return `
        <div class="gv-pitfall">
          ${renderIcon('alert', 18, 'gv-pitfall-icon')}
          <div class="gv-pitfall-body"><strong class="gv-pitfall-title">Dikkat</strong> ${escapeHtml(text)}</div>
        </div>`;
  }

  function renderGrammarLessonHtml(point) {
    const gv = STATE.grammarView;
    if (gv.practiceItems && gv.practiceItems.length) return renderGrammarPracticeHtml(point);
    const st = grammarPointStatus(grammarEngine().getProgress(point.id));
    const examples = point.examples || [];
    const examplesBlock = examples.length ? `
        <h3 class="gv-section-title">Örnekler</h3>
        <ul class="gv-example-list">${examples.map(ex => `<li class="gv-example"><span class="gv-example-en" lang="en">${ex.en}</span><span class="gv-example-tr">${ex.tr}</span></li>`).join('')}</ul>` : '';
    return `
      <div class="gv-lesson">
        <button type="button" class="gv-back-btn btn btn-ghost btn-sm" onclick="window.APP.closeGrammarPractice()">${renderIcon('arrowLeft', 18)} Konulara dön</button>
        <div class="gv-lesson-head">
          ${renderGrammarRing(st, 48)}
          <div class="gv-point-text">
            <h2 class="gv-lesson-title">${escapeHtml(point.titleTr)}</h2>
            <span class="gv-status gv-status-${st.kind}">${st.label}</span>
          </div>
        </div>
        <p class="gv-lesson-explanation">${point.explanationTr}</p>
        ${grammarFormTableHtml(point.formTable)}
        ${grammarUsageHtml(point.usageTr)}
        ${examplesBlock}
        ${grammarPitfallHtml(point.pitfallTr)}
        <div class="gv-lesson-go"><button type="button" class="gv-practice-btn" onclick="window.APP.startGrammarPractice()">${renderIcon('play', 16)} Alıştır</button></div>
      </div>`;
  }

  function renderGrammarPracticeHtml(point) {
    const gv = STATE.grammarView;
    if (gv.practiceIdx >= gv.practiceItems.length) {
      // mastered tek yönlü bayrak: kutlama yalnız bu oturumda justMastered ise gösterilir.
      const summaryText = _grammarSessionOutcome === 'justMastered'
        ? 'Tebrikler, bu yapı pekişti! Artık bu konuda ustalaştın.'
        : _grammarSessionOutcome === 'alreadyMastered'
          ? 'Bu yapıda zaten ustalaşmıştın, güzel bir tekrar oldu.'
          : 'Halkayı doldurmak için üst üste üç doğru gerek. Bir tur daha dene.';
      const celebrate = _grammarSessionOutcome === 'justMastered' ? ' is-celebrate' : '';
      return `
        <div class="gv-practice gv-practice-summary${celebrate}">
          ${renderGrammarRing(grammarPointStatus(grammarEngine().getProgress(point.id)), 96)}
          <h2 tabindex="-1">Alıştırma tamamlandı!</h2>
          <p class="gv-practice-score">${_grammarSessionCorrect}/${gv.practiceItems.length} doğru</p>
          <p>${summaryText}</p>
          <div class="gv-practice-actions">
            <button type="button" class="gv-practice-btn" onclick="window.APP.startGrammarPractice()">${renderIcon('repeat', 16)} Tekrar Alıştır</button>
            <button type="button" class="gv-secondary-btn" onclick="window.APP.closeGrammarPractice()">Listeye Dön</button>
          </div>
        </div>`;
    }

    const item = gv.practiceItems[gv.practiceIdx];
    const fb = _grammarFeedback;
    const n = gv.practiceItems.length;
    // Soru başına doğru/yanlış geçmişi tutulmadığı için önceki segmentler nötr "cevaplandı" gösterilir.
    const stepsHtml = gv.practiceItems.map((_, i) => {
      let cls = 'gv-step';
      if (i < gv.practiceIdx) cls += ' is-done';
      else if (i === gv.practiceIdx) cls += fb ? (fb.correct ? ' is-right' : ' is-wrong') : ' is-current';
      return `<span class="${cls}"></span>`;
    }).join('');

    const correctOpt = item.options.find(o => o.correct);
    const optionsHtml = item.options.map((opt, idx) => {
      let cls = 'gv-option';
      let mark = '';
      let aria = '';
      if (fb) {
        if (opt.correct) {
          cls += ' gv-option-correct';
          mark = renderIcon('check', 18);
          aria = ` aria-label="${escapeHtml(opt.text)} — doğru cevap"`;
        } else if (fb.optionIdx === idx) {
          cls += ' gv-option-incorrect';
          mark = renderIcon('cross', 18);
          aria = ` aria-label="${escapeHtml(opt.text)} — senin cevabın, yanlış"`;
        } else {
          cls += ' gv-option-dim';
        }
      }
      return `<button type="button" class="${cls}"${aria} ${fb ? 'disabled' : ''} onclick="window.APP.answerGrammarPractice(${idx})"><span class="opt-key" aria-hidden="true">${'ABCD'[idx]}</span><span class="gv-option-text">${escapeHtml(opt.text)}</span><span class="gv-option-mark" aria-hidden="true">${mark}</span></button>`;
    }).join('');

    const feedbackHtml = fb
      ? `<div class="gv-feedback-explanation ${fb.correct ? 'gv-feedback-correct' : 'gv-feedback-incorrect'}">
          <p class="gv-feedback-title">${renderIcon(fb.correct ? 'check' : 'cross', 16)} ${fb.correct ? 'Doğru!' : `Yanlış — doğrusu: ${correctOpt ? escapeHtml(correctOpt.text) : ''}`}</p>
          <p>${item.explanationTr}</p>
          <button type="button" class="btn btn-ink gv-next-btn" onclick="window.APP.nextGrammarPractice()">Devam ${renderIcon('arrowRight', 18)}</button>
        </div>`
      : '';

    return `
      <div class="gv-practice">
        <button type="button" class="gv-back-btn btn btn-ghost btn-sm" onclick="window.APP.closeGrammarPractice()">${renderIcon('arrowLeft', 18)} Konulara dön</button>
        <div class="gv-practice-top">
          <p class="gv-practice-progress"><span class="gv-practice-name">${escapeHtml(point.titleTr)}</span><span><span class="sr-only">, </span>${gv.practiceIdx + 1}/${n}</span></p>
          <div class="gv-steps" role="img" aria-label="Soru ${gv.practiceIdx + 1}/${n}">${stepsHtml}</div>
        </div>
        <h3 class="gv-practice-prompt">${item.prompt}</h3>
        <div class="gv-option-list">${optionsHtml}</div>
        ${feedbackHtml}
      </div>`;
  }

  // Rota sınıfı değişince gramer onu izler: yerel sınıf seçimi ve açık ders/pratik bırakılır,
  // grammarCurrentGrade() yeniden STATE.selectedGrade'den başlar.
  function resetGrammarViewToRoute() {
    STATE.grammarView.grade = null;
    STATE.grammarView.pointId = null;
    STATE.grammarView.practiceItems = [];
    STATE.grammarView.practiceIdx = 0;
  }

  // Yerel sınıf seçimi — asla switchGrade()'i çağırmaz, asla selectedGrade/activeModule/currentDay'a dokunmaz.
  function switchGrammarGrade(grade) {
    STATE.grammarView.grade = grade;
    renderGrammarView();
  }

  function openGrammarPoint(id) {
    STATE.grammarView.pointId = id;
    STATE.grammarView.practiceItems = [];
    STATE.grammarView.practiceIdx = 0;
    _grammarFeedback = null;
    renderGrammarView();
  }

  function startGrammarPractice() {
    STATE.grammarView.practiceItems = grammarEngine().buildPracticeSession(STATE.grammarView.pointId);
    STATE.grammarView.practiceIdx = 0;
    _grammarFeedback = null;
    _grammarSessionOutcome = null;
    _grammarSessionCorrect = 0;
    renderGrammarView();
  }

  // Pratik ekranı her cevapta/oturum sonunda innerHTML'i yeniden kurar; odağın <body>'ye
  // düşmemesi için (bkz. refreshLibraryBook/lib-spread'daki aynı odak geri yükleme kalıbı) her
  // yeniden çizimden sonra mantıklı bir hedefe taşınır: yeni soru için ilk şık, oturum sonunda
  // özet başlığı, cevaptan sonra ise "Devam" düğmesi.
  function focusGrammarPracticeEl() {
    const target = document.querySelector('#view-grammar .gv-practice-summary h2')
      || document.querySelector('#view-grammar .gv-next-btn')
      || document.querySelector('#view-grammar .gv-option:not([disabled])')
      || document.querySelector('#view-grammar .gv-back-btn');
    if (target) target.focus({ preventScroll: true });
  }

  function answerGrammarPractice(optionIdx) {
    const gv = STATE.grammarView;
    const item = gv.practiceItems[gv.practiceIdx];
    if (!item || _grammarFeedback) return;

    const correct = !!(item.options[optionIdx] && item.options[optionIdx].correct);
    const result = grammarEngine().recordAnswer(gv.pointId, correct);
    if (correct) _grammarSessionCorrect += 1;
    _grammarFeedback = { optionIdx, correct };
    // Pekişme 5 soruluk oturumun ortasında olabilir; sonraki cevaplar kutlamayı silmez.
    if (result.justMastered) _grammarSessionOutcome = 'justMastered';
    else if (_grammarSessionOutcome !== 'justMastered') _grammarSessionOutcome = result.mastered ? 'alreadyMastered' : 'notMastered';
    renderGrammarView();
    focusGrammarPracticeEl();
    announceStatus(`${correct ? 'Doğru cevap' : 'Yanlış cevap'}. ${item.explanationTr}`);
  }

  function nextGrammarPractice() {
    if (!_grammarFeedback) return;
    STATE.grammarView.practiceIdx += 1;
    _grammarFeedback = null;
    renderGrammarView();
    focusGrammarPracticeEl();
  }

  function closeGrammarPractice() {
    STATE.grammarView.pointId = null;
    STATE.grammarView.practiceItems = [];
    STATE.grammarView.practiceIdx = 0;
    _grammarFeedback = null;
    renderGrammarView();
  }

  // Export to Global Scope
  // ==========================================================================
  // MENTOR BADI — her ekranda köşe yardımcı ajan (balon, tur, tepki, telaffuz)
  // ==========================================================================
  const Buddy = (function () {
    const V = 'mentor-v1';
    const FR = { rest: 'assets/mentor-rest.png', blink: 'assets/mentor-blink.png', smile: 'assets/mentor-smile.png', talk: 'assets/mentor-talk.png' };
    const SEEN_KEY = 'mk_buddy_seen', TIP_KEY = 'mk_buddy_tips';
    let root, face, badge, buddyBtn, ping, bubble, bText, bActs, spot, hole;
    let conciergePanel = null, cgInput = null, cgRemind = null, cgPlan = null, cgView = null, cgStatus = null, cgList = null, cgBuilt = false, cgActive = -1, cgDebounce = null, mq = null;
    let base = 'rest', talking = false, talkI = null, hideT = null, blinkT = null, built = false, ti = 0;
    const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const TIPS = {
      home: 'Burası kontrol merkezin. Buradan günlük çalışmaya, sözlüğe ve teste ulaşırsın.',
      daily: 'Her gün 10 yeni kelime. Kartın üstündeki hoparlörle telaffuzu dinleyebilirsin.',
      flashcard: 'Kartı çevirmek için dokun; Boşluk ve ok tuşları da çalışır.',
      quiz: 'Testte yanlış yaparsan önce birlikte gözden geçiririz, sonra devam ederiz.',
      directory: 'Kelime kütüphanen ahşap rafta — seviyeye göre renkli sırtlar. Bir sırta dokun, kitabı açılır.',
      stats: 'İlerlemenin özetini burada görürsün: tema, seviye ve ustalık dağılımı.'
    };
    const TOUR = [
      { sel: '.hd-start, #floating-center-fab', t: 'Bu düğme bugünkü çalışmanı başlatır. En hızlı başlangıç burası.' },
      { sel: '.rail-btn[data-view="daily"], #tab-daily', t: '“Günün Çalışması”: her gün yeni kelimelerle ilerlersin.' },
      { sel: '#tab-quiz, #header-modules-btn', t: 'Quiz ile öğrendiklerini test et; yanlışları birlikte gözden geçiririz.' },
      { sel: '.lb-buddy', t: 'Takıldığında bana dokun; kelime ve komut da ararım. İyi çalışmalar!' }
    ];
    // Kenar çubuğu mobilde, alt çubuk masaüstünde gizlidir: hangisi görünüyorsa o gösterilir.
    const visible = (sel) => [...document.querySelectorAll(sel)].find(n => n.getBoundingClientRect().width > 0);

    function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

    // --- Concierge beyni: normalize / kelime arama / komut puanlama mentor.js'e delege edilir ---
    let _brain = null;
    function brain() {
      if (!_brain) {
        _brain = MENTOR.createBrain({
          words: WORDS_DATA,
          store: { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } },
          today: function () { return getTodayDateString(); },
          hour: function () { return new Date().getHours(); },
          commands: MENTOR_COMMANDS.map(function (c) { return { id: c.id, label: c.label, keywords: c.keywords, type: c.type, help: c.help }; }),
          modulePool: function (mod) { return mod === 'maarif' ? getActiveGradePool() : WORDS_DATA.filter(mod === 'yds' ? isYDSWord : isOxfordWord); },
          unitOf: function (id) { const m = gradeWordMeta(id); return m ? { unitNum: m.unitNum, unitTitleTr: m.unitTitleTr } : null; }
        });
      }
      return _brain;
    }
    function normalize(str) { return brain().normalize(str); }
    // Sözlük araması yalnızca komut-tetikleyici token'lar düşüldükten sonra kalan gerçek sözcükler için (spec §5.1).
    function resolveWordLookup(query) {
      const r = brain().lookup(query, true);
      return r && r.exact ? { word: normalize(r.word.en) } : null;
    }

    // --- Komut kataloğu: her 'run' yalnızca var olan bir APP fonksiyonunu çağırır ---
    const MENTOR_COMMANDS = [
      // Çalışma
      { id: 'continue-daily', group: 'calisma', type: 'action', label: 'Bugünün çalışmasına git', keywords: ['bugun', 'gunluk', 'calisma', 'devam', 'basla', 'daily'], run: function () { switchView('daily'); goToTodayMEBDay(); } },
      { id: 'daily-flashcards', group: 'calisma', type: 'action', label: 'Günün kartlarını çalış', keywords: ['kart', 'flashcard', 'gunluk', 'calis'], run: function () { startDailyFlashcards(); } },
      { id: 'daily-quiz', group: 'calisma', type: 'action', label: 'Günün testini çöz', keywords: ['test', 'quiz', 'sinav', 'gunluk', 'coz'], run: function () { startDailyQuiz(); } },
      { id: 'srs-flashcards', group: 'calisma', type: 'action', label: 'Tekrar zamanı gelen kartlar', keywords: ['tekrar', 'srs', 'kart', 'flashcard', 'gelen'], run: function () { startSRSDueFlashcards(); } },
      { id: 'srs-quiz', group: 'calisma', type: 'action', label: 'Tekrar zamanı gelenleri test et', keywords: ['tekrar', 'srs', 'test', 'quiz', 'sinav', 'gelen'], run: function () { startSRSDueQuiz(); } },
      { id: 'mistakes-flashcards', group: 'calisma', type: 'action', label: 'Yanlışlarımı kartlarla tekrar et', keywords: ['yanlis', 'hata', 'kart', 'flashcard', 'tekrar'], run: function () { startMistakeFlashcards(); } },
      { id: 'mistakes-quiz', group: 'calisma', type: 'action', label: 'Yanlışlarımı test et', keywords: ['yanlis', 'hata', 'test', 'quiz', 'sinav'], run: function () { startMistakeQuiz(); } },
      { id: 'study-modes', group: 'calisma', type: 'action', label: 'Çalışma modlarını aç', keywords: ['mod', 'calisma', 'secenek', 'modlar'], run: function () { openModesModal(); } },
      // Keşif / araç
      { id: 'open-directory', group: 'kesif', type: 'action', label: 'Sözlüğü (kelime kütüphanesi) aç', keywords: ['sozluk', 'kelime', 'kutuphane', 'ara', 'directory', 'liste'], run: function () { switchView('directory'); } },
      { id: 'open-stats', group: 'kesif', type: 'action', label: 'İstatistiklerime bak', keywords: ['istatistik', 'ilerleme', 'analiz', 'stats', 'durum'], run: function () { switchView('stats'); } },
      { id: 'curriculum', group: 'kesif', type: 'action', label: 'Müfredatı görüntüle', keywords: ['mufredat', 'tema', 'unite', 'program', 'curriculum'], run: function () { openCurriculumModal(); } },
      { id: 'pdf-studio', group: 'kesif', type: 'action', label: 'PDF / çalışma kağıdı stüdyosu', keywords: ['pdf', 'calisma', 'kagidi', 'worksheet', 'yazdir', 'cikti'], run: function () { openPdfStudio(); } },
      { id: 'speech-coach', group: 'kesif', type: 'action', label: 'Telaffuz / konuşma koçunu aç', keywords: ['telaffuz', 'konusma', 'koc', 'ses', 'speaking', 'pronunciation'], run: function () { openSpeechCoach(); } },
      // Modül / ayar
      { id: 'module-maarif', group: 'modul', type: 'action', label: 'Maarif (5. sınıf) modülüne geç', keywords: ['maarif', 'meb', 'modul', '5', 'sinif', 'gec'], run: function () { switchModule('maarif'); } },
      { id: 'module-yds', group: 'modul', type: 'action', label: 'YDS / YÖKDİL modülüne geç', keywords: ['yds', 'yokdil', 'akademik', 'modul', 'gec'], run: function () { switchModule('yds'); } },
      { id: 'module-oxford', group: 'modul', type: 'action', label: 'Oxford 5000 modülüne geç', keywords: ['oxford', '5000', 'cefr', 'modul', 'gec'], run: function () { switchModule('oxford'); } },
      { id: 'settings', group: 'ayar', type: 'action', label: 'Ayarları aç (aksan, hız, tema)', keywords: ['ayar', 'aksan', 'hiz', 'tema', 'settings', 'koyu', ' acik'], run: function () { openSettingsModal(); } },
      { id: 'feedback', group: 'ayar', type: 'action', label: 'Geri bildirim gönder', keywords: ['geri', 'bildirim', 'oneri', 'hata', 'iletisim', 'feedback'], run: function () { openFeedbackModal(); } },
      { id: 'reset-progress', group: 'ayar', type: 'action', label: 'İlerlememi sıfırla (ayarlardan)', keywords: ['sifirla', 'reset', 'sil', 'temizle', 'ilerleme'], run: function () { openSettingsModal(); } },
      // Rehber (nasıl yapılır)
      { id: 'guide-flashcard-flip', group: 'rehber', type: 'guide', label: 'Kartı nasıl çeviririm?', keywords: ['kart', 'cevir', 'flip', 'nasil', 'flashcard'], help: 'Karta dokun ya da Boşluk tuşuna bas; ok tuşlarıyla kartlar arasında gezinirsin.', run: function () { startDailyFlashcards(); } },
      { id: 'guide-listen', group: 'rehber', type: 'guide', label: 'Telaffuzu nasıl dinlerim?', keywords: ['telaffuz', 'dinle', 'ses', 'nasil', 'oku'], help: 'Kartın ya da kelimenin üzerindeki hoparlör simgesine dokun; aksan ve hızı Ayarlar’dan değiştirebilirsin.', run: function () { openSpeechCoach(); } },
      { id: 'guide-mistakes', group: 'rehber', type: 'guide', label: 'Yanlışlarımı nerede görürüm?', keywords: ['yanlis', 'hata', 'nerede', 'gor', 'nasil'], help: 'Testlerde yaptığın yanlışlar “Yanlışlarım” çalışmasında birikir; oradan tekrar edebilirsin.', run: function () { startMistakeQuiz(); } },
      { id: 'guide-backup', group: 'rehber', type: 'guide', label: 'İlerlememi nasıl yedeklerim?', keywords: ['yedek', 'kaydet', 'disa', 'aktar', 'backup', 'nasil'], help: 'İlerlemeni Ayarlar’dan dışa aktarıp (yedekleyip) başka cihaza taşıyabilirsin.', run: function () { openSettingsModal(); } }
    ];

    function getCommands() { return MENTOR_COMMANDS; }

    const MODULE_LABELS = { maarif: 'Maarif (5. sınıf)', yds: 'YDS / YÖKDİL', oxford: 'Oxford 5000' };
    function dayDoneFlag(mod, day) {
      try { return localStorage.getItem('mk_buddy_dayDone_' + mod + '_' + day) === '1'; } catch (e) { return false; }
    }

    // İlerlemeye duyarlı öneriler. Aktif modülde acil iş yoksa diğer modülleri tarar.
    function buildSuggestions() {
      const out = [];
      const active = STATE.activeModule;
      let srs = { dueCount: 0 }, mis = { activeMistakes: 0 };
      try { srs = getSRSStats() || srs; } catch (e) {}
      try { mis = getMistakeStats() || mis; } catch (e) {}

      // 1) Aktif modülde tekrarı gelenler
      if (srs.dueCount > 0) {
        out.push({ id: 'sg-srs', text: srs.dueCount + ' kelimen tekrara düştü', actionLabel: 'Tekrar et', run: function () { startSRSDueQuiz(); } });
      }
      // 2) Aktif modülde yanlışlar
      if (mis.activeMistakes > 0) {
        out.push({ id: 'sg-mistakes', text: mis.activeMistakes + ' yanlışın bekliyor', actionLabel: 'Yanlışlarım', run: function () { startMistakeQuiz(); } });
      }

      // 3) Aktif modülde acil iş yoksa diğer modülleri tara (kullanıcı kararı)
      if (srs.dueCount === 0 && mis.activeMistakes === 0) {
        ['maarif', 'yds', 'oxford'].forEach(function (mod) {
          if (mod === active || out.some(function (s) { return s.id === 'sg-cross'; })) return;
          let od = 0, om = 0;
          try { od = (getSRSStats(mod) || {}).dueCount || 0; } catch (e) {}
          try { om = (getMistakeStats(mod) || {}).activeMistakes || 0; } catch (e) {}
          if (od > 0 || om > 0) {
            const lbl = MODULE_LABELS[mod] || mod;
            out.push({
              id: 'sg-cross',
              text: lbl + ' modülünde ' + (od > 0 ? od + ' tekrar' : om + ' yanlış') + ' seni bekliyor',
              actionLabel: lbl + ' modülüne geç',
              run: (function (m, hasDue) { return function () { switchModule(m); if (hasDue) startSRSDueQuiz(); else startMistakeQuiz(); }; })(mod, od > 0)
            });
          }
        });
      }

      // 4) Günlük çalışma / devam (filler)
      if (out.length < 4) {
        if (active === 'maarif') {
          if (!dayDoneFlag('maarif', STATE.currentDay)) {
            out.push({ id: 'sg-daily', text: 'Bugünün çalışması seni bekliyor', actionLabel: 'Başlat', run: function () { switchView('daily'); goToTodayMEBDay(); } });
          }
        } else {
          out.push({ id: 'sg-continue', text: 'Kaldığın yerden devam et (gün ' + STATE.currentDay + ')', actionLabel: 'Devam et', run: function () { startDailyFlashcards(); } });
        }
      }

      // 5) Hâlâ boşsa olumlu + keşif
      if (!out.length) {
        out.push({ id: 'sg-clear', text: 'Her şey güncel', actionLabel: 'Yeni kelimelere bak', run: function () { switchView('directory'); } });
      }

      return out.slice(0, 4);
    }

    function matchCommands(query) {
      const byId = {}; MENTOR_COMMANDS.forEach(function (c) { byId[c.id] = c; });
      let top = brain().matchCommands(query).map(function (m) {
        const cmd = byId[m.id];
        return { id: cmd.id, label: cmd.label, type: cmd.type, score: m.score, run: cmd.run, help: cmd.help };
      });
      const wl = resolveWordLookup(query);
      if (wl) {
        const w = wl.word;
        top.unshift({ id: 'word-' + w, label: '“' + w + '” kelimesini sözlükte aç', type: 'action', score: 999, run: function () { switchView('directory'); searchDirectory(w); } });
        top = top.slice(0, 6);
      }
      return top;
    }

    function build() {
      if (built) return; built = true;
      root = el('div'); root.id = 'lb-root';
      spot = el('div', 'lb-spot'); spot.setAttribute('aria-hidden', 'true'); hole = el('div', 'lb-spot-hole'); spot.appendChild(hole);
      bubble = el('div', 'lb-bubble'); bubble.setAttribute('role', 'status'); bubble.setAttribute('aria-live', 'polite');
      const x = el('button', 'lb-x'); x.innerHTML = renderIcon('cross', 16); x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.onclick = hide;
      bText = el('p', 'lb-text'); bActs = el('div', 'lb-acts');
      bubble.appendChild(x); bubble.appendChild(el('div', 'lb-name', 'Mentor')); bubble.appendChild(bText); bubble.appendChild(bActs);
      buddyBtn = el('button', 'lb-buddy'); buddyBtn.type = 'button'; buddyBtn.setAttribute('aria-label', 'Mentor — yardım');
      ping = el('span', 'lb-ping', '1'); ping.setAttribute('aria-hidden', 'true');
      face = el('img'); face.alt = 'Mentor'; face.decoding = 'sync'; face.src = FR.rest;
      badge = el('span', 'lb-badge'); badge.appendChild(face);
      buddyBtn.appendChild(ping); buddyBtn.appendChild(badge);
      buddyBtn.addEventListener('click', () => ((conciergePanel && conciergePanel.classList.contains('is-on')) ? hide() : open()));
      root.appendChild(spot); root.appendChild(bubble); root.appendChild(buddyBtn);
      (document.getElementById('mentor-slot') || document.body).appendChild(root);
      Object.values(FR).forEach(s => { const i = new Image(); i.src = s; });
      scheduleBlink();
    }

    function setFace(n) { if (face) face.src = FR[n]; }
    function toBase() { if (!talking) setFace(base); }
    function scheduleBlink() { if (reduce()) return; clearTimeout(blinkT); blinkT = setTimeout(() => { if (!talking) { setFace('blink'); setTimeout(toBase, 150); } scheduleBlink(); }, 3200 + Math.random() * 2800); }
    function talk(on) { talking = on; if (on) { if (reduce()) return; clearInterval(talkI); let t = true; talkI = setInterval(() => { setFace(t ? 'talk' : base); t = !t; }, 170); } else { clearInterval(talkI); talkI = null; setFace(base); } }
    function happy() { if (buddyBtn) { buddyBtn.classList.add('is-happy'); setTimeout(() => buddyBtn.classList.remove('is-happy'), 700); } }
    function markSeen() { try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) {} }
    function seen() { try { return localStorage.getItem(SEEN_KEY) === '1'; } catch (e) { return false; } }

    function say(text, acts, opts) {
      opts = opts || {}; build();
      if (ping) ping.style.display = 'none';
      base = 'smile'; setFace('smile');
      bText.textContent = text; bActs.innerHTML = '';
      (acts || []).forEach(a => { const b = el('button', 'lb-btn' + (a.pri ? ' lb-pri' : ''), a.label); b.type = 'button'; b.onclick = a.on; bActs.appendChild(b); });
      bubble.classList.toggle('is-nudge', !!opts.nudge);
      bubble.classList.add('is-on'); talk(true);
      clearTimeout(hideT);
      const sp = Math.min(4200, 1100 + text.length * 45);
      setTimeout(() => talk(false), sp);
      if (!opts.sticky) hideT = setTimeout(function () { // balon zamanlayıcısı açık paneli asla kapatmaz
        if (conciergePanel && conciergePanel.classList.contains('is-on')) { bubble.classList.remove('is-on'); talk(false); } else hide();
      }, opts.nudge ? 3500 : sp + 3000);
    }
    // Test/kart sırasında: düğmesiz, × gizli, odak almayan, 3,5 sn'de kaybolan kısa balon.
    function nudge(text) { if (text) say(text, [], { nudge: true }); }

    // --- Mentor beyni olay kancaları: hiçbiri bir test/kart akışını bozamaz (hatalar yutulur) ---
    function safe(fn) { try { return fn(brain()); } catch (e) { console.warn('[Mentor]', e); return null; } }
    function mod() { return ['maarif', 'yds', 'oxford'].indexOf(STATE.activeModule) >= 0 ? STATE.activeModule : 'oxford'; }
    function snap() {
      let srs = {}, mis = {};
      try { srs = getSRSStats() || srs; } catch (e) {}
      try { mis = getMistakeStats() || mis; } catch (e) {}
      const { targetPool, batchSize } = _activeModuleTargetAndBatch(), start = (STATE.currentDay - 1) * batchSize;
      const todayNewCount = targetPool.slice(start, start + batchSize).filter(w => !STATE.userData.learned.has(w.id)).length;
      return { module: mod(), learned: STATE.userData.learned, srs: STATE.userData.srs, mistakes: STATE.userData.mistakes,
        dueCount: srs.dueCount || 0, activeMistakes: mis.activeMistakes || 0, todayNewCount: todayNewCount };
    }
    // Quiz cevabı (ctx 'quiz' | 'levelup'): oturum kimliği ve yanlışlar quizState'te tutulur.
    function onAnswer(wordId, correct, ctx) {
      safe(function (b) {
        const qs = STATE.quizState;
        if (qs.mentorSid == null) qs.mentorSid = Date.now();
        const wrong = qs.mentorWrong = qs.mentorWrong || [];
        // seviye testi yanlışları zayıf nokta/"Yanlışları çalış"a girmez (spec §9.4); tekrar denemeler çift saymaz
        if (!correct && ctx === 'quiz' && wrong.indexOf(wordId) < 0) wrong.push(wordId);
        b.module = mod();
        const r = b.recordAnswer(wordId, correct, ctx, qs.mentorSid);
        if (r && r.nudge) nudge(r.nudge);
      });
      refreshPing();
    }
    // Yükseltme öncesi geçmiş (SRS, yanlışlar, etkinlik kaydı) yalnızca ilk çalıştırmada günlüğe aktarılır.
    function backfill(b) {
      b.backfill({ module: mod(), srs: STATE.userData.srs, mistakes: STATE.userData.mistakes,
        activityDays: (STATE.userData.activityLog || []).map(a => String(a.date || '').slice(0, 10)) });
    }
    // Ana sayfa şeridi Buddy.init'ten önce çizilebilir: önce backfill (idempotent).
    function studiedDays() { return safe(function (b) { backfill(b); return b.studiedDays(); }) || new Set(); }
    // Yeni test/kart çalışması başlarken düğmeli balon kapanır (kısa teşvik balonları kalır).
    function quiet() { if (bubble && bubble.classList.contains('is-on') && !bubble.classList.contains('is-nudge')) hide(); }
    function onStudy() { safe(function (b) { b.recordStudy(); }); refreshPing(); }
    function onRecovered() { safe(function (b) { b.recordRecovered(); }); }
    function onLearned() {
      safe(function (b) { b.recordStudy(); const ms = b.milestones(snap()); if (ms.length) nudge(ms.join(' ')); });
    }
    function onQuizEnd(summary) {
      safe(function (b) {
        const u = snap(), r = b.quizEnd(u, summary), ms = b.milestones(u);
        // Ana düğme sonuç kartında; Mentor aynı işi yalnız ikincil düğmeyle sunar, kapatmak için × yeter.
        const acts = r.action ? [{ label: r.action.label, on: () => { hide(); runAction(r.action.actionId, r.action); } }] : [];
        if (summary.total && summary.correct / summary.total >= 0.7) happy();
        say(ms.concat(r.text).join(' '), acts, { nudge: !r.action && !ms.length });
      });
      refreshPing();
    }
    function runAction(actionId, payload) {
      if (actionId === 'mentor-quiz') return startMentorQuiz((payload && payload.wordIds) || []);
      const cmd = MENTOR_COMMANDS.find(c => c.id === actionId);
      if (cmd) return cmd.run();
      console.warn('[Mentor] bilinmeyen eylem: ' + actionId);
    }
    function refreshPing() {
      if (!ping) return;
      const n = safe(function (b) { return b.badgeCount(snap()); }) || 0;
      ping.textContent = String(n); ping.style.display = n ? '' : 'none';
    }
    function hide() {
      if (bubble) bubble.classList.remove('is-on');
      if (conciergePanel) conciergePanel.classList.remove('is-on');
      clearTimeout(cgDebounce); mq = null; // yarım kalan mini test hiçbir şey yazmaz
      talk(false); base = 'rest'; setFace('rest'); endTour(); refreshPing();
    }

    function open() { openConcierge(); }

    // ---- Concierge paneli (aria-live olmayan ayrı kap) ----
    function cgBuild() {
      if (cgBuilt) return; cgBuilt = true;
      build();
      conciergePanel = el('div', 'lb-cg');
      conciergePanel.setAttribute('id', 'lb-concierge');
      conciergePanel.setAttribute('role', 'dialog');
      conciergePanel.setAttribute('aria-label', 'Mentor — yardım ve komutlar');
      const x = el('button', 'lb-x'); x.innerHTML = renderIcon('cross', 16); x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.onclick = hide;
      const name = el('div', 'lb-name', 'Mentor');
      cgRemind = el('p', 'lb-cg-remind'); cgPlan = el('div', 'lb-plan'); cgView = el('div', 'lb-cg-view');
      cgInput = document.createElement('input'); cgInput.className = 'lb-cg-input'; cgInput.type = 'text';
      cgInput.setAttribute('placeholder', 'Kelime veya komut yaz');
      cgInput.setAttribute('aria-label', 'Mentor komut arama');
      cgInput.setAttribute('role', 'combobox');
      cgInput.setAttribute('aria-expanded', 'true');
      cgInput.setAttribute('aria-autocomplete', 'list');
      cgInput.setAttribute('aria-controls', 'lb-cg-listbox');
      cgStatus = el('div', 'lb-cg-status'); cgStatus.setAttribute('role', 'status'); cgStatus.setAttribute('aria-live', 'polite');
      cgList = el('div', 'lb-cg-list'); cgList.setAttribute('id', 'lb-cg-listbox'); cgList.setAttribute('role', 'listbox'); cgList.setAttribute('aria-label', 'Öneriler ve komutlar');
      [x, name, cgRemind, cgPlan, cgInput, cgStatus, cgList, cgView].forEach(n => conciergePanel.appendChild(n));
      root.appendChild(conciergePanel);
      cgInput.addEventListener('input', function () {
        clearTimeout(cgDebounce);
        const q = cgInput.value.trim();
        if (!q) { clearView(); showList(true); renderList(''); return; }
        cgDebounce = setTimeout(function () { runQuery(q, false); }, 300);
      });
      cgInput.addEventListener('keydown', onCgKey);
      conciergePanel.addEventListener('keydown', function (e) { if (e && e.key === 'Escape' && e.target !== cgInput) escClose(e); });
    }

    const PLAN_LBL = { review: 'Tekrar', new: 'Yeni kelime', mistakes: 'Yanlış' };
    function renderPlan() {
      cgPlan.innerHTML = '';
      const p = brain().plan(snap());
      if (p.items.length) {
        p.items.forEach(function (it) {
          const row = el('div', 'lb-plan-row');
          row.appendChild(el('span', 'lb-plan-n', String(it.count)));
          row.appendChild(el('span', 'lb-plan-l', PLAN_LBL[it.kind] || it.kind));
          const go = el('button', 'lb-btn lb-pri', 'Başlat'); go.type = 'button';
          go.setAttribute('aria-label', it.count + ' ' + (PLAN_LBL[it.kind] || '') + ' başlat');
          go.addEventListener('click', function () { runAndClose(function () { runAction(it.actionId); }); });
          row.appendChild(go); cgPlan.appendChild(row);
        });
        cgPlan.appendChild(el('p', 'lb-plan-text', p.text));
      } else {
        cgPlan.appendChild(el('p', 'lb-plan-text', p.text));
        let sg = []; try { sg = buildSuggestions() || []; } catch (e) {}
        const c = sg.find(function (s) { return s.id === 'sg-cross'; });
        if (c) {
          const chip = el('button', 'lb-cg-chip'); chip.type = 'button'; chip.setAttribute('data-sg', '0');
          chip.appendChild(el('span', 'lb-cg-chip-t', c.text)); chip.appendChild(el('span', 'lb-cg-chip-a', c.actionLabel));
          chip.addEventListener('click', function () { runAndClose(c.run); });
          cgPlan.appendChild(chip);
        }
      }
      const quick = el('div', 'lb-plan-quick');
      [['Karnem', { type: 'report' }], ['Nerede zorlanıyorum?', { type: 'weak' }]].forEach(function (q) {
        quick.appendChild(btn(q[0], 'lb-mini', function () { showIntent(q[1]); }));
      });
      cgPlan.appendChild(quick);
    }

    // ---- Görünümler: kart, mini test, karne, liste ----
    function clearView() { if (cgView) cgView.innerHTML = ''; mq = null; }
    function showList(on) { cgList.style.display = on ? '' : 'none'; cgInput.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    function shortTr(w) { return String(w.tr || '').split(';')[0].trim(); }
    function btn(label, cls, on) { const b = el('button', cls, label); b.type = 'button'; b.addEventListener('click', on); return b; }

    const STATUS_LBL = { new: 'Yeni', learning: 'Öğreniyorsun', mastered: 'Ustalaştın', mistake: 'Tekrar edilecek' };
    function renderCard(id) {
      const c = brain().wordCard(id, snap()), w = brain().wordById(id);
      if (!c) return;
      clearView(); showList(false); setStatus('');
      const card = el('div', 'lb-card');
      const head = el('div', 'lb-card-head');
      head.appendChild(el('h3', 'lb-card-en', c.en));
      if (c.ipa) head.appendChild(el('span', 'lb-card-ipa', c.ipa.replace(/\s+/g, ' ').trim()));
      head.appendChild(el('span', 'lb-card-st is-' + c.status, STATUS_LBL[c.status]));
      card.appendChild(head);
      card.appendChild(el('p', 'lb-card-tr', c.tr));
      if (c.definition) card.appendChild(el('p', 'lb-card-def', c.definition));
      if (c.example) card.appendChild(el('p', 'lb-card-ex', c.example));
      if (c.yds && w && w.isYds) { // YDS satırı yalnızca YDS kelimelerinde
        const y = el('div', 'lb-card-yds');
        if (c.yds.count != null) y.appendChild(el('p', 'lb-card-ydsl', 'YDS’de ' + c.yds.count + ' kez çıktı · ' + c.yds.exams + ' sınavda'));
        if (c.yds.samples.length) y.appendChild(el('p', 'lb-card-ydsh', 'Örnek sorular'));
        c.yds.samples.forEach(function (sm) { y.appendChild(el('p', 'lb-card-ydss', sm)); });
        if (y.children.length) card.appendChild(y);
      }
      const acts = el('div', 'lb-card-acts');
      acts.appendChild(btn('Dinle', 'lb-btn lb-pri', function () { try { speakWord(c.en); } catch (e) {} }));
      acts.appendChild(btn('Beni sına', 'lb-btn', function () { startMq(id); }));
      const nb = btn('Defterime ekle', 'lb-btn', function () {
        try { enrollNotebookWord(id); } catch (e) { console.warn('[Mentor]', e); return; }
        nb.textContent = 'Defterde'; nb.disabled = true; setStatus('Defterine eklendi.');
      });
      acts.appendChild(nb);
      const fav = btn('Favori', 'lb-btn', function () {
        toggleStarred(id); fav.setAttribute('aria-pressed', String(STATE.userData.starred.has(id)));
      });
      fav.setAttribute('aria-pressed', String(STATE.userData.starred.has(id)));
      acts.appendChild(fav);
      acts.appendChild(btn('Sözlükte aç', 'lb-btn', function () { runAndClose(function () { switchView('directory'); searchDirectory(c.en); }); }));
      card.appendChild(acts); cgView.appendChild(card);
    }

    function startMq(id) {
      const qs = brain().miniQuiz(id);
      if (!qs.length) return;
      clearView(); showList(false);
      mq = { id: id, qs: qs, i: 0, ok: 0, busy: false };
      renderMq();
    }
    function renderMq() {
      const s = mq; if (!s) return;
      cgView.innerHTML = '';
      const q = s.qs[s.i], box = el('div', 'lb-mq');
      box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Mini test');
      box.appendChild(el('div', 'lb-mq-prog', (s.i + 1) + '/' + s.qs.length));
      box.appendChild(el('p', 'lb-mq-q', q.prompt));
      const opts = el('div', 'lb-mq-opts'), bs = [];
      q.options.forEach(function (o) {
        const b = btn(o.text, 'lb-mq-opt', function () { answerMq(s, b, o, bs, q); });
        bs.push(b); opts.appendChild(b);
      });
      box.appendChild(opts); cgView.appendChild(box);
      setStatus('Soru ' + (s.i + 1) + '/' + s.qs.length);
      if (bs[0] && bs[0].focus) bs[0].focus();
    }
    function answerMq(s, b, o, bs, q) {
      if (mq !== s || s.busy) return;
      s.busy = true; if (o.correct) s.ok++;
      bs.forEach(function (x, i) {
        x.disabled = true;
        const right = q.options[i].correct, mine = x === b;
        if (right || mine) { // renge ek olarak glif + erişilebilir ad
          const glyph = document.createElement('span'), body = document.createElement('span');
          glyph.className = 'sr-only'; glyph.textContent = right ? '✓' : '✗';
          body.className = 'lb-mq-text'; body.innerHTML = `${renderIcon(right ? 'check' : 'cross', 16)} <span>${escapeHtml(q.options[i].text)}</span>`;
          x.textContent = ''; x.appendChild(glyph); x.appendChild(body);
          x.setAttribute('aria-label', (right ? 'Doğru: ' : 'Yanlış: ') + q.options[i].text);
          x.classList.add(right ? 'is-right' : 'is-wrong');
        }
      });
      setStatus(o.correct ? 'Doğru!' : 'Yanlış. Doğru cevap: ' + q.options.find(function (z) { return z.correct; }).text);
      setTimeout(function () {
        if (mq !== s) return; // panel kapandı / başka görünüme geçildi
        if (++s.i < s.qs.length) { s.busy = false; renderMq(); } else finishMq(s);
      }, 700);
    }
    function finishMq(s) {
      const all = s.ok === s.qs.length;
      try { applyMentorQuizResult(s.id, all); } catch (e) { console.warn('[Mentor]', e); }
      refreshPing(); mq = null;
      const txt = brain().t(all ? 'mqDone' : 'mqMiss', mod(), { ok: s.ok });
      cgView.innerHTML = '';
      const box = el('div', 'lb-mq');
      box.appendChild(el('p', 'lb-mq-done', txt));
      const acts = el('div', 'lb-card-acts');
      acts.appendChild(btn('Tekrar', 'lb-btn lb-pri', function () { startMq(s.id); }));
      acts.appendChild(btn('Kapat', 'lb-btn', hide));
      box.appendChild(acts); cgView.appendChild(box);
      setStatus(txt);
    }

    function renderReport() {
      const r = brain().weeklyReport(snap());
      clearView(); showList(false); setStatus('');
      const box = el('div', 'lb-report');
      box.appendChild(el('p', 'lb-report-t', r.text));
      cgView.appendChild(box);
    }
    function renderWeak() {
      const u = snap(), ws = brain().weakSpot(u);
      clearView(); showList(false); setStatus('');
      if (!ws) { setStatus('Şu an belirgin bir zayıf noktan görünmüyor. Böyle devam!'); return; }
      const box = el('div', 'lb-report');
      box.appendChild(el('p', 'lb-report-t', brain().t('weakLine', u.module, ws)));
      box.appendChild(btn('Bu kelimeleri çalış', 'lb-btn lb-pri', function () { runAndClose(function () { startMentorQuiz(ws.wordIds); }); }));
      cgView.appendChild(box);
    }
    function renderListView(filter) {
      const u = snap(), rows = brain().list(filter, u);
      clearView(); showList(false); setStatus('');
      if (!rows.length) { setStatus(filter && filter.unit != null ? brain().t('listUnitUnsupported', u.module) : 'Bu filtreyle kelime bulunamadı.'); return; }
      const box = el('div', 'lb-listv'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Kelime listesi');
      rows.forEach(function (w) {
        const r = btn('', 'lb-listv-row', function () { renderCard(w.id); });
        r.appendChild(el('span', 'lb-listv-en', w.en)); r.appendChild(el('span', 'lb-listv-tr', shortTr(w)));
        box.appendChild(r);
      });
      cgView.appendChild(box);
    }
    function renderDidYouMean(w) {
      clearView(); showList(true); cgList.innerHTML = ''; cgActive = -1; cgInput.removeAttribute('aria-activedescendant');
      setStatus('Bunu mu demek istedin?');
      cgList.appendChild(optionEl({ label: w.en, type: 'action', pick: function () { renderCard(w.id); } }, 0));
    }

    // Niyete göre görünümü seç. command/unknown mevcut listbox davranışını korur.
    function showIntent(intent, query) {
      cgBuild(); const q = (query != null ? query : (cgInput && cgInput.value) || '').trim();
      intent = intent || { type: 'unknown' };
      clearView(); setStatus('');
      switch (intent.type) {
        case 'define': if (intent.word) return renderCard(intent.word.id); if (intent.didYouMean) return renderDidYouMean(intent.didYouMean); break;
        case 'quiz_word': if (intent.word) return startMq(intent.word.id); if (intent.didYouMean) return renderDidYouMean(intent.didYouMean); break;
        case 'plan': showList(false); renderPlan(); return setStatus(brain().plan(snap()).text);
        case 'report': return renderReport();
        case 'weak': return renderWeak();
        case 'list': return renderListView(intent.filter);
        case 'unknown': { const h = q && brain().lookup(q, true); if (h && !h.exact) return renderDidYouMean(h.word); }
      }
      showList(true); renderList(q);
    }
    function runQuery(q, enter) {
      clearTimeout(cgDebounce);
      const intent = brain().parse(q);
      showIntent(intent, q);
      if (enter && intent.type === 'command') { const f = cgList.querySelector('[role="option"]'); if (f) f.click(); }
    }
    function escClose(e) { hide(); if (e && e.preventDefault) e.preventDefault(); if (buddyBtn && buddyBtn.focus) buddyBtn.focus(); }

    function optionEl(it, idx) {
      const o = el('button', 'lb-cg-opt' + (it.type === 'guide' ? ' is-guide' : '')); o.type = 'button';
      o.setAttribute('role', 'option');
      o.setAttribute('id', 'lb-cg-opt-' + idx);
      o.setAttribute('aria-selected', 'false');
      o.appendChild(el('span', 'lb-cg-opt-l', it.label));
      if (it.type === 'guide') o.appendChild(el('span', 'lb-cg-opt-badge', 'rehber'));
      o.addEventListener('click', function () { if (it.pick) it.pick(); else selectItem(it); });
      return o;
    }

    function setStatus(text) { if (cgStatus) cgStatus.textContent = text || ''; }

    function renderList(query) {
      if (!cgList) return;
      cgList.innerHTML = ''; cgActive = -1;
      if (cgInput) cgInput.removeAttribute('aria-activedescendant');
      const q = (query || '').trim();
      const items = q ? matchCommands(q) : getCommands().slice(0, 6);
      if (!items.length) {
        // Geri dönüş metni listbox DIŞINDA (status bölgesinde) tutulur.
        setStatus('Bunu tam anlamadım. Şunlarda yardımcı olabilirim:');
        getCommands().slice(0, 4).forEach(function (c, i) { cgList.appendChild(optionEl(c, i)); });
        return;
      }
      setStatus('');
      items.forEach(function (it, i) { cgList.appendChild(optionEl(it, i)); });
    }

    function selectItem(it) {
      if (it.type === 'guide') {
        // Rehber açıklaması listbox dışında; listbox yalnızca "Götür beni" option'ını tutar.
        setStatus(it.help || '');
        cgList.innerHTML = ''; cgActive = -1;
        if (cgInput) cgInput.removeAttribute('aria-activedescendant');
        const go = optionEl({ label: 'Götür beni', type: 'action', run: it.run, pick: function () { runAndClose(it.run); } }, 0);
        go.classList.add('lb-cg-go');
        cgList.appendChild(go);
      } else {
        runAndClose(it.run);
      }
    }

    function runAndClose(run) { hide(); try { if (typeof run === 'function') run(); } catch (e) {} }

    function onCgKey(e) {
      if (!cgList) return;
      const opts = cgList.querySelectorAll('[role="option"]');
      const key = e && e.key;
      if (key === 'Escape') { escClose(e); return; }
      if (cgList.style.display === 'none') { if (key === 'Enter') { const q = cgInput.value.trim(); if (q) runQuery(q, true); if (e.preventDefault) e.preventDefault(); } return; }
      if (key === 'ArrowDown') { cgActive = Math.min(opts.length - 1, cgActive + 1); focusOpt(opts); if (e.preventDefault) e.preventDefault(); }
      else if (key === 'ArrowUp') { cgActive = Math.max(0, cgActive - 1); focusOpt(opts); if (e.preventDefault) e.preventDefault(); }
      else if (key === 'Enter') {
        const q = cgInput.value.trim();
        if (cgActive < 0 && q) runQuery(q, true);
        else { const t = opts[cgActive < 0 ? 0 : cgActive]; if (t && t.click) t.click(); }
        if (e.preventDefault) e.preventDefault();
      }
    }
    function focusOpt(opts) {
      let activeId = '';
      for (let i = 0; i < opts.length; i++) {
        const on = i === cgActive;
        opts[i].classList.toggle('is-active', on);
        opts[i].setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) { activeId = opts[i].getAttribute('id') || ''; if (opts[i].scrollIntoView) { try { opts[i].scrollIntoView({ block: 'nearest' }); } catch (e) {} } }
      }
      if (cgInput) { if (activeId) cgInput.setAttribute('aria-activedescendant', activeId); else cgInput.removeAttribute('aria-activedescendant'); }
    }

    function openConcierge() {
      cgBuild(); clearTimeout(hideT);
      if (ping) ping.style.display = 'none';
      if (bubble && bubble.classList.contains('is-on')) { bubble.classList.remove('is-on'); talk(false); }
      base = 'smile'; setFace('smile');
      if (cgInput) cgInput.value = '';
      setStatus(''); clearView(); showList(true);
      const rem = safe(function (b) { return b.reminder(snap()); });
      cgRemind.textContent = rem || ''; cgRemind.style.display = rem ? '' : 'none';
      renderPlan(); renderList('');
      conciergePanel.classList.add('is-on');
      // Odak, hareket tercihinden bağımsız olarak kutuya taşınır (klavye/SR erişimi).
      if (cgInput && cgInput.focus) { try { cgInput.focus(); } catch (e) {} }
    }

    function startTour() { ti = 0; build(); spot.classList.add('is-on'); tourStep(); }
    function tourStep() {
      const s = TOUR[ti], t = s && visible(s.sel);
      if (!s) { endTour(); hide(); return; }
      if (!t) { ti++; return tourStep(); }
      const r = t.getBoundingClientRect(), p = 8;
      hole.style.left = (r.left - p) + 'px'; hole.style.top = (r.top - p) + 'px';
      hole.style.width = (r.width + p * 2) + 'px'; hole.style.height = (r.height + p * 2) + 'px';
      const last = ti === TOUR.length - 1;
      say(s.t, [
        ...(ti > 0 ? [{ label: 'Geri', on: () => { ti--; tourStep(); } }] : []),
        { label: last ? 'Bitir' : 'İleri', pri: true, on: () => { if (last) { markSeen(); hide(); } else { ti++; tourStep(); } } }
      ], { sticky: true });
    }
    function endTour() { if (spot) spot.classList.remove('is-on'); }

    function pronounce(word) {
      happy(); say('“' + word + '” — dinle ve tekrar et.', [{ label: 'Tekrar', on: () => pronounce(word) }, { label: 'Kapat', on: hide }], { sticky: true });
      talk(true);
      try { if (typeof speakWord === 'function') speakWord(word, () => talk(false)); else talk(false); } catch (e) { talk(false); }
    }
    function react(kind) {
      const lines = { learned: 'Güzel! Bir kelime daha cebe girdi.', dailyDone: 'Harika — bugünün kelimelerini tamamladın! Serini sürdür.', quizPass: 'Çok iyi! Testten başarıyla çıktın.', streak: 'Serini bozmadın, böyle devam!' };
      happy(); say(lines[kind] || 'Harika gidiyorsun!', [{ label: 'Devam', pri: true, on: hide }]);
    }

    function init() {
      build();
      // Mevcut kullanıcının geçmişi ve geçilmiş eşikleri sessizce tohumlanır (kutlama seli olmaz).
      // İlk çalıştırmada geçilmiş eşikler sessizce tohumlanır; sonraki açılışlarda arada geçilenler gösterilir.
      const ms = safe(function (b) { backfill(b); return b.milestones(snap()); }) || [];
      refreshPing();
      if (ms.length && seen()) setTimeout(() => nudge(ms.join(' ')), 900);
      if (!seen()) {
        setTimeout(() => say('Merhaba, ben Mentor. Learnish’te sana yol göstereyim mi? Kısa bir tur atabiliriz.', [{ label: 'Turu başlat', pri: true, on: startTour }, { label: 'Şimdi değil', on: () => { markSeen(); hide(); } }], { sticky: true }), 900);
      }
    }
    function onView(viewName) {
      if (viewName === 'quiz' || viewName === 'flashcard') quiet();
      if (!built || !seen()) return;
      if (bubble.classList.contains('is-on')) return;
      let tips = {}; try { tips = JSON.parse(localStorage.getItem(TIP_KEY) || '{}'); } catch (e) {}
      if (tips[viewName] || !TIPS[viewName]) return;
      tips[viewName] = 1; try { localStorage.setItem(TIP_KEY, JSON.stringify(tips)); } catch (e) {}
      // Test ve kart ekranında düğmesiz (çalışmayı bölmez), diğerlerinde "Anladım"
      const study = viewName === 'quiz' || viewName === 'flashcard';
      const acts = study ? [] : [{ label: 'Anladım', pri: true, on: hide }];
      setTimeout(() => { if (!bubble.classList.contains('is-on')) say(TIPS[viewName], acts, { nudge: study }); }, 650);
    }

    return { init, onView, open, startTour, pronounce, react, say, hide, normalize, resolveWordLookup, getCommands, matchCommands, brain, buildSuggestions, openConcierge, showIntent,
      snap, nudge, quiet, studiedDays, onAnswer, onStudy, onRecovered, onLearned, onQuizEnd, runAction };
  })();

  // ==========================================================================
  // DEBUG YARDIMCILARI — Sadece geliştirme/test için (prod'da etki yoktur)
  // Kullanım: window.APP.debugAdvanceDay(1)  → uygulamayı 1 gün ileri al
  //           window.APP.debugResetDate()    → gerçek tarihe geri dön
  // ==========================================================================
  function debugAdvanceDay(n) {
    const days = (typeof n === 'number' && isFinite(n)) ? Math.round(n) : 1;
    try {
      const current = parseInt(sessionStorage.getItem('mk_debug_date_offset') || '0', 10) || 0;
      sessionStorage.setItem('mk_debug_date_offset', String(current + days));
      console.info('[Learnish] Tarih ' + (current + days > 0 ? '+' : '') + (current + days) + ' gün: ' + mkLocalDateKey());
    } catch (e) {}
    updateUI();
  }

  function debugResetDate() {
    try {
      sessionStorage.removeItem('mk_debug_date_offset');
      console.info('[Learnish] Tarih sıfırlandı (gerçek tarih): ' + mkLocalDateKey());
    } catch (e) {}
    updateUI();
  }

  window.APP = {
    isSourceCitation,
    displayExample,
    seedNotebookColor,
    enrollNotebookWord,
    getNotebookRecord,
    notebookInterval,
    rateNotebookColor,
    getTodayDateString,
    getUnlockedModuleWords,
    getNotebookDailyCount,
    setNotebookDailyCount,
    getNotebookStudyMode,
    setNotebookStudyMode,
    getNotebookReviewDueCount,
    getNotebookNewAvailableCount,
    buildNotebookDailySet,
    startNotebookFlashcards,
    rateFlashcard,
    rateCurrentFlashcardByKey,
    getNotebookCandidates,
    notebookArchiveLabel,
    archiveNotebookWord,
    shouldOfferLevelUpTest,
    startNotebookLevelUpTest,
    renderNotebooksView,
    calculateSRS,
    openSettingsModal,
    closeSettingsModal,
    handleFabAction,
    speakWord,
    openCurriculumModal,
    openModesModal,
    closeModals,
    switchModuleAndClose,
    selectModuleAndGo,
    switchViewAndClose,
    startQuizSession,
    toggleLearned,
    toggleWordLearned: toggleLearned,
    toggleReview,
    toggleWordReview: toggleReview,
    toggleStarred,
    toggleWordFavorite: toggleStarred,
    markFlashcardKnown,
    markFlashcardReview,
    markFlashcardSRS,
    nextFlashcard,
    prevFlashcard,
    shuffleFlashcards,
    unshuffleFlashcards,
    startDailyFlashcards,
    startDailyQuiz,
    startPastDaysFlashcards,
    startPastDaysQuiz,
    startSRSDueFlashcards,
    startSRSDueQuiz,
    startMistakeFlashcards,
    startMistakeQuiz,
    getSRSDueWords,
    getActiveMistakeWords,
    getSRSStats,
    getMistakeStats,
    exportProgress,
    importProgress,
    handleImportFile,
    resetProgress,
    checkFlexibleAnswer,
    goToTodayMEBDay,
    startQuiz,
    handleQuizAnswer,
    nextQuizQuestion,
    resumeQuiz,
    discardSavedQuiz,
    quitQuiz,
    replayQuizAudio,
    triggerQuizSpeaking,
    retryQuizSpeaking,
    installSpeechModel,
    skipQuizSpeaking,
    openSpeechCoach,
    closeSpeechCoach,
    toggleCoachAccent,
    toggleCoachListening,
    toggleCoachSelfRecording,
    startCoachListening,
    stopCoachListening,
    evaluatePronunciation,
    renderFlashcardView,
    renderQuizView,
    renderDirectoryView,
    searchDirectory,
    getFilteredDirectoryWords,
    libraryLetterOf,
    buildLibraryIndex,
    spineToneClass,
    spineHeightPx,
    spineLabel,
    shelfRulerGroups,
    libraryRulerActiveIndex,
    selectLibraryLetter,
    appendLibraryBooks,
    jumpLibraryRuler,
    openLibraryBook,
    closeLibraryBook,
    turnLibraryPage,
    openLibrarySearch,
    closeLibrarySearch,
    renderLibrarySuggestions,
    pickLibrarySuggestion,
    setLibraryFilter,
    libraryFilterSummary,
    openLibraryFilters,
    closeLibraryFilters,
    librarySuggest,
    clearDirectoryFilters,
    resetAllProgress,
    switchView,
    switchModule,
    switchGrammarGrade,
    openGrammarPoint,
    startGrammarPractice,
    answerGrammarPractice,
    closeGrammarPractice,
    speakCurrentWord,
    retestDebugWord,
    selectHeatmapUnit,
    updateContextCanopy,
    openGradeModal,
    closeGradeModal,
    switchGrade,
    openClassifierForWord,
    closeClassifierModal,
    goToCurriculumUnit,
    changeScheduleWeek,
    goToTodayCurriculumWeek,
    toggleCurriculumOutcomes,
    goHome,
    goBack,
    openPdfStudio,
    closePdfStudio,
    updatePdfStudioOption,
    reshufflePdfQuiz,
    buildQuizModel,
    printWorksheet,
    downloadWorksheetHtml,
    generateWorksheetHTML,
    getWorksheetTargetWords,
    isYDSWord,
    isOxfordWord,
    resolveCurriculumWord,
    lookupCurriculumWord,
    getActiveGradePool,
    gradeWordMeta,
    getSchoolDayIndex,
    getMEBCalendarInfo,
    pickDistractors,
    PDF_STUDIO_STATE,
    openModulesModal,
    openReviewQueue,
    toggleNotebook,
    pickQuizMode,
    setLibraryView,
    nextGrammarPractice,
    setFlashcardFocus,
    exitFocusSession,
    closeModulesModal,
    renderModulesModalContent,
    openFeedbackModal,
    closeFeedbackModal,
    updateFeedbackTelemetryPreview,
    getFeedbackTelemetryString,
    toggleTelemetryInReport,
    showFeedbackStatus,
    buildFeedbackReport,
    sendFeedbackViaMail,
    sbSetCount, sbTypeCount, sbCheckCount, sbSetTab, sbSetFilter, sbPrint, sbSetTheme, sbSetTopic, sbStart, sbResume, sbAnswer, sbNext, sbFinish, sbNew, sbSetting, sbSendMail, sbMailUrl, sbCsv,
    sendFeedbackViaWhatsApp,
    copyFeedbackToClipboard,
    getState: () => STATE,
    playSound,
    syncFocusMode,
    // Spelling Bee köprüsü: ortak konuşma tanıma motoru (motorun kendisi değişmez; çağrı anında çözülür)
    speech: {
      start: (opts) => startSpeechSession(opts),
      stop: () => stopSpeechSession(),
      cancel: () => cancelSpeechSession(),
      environmentProblem: () => getSpeechEnvironmentProblem(),
      renderLevelBars: (el, lvl) => renderLevelBars(el, lvl),
      resetLevelBars: (el) => resetLevelBars(el)
    },
    buddy: Buddy,
    applyMentorQuizResult,
    startMentorQuiz,
    getMentorStudiedDays,
    debugAdvanceDay,
    debugResetDate
  };

  function initStaticHandlers() {
    function bind(id, event, fn) {
      var el = document.getElementById(id);
      if (el) el.addEventListener(event, fn);
    }
    bind('sw-update-btn',               'click',  function() { window.APP.applySwUpdate(); });
    bind('sw-update-dismiss',           'click',  function() { var b = document.getElementById('sw-update-banner'); if (b) b.hidden = true; });
    bind('header-route-pill-btn',       'click',  function() { window.APP.openGradeModal(); });
    bind('header-modules-btn',          'click',  function() { window.APP.openModulesModal(); });
    bind('modules-close-btn',           'click',  function() { window.APP.closeModulesModal(); });
    bind('pdf-header-btn',              'click',  function() { window.APP.openPdfStudio(); });
    bind('header-feedback-btn',         'click',  function() { window.APP.openFeedbackModal(); });
    bind('header-profile-trigger',      'click',  function() { window.APP.openSettingsModal(); });
    bind('rail-toggle-btn',             'click',  toggleRail);
    bind('rail-coach-btn',              'click',  function() { window.APP.openSpeechCoach('pronunciation'); });
    bind('rail-srs-btn',                'click',  function() { openReviewQueue('srs'); });
    bind('rail-mistakes-btn',           'click',  function() { openReviewQueue('mistakes'); });
    bind('cmd-search-btn',              'click',  function() { Buddy.open(); });
    bind('focus-exit-btn',              'click',  exitFocusSession);
    try { document.documentElement.classList.toggle('rail-compact', localStorage.getItem('learnish_rail_compact') === '1'); } catch (e) {}
    syncRailToggle();
    bind('floating-center-fab',         'click',  function() { window.APP.handleFabAction(); });
    bind('settings-close-btn',          'click',  function() { window.APP.closeSettingsModal(); });
    bind('settings-shortcut-directory', 'click',  function() { window.APP.switchViewAndClose('directory'); });
    bind('settings-shortcut-stats',     'click',  function() { window.APP.switchViewAndClose('stats'); });
    bind('settings-shortcut-feedback',  'click',  function() { window.APP.openFeedbackModal(); });
    bind('data-export-btn',             'click',  function() { window.APP.exportProgress(); });
    bind('data-import-btn',             'click',  function() { window.APP.importProgress(); });
    bind('data-reset-btn',              'click',  function() { window.APP.resetProgress(); });
    bind('import-file-input',           'change', function() { window.APP.handleImportFile(this); });
    bind('grade-close-btn',             'click',  function() { window.APP.closeGradeModal(); });
    bind('classifier-close-btn',        'click',  function() { window.APP.closeClassifierModal(); });
    bind('pdf-close-btn',               'click',  function() { window.APP.closePdfStudio(); });
    bind('feedback-close-btn',          'click',  function() { window.APP.closeFeedbackModal(); });
    bind('feedback-include-telemetry',  'change', function() { window.APP.toggleTelemetryInReport(this.checked); });
    bind('feedback-mail-btn',           'click',  function() { window.APP.sendFeedbackViaMail(); });
    bind('feedback-whatsapp-btn',       'click',  function() { window.APP.sendFeedbackViaWhatsApp(); });
    bind('feedback-copy-btn',           'click',  function() { window.APP.copyFeedbackToClipboard(); });
  }

  document.addEventListener('DOMContentLoaded', initApp);
  document.addEventListener('DOMContentLoaded', initStaticHandlers);
})();
