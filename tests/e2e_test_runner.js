#!/usr/bin/env node
/**
 * ============================================================================
 * LEARNISH E2E & FUNCTIONAL TEST RUNNER (tests/e2e_test_runner.js)
 * ============================================================================
 * 
 * Standalone, hermetic, zero-external-dependency E2E and functional test suite
 * for Learnish (MEB, YDS & The Oxford 5000 English learning platform).
 * 
 * Implements 4 Tiers of verification:
 *   - Tier 1: Feature Coverage (>=5 tests per major feature across 7 features)
 *   - Tier 2: Boundary & Corner Cases (empty inputs, invalid routes, boundary grades)
 *   - Tier 3: Cross-Feature Combinations (module transitions, theme + modals, SRS stats)
 *   - Tier 4: Real-World Scenarios (complete study flow, full quiz session, bundle sync)
 * 
 * Execution:
 *   node tests/e2e_test_runner.js
 *   node tests/e2e_test_runner.js --strict
 *   node tests/e2e_test_runner.js --tier=1,4
 *   node tests/e2e_test_runner.js --filter=quiz
 * ============================================================================
 */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Paths to application assets
const PROJECT_ROOT = path.resolve(__dirname, '..');
const INDEX_HTML_PATH = path.join(PROJECT_ROOT, 'index.html');
const APP_CSS_PATH = path.join(PROJECT_ROOT, 'app.css');
const APP_JS_PATH = path.join(PROJECT_ROOT, 'app.js');
const CURRICULUM_DATA_PATH = path.join(PROJECT_ROOT, 'curriculum-data.js');
const WORDS_DATA_PATH = path.join(PROJECT_ROOT, 'words-data.js');
const BUNDLE_HTML_PATH = path.join(PROJECT_ROOT, 'Learnish_Tek_Dosya_Web_App.html');

// CLI Arguments
const args = process.argv.slice(2);
const IS_STRICT = args.includes('--strict');
const TIER_FILTER_ARG = args.find(a => a.startsWith('--tier='));
const NAME_FILTER_ARG = args.find(a => a.startsWith('--filter='));
const ALLOWED_TIERS = TIER_FILTER_ARG ? TIER_FILTER_ARG.split('=')[1].split(',').map(Number) : null;
const NAME_FILTER = NAME_FILTER_ARG ? NAME_FILTER_ARG.split('=')[1].toLowerCase() : null;

// ANSI Colors for clean terminal output
const COLORS = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  white: '\x1b[37m'
};

// ============================================================================
// 1. HERMETIC BROWSER SANDBOX & MOCK DOM
// ============================================================================

class MockClassList {
  constructor(className = '') {
    this._classes = new Set(className.split(/\s+/).filter(Boolean));
  }
  add(...classes) {
    classes.forEach(c => c && this._classes.add(c));
  }
  remove(...classes) {
    classes.forEach(c => this._classes.delete(c));
  }
  toggle(cls, force) {
    if (force === undefined) force = !this._classes.has(cls);
    if (force) this._classes.add(cls);
    else this._classes.delete(cls);
    return force;
  }
  contains(cls) {
    return this._classes.has(cls);
  }
  toString() {
    return Array.from(this._classes).join(' ');
  }
}

class MockElement {
  constructor(tagName = 'div', id = '', className = '', registry = null) {
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.className = className;
    this.classList = new MockClassList(className);
    this.attributes = new Map();
    this.children = [];
    this._innerHTML = '';
    this.innerText = '';
    this.textContent = '';
    this._value = '';
    this.checked = false;
    this.style = {};
    this.listeners = {};
    this.parentElement = null;
    this._registry = registry;

    if (id) {
      this.attributes.set('id', id);
      if (registry) registry.set(id, this);
    }
    if (className) this.attributes.set('class', className);
  }

  get value() { return this._value; }
  set value(v) { this._value = String(v); }

  setAttribute(name, val) {
    const sVal = String(val);
    this.attributes.set(name, sVal);
    if (name === 'id') {
      this.id = sVal;
      if (this._registry) this._registry.set(sVal, this);
    } else if (name === 'class') {
      this.className = sVal;
      this.classList = new MockClassList(sVal);
    } else if (name === 'value') {
      this._value = sVal;
    } else if (name === 'style') {
      sVal.split(';').forEach(rule => {
        const parts = rule.split(':');
        const k = parts[0] ? parts[0].trim() : '';
        const v = parts[1] ? parts.slice(1).join(':').trim() : '';
        if (k && v) {
          const camelK = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          this.style[camelK] = v;
        }
      });
    }
  }

  getAttribute(name) {
    if (name === 'class') return this.classList.toString();
    if (name === 'id') return this.id;
    if (name === 'value') return this._value;
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }

  hasAttribute(name) {
    return this.attributes.has(name);
  }

  removeAttribute(name) {
    this.attributes.delete(name);
  }

  appendChild(child) {
    this.children.push(child);
    if (child && typeof child === 'object') {
      child.parentElement = this;
    }
    return child;
  }

  remove() {
    if (this.parentElement && Array.isArray(this.parentElement.children)) {
      this.parentElement.children = this.parentElement.children.filter(ch => ch !== this);
    }
  }

  addEventListener(event, fn) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(fn);
  }

  removeEventListener(event, fn) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(f => f !== fn);
    }
  }

  dispatchEvent(evt) {
    evt.target = this;
    const list = this.listeners[evt.type] || [];
    list.forEach(fn => fn(evt));
  }

  click() {
    this.dispatchEvent({
      type: 'click',
      target: this,
      preventDefault: () => {},
      stopPropagation: () => {}
    });
  }

  focus() {}
  blur() {}
  scrollIntoView() {}
  getBoundingClientRect() { return { top: 0, left: 0, width: 100, height: 100 }; }

  closest(selector) {
    let cur = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  matches(selector) {
    if (!selector) return false;
    if (selector.startsWith('#')) return this.id === selector.slice(1);
    if (selector.startsWith('.')) return this.classList.contains(selector.slice(1));
    if (selector.includes('[')) {
      // Supports [attr], [attr="val"]/[attr='val'] (exact) and [attr*="val"]/[attr*='val'] (substring);
      // the quoted-value alternation lets the value itself contain the other quote character
      // (e.g. an onclick handler's single-quoted string argument inside a double-quoted selector value).
      const m = selector.match(/\[([a-zA-Z0-9_-]+)(\*=|=)?(?:"([^"]*)"|'([^']*)')?\]/);
      if (m) {
        const attr = m[1];
        const op = m[2];
        const val = m[3] !== undefined ? m[3] : m[4];
        if (!op) return this.hasAttribute(attr);
        const actual = this.getAttribute(attr);
        if (actual == null) return false;
        return op === '*=' ? actual.includes(val) : actual === val;
      }
    }
    return this.tagName.toLowerCase() === selector.toLowerCase();
  }

  querySelector(sel) {
    const list = this.querySelectorAll(sel);
    return list.length > 0 ? list[0] : null;
  }

  querySelectorAll(sel) {
    const results = [];
    const walk = (node) => {
      for (const ch of node.children) {
        if (ch.matches(sel)) results.push(ch);
        walk(ch);
      }
    };
    walk(this);
    return results;
  }

  get innerHTML() { return this._innerHTML; }
  set innerHTML(html) {
    this._innerHTML = html;
    this.children = [];
    
    // Parse child tags from HTML
    const tagRegex = /<([a-zA-Z0-9]+)([^>]*)>([\s\S]*?)<\/\1>|<([a-zA-Z0-9]+)([^>]*)\/?>/g;
    let match;
    const self = this;
    const parseTag = (tag, attrsStr, inner) => {
      const idMatch = attrsStr.match(/id=[\"']([^\"']+)[\"']/);
      const classMatch = attrsStr.match(/class=[\"']([^\"']+)[\"']/);
      const dataViewMatch = attrsStr.match(/data-view=[\"']([^\"']+)[\"']/);
      const dataModuleMatch = attrsStr.match(/data-module=[\"']([^\"']+)[\"']/);
      const valueMatch = attrsStr.match(/value=[\"']([^\"']+)[\"']/);
      // onclick values routinely hold single-quoted JS string args (e.g. switchView('grammar')),
      // so this is matched against double quotes specifically rather than the generic [^"'] pattern above.
      const onclickMatch = attrsStr.match(/onclick="([^"]*)"/);
      const id = idMatch ? idMatch[1] : '';
      const cls = classMatch ? classMatch[1] : '';

      const child = new MockElement(tag, id, cls, self._registry);
      child.parentElement = self;
      if (dataViewMatch) child.setAttribute('data-view', dataViewMatch[1]);
      if (dataModuleMatch) child.setAttribute('data-module', dataModuleMatch[1]);
      if (valueMatch) child.value = valueMatch[1];
      if (onclickMatch) child.setAttribute('onclick', onclickMatch[1]);

      if (tag.toLowerCase() === 'select' && inner) {
        const optRegex = /<option[^>]*value=[\"']([^\"']+)[\"'][^>]*>/g;
        let om;
        let firstOpt = null;
        let selectedOpt = null;
        while ((om = optRegex.exec(inner)) !== null) {
          if (!firstOpt) firstOpt = om[1];
          if (om[0].includes('selected')) selectedOpt = om[1];
        }
        child.value = selectedOpt || firstOpt || '';
      }
      self.children.push(child);
      if (id && self._registry) self._registry.set(id, child);
    };

    while ((match = tagRegex.exec(html)) !== null) {
      if (match[1]) {
        parseTag(match[1], match[2], match[3]);
      } else if (match[4]) {
        parseTag(match[4], match[5], '');
      }
    }
  }
}

// Pre-load static databases once for lightning performance
const staticDbSandbox = { window: {}, globalThis: {} };
staticDbSandbox.window = staticDbSandbox;
staticDbSandbox.globalThis = staticDbSandbox;

const rawCurriculumCode = fs.readFileSync(CURRICULUM_DATA_PATH, 'utf8');
const rawWordsCode = fs.readFileSync(WORDS_DATA_PATH, 'utf8');
const rawGrammarDataCode = fs.readFileSync(path.join(PROJECT_ROOT, 'grammar-data.js'), 'utf8');
const rawMentorCode = fs.readFileSync(path.join(PROJECT_ROOT, 'mentor.js'), 'utf8');
const rawGrammarCode = fs.readFileSync(path.join(PROJECT_ROOT, 'grammar.js'), 'utf8');
const rawAppJsCode = fs.readFileSync(APP_JS_PATH, 'utf8');
const rawIndexHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
const rawAppCss = fs.readFileSync(APP_CSS_PATH, 'utf8');

vm.runInNewContext(rawCurriculumCode, staticDbSandbox);
vm.runInNewContext(rawWordsCode, staticDbSandbox);

const SHARED_CURRICULUM_DATA = staticDbSandbox.CURRICULUM_DATA;
const SHARED_CURRICULUM_CLASSIFIER = staticDbSandbox.CURRICULUM_CLASSIFIER;
const SHARED_CURRICULUM_DICTIONARY = staticDbSandbox.CURRICULUM_DICTIONARY;
const SHARED_ACADEMIC_CALENDAR = staticDbSandbox.ACADEMIC_CALENDAR;
const SHARED_WORDS_DATA = staticDbSandbox.WORDS_DATA;
const SHARED_THEMES_DATA = staticDbSandbox.THEMES_DATA;

/**
 * Creates a fresh, isolated execution sandbox for a single test.
 */
function createFreshAppEnvironment(options = {}) {
  const elementRegistry = new Map();
  const allElements = [];

  const docElement = new MockElement('html', '', '', elementRegistry);
  const headElement = new MockElement('head', '', '', elementRegistry);
  const bodyElement = new MockElement('body', '', '', elementRegistry);
  docElement.children.push(headElement, bodyElement);
  allElements.push(docElement, headElement, bodyElement);

  // Parse all static tags from index.html into DOM
  const tagRegex = /<([a-zA-Z0-9]+)([^>]*)>/g;
  let m;
  while ((m = tagRegex.exec(rawIndexHtml)) !== null) {
    const tagName = m[1];
    const attrs = m[2];
    const idMatch = attrs.match(/id=[\"']([^\"']+)[\"']/);
    const classMatch = attrs.match(/class=[\"']([^\"']+)[\"']/);
    const dataViewMatch = attrs.match(/data-view=[\"']([^\"']+)[\"']/);
    const dataModuleMatch = attrs.match(/data-module=[\"']([^\"']+)[\"']/);
    const nameMatch = attrs.match(/name=[\"']([^\"']+)[\"']/);
    const contentMatch = attrs.match(/content=[\"']([^\"']+)[\"']/);
    const styleMatch = attrs.match(/style=[\"']([^\"']+)[\"']/);

    const el = new MockElement(tagName, idMatch ? idMatch[1] : '', classMatch ? classMatch[1] : '', elementRegistry);
    if (dataViewMatch) el.setAttribute('data-view', dataViewMatch[1]);
    if (dataModuleMatch) el.setAttribute('data-module', dataModuleMatch[1]);
    if (nameMatch) el.setAttribute('name', nameMatch[1]);
    if (contentMatch) el.setAttribute('content', contentMatch[1]);
    if (styleMatch) el.setAttribute('style', styleMatch[1]);
    bodyElement.children.push(el);
    allElements.push(el);
  }

  // Mock In-Memory Storage
  const storageMap = Object.assign({}, options.initialStorage || {});
  const localStorageMock = {
    getItem: (k) => storageMap[k] !== undefined ? storageMap[k] : null,
    setItem: (k, v) => { storageMap[k] = String(v); },
    removeItem: (k) => { delete storageMap[k]; },
    clear: () => { Object.keys(storageMap).forEach(k => delete storageMap[k]); },
    _dump: () => Object.assign({}, storageMap)
  };

  const domListeners = {};

  // allElements only models the static index.html scaffold plus elements created via
  // document.createElement; a container's dynamically-assigned `el.innerHTML = '<big template>'`
  // (the common app.js view-render pattern) is parsed just one level deep (see MockElement's
  // innerHTML setter above), so a deeply-nested node inside it is never instantiated as its own
  // MockElement. For an attribute selector (e.g. finding a button by its onclick handler) that
  // would otherwise need to reach inside such a template, fall back to a textual scan of every
  // container's raw assigned HTML. This only returns a presence marker (truthy stub), sufficient
  // for existence checks; it never attempts to reconstruct the matched element itself.
  function findInDynamicHtml(sel) {
    const m = sel.match(/^\[([a-zA-Z0-9_-]+)(\*=|=)?(?:"([^"]*)"|'([^']*)')?\]$/);
    if (!m || !m[2]) return null; // only attribute selectors with an explicit operator+value are supported here
    const attr = m[1], op = m[2], val = m[3] !== undefined ? m[3] : m[4];
    const escaped = val.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const valueRe = new RegExp(attr + '=["\']' + (op === '*=' ? '[^"\']*' + escaped + '[^"\']*' : escaped) + '["\']');
    for (const el of allElements) {
      if (el._innerHTML && valueRe.test(el._innerHTML)) return { __dynamicHtmlMatch: true, tagName: 'UNKNOWN' };
    }
    return null;
  }

  const documentMock = {
    documentElement: docElement,
    head: headElement,
    body: bodyElement,
    getElementById: (id) => elementRegistry.get(id) || null,
    querySelector: (sel) => {
      if (sel.startsWith('#')) return elementRegistry.get(sel.slice(1)) || null;
      if (sel === 'meta[name="theme-color"]') {
        return allElements.find(el => el.tagName === 'META' && el.getAttribute('name') === 'theme-color') || null;
      }
      for (const el of allElements) {
        if (el.matches(sel)) return el;
      }
      return findInDynamicHtml(sel);
    },
    querySelectorAll: (sel) => {
      const found = allElements.filter(el => el.matches(sel));
      if (found.length) return found;
      const dyn = findInDynamicHtml(sel);
      return dyn ? [dyn] : [];
    },
    createElement: (tag) => {
      const el = new MockElement(tag, '', '', elementRegistry);
      allElements.push(el);
      return el;
    },
    addEventListener: (event, fn) => {
      if (!domListeners[event]) domListeners[event] = [];
      domListeners[event].push(fn);
    },
    removeEventListener: (event, fn) => {
      if (domListeners[event]) domListeners[event] = domListeners[event].filter(f => f !== fn);
    },
    dispatchEvent: (evt) => {
      const list = domListeners[evt.type] || [];
      list.forEach(fn => fn(evt));
    },
    // Gerçek API gibi ready/finished/updateCallbackDone sözleri döndürür (app.js switchView bunları kullanır)
    startViewTransition: (cb) => {
      if (cb) cb();
      const done = Promise.resolve();
      return { ready: done, finished: done, updateCallbackDone: done, skipTransition() {} };
    }
  };

  const spokenUtterances = [];
  const soundPlayedLog = [];

  const windowMock = {
    document: documentMock,
    location: {
      hash: options.initialHash || '#home',
      href: `http://localhost/index.html${options.initialHash || '#home'}`,
      pathname: '/index.html',
      search: '',
      protocol: 'http:',
      hostname: 'localhost'
    },
    history: {
      pushState: (st, t, u) => {
        windowMock.location.hash = u.startsWith('#') ? u : '#' + u;
      },
      replaceState: () => {}
    },
    localStorage: localStorageMock,
    sessionStorage: localStorageMock,
    navigator: {
      userAgent: 'LearnishNodeE2ETestEngine/1.0',
      serviceWorker: { controller: null, register: () => Promise.resolve({ addEventListener() {}, installing: null, waiting: null }), addEventListener() {}, removeEventListener() {} }
    },
    speechSynthesis: options.speechSynthesis !== undefined ? options.speechSynthesis : {
      speak: (utt) => spokenUtterances.push(utt),
      cancel: () => {},
      getVoices: () => []
    },
    SpeechSynthesisUtterance: function (text) {
      this.text = text;
      this.lang = 'en-US';
      this.rate = 1.0;
    },
    Audio: class {
      constructor(src) { this.src = src; }
      play() {
        soundPlayedLog.push(this.src);
        return Promise.resolve();
      }
      pause() {}
    },
    Image: class {
      constructor() { this._src = ''; }
      set src(v) { this._src = v; }
      get src() { return this._src; }
    },
    confirm: () => true,
    alert: (msg) => { windowMock.__lastAlert = msg; },
    prompt: () => '',
    print: () => { windowMock.__printed = true; },
    URL: {
      createObjectURL: (blob) => 'blob:mock-url-' + Math.random().toString(36).slice(2),
      revokeObjectURL: () => {}
    },
    Blob: class {
      constructor(parts, opts) {
        this.parts = parts;
        this.opts = opts;
      }
    },
    addEventListener: (evt, fn) => {
      if (!domListeners[evt]) domListeners[evt] = [];
      domListeners[evt].push(fn);
    },
    removeEventListener: (evt, fn) => {
      if (domListeners[evt]) domListeners[evt] = domListeners[evt].filter(f => f !== fn);
    },
    dispatchEvent: (evt) => {
      const list = domListeners[evt.type] || [];
      list.forEach(fn => fn(evt));
    },
    setTimeout: (cb, ms) => {
      if (options.immediateTimers) { cb(); return 1; }
      return setTimeout(cb, ms);
    },
    clearTimeout: clearTimeout,
    setInterval: setInterval,
    clearInterval: clearInterval,
    matchMedia: (query) => ({
      matches: !!options.reducedMotion && /prefers-reduced-motion:\s*reduce/.test(String(query)),
      media: String(query),
      addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}
    }),
    requestAnimationFrame: (cb) => setTimeout(cb, 16),
    cancelAnimationFrame: (id) => clearTimeout(id),
    CURRICULUM_DATA: SHARED_CURRICULUM_DATA,
    CURRICULUM_CLASSIFIER: SHARED_CURRICULUM_CLASSIFIER,
    CURRICULUM_DICTIONARY: SHARED_CURRICULUM_DICTIONARY,
    ACADEMIC_CALENDAR: SHARED_ACADEMIC_CALENDAR,
    WORDS_DATA: SHARED_WORDS_DATA,
    THEMES_DATA: SHARED_THEMES_DATA,
    __spokenUtterances: spokenUtterances,
    __soundPlayedLog: soundPlayedLog
  };
  windowMock.window = windowMock;

  const sandbox = {
    window: windowMock,
    document: documentMock,
    localStorage: localStorageMock,
    navigator: windowMock.navigator,
    history: windowMock.history,
    location: windowMock.location,
    speechSynthesis: windowMock.speechSynthesis,
    SpeechSynthesisUtterance: windowMock.SpeechSynthesisUtterance,
    Audio: windowMock.Audio,
    Image: windowMock.Image,
    Blob: windowMock.Blob,
    URL: windowMock.URL,
    confirm: windowMock.confirm,
    alert: windowMock.alert,
    setTimeout: windowMock.setTimeout,
    clearTimeout: windowMock.clearTimeout,
    matchMedia: windowMock.matchMedia,
    setInterval: windowMock.setInterval,
    clearInterval: windowMock.clearInterval,
    CURRICULUM_DATA: SHARED_CURRICULUM_DATA,
    CURRICULUM_CLASSIFIER: SHARED_CURRICULUM_CLASSIFIER,
    CURRICULUM_DICTIONARY: SHARED_CURRICULUM_DICTIONARY,
    ACADEMIC_CALENDAR: SHARED_ACADEMIC_CALENDAR,
    WORDS_DATA: SHARED_WORDS_DATA,
    THEMES_DATA: SHARED_THEMES_DATA,
    console: {
      log: () => {},
      warn: () => {},
      error: () => {},
      info: () => {}
    }
  };
  sandbox.global = sandbox;
  sandbox.globalThis = sandbox;

  // Evaluate grammar-data.js, mentor.js (brain), grammar.js, then app.js in sandbox
  vm.runInNewContext(rawGrammarDataCode, sandbox);
  windowMock.GRAMMAR_POINTS = sandbox.GRAMMAR_POINTS;
  windowMock.GRAMMAR_ITEMS = sandbox.GRAMMAR_ITEMS;
  vm.runInNewContext(rawMentorCode, sandbox);
  windowMock.MENTOR = sandbox.MENTOR;
  vm.runInNewContext(rawGrammarCode, sandbox);
  windowMock.GRAMMAR = sandbox.GRAMMAR;
  vm.runInNewContext(rawAppJsCode, sandbox);

  // Trigger DOMContentLoaded
  const domLoaded = domListeners['DOMContentLoaded'] || [];
  domLoaded.forEach(fn => fn());

  return {
    sandbox,
    window: windowMock,
    document: documentMock,
    APP: windowMock.APP,
    localStorage: localStorageMock,
    navigator: windowMock.navigator,
    spokenUtterances,
    soundPlayedLog,
    elementRegistry
  };
}

// ============================================================================
// 2. ASSERTION ENGINE
// ============================================================================

function assert(condition, message = 'Assertion failed') {
  if (!condition) {
    throw new Error(message);
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message || 'assertEqual failed'}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

function assertDeepEqual(actual, expected, message) {
  const actualStr = JSON.stringify(actual);
  const expectedStr = JSON.stringify(expected);
  if (actualStr !== expectedStr) {
    throw new Error(`${message || 'assertDeepEqual failed'}: expected ${expectedStr}, got ${actualStr}`);
  }
}

function assertIncludes(haystack, needle, message) {
  if (!haystack || !haystack.includes(needle)) {
    throw new Error(`${message || 'assertIncludes failed'}: expected "${needle}" to be included`);
  }
}

// ============================================================================
// 3. TEST SUITE RUNNER FRAMEWORK
// ============================================================================

const TEST_REGISTRY = [];

function registerTest(tier, category, name, testFn, options = {}) {
  TEST_REGISTRY.push({
    tier,
    category,
    name,
    testFn,
    knownDefect: options.knownDefect || null,
    milestone: options.milestone || null
  });
}

// ============================================================================
// 4. TEST DEFINITIONS: TIER 1 - FEATURE COVERAGE (>=5 TESTS PER FEATURE)
// ============================================================================

// --- 1.1 Navigation Tabs & Canopy (7 Tests) ---

registerTest(1, 'Navigation & Canopy', 'test_nav_home_view_activation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('home');
  assertEqual(env.APP.getState().currentView, 'home', 'currentView should be home');
  const homeSection = env.document.getElementById('view-home');
  assert(homeSection.classList.contains('active'), '#view-home section should have active class');
  const greetingTitle = env.document.getElementById('header-user-title');
  assert(greetingTitle, '#header-user-title should exist in header');
  assert(!env.document.getElementById('context-canopy'), '#context-canopy should be removed from DOM');
});

registerTest(1, 'Navigation & Canopy', 'test_nav_home_view_orientation_and_modules_guide', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('home');
  const homeSection = env.document.getElementById('view-home');
  // Home was redesigned (393d74a) into a route-card guide + quick-access grid + pedagogy station.
  // Guard the *intent*: orient the user to every module, the methodology, and key features.
  assert(homeSection.innerHTML.includes('Aktif Rotanı Seç') || homeSection.innerHTML.includes('ÖĞRENME ROTASI'), 'Home view should contain the module-route guide section');
  assert(homeSection.innerHTML.includes('MEB Türkiye Yüzyılı Maarif Modeli'), 'Home view should describe MEB module');
  assert(homeSection.innerHTML.includes('YDS, YÖKDİL, YDT'), 'Home view should describe YDS module');
  assert(homeSection.innerHTML.includes('Kelime Kütüphanesi'), 'Home view should describe Library module');
  assert(homeSection.innerHTML.includes('TEKRAR VE HATA DEFTERİ') || homeSection.innerHTML.includes('Tekrar ve Hata Defteri'), 'Home view should provide the spaced-repetition / mistake-review station');
  assert(homeSection.innerHTML.includes('AI Speaking &amp; Telaffuz Koçu') || homeSection.innerHTML.includes('Telaffuz'), 'Home view should showcase speaking coach feature');
  assert(homeSection.innerHTML.includes('PDF &amp; Çalışma Kağıdı Stüdyosu') || homeSection.innerHTML.includes('PDF'), 'Home view should showcase PDF studio feature');
});

registerTest(1, 'Navigation & Canopy', 'test_home_route_card_select_module_action', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('home');
  assertEqual(env.APP.getState().activeModule, 'maarif', 'Default module should be maarif');
  
  // Select YDS from home guide card
  env.APP.selectModuleAndGo('yds');
  assertEqual(env.APP.getState().activeModule, 'yds', 'activeModule should switch to yds');
  assertEqual(env.APP.getState().currentView, 'daily', 'currentView should transition to daily');
});

registerTest(1, 'Navigation & Canopy', 'test_nav_daily_view_activation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('daily');
  assertEqual(env.APP.getState().currentView, 'daily', 'currentView should be daily');
  const dailySection = env.document.getElementById('view-daily');
  assert(dailySection.classList.contains('active'), '#view-daily should have active class');
  const greetingLabel = env.document.getElementById('header-greeting-label');
  assert(greetingLabel && greetingLabel.textContent.includes('GÜNLÜK ÇALIŞMA'), 'Header greeting label should reflect daily view');
});

registerTest(1, 'Navigation & Canopy', 'test_curriculum_outcomes_and_focus_untruncated', () => {
  const env = createFreshAppEnvironment();
  const sched = env.window.CURRICULUM_CLASSIFIER.getWeekByNumber(5, 10);
  assert(sched, 'Schedule for 5th grade week 10 must exist');
  assert(!sched.focus.includes('revisi'), 'Focus must not be arbitrarily truncated at "revisi"');
  assertEqual(sched.focus, 'Classroom rules and language; school subjects; timetables; classroom objects; days of the week; time', 'Focus should be clean extracted sub-themes');
  assert(Array.isArray(sched.outcomesList), 'outcomesList must be an array');
  assertEqual(sched.outcomesList.length, 23, 'Theme 2 should have exactly 23 full outcomes');
  assertEqual(sched.outcomesList[0].code, 'ENG.5.2.L1', 'First outcome must be ENG.5.2.L1');
  assertEqual(sched.outcomesList[sched.outcomesList.length - 1].code, 'ENG.5.2.S6', 'Last outcome must be ENG.5.2.S6');
  assert(sched.outcomesList[0].text.length > 50, 'Outcome text must be complete and informative');
});

registerTest(1, 'Navigation & Canopy', 'test_daily_view_curriculum_outcomes_drawer_and_toggle', () => {
  const env = createFreshAppEnvironment();
  // Grade 5's day 46 (10 words/day, no gaps) is the first day whose words all fall under
  // yearly-plan Week 10 (Theme 2 "CLASSROOM LIFE", 23 outcomes) in the 2026-2027 calendar.
  // Mark the manual day pick as "already saved today" so the daily view's per-render
  // auto-advance-to-today refresh (see renderDailyView) doesn't immediately overwrite it.
  const today = new Date();
  const todayKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  env.localStorage.setItem('mk_current_day_date', todayKey);
  env.APP.getState().currentDay = 46;
  env.APP.switchView('daily');
  const dailySection = env.document.getElementById('view-daily');
  assert(dailySection.innerHTML.includes('curriculum-outcomes-card'), 'Daily view must render curriculum-outcomes-card');
  assert(dailySection.innerHTML.includes('23 Kazanım'), 'Outcomes card must show 23 Kazanım pill badge');
  assert(dailySection.innerHTML.includes('ENG.5.2.L1'), 'Outcomes card must include ENG.5.2.L1');
  assert(typeof env.APP.toggleCurriculumOutcomes === 'function', 'toggleCurriculumOutcomes must be exposed on APP');
});

registerTest(1, 'Daily Advance', 'test_maarif_daily_view_renders_day_based_banner_not_weekly', () => {
  // Maarif'in ana "Günün Çalışması" görünümü artık (eski haftalık "HAFTA N" temalı görünüm
  // değil) günlük GÜN N / toplam gün akışını kullanmalı — bkz. renderDailyView.
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(5);
  env.APP.switchView('daily');
  const dailySection = env.document.getElementById('view-daily');
  assert(dailySection.innerHTML.includes('GÜN'), 'Günlük görünüm "GÜN N" ibaresi içermeli');
  assert(!dailySection.innerHTML.includes('cth-week-nav'), 'Eski haftalık ünite gezinme bileşeni artık render edilmemeli');
});

registerTest(1, 'Daily Advance', 'test_maarif_daily_view_refreshes_stale_day_on_render', () => {
  // Uygulama açık kalıp gün değişse bile (sadece ilk yüklemede değil, her render'da) Maarif
  // günü bugünün gerçek MEB okul gününe otomatik ilerlemeli.
  const env = createFreshAppEnvironment({ initialStorage: {
    learnish_active_module: 'maarif', learnish_selected_grade: '5',
    mk_current_day: '2', mk_current_day_date: '2000-01-01'
  }});
  const today = env.APP.getMEBCalendarInfo().day;
  env.APP.switchView('daily');
  assertEqual(env.APP.getState().currentDay, today, 'Eski render yolu da bugünün MEB gününü göstermeli');
  assert(env.document.getElementById('view-daily').innerHTML.includes(`GÜN ${today}`), 'Banner bugünün gün numarasını göstermeli');
});

registerTest(1, 'Daily Advance', 'test_maarif_flashcard_daily_source_follows_current_day_not_stale_week', () => {
  // renderFlashcardView'in 'daily' kaynağı da (renderDailyView gibi) getActiveGradePool +
  // STATE.currentDay dilimini kullanmalı — eski haftalık sched.targetWords listesini DEĞİL,
  // aksi halde gün değiştirilse bile flashcard kartları değişmez (o haftanın ~50 kelimesi
  // sabit kalır) ve kart sayısı günlük hedef olan 10 yerine haftanın tüm kelime sayısı olur.
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(5);
  env.APP.getState().currentDay = 1;
  env.APP.switchView('flashcard');
  const day1Pool = env.APP.getState().filteredFlashcards.map(w => w.en);
  assertEqual(day1Pool.length, 10, 'Günlük flashcard havuzu 10 kelime olmalı (haftanın tüm kelimeleri değil)');

  env.APP.getState().currentDay = 99;
  env.APP.switchView('flashcard');
  const day99Pool = env.APP.getState().filteredFlashcards.map(w => w.en);
  assertEqual(day99Pool.length, 10, 'Gün 99 flashcard havuzu da 10 kelime olmalı');
  assert(JSON.stringify(day1Pool) !== JSON.stringify(day99Pool), 'Gün değişince flashcard kartları da değişmeli');
});

registerTest(1, 'Daily Advance', 'test_maarif_flashcard_matches_daily_view_across_entire_pool', () => {
  // Tek bir güne bakmak yetmez: havuzun SONUNA kadar (son — muhtemelen eksik — gün dahil)
  // her gün için Flashcard'ın gösterdiği kelimeler Günün Çalışması'yla birebir aynı olmalı,
  // beklenen boyut (son gün hariç 10) tutmalı ve hiçbir iki gün aynı kelime setini vermemeli.
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(5);
  const pool = env.APP.getActiveGradePool();
  const totalDays = Math.ceil(pool.length / 10);
  const seenSets = new Set();
  for (let d = 1; d <= totalDays; d++) {
    env.APP.getState().currentDay = d;
    env.APP.switchView('daily');
    env.APP.switchView('flashcard');
    const expectedSize = Math.min(10, pool.length - (d - 1) * 10);
    const dailyIds = pool.slice((d - 1) * 10, d * 10).map(w => w.id);
    const fcIds = env.APP.getState().filteredFlashcards.map(w => w.id);
    assertEqual(fcIds.length, expectedSize, `Gün ${d}: flashcard havuzu boyutu beklenenden farklı`);
    assertEqual(JSON.stringify(fcIds), JSON.stringify(dailyIds), `Gün ${d}: flashcard kartları Günün Çalışması ile aynı olmalı`);
    const key = JSON.stringify(fcIds);
    assert(!seenSets.has(key), `Gün ${d}: bu kelime seti daha önce başka bir günde de görüldü (tekrar)`);
    seenSets.add(key);
  }
  // Havuzun ötesine geçilince (totalDays + 5), renderDailyView gün sayacını 1'e sarmalı.
  env.APP.getState().currentDay = totalDays + 5;
  env.APP.switchView('daily');
  assertEqual(env.APP.getState().currentDay, 1, 'Havuz taşınca gün 1\'e sarmalı');
});

registerTest(1, 'Navigation & Canopy', 'test_nav_flashcard_view_activation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  assertEqual(env.APP.getState().currentView, 'flashcard', 'currentView should be flashcard');
  const fcSection = env.document.getElementById('view-flashcard');
  assert(fcSection.classList.contains('active'), '#view-flashcard should have active class');
  const state = env.APP.getState();
  assert(state.filteredFlashcards && state.filteredFlashcards.length > 0, 'Flashcard pool should be populated');
});

registerTest(1, 'Navigation & Canopy', 'test_nav_quiz_view_activation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  assertEqual(env.APP.getState().currentView, 'quiz', 'currentView should be quiz');
  const quizSection = env.document.getElementById('view-quiz');
  assert(quizSection.classList.contains('active'), '#view-quiz should have active class');
});

registerTest(1, 'Navigation & Canopy', 'test_nav_directory_view_activation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  assertEqual(env.APP.getState().currentView, 'directory', 'currentView should be directory');
  const dirSection = env.document.getElementById('view-directory');
  assert(dirSection.classList.contains('active'), '#view-directory should have active class');
  assertIncludes(dirSection.innerHTML, 'id="lib-search-btn"', 'Directory view should contain the library search button');
});

registerTest(1, 'Navigation & Canopy', 'test_nav_stats_view_activation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('stats');
  assertEqual(env.APP.getState().currentView, 'stats', 'currentView should be stats');
  const statsSection = env.document.getElementById('view-stats');
  assert(statsSection.classList.contains('active'), '#view-stats should have active class');
});

registerTest(1, 'Navigation & Canopy', 'test_header_route_and_telemetry_reflects_active_module', () => {
  const env = createFreshAppEnvironment();
  // Ensure canopy is absent from DOM
  assert(!env.document.getElementById('context-canopy'), '#context-canopy should not exist in DOM');

  env.APP.switchModule('yds');
  const hrLabel = env.document.getElementById('header-route-label');
  const hrIcon = env.document.getElementById('header-route-icon');
  assertEqual(hrLabel.textContent, 'YDS / YÖKDİL', 'Header route pill label should update to YDS / YÖKDİL');
  assert(hrIcon.getAttribute('data-icon') === 'target' || hrIcon.innerHTML.includes('data-icon="target"'), 'Header route pill icon should update to target SVG');
  
  env.APP.switchModule('oxford');
  assertEqual(hrLabel.textContent, 'Kütüphane', 'Header route pill label should update to Kütüphane');
  assert(hrIcon.getAttribute('data-icon') === 'book' || hrIcon.innerHTML.includes('data-icon="book"'), 'Header route pill icon should update to book SVG');

  env.APP.switchModule('maarif');
  assert(hrIcon.getAttribute('data-icon') === 'school' || hrIcon.innerHTML.includes('data-icon="school"'), 'Header route pill icon should update to school SVG');
  assertIncludes(hrLabel.textContent, 'Sınıf MEB', 'Header route pill label should reflect MEB grade');
});

registerTest(1, 'Navigation & Canopy', 'test_header_route_pill_replaces_horizontal_selector', () => {
  const env = createFreshAppEnvironment();
  
  // 1. Old horizontal scroll selector must be absent from main navigation flow
  const oldSelector = env.document.querySelector('.horizontal-scroll-selector');
  assert(!oldSelector, 'Old horizontal-scroll-selector must be removed from the DOM');

  // 2. Header route pill button must exist in header
  const routePill = env.document.getElementById('header-route-pill-btn');
  assert(routePill, '#header-route-pill-btn must exist in top header');
  const hrIcon = env.document.getElementById('header-route-icon');
  const hrLabel = env.document.getElementById('header-route-label');
  assert(hrIcon, '#header-route-icon must exist inside route pill');
  assert(hrLabel, '#header-route-label must exist inside route pill');

  // Default state: Maarif 5. Sınıf
  assert(hrIcon.getAttribute('data-icon') === 'school' || hrIcon.innerHTML.includes('data-icon="school"'), 'Route pill icon should be school icon for MEB Maarif');
  assertIncludes(hrLabel.textContent, '5. Sınıf', 'Route pill label should show 5. Sınıf');

  // 3. Dynamic route switching updates pill
  env.APP.switchModule('yds');
  assert(hrIcon.getAttribute('data-icon') === 'target' || hrIcon.innerHTML.includes('data-icon="target"'), 'Route pill icon should be target for YDS');
  assertEqual(hrLabel.textContent, 'YDS / YÖKDİL', 'Route pill label should be YDS / YÖKDİL');

  env.APP.switchModule('oxford');
  assert(hrIcon.getAttribute('data-icon') === 'book' || hrIcon.innerHTML.includes('data-icon="book"'), 'Route pill icon should be books for Library');
  assertEqual(hrLabel.textContent, 'Kütüphane', 'Route pill label should be Kütüphane');

  env.APP.switchGrade(8);
  assert(hrIcon.getAttribute('data-icon') === 'school' || hrIcon.innerHTML.includes('data-icon="school"'), 'Route pill icon should be school for MEB grade');
  assertIncludes(hrLabel.textContent, '8. Sınıf', 'Route pill label should show 8. Sınıf');

  // 4. Clicking route pill triggers grade & curriculum modal
  const dialog = env.document.getElementById('grade-dialog');
  const backdrop = env.document.getElementById('grade-modal-backdrop');
  assert(dialog && backdrop, 'Grade & route dialog elements must exist');
  assert(!dialog.classList.contains('active'), 'Dialog should initially be closed');

  env.APP.openGradeModal();
  assert(dialog.classList.contains('active'), 'Clicking route pill must open grade modal dialog');
  assert(backdrop.classList.contains('active'), 'Backdrop must be active');

  // 5. Verify modal title and body structure
  const dialogTitle = env.document.getElementById('grade-dialog-title');
  assert(dialogTitle, '#grade-dialog-title must exist');
  assertIncludes(rawIndexHtml, 'id="grade-dialog-title" class="grade-dialog-title">Öğrenim Rotası &amp; Sınıf Seçici</h2>', 'Dialog title in index.html should be unified Öğrenim Rotası & Sınıf Seçici');
  
  const dialogBody = env.document.getElementById('grade-dialog-body');
  assert(dialogBody, '#grade-dialog-body must exist');
  assertIncludes(dialogBody.innerHTML, 'İLKOKUL', 'Dialog body should contain İlkokul stage');
  assertIncludes(dialogBody.innerHTML, 'ORTAOKUL', 'Dialog body should contain Ortaokul stage');
  assertIncludes(dialogBody.innerHTML, 'LİSE', 'Dialog body should contain Lise stage');
  assertIncludes(dialogBody.innerHTML, 'AKADEMİK &amp; GENEL HAVUZLAR', 'Dialog body should contain Academic & General pools');
});

registerTest(1, 'Navigation & Canopy', 'test_grade_modal_all_modules_clickable_and_scrollable', () => {
  // 1. Validate app.css brace balance & scrollable .grade-dialog-body rule
  const cssNoComments = rawAppCss.replace(/\/\*[\s\S]*?\*\//g, m => '\n'.repeat(m.split('\n').length - 1));
  let depth = 0;
  cssNoComments.split('\n').forEach((line, idx) => {
    for (const ch of line) {
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth < 0) {
          throw new Error(`CSS unmatched closing brace at line ${idx + 1}: ${line.trim()}`);
        }
      }
    }
    if (depth === 0 && line.includes(':') && !line.includes('{') && !line.trim().startsWith('@') && line.trim().endsWith(';')) {
      throw new Error(`CSS orphan declaration outside block at line ${idx + 1}: ${line.trim()}`);
    }
  });
  assertEqual(depth, 0, 'app.css must have balanced braces');

  const bodyRuleMatch = cssNoComments.match(/(^|\})\s*\.grade-dialog-body\s*,\s*\.classifier-dialog-body\s*\{([^}]*)\}/m);
  assert(bodyRuleMatch, '.grade-dialog-body rule must not be corrupted by preceding tokens');
  assertIncludes(bodyRuleMatch[2], 'overflow-y: auto', '.grade-dialog-body must enable overflow-y: auto');
  assertIncludes(bodyRuleMatch[2], 'min-height: 0', '.grade-dialog-body must set min-height: 0 inside flex column');

  // 2. Validate every --dp-* CSS variable used in CSS and JS is defined
  const definedVars = new Set([...cssNoComments.matchAll(/(--dp-[a-zA-Z0-9_-]+)\s*:/g)].map(m => m[1]));
  const usedCssVars = [...cssNoComments.matchAll(/var\(\s*(--dp-[a-zA-Z0-9_-]+)/g)].map(m => m[1]);
  const usedJsVars = [...rawAppJsCode.matchAll(/var\(\s*(--dp-[a-zA-Z0-9_-]+)/g)].map(m => m[1]);
  const undefinedVars = [...new Set([...usedCssVars, ...usedJsVars])].filter(v => !definedVars.has(v));
  assertEqual(undefinedVars.length, 0, `All CSS custom properties must be defined (missing: ${undefinedVars.join(', ')})`);

  // 3. Open modal, verify ordering & body scroll lock, and verify clicking each module switches AND closes modal
  const env = createFreshAppEnvironment();
  const dialog = env.document.getElementById('grade-dialog');
  const backdrop = env.document.getElementById('grade-modal-backdrop');
  const body = env.document.getElementById('grade-dialog-body');

  env.APP.openGradeModal();
  assert(dialog.classList.contains('active'), '#grade-dialog should open');
  assert(backdrop.classList.contains('active'), '#grade-modal-backdrop should open');
  assert(env.document.body.classList.contains('modal-open'), 'body should receive modal-open class');
  assertEqual(body.style.overflowY, 'auto', '#grade-dialog-body must enforce inline overflowY: auto');
  assertEqual(body.style.maxHeight, 'calc(86vh - 82px)', '#grade-dialog-body must enforce inline maxHeight for desktop scrolling');
  assertIncludes(rawAppCss, '.grade-dialog-body::-webkit-scrollbar', 'app.css should style desktop custom scrollbar for .grade-dialog-body');

  const akIdx = body.innerHTML.indexOf('AKADEMİK &amp; GENEL HAVUZLAR');
  const ilkIdx = body.innerHTML.indexOf('İLKOKUL');
  assert(akIdx !== -1 && ilkIdx !== -1 && akIdx < ilkIdx, 'AKADEMİK & GENEL HAVUZLAR must render before K-12 stage groups for instant access');

  for (const mod of ['yds', 'oxford', 'all']) {
    env.APP.openGradeModal();
    assert(dialog.classList.contains('active'), `#grade-dialog should open before selecting ${mod}`);
    env.APP.switchModuleAndClose(mod);
    assertEqual(env.APP.getState().activeModule, mod, `switchModuleAndClose should switch activeModule to ${mod}`);
    assert(!dialog.classList.contains('active'), `#grade-dialog must close after switchModuleAndClose('${mod}')`);
    assert(!backdrop.classList.contains('active'), `#grade-modal-backdrop must close after switchModuleAndClose('${mod}')`);
    assert(!env.document.body.classList.contains('modal-open'), 'body modal-open lock should clear after closing modal');
  }
});

// --- 1.2 Theme Toggle & Tokens (6 Tests) ---

registerTest(1, 'Theme & Tokens', 'test_theme_toggle_light_to_dark', () => {
  const env = createFreshAppEnvironment();
  const themeBtn = env.document.getElementById('theme-toggle-btn');
  assert(themeBtn, 'theme-toggle-btn element must exist');
  themeBtn.click();
  assertEqual(env.APP.getState().settings.theme, 'dark', 'Theme state should be dark');
  assertEqual(env.document.documentElement.getAttribute('data-theme'), 'dark', 'HTML element should have data-theme=dark');
  assertEqual(env.localStorage.getItem('mk_theme'), 'dark', 'localStorage mk_theme should be dark');
});

registerTest(1, 'Theme & Tokens', 'test_theme_toggle_dark_to_light', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_theme: 'dark' } });
  const themeBtn = env.document.getElementById('theme-toggle-btn');
  themeBtn.click();
  assertEqual(env.APP.getState().settings.theme, 'light', 'Theme state should toggle back to light');
  assertEqual(env.document.documentElement.getAttribute('data-theme'), 'light', 'HTML element should have data-theme=light');
});

registerTest(1, 'Theme & Tokens', 'test_theme_meta_tag_synchronization', () => {
  const env = createFreshAppEnvironment();
  const metaTheme = env.document.querySelector('meta[name="theme-color"]');
  assert(metaTheme, 'meta[name=theme-color] must exist');
  const themeBtn = env.document.getElementById('theme-toggle-btn');
  themeBtn.click();
  const content = metaTheme.getAttribute('content');
  assert(content !== null, 'theme-color meta tag must have content');
});

registerTest(1, 'Theme & Tokens', 'test_theme_css_tokens_defined', () => {
  // Verifies that critical DESIGN.md CSS variables are defined in app.css
  const missingTokens = [];
  const requiredTokens = [
    '--dp-color-amber',
    '--dp-color-surface-2',
    '--dp-color-bg',
    '--dp-color-emphasis',
    '--dp-color-sand',
    '--dp-border-rule',
    '--dp-color-field',
    '--dp-color-field-support',
    '--dp-color-accent-ink',
    '--dp-color-error'
  ];
  for (const token of requiredTokens) {
    const isDefined = new RegExp(`${token}\\s*:`).test(rawAppCss);
    if (!isDefined) missingTokens.push(token);
  }
  if (missingTokens.length > 0) {
    throw new Error(`Missing CSS variable definitions in app.css: ${missingTokens.join(', ')}`);
  }
}, { knownDefect: '10 undefined CSS variables in app.css', milestone: 'M1' });

registerTest(1, 'Theme & Tokens', 'test_theme_absence_of_neo_brutalist_pure_black', () => {
  // DESIGN.md: Pure black (#000000) is NEVER used in box-shadow or borders
  const blackShadowRegex = /box-shadow:[^;]*#000000/i;
  const inCss = blackShadowRegex.test(rawAppCss);
  const inJs = blackShadowRegex.test(rawAppJsCode);
  if (inCss || inJs) {
    throw new Error('Detected forbidden neo-brutalist #000000 box-shadow in codebase');
  }
}, { knownDefect: 'Legacy neo-brutalist #000000 box-shadows in app.js/app.css', milestone: 'M1' });

registerTest(1, 'Theme & Tokens', 'test_theme_modal_dialog_header_contrast', () => {
  // Modal dialog headers must not use transparent or undefined backgrounds
  const hasUndefinedSurface2 = /\.grade-dialog-header[\s\S]*?var\(--dp-color-surface-2\)/.test(rawAppCss);
  const isDefined = /--dp-color-surface-2\s*:/.test(rawAppCss);
  if (hasUndefinedSurface2 && !isDefined) {
    throw new Error('Grade modal header uses undefined --dp-color-surface-2 token');
  }
}, { knownDefect: 'Modal headers use undefined --dp-color-surface-2', milestone: 'M1' });

// --- 1.3 Flashcard 3D Flip & SRS Engine (6 Tests) ---

registerTest(1, 'Flashcard & SRS', 'test_flashcard_renders_target_word', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  const fcSection = env.document.getElementById('view-flashcard');
  const state = env.APP.getState();
  const currentWord = state.filteredFlashcards[state.activeFlashcardIndex];
  assert(currentWord, 'Current word must be defined in flashcard view');
  assertIncludes(fcSection.innerHTML, currentWord.en, 'Flashcard DOM should render target English word');
});

registerTest(1, 'Flashcard & SRS', 'test_curriculum_flashcards_have_authentic_turkish_definitions_and_no_placeholders', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(3);
  env.APP.switchView('flashcard');
  const state = env.APP.getState();
  assert(state.filteredFlashcards && state.filteredFlashcards.length > 0, 'Grade 3 flashcards must not be empty');
  
  for (const w of state.filteredFlashcards) {
    assert(w.tr && w.tr.trim().length > 0, `Turkish definition of "${w.en}" must not be empty`);
    assert(!w.tr.toLowerCase().includes('resmi müfredat'), `Turkish definition of "${w.en}" must not contain placeholder: "${w.tr}"`);
    assert(w.tr !== '—', `Turkish definition of "${w.en}" must not be dash`);
  }

  // Explicitly check key Grade 3 curriculum terms
  const testTerms = ['classmate', 'librarian', 'school nurse', 'headteacher', 'caretaker', 'art room', 'music room', 'birthday party', 'summer holiday', 'pencil case', 'vegetables'];
  for (const term of testTerms) {
    const resolved = env.APP.resolveCurriculumWord(term, 3, 0);
    assert(resolved, `Term "${term}" must resolve successfully`);
    assert(resolved.tr && !resolved.tr.toLowerCase().includes('resmi müfredat'), `Resolved "${term}" translation must be authentic: "${resolved.tr}"`);
  }
});

registerTest(1, 'Flashcard & SRS', 'test_flashcard_flip_toggles_state', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  assertEqual(env.APP.getState().flashcardFlipped, false, 'Card should be initially unflipped');
  
  // Trigger space key down to flip
  env.window.dispatchEvent({ type: 'keydown', code: 'Space', target: env.document.body, preventDefault: () => {} });
  assertEqual(env.APP.getState().flashcardFlipped, true, 'Card should be flipped after space key');
  
  // Flip back
  env.window.dispatchEvent({ type: 'keydown', code: 'Space', target: env.document.body, preventDefault: () => {} });
  assertEqual(env.APP.getState().flashcardFlipped, false, 'Card should be unflipped after second space key');
});

registerTest(1, 'Flashcard & SRS', 'test_flashcard_srs_rating_again', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  const state = env.APP.getState();
  const wordId = state.filteredFlashcards[0].id;
  
  // Rate 'Again' (quality 1)
  env.APP.markFlashcardSRS(wordId, 1);
  const srsRecord = state.userData.srs[wordId];
  assert(srsRecord, 'SRS record must exist for word');
  assertEqual(srsRecord.interval, 1, 'Interval after Again should be 1 day');
  assert(srsRecord.easeFactor < 2.5, 'Ease factor should decrease after Again');
});

registerTest(1, 'Flashcard & SRS', 'test_flashcard_srs_rating_good', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  const state = env.APP.getState();
  const wordId = state.filteredFlashcards[0].id;
  
  // Rate 'Good' (quality 4)
  env.APP.markFlashcardSRS(wordId, 4);
  const srsRecord = state.userData.srs[wordId];
  assert(srsRecord, 'SRS record must exist for word');
  assertEqual(srsRecord.repetitions, 1, 'Repetitions should increment');
  assertEqual(srsRecord.interval, 1, 'First Good interval is 1 day');
});

registerTest(1, 'Flashcard & SRS', 'test_flashcard_srs_rating_easy', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  const state = env.APP.getState();
  const wordId = state.filteredFlashcards[0].id;
  
  // Rate 'Easy' (quality 5)
  env.APP.markFlashcardSRS(wordId, 5);
  const srsRecord = state.userData.srs[wordId];
  assert(srsRecord, 'SRS record must exist for word');
  assert(srsRecord.easeFactor > 2.5, 'Ease factor should increase after Easy rating');
});

registerTest(1, 'Flashcard & SRS', 'test_flashcard_navigation_next_prev', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  assertEqual(env.APP.getState().activeFlashcardIndex, 0, 'Initial flashcard index should be 0');
  
  env.APP.nextFlashcard();
  assertEqual(env.APP.getState().activeFlashcardIndex, 1, 'Flashcard index should advance to 1');
  
  env.APP.prevFlashcard();
  assertEqual(env.APP.getState().activeFlashcardIndex, 0, 'Flashcard index should decrement back to 0');
});

// --- 1.4 Quiz Engine & Options (6 Tests) ---

registerTest(1, 'Quiz Engine', 'test_quiz_generation_question_count', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qState = env.APP.getState().quizState;
  assert(qState.active, 'Quiz should be active');
  assertEqual(qState.questions.length, 10, 'Quiz should generate 10 questions by default');
});

registerTest(1, 'Quiz Engine', 'test_quiz_question_options_structure', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qState = env.APP.getState().quizState;
  const q0 = qState.questions[0];
  assertEqual(q0.options.length, 4, 'Each question must have exactly 4 options');
  const correctCount = q0.options.filter(o => o.isCorrect).length;
  assertEqual(correctCount, 1, 'Each question must have exactly 1 correct answer');
});

registerTest(1, 'Quiz Engine', 'test_quiz_correct_answer_scoring', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qState = env.APP.getState().quizState;
  const q0 = qState.questions[0];
  const correctIdx = q0.options.findIndex(o => o.isCorrect);
  
  env.APP.handleQuizAnswer(correctIdx);
  assertEqual(qState.score, 1, 'Score should increment by 1 on correct answer');
  assertEqual(qState.streak, 1, 'Streak should increment by 1 on correct answer');
  assertEqual(qState.answered, true, 'Question should be marked answered');
});

registerTest(1, 'Quiz Engine', 'test_quiz_incorrect_answer_scoring_and_mistakes', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qState = env.APP.getState().quizState;
  const q0 = qState.questions[0];
  const wrongIdx = q0.options.findIndex(o => !o.isCorrect);
  
  env.APP.handleQuizAnswer(wrongIdx);
  assertEqual(qState.score, 0, 'Score should remain 0 on incorrect answer');
  assertEqual(qState.streak, 0, 'Streak should reset to 0 on incorrect answer');
  assertEqual(qState.waitingFeedback, true, 'Quiz should enter waitingFeedback state');
  
  // Verify logged to mistake camp
  const targetId = q0.targetWord.id;
  const mistakeRecord = env.APP.getState().userData.mistakes[targetId];
  assert(mistakeRecord, 'Mistake should be recorded in userData.mistakes');
  assertEqual(mistakeRecord.wrongCount, 1, 'Mistake wrongCount should be 1');
});

registerTest(1, 'Quiz Engine', 'test_quiz_session_state_persistence', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const saved = env.localStorage.getItem('learnish_active_quiz');
  assert(saved !== null, 'Active quiz must be persisted in localStorage');
  const parsed = JSON.parse(saved);
  assert(parsed.active, 'Persisted quiz state must indicate active: true');
  assertEqual(parsed.questions.length, 10, 'Persisted quiz should have 10 questions');
});

registerTest(1, 'Quiz Engine', 'test_quiz_advance_to_next_question', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const q0 = env.APP.getState().quizState.questions[0];
  const correctIdx = q0.options.findIndex(o => o.isCorrect);
  env.APP.handleQuizAnswer(correctIdx);
  
  env.APP.nextQuizQuestion();
  assertEqual(env.APP.getState().quizState.currentIndex, 1, 'currentIndex should advance to 1');
  assertEqual(env.APP.getState().quizState.answered, false, 'answered state should reset for next question');
});

// --- 1.5b Kitaplık Veri Yardımcıları ---

registerTest(1, 'Library Data', 'test_library_letter_of', () => {
  const { APP } = createFreshAppEnvironment();
  assertEqual(APP.libraryLetterOf({ en: 'abandon' }), 'A');
  assertEqual(APP.libraryLetterOf({ en: ' Éclair' }), 'E');
  assertEqual(APP.libraryLetterOf({ en: '1st' }), '#');
  assertEqual(APP.libraryLetterOf({ en: 'Ƒoo' }), '#');
});

registerTest(1, 'Library Data', 'test_library_index_groups_and_sorts', () => {
  const { APP } = createFreshAppEnvironment();
  const idx = APP.buildLibraryIndex([{ id:1,en:'dog' },{ id:2,en:'apple' },{ id:3,en:'Desk' },{ id:4,en:'1st' }]);
  assertDeepEqual(idx.letters, ['A','D','#']);
  assertDeepEqual(idx.byLetter.D.map(w => w.en), ['Desk','dog']);
});

registerTest(1, 'Library Data', 'test_library_spine_tone_and_size', () => {
  const { APP } = createFreshAppEnvironment();
  assertEqual(APP.spineToneClass('A1'), 'tone-a1');
  assertEqual(APP.spineToneClass('C2+'), 'tone-c2');
  assertEqual(APP.spineToneClass(undefined), 'tone-a2');
  assertEqual(APP.spineHeightPx({ id: 3, en: 'go' }), 138);
  assertEqual(APP.spineHeightPx({ id: 5, en: 'x'.repeat(68) }), 190);
  assertEqual(APP.spineLabel('be in charge of something important'), 'be in charge of somet…');
  assertEqual(APP.spineLabel('decide'), 'decide');
});

registerTest(1, 'Library Data', 'test_library_ruler_groups', () => {
  const { APP } = createFreshAppEnvironment();
  const mk = (p, n) => Array.from({ length: n }, (_, i) => ({ id: i, en: p + String.fromCharCode(97 + (i % 26)) + i }));
  assertDeepEqual(APP.shelfRulerGroups(mk('da', 59)), []);
  const words = [...mk('da',20),...mk('de',20),...mk('di',20),...mk('do',20)];
  assertDeepEqual(APP.shelfRulerGroups(words), [
    { label:'DA', index:0 }, { label:'DE', index:20 }, { label:'DI', index:40 }, { label:'DO', index:60 }]);
  const many = 'abcdefghij'.split('').flatMap(c => mk('d' + c, 10));
  const g = APP.shelfRulerGroups(many);
  assert(g.length <= 8, 'en fazla 8 grup');
  assertEqual(g[0].index, 0);
  assert(g.some(x => x.label.includes('–')), 'birleşen gruplar "DA–DB" biçiminde');
});

registerTest(1, 'Library Data', 'test_filtered_words_ignore_search', () => {
  const env = createFreshAppEnvironment();
  const before = env.APP.getFilteredDirectoryWords().length;
  env.APP.getState().directoryFilters.search = 'abandon';
  assertEqual(env.APP.getFilteredDirectoryWords().length, before);
});

registerTest(1, 'Library Search', 'test_library_suggest_ranking', () => {
  const { APP } = createFreshAppEnvironment();
  const ws = [{id:1,en:'abandon',tr:'terk etmek'},{id:2,en:'ban',tr:'yasak'},{id:3,en:'urban',tr:'kentsel'},{id:4,en:'leave',tr:'ayrılmak',alt:'abandon'}];
  assertDeepEqual(APP.librarySuggest('ban', ws, ws).map(s => s.word.id), [2,1,3,4]); // 4: alt='abandon' içinde geçer
  assertDeepEqual(APP.librarySuggest('abandon', ws, ws).map(s => s.word.id), [1,4]);
  assertDeepEqual(APP.librarySuggest('terk', ws, ws).map(s => s.word.id), [1]);
  assertDeepEqual(APP.librarySuggest('   ', ws, ws), []);
});

registerTest(1, 'Library Search', 'test_library_suggest_outside_filter_and_limit', () => {
  const { APP } = createFreshAppEnvironment();
  const all = Array.from({ length: 10 }, (_, i) => ({ id: i, en: 'deal' + i }));
  const r = APP.librarySuggest('deal', all.slice(0, 2), all);
  assertEqual(r.length, 6);
  assertDeepEqual(r.map(s => s.outsideFilter), [false,false,true,true,true,true]);
});

registerTest(1, 'Library Shelf', 'test_library_renders_first_letter_shelf', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  const html = env.document.getElementById('view-directory').innerHTML;
  assertIncludes(html, 'KELİME KÜTÜPHANESİ');
  assertIncludes(html, 'A Rafı');
  assertIncludes(html, 'class="lib-book tone-');
  assert(!html.includes('dir-page-btn'), 'sayfalama kalktı');
});

registerTest(1, 'Library Shelf', 'test_library_select_letter_updates_shelf', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.selectLibraryLetter('D');
  const html = env.document.getElementById('view-directory').innerHTML;
  const n = env.APP.buildLibraryIndex(env.APP.getFilteredDirectoryWords()).byLetter.D.length;
  assertIncludes(html, 'D Rafı');
  assertIncludes(html, `${n.toLocaleString('tr-TR')} KİTAP`);
  assertEqual(env.APP.getState().library.letter, 'D');
});

registerTest(1, 'Library Shelf', 'test_library_renders_in_chunks_of_80', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.selectLibraryLetter('S');
  assertEqual(env.APP.getState().library.rendered, 80);
  env.APP.appendLibraryBooks();
  assertEqual(env.APP.getState().library.rendered, 160);
});

registerTest(1, 'Library Shelf', 'test_library_starred_book_has_ribbon', () => {
  const env = createFreshAppEnvironment();
  const w = env.APP.buildLibraryIndex(env.APP.getFilteredDirectoryWords()).byLetter.A[0];
  env.APP.toggleStarred(w.id);
  env.APP.switchView('directory');
  env.APP.selectLibraryLetter('A');
  assertIncludes(env.document.getElementById('view-directory').innerHTML, `is-starred" data-id="${w.id}"`);
});

registerTest(1, 'Library Book', 'test_library_open_book_shows_both_pages', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  const w = env.window.WORDS_DATA.find(x => x.en === 'abandon');
  env.APP.openLibraryBook(w.id);
  const html = env.document.getElementById('view-directory').innerHTML;
  assertIncludes(html, 'role="dialog"');
  assertIncludes(html, '>abandon<');
  assertIncludes(html, w.tr);
  ['learned','review','coach','context'].forEach(a => assertIncludes(html, `data-act="${a}"`));
  assertEqual(env.APP.getState().library.letter, 'A');
});

registerTest(1, 'Library Book', 'test_library_turn_page_moves_to_neighbor_and_stops_at_ends', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  const shelf = env.APP.buildLibraryIndex(env.APP.getFilteredDirectoryWords()).byLetter.Z;
  env.APP.openLibraryBook(shelf[0].id);
  env.APP.turnLibraryPage(-1);
  assertEqual(env.APP.getState().library.bookId, shelf[0].id);
  env.APP.turnLibraryPage(1);
  assertEqual(env.APP.getState().library.bookId, shelf[1].id);
  env.APP.openLibraryBook(shelf[shelf.length - 1].id);
  env.APP.turnLibraryPage(1);
  assertEqual(env.APP.getState().library.bookId, shelf[shelf.length - 1].id);
});

registerTest(1, 'Library Book', 'test_library_book_handles_missing_fields', () => {
  const env = createFreshAppEnvironment();
  const data = env.window.WORDS_DATA; // ortamlar arası paylaşılan dizi: mutlaka geri al
  data.push({ id: 999999, en: 'zzzbare', tr: 'çıplak' });
  try {
    env.APP.switchView('directory');
    env.APP.openLibraryBook(999999);
    const html = env.document.getElementById('view-directory').innerHTML;
    ['undefined', 'null', 'Örnek</', 'Eş anlam</'].forEach(s => assert(!html.includes(s), `kitapta "${s}" olmamalı`));
  } finally { data.pop(); }
});

registerTest(3, 'Library Book', 'test_library_status_toggle_refreshes_on_close', () => {
  const env = createFreshAppEnvironment();
  const w = env.window.WORDS_DATA.find(x => x.en === 'abandon');
  env.APP.toggleReview(w.id);
  env.APP.switchView('directory');
  env.APP.getState().directoryFilters.status = 'review';
  env.APP.renderDirectoryView();
  env.APP.openLibraryBook(w.id);
  env.APP.toggleReview(w.id);
  assertEqual(env.APP.getState().library.bookId, w.id, 'kitap açık kalır');
  env.APP.closeLibraryBook();
  assert(!env.document.getElementById('view-directory').innerHTML.includes(`data-id="${w.id}"`), 'artık uymayan kitap raftan düşer');
});

registerTest(1, 'Library Book', 'test_library_close_book', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.openLibraryBook(env.window.WORDS_DATA.find(x => x.en === 'abandon').id);
  env.APP.closeLibraryBook();
  assertEqual(env.APP.getState().library.bookId, null);
  assert(!env.document.getElementById('view-directory').innerHTML.includes('role="dialog"'));
});

registerTest(1, 'Library Search', 'test_library_search_picks_and_opens_book', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.searchDirectory('abandon');
  const id = env.window.WORDS_DATA.find(x => x.en === 'abandon').id;
  assertEqual(env.APP.getState().library.letter, 'A');
  assertEqual(env.APP.getState().library.bookId, id);
});

registerTest(1, 'Library Search', 'test_library_search_turkish_lists_suggestion', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.openLibrarySearch('terk etmek');
  env.APP.renderLibrarySuggestions();
  assertIncludes(env.document.getElementById('view-directory').innerHTML, 'abandon');
});

registerTest(3, 'Library Search', 'test_library_pick_outside_filter_resets_filters', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  const s = env.APP.getState();
  s.directoryFilters.status = 'starred';
  env.APP.renderDirectoryView();
  const id = env.window.WORDS_DATA.find(x => x.en === 'abandon').id;
  env.APP.pickLibrarySuggestion(id);
  assertEqual(s.directoryFilters.status, 'all');
  assertEqual(s.library.bookId, id);
});

registerTest(2, 'Library Search', 'test_library_search_escapes_markup', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.openLibrarySearch(`"<b>it's`);
  env.APP.renderLibrarySuggestions();
  const html = env.document.getElementById('view-directory').innerHTML;
  assert(!html.includes('<b>it'), 'ham işaretleme girmemeli');
  assertIncludes(html, '&quot;&lt;b&gt;it&#39;s');
});

registerTest(3, 'Library Search', 'test_library_synonym_without_entry_opens_search_over_book', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.openLibraryBook(env.window.WORDS_DATA.find(x => x.en === 'abandon').id);
  env.APP.searchDirectory('qqzz-no-such-headword');
  const s = env.APP.getState();
  assertEqual(s.library.bookId, null, 'kitap kapanır, arama görünür olur');
  assertEqual(s.library.searchOpen, true);
  assertEqual(s.directoryFilters.search, 'qqzz-no-such-headword');
});

registerTest(1, 'Library Filters', 'test_library_filter_summary', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  assertEqual(env.APP.libraryFilterSummary(), 'Tüm kütüphaneler · Tüm düzeyler');
  env.APP.setLibraryFilter('cefr', 'B2');
  env.APP.setLibraryFilter('status', 'starred');
  assertEqual(env.APP.libraryFilterSummary(), 'Tüm kütüphaneler · B2 · Favoriler');
});

registerTest(2, 'Library Filters', 'test_library_filter_moves_off_empty_letter', () => {
  const env = createFreshAppEnvironment();
  const a = env.window.WORDS_DATA.find(x => x.en === 'abandon');
  env.APP.toggleStarred(a.id);
  env.APP.switchView('directory');
  env.APP.selectLibraryLetter('D');
  env.APP.setLibraryFilter('status', 'starred');
  assertEqual(env.APP.getState().library.letter, 'A');
  assertIncludes(env.document.getElementById('view-directory').innerHTML, 'is-empty');
});

registerTest(2, 'Library Filters', 'test_library_filter_empty_state', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.setLibraryFilter('status', 'starred');
  const html = env.document.getElementById('view-directory').innerHTML;
  assertIncludes(html, 'Bu filtrelerle rafta kitap yok');
  assertIncludes(html, 'Filtreleri temizle');
});

registerTest(2, 'Library Review Fixes', 'test_library_star_toggle_without_status_filter_keeps_shelf', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  const id = env.window.WORDS_DATA.find(x => x.en === 'abandon').id;
  env.APP.openLibraryBook(id);
  env.APP.toggleStarred(id);
  env.APP.toggleLearned(id);
  assertEqual(env.APP.getState().library.dirty, false, 'durum filtresi yokken kapanışta raf yeniden kurulmaz (konum korunur)');
  env.APP.toggleStarred(id); env.APP.toggleLearned(id);
});

registerTest(1, 'Library Review Fixes', 'test_library_ruler_active_group', () => {
  const { APP } = createFreshAppEnvironment();
  const groups = [{ label: 'DA', index: 0 }, { label: 'DE', index: 20 }, { label: 'DI', index: 40 }];
  assertEqual(APP.libraryRulerActiveIndex(groups, 0), 0);
  assertEqual(APP.libraryRulerActiveIndex(groups, 19), 0);
  assertEqual(APP.libraryRulerActiveIndex(groups, 20), 1);
  assertEqual(APP.libraryRulerActiveIndex(groups, 99), 2);
  assertEqual(APP.libraryRulerActiveIndex([], 5), -1);
});

registerTest(2, 'Library Review Fixes', 'test_library_css_stays_in_palette_and_touch_targets', () => {
  const css = fs.readFileSync(APP_CSS_PATH, 'utf8');
  const start = css.indexOf('/* ===== KİTAPLIK');
  // Scope strictly to the KİTAPLIK section (stop at the next top-level banner), not to EOF —
  // otherwise unrelated later sections (e.g. the concierge rules) get scanned too.
  const rest = css.slice(start + 1);
  const nextBanner = rest.search(/\/\* ={10,}/);
  const lib = nextBanner === -1 ? css.slice(start) : css.slice(start, start + 1 + nextBanner);
  const palette = ['#1b2747', '#48526e', '#8a94ab', '#b3c3e3', '#d3d7e1', '#f8f6f1', '#eef0f6', '#ffffff', '#ca0013', '#000'];
  // The colorful bookshelf (wood cabinet + CEFR leather spines) is sanctioned ONLY via named
  // --lib-* tokens defined in this section. Any raw off-palette hex used inline still fails,
  // so arbitrary color drift is still caught.
  const bookTokens = [...lib.matchAll(/--lib-[a-z0-9-]+\s*:\s*(#[0-9a-fA-F]{3,6})\b/g)].map(m => m[1].toLowerCase());
  const sanctioned = new Set([...palette, ...bookTokens]);
  const off = [...new Set((lib.match(/#[0-9a-fA-F]{3,6}\b/g) || []).map(h => h.toLowerCase()))].filter(h => !sanctioned.has(h));
  assertDeepEqual(off, [], 'kitaplık stilleri yalnızca palet renklerini ve adlandırılmış cilt token değerlerini kullanmalı');
  const syn = lib.match(/\.lib-syn \{[^}]*min-height:\s*(\d+)px/);
  assert(syn && Number(syn[1]) >= 44, `eş anlam çipi dokunma hedefi ≥44px olmalı (bulunan: ${syn && syn[1]})`);
});

registerTest(3, 'Library Review Fixes', 'test_library_back_button_closes_sheets', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.openLibrarySearch('aba');
  env.window.dispatchEvent({ type: 'popstate' });
  assertEqual(env.APP.getState().library.searchOpen, false, 'geri tuşu arama panelini kapatır');
  env.APP.openLibraryFilters();
  env.window.dispatchEvent({ type: 'popstate' });
  assertEqual(env.APP.getState().library.filtersOpen, false, 'geri tuşu filtre panelini kapatır');
});

registerTest(3, 'Library Review Fixes', 'test_library_leaving_view_closes_sheets', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.openLibraryFilters();
  env.APP.switchView('home');
  env.APP.switchView('directory');
  assertEqual(env.APP.getState().library.filtersOpen, false, 'sözlüğe dönünce eski panel yeniden açılmaz');
  assert(!env.document.getElementById('view-directory').innerHTML.includes('id="lib-filters"'));
});

// --- Örnek Cümle / Sınav Kaynağı ---

registerTest(1, 'Example vs Source', 'test_source_citation_detection', () => {
  const env = createFreshAppEnvironment();
  const isCit = env.APP.isSourceCitation;
  assert(typeof isCit === 'function', 'APP.isSourceCitation must be exposed');
  // Gerçek sınav kaynağı/alıntıları → true
  assert(isCit('2020 YDS/1 · S.75 kök'), '"2020 YDS/1 · S.75 kök" bir kaynaktır');
  assert(isCit('2022 Ekim · S.44-E [Ç]'), '"2022 Ekim · S.44-E [Ç]" bir kaynaktır');
  assert(isCit('2023 Nisan · S.70-D [DC] 2023 Nisan · S.70 kök'), 'çoklu kaynak dizgisi kaynaktır');
  // Gerçek örnek cümle/kalıp → false
  assert(!isCit("I usually wake up at six o'clock and go for a run before work."), 'gerçek cümle kaynak değildir');
  assert(!isCit('a college/university student'), 'kısa eşdizim kaynak değildir');
  assert(!isCit(''), 'boş dize kaynak değildir');
});

registerTest(1, 'Example vs Source', 'test_display_example_suppresses_citation', () => {
  const env = createFreshAppEnvironment();
  const disp = env.APP.displayExample;
  assert(typeof disp === 'function', 'APP.displayExample must be exposed');
  assertEqual(disp('2020 YDS/1 · S.75 kök'), '', 'kaynak dizgisi örnek cümle olarak gösterilmez');
  assertEqual(disp('“The abolition of slavery transformed the economy.”'), 'The abolition of slavery transformed the economy.', 'gerçek cümle tırnaksız döner');
  assertEqual(disp(''), '', 'boş girişte boş döner');
});

registerTest(1, 'Example vs Source', 'test_yds_authored_example_not_citation', () => {
  const env = createFreshAppEnvironment();
  const byId = {};
  env.window.WORDS_DATA.forEach(w => { byId[w.id] = w; });
  // 9096 "wake up" ve 6816 "free-time" için elle yazılmış örnek uygulanmış olmalı
  const wake = byId[9096];
  assert(wake && wake.en === 'wake up', 'id 9096 wake up olmalı');
  assert(!env.APP.isSourceCitation(wake.example), 'authored kelimenin example alanı kaynak OLMAMALI');
  assert(wake.example.toLowerCase().includes('wake up'), 'example gerçekten kelimeyi içermeli');
  // Köken bilgisi ydsExample alanında korunmalı (kayıp yok)
  assert(env.APP.isSourceCitation(wake.ydsExample), 'sınav kaynağı ydsExample alanında korunmalı');
});

// --- 1.5 Word Directory Search & Filters (6 Tests) ---

registerTest(1, 'Word Directory', 'test_directory_filter_by_pos', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchModule('yds');
  env.APP.switchView('directory');
  const before = env.APP.getFilteredDirectoryWords().length;
  env.APP.setLibraryFilter('pos', 'verb');
  const after = env.APP.getFilteredDirectoryWords().length;
  assert(after > 0 && after < before, `verb filter should narrow the YDS shelf (${before} -> ${after})`);
  assertIncludes(env.APP.libraryFilterSummary(), 'Fiiller');
});

registerTest(1, 'Word Directory', 'test_directory_filter_by_cefr', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.setLibraryFilter('cefr', 'A1');
  const html = env.document.getElementById('view-directory').innerHTML;
  const tones = [...html.matchAll(/class="lib-book (tone-[a-z0-9]+)/g)].map(m => m[1]);
  assert(tones.length > 0, 'A1 shelf should have books');
  assert(tones.every(x => x === 'tone-a1'), `every book on an A1-filtered shelf is tone-a1 (got ${[...new Set(tones)].join(',')})`);
});

registerTest(1, 'Word Directory', 'test_directory_in_place_status_toggle', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  const wordId = 1; // Valid integer ID
  env.APP.toggleLearned(wordId);
  assert(env.APP.getState().userData.learned.has(wordId), 'Word should be marked in learned set');
});

registerTest(1, 'Word Directory', 'test_directory_absence_of_redundant_grade_filter', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchModule('maarif');
  env.APP.switchView('directory');
  env.APP.openLibraryFilters();
  const dirSection = env.document.getElementById('view-directory');
  assert(!dirSection.innerHTML.includes('MEB: 5. SINIF MAARİF'), 'Directory must not contain redundant 5. Sınıf filter chip');
  assert(dirSection.innerHTML.includes('TÜM KÜTÜPHANELER'), 'Directory should offer unified library chip');
  assert(dirSection.innerHTML.includes('KÜTÜPHANE'), 'Directory should offer Kütüphane chip');
  assert(dirSection.innerHTML.includes('YDS &amp; YÖKDİL') || dirSection.innerHTML.includes('YDS & YÖKDİL'), 'Directory should offer YDS chip');
});

registerTest(1, 'Word Directory', 'test_directory_zero_duplicates_guarantee', () => {
  const env = createFreshAppEnvironment();
  const allWords = env.window.WORDS_DATA;
  
  // 1. Verify zero normalized duplicates in entire master dataset
  const seenNorm = new Set();
  const dupClusters = [];
  for (const w of allWords) {
    const k = (w.en || '').trim().toLowerCase().replace(/[\.\!\?,;:]+$/g, '').replace(/[\s\-_~]+/g, '');
    if (seenNorm.has(k)) {
      dupClusters.push(w.en);
    }
    seenNorm.add(k);
  }
  assertEqual(dupClusters.length, 0, `Master WORDS_DATA must have 0 duplicate clusters (found: ${dupClusters.slice(0, 5).join(', ')})`);

  // 2. Verify duplicate pairs have strictly ONE card with unified information
  const emailCards = allWords.filter(w => w.en.toLowerCase() === 'email');
  assertEqual(emailCards.length, 1, 'email must have strictly 1 card in WORDS_DATA');
  assertEqual(emailCards[0].alt, 'e-mail', 'email card must have e-mail as alternative spelling');

  const organizeCards = allWords.filter(w => w.en.toLowerCase() === 'organize');
  assertEqual(organizeCards.length, 1, 'organize must have strictly 1 card in WORDS_DATA');
  assertEqual(organizeCards[0].alt, 'organise', 'organize card must have organise as alternative spelling');

  const lineupCards = allWords.filter(w => w.en.toLowerCase() === 'line up');
  assertEqual(lineupCards.length, 1, 'line up must have strictly 1 card in WORDS_DATA');
  assert(lineupCards[0].isMaarif && lineupCards[0].isOxford, 'line up must combine both Maarif and Oxford datasets');

  const wakeupCards = allWords.filter(w => w.en.toLowerCase() === 'wake up');
  assertEqual(wakeupCards.length, 1, 'wake up must have strictly 1 card in WORDS_DATA');
  assertEqual(wakeupCards[0].alt, 'wake-up', 'wake up must have wake-up as alternative spelling');

  // 3. Verify library search suggests the unified card via alt spelling
  const pool = env.APP.getFilteredDirectoryWords();
  const sugg = env.APP.librarySuggest('organise', pool, allWords).map(s => s.word.en);
  assertIncludes(sugg.join('|'), 'organize', 'Search for organise should suggest the organize card');
});

// --- 1.6 Telemetry & Progress Metrics (6 Tests) ---

registerTest(1, 'Telemetry & Stats', 'test_telemetry_zero_state_defaults', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('stats');
  const state = env.APP.getState();
  assertEqual(state.userData.stats.quizzesPlayed, 0, 'quizzesPlayed should be 0');
  assertEqual(state.userData.stats.correctAnswers, 0, 'correctAnswers should be 0');
  const srsStats = env.APP.getSRSStats();
  assertEqual(srsStats.dueCount, 0, 'SRS dueCount should be 0 in zero state');
});

registerTest(1, 'Telemetry & Stats', 'test_telemetry_marking_learned_updates_counts', () => {
  const env = createFreshAppEnvironment();
  const wordId = 1;
  env.APP.toggleLearned(wordId);
  assertEqual(env.APP.getState().userData.learned.size, 1, 'Learned set size should be 1');
  const saved = env.localStorage.getItem('mk_learned');
  assertIncludes(saved, '1', 'Saved learned set should include wordId 1');
});

registerTest(1, 'Telemetry & Stats', 'test_telemetry_quiz_completion_activity_log', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  // Answer all questions
  const qState = env.APP.getState().quizState;
  for (let i = 0; i < 10; i++) {
    const q = qState.questions[qState.currentIndex];
    const cIdx = q.options.findIndex(o => o.isCorrect);
    env.APP.handleQuizAnswer(cIdx);
    env.APP.nextQuizQuestion();
  }
  const activityLog = env.APP.getState().userData.activityLog;
  assert(activityLog.length > 0, 'Activity log should record completed quiz');
  assert(activityLog[0].module.includes('TESTİ') || activityLog[0].module.includes('DEĞERLENDİRME'), 'Logged activity module should reflect test');
});

registerTest(1, 'Telemetry & Stats', 'test_telemetry_srs_queue_distribution', () => {
  const env = createFreshAppEnvironment();
  const srsStats = env.APP.getSRSStats();
  assert(typeof srsStats.dueCount === 'number', 'srsStats.dueCount should be a number');
  assert(typeof srsStats.learningCount === 'number', 'srsStats.learningCount should be a number');
  assert(typeof srsStats.masteredCount === 'number', 'srsStats.masteredCount should be a number');
});

registerTest(1, 'Telemetry & Stats', 'test_telemetry_mistake_stats_calculation', () => {
  const env = createFreshAppEnvironment();
  const mistakeStats = env.APP.getMistakeStats();
  assert(typeof mistakeStats.activeMistakes === 'number', 'mistakeStats.activeMistakes should be a number');
  assert(typeof mistakeStats.clearedMistakes === 'number', 'mistakeStats.clearedMistakes should be a number');
});

registerTest(1, 'Telemetry & Stats', 'test_telemetry_progress_bar_percentage_safety', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('stats');
  const statsHtml = env.document.getElementById('view-stats').innerHTML;
  assert(!statsHtml.includes('width: NaN%'), 'Progress bar widths must not contain NaN%');
  assert(!statsHtml.includes('undefined%'), 'Progress bar widths must not contain undefined%');
});

// --- 1.7 Audio & Speech Engine Fallbacks (5 Tests) ---

registerTest(1, 'Audio & Speech', 'test_audio_speech_synthesis_call', () => {
  const env = createFreshAppEnvironment();
  env.APP.speakWord('accelerate');
  assert(env.spokenUtterances.length > 0, 'speechSynthesis.speak should have been called');
  assertEqual(env.spokenUtterances[0].text, 'accelerate', 'Spoken text should match target word');
});

registerTest(1, 'Audio & Speech', 'test_audio_accent_selection', () => {
  const env = createFreshAppEnvironment();
  const accentBtn = env.document.getElementById('accent-toggle-btn');
  accentBtn.click(); // Toggle from UK to US
  assertEqual(env.APP.getState().settings.accent, 'en-US', 'Accent should toggle to en-US');
  env.APP.speakWord('test');
  assertEqual(env.spokenUtterances[env.spokenUtterances.length - 1].lang, 'en-US', 'Utterance lang should be en-US');
});

registerTest(1, 'Audio & Speech', 'test_audio_speed_rate_multiplier', () => {
  const env = createFreshAppEnvironment();
  const speedBtn = env.document.getElementById('speed-toggle-btn');
  speedBtn.click(); // Toggle speed from 1.0 to 0.8
  assertEqual(env.APP.getState().settings.speed, 0.8, 'Speed should toggle to 0.8');
  env.APP.speakWord('speed');
  assertEqual(env.spokenUtterances[env.spokenUtterances.length - 1].rate, 0.8, 'Utterance rate should be 0.8');
});

registerTest(1, 'Audio & Speech', 'test_audio_speech_recognition_fallback', () => {
  const env = createFreshAppEnvironment();
  // Ensure Web Speech Recognition is absent in Node
  assert(!('webkitSpeechRecognition' in env.window), 'SpeechRecognition should be absent in test sandbox');
  env.APP.openSpeechCoach('pronounce');
  const coachDialog = env.document.getElementById('speech-coach-dialog');
  assert(coachDialog.innerHTML.length > 100, 'Speech coach dialog should render cleanly in fallback mode');
  env.APP.closeSpeechCoach();
});

registerTest(1, 'Audio & Speech', 'test_audio_sound_fx_toggle', () => {
  const env = createFreshAppEnvironment();
  const soundBtn = env.document.getElementById('sound-toggle-btn');
  soundBtn.click(); // Toggle sound to false
  assertEqual(env.APP.getState().settings.soundEffects, false, 'Sound effects should be disabled');
  assertEqual(env.localStorage.getItem('mk_sound'), 'false', 'mk_sound in localStorage should be false');
});

// --- 1.8 PDF & Worksheet Studio (6 Tests) ---

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_studio_open_and_close', () => {
  const env = createFreshAppEnvironment();
  const backdrop = env.document.getElementById('pdf-modal-backdrop');
  const dialog = env.document.getElementById('pdf-dialog');
  const body = env.document.getElementById('pdf-dialog-body');
  assert(backdrop, '#pdf-modal-backdrop should exist');
  assert(dialog, '#pdf-dialog should exist');
  assert(body, '#pdf-dialog-body should exist');
  assert(!backdrop.classList.contains('active'), 'Backdrop should initially not have active class');

  env.APP.openPdfStudio('mistakes');
  assert(backdrop.classList.contains('active'), 'openPdfStudio should activate backdrop');
  assert(dialog.classList.contains('active'), 'openPdfStudio should activate dialog');
  assert(body.innerHTML.includes('Hatalar ve Yanlışlar'), 'Dialog body should have template options');
  assert(body.innerHTML.includes('ÇALIŞMA ŞABLONU'), 'Dialog body should contain studio controls');

  env.APP.closePdfStudio();
  assert(!backdrop.classList.contains('active'), 'closePdfStudio should deactivate backdrop');
  assert(!dialog.classList.contains('active'), 'closePdfStudio should deactivate dialog');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_worksheet_generation_mistakes', () => {
  const env = createFreshAppEnvironment();
  // Simulate recorded mistakes
  const sampleWord = env.window.WORDS_DATA[0];
  env.APP.getState().userData.mistakes[sampleWord.id] = {
    wordId: sampleWord.id,
    wrongCount: 3,
    lastMistakeAt: Date.now(),
    wrongAnswers: ['wrong_choice'],
    cleared: false
  };

  env.APP.openPdfStudio('mistakes');
  const words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  assert(words.length > 0, 'Target words for mistakes template should contain at least 1 word');
  assertEqual(words[0].en.toLowerCase(), sampleWord.en.toLowerCase(), 'First target word should match mistake word');

  const html = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  assert(html.includes('HATA DEFTERİ &amp; KURTARMA') || html.includes('HATA DEFTERİ'), 'Worksheet HTML should contain mistake sheet title');
  assert(html.includes('3x Yanlış Yapıldı') || html.includes('Hata'), 'Worksheet HTML should display error frequency badge');
  assert(html.includes('Doğru Yazım (3x)'), 'Worksheet HTML should include writing practice lines');
  assert(html.includes('Kendi Cümleniz:'), 'Worksheet HTML should include sentence drafting line');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_worksheet_generation_curriculum', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'curriculum');
  env.APP.updatePdfStudioOption('grade', 5);

  const words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  assert(words.length > 0, '5th grade curriculum target words should not be empty');

  const html = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  assert(html.includes('MEB MAARİF MODELİ') || html.includes('5. Sınıf'), 'Worksheet HTML should contain curriculum header and grade');
  assert(html.includes('EŞLEŞTİRME ALIŞTIRMASI'), 'Worksheet HTML should contain exercises');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_worksheet_generation_quiz_with_answer_key', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'quiz');
  env.APP.updatePdfStudioOption('grade', 5);
  env.APP.updatePdfStudioOption('scope', 'mistakes');
  env.APP.updatePdfStudioOption('limit', 20);

  // Simulate having only 1 mistake in mistake notebook
  const sampleWord = env.window.WORDS_DATA[0];
  env.APP.getState().userData.mistakes[sampleWord.id] = {
    wordId: sampleWord.id,
    wrongCount: 1,
    lastMistakeAt: Date.now(),
    wrongAnswers: ['wrong_choice'],
    cleared: false
  };

  const html = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  assert(html.includes('KELİME KAZANIM DEĞERLENDİRME TESTİ'), 'Quiz worksheet should contain test title');
  assert(html.includes('1.') && html.includes('kelimesinin Türkçe karşılığı'), 'Quiz worksheet should contain numbered questions');
  assert(html.includes('20.') && html.includes('kelimesinin Türkçe karşılığı'), 'Quiz worksheet with 20 limit should generate exactly 20 questions');
  assert(html.includes('CEVAP ANAHTARI'), 'Quiz worksheet should contain answer key at the bottom');
  assert(html.includes('20-'), 'Answer key should contain answers up to question 20');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_worksheet_generation_duplex_flashcards', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'flashcards');

  const html = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  assert(html.includes('KES') && html.includes('KELİME KARTLARI'), 'Flashcard worksheet should contain a cut-cards title');
  assert(html.includes('ws-fc-card-solid'), 'Flashcard worksheet should contain solid-bordered cut cards (no fold design)');
  assert(html.includes('ÖN YÜZ') && html.includes('ARKA YÜZ'), 'Flashcard worksheet should label front and back pages for duplex printing');
  assert(html.includes('KART #1'), 'Flashcard worksheet should number the cards');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_flashcards_duplex_pages_mirror_row_pairs', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'flashcards');
  env.APP.updatePdfStudioOption('limit', 10);

  const html = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  const pageCount = (html.match(/ws-doc-page/g) || []).length;
  assertEqual(pageCount, 4, '10 flashcards at 8-per-page should produce 2 front/back page pairs (4 pages)');

  for (let n = 1; n <= 10; n++) {
    const occurrences = (html.match(new RegExp(`KART #${n}\\b`, 'g')) || []).length;
    assertEqual(occurrences, 2, `Card #${n} should appear exactly once on its front page and once on its back page`);
  }
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_worksheet_paginates_long_lists_into_multiple_a4_pages', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'curriculum');
  env.APP.updatePdfStudioOption('grade', 'oxford');
  env.APP.updatePdfStudioOption('scope', 'all');
  env.APP.updatePdfStudioOption('limit', 'all');

  const words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  assert(words.length > 20, 'Oxford pool should provide enough words to force multiple pages');

  const html = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  const pageCount = (html.match(/ws-doc-page/g) || []).length;
  assert(pageCount >= 2, 'A large word list should be split across at least two A4 pages instead of one overflowing sheet');
  assert(html.includes('Sayfa 1/') && html.includes('Sayfa 2/'), 'Each page footer should show its own page number out of the total');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_print_and_download_handlers', () => {
  const env = createFreshAppEnvironment();
  env.APP.openPdfStudio('mistakes');
  
  // Test print worksheet
  env.APP.printWorksheet();
  assertEqual(env.window.__printed, true, 'printWorksheet should invoke window.print()');
  const printSheet = env.document.getElementById('learnish-printable-sheet');
  assert(printSheet, '#learnish-printable-sheet should exist in DOM');
  assert(printSheet.innerHTML.length > 50, '#learnish-printable-sheet should be populated with worksheet HTML');

  // Test HTML file download
  let downloadedData = null;
  const originalCreate = env.document.createElement;
  env.document.createElement = function(tag) {
    const el = originalCreate.call(env.document, tag);
    if (tag === 'a') {
      el.click = function() {
        downloadedData = {
          href: this.getAttribute('href') || this.href,
          download: this.getAttribute('download') || this.download
        };
      };
    }
    return el;
  };

  env.APP.downloadWorksheetHtml();
  assert(downloadedData, 'downloadWorksheetHtml should create and click download anchor');
  assert(downloadedData.download && downloadedData.download.endsWith('.html'), 'Download filename should end with .html');
  assert(downloadedData.download && downloadedData.download.startsWith('learnish-calisma-foyu'), 'Download filename should begin with learnish-calisma-foyu');
});

// --- 1.8b PDF Studio Bug Fixes (scope coupling, deterministic quiz, unit picker) ---

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_template_switch_resets_scope_to_populated', () => {
  const env = createFreshAppEnvironment();
  env.APP.openPdfStudio('mistakes');
  // Hiç yanlış yokken diğer şablonlara geçince kapsam boş "mistakes"te kalmamalı.
  env.APP.updatePdfStudioOption('template', 'flashcards');
  assertEqual(env.APP.PDF_STUDIO_STATE.scope, 'current_week', 'Switching to flashcards must move scope off empty mistakes');
  let words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  assert(words.length > 0, 'Flashcards template should produce a non-empty word list after template switch');

  env.APP.updatePdfStudioOption('template', 'quiz');
  assertEqual(env.APP.PDF_STUDIO_STATE.scope, 'current_week', 'Switching to quiz must move scope off empty mistakes');
  words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  assert(words.length > 0, 'Quiz template should produce a non-empty word list after template switch');

  env.APP.updatePdfStudioOption('template', 'mistakes');
  assertEqual(env.APP.PDF_STUDIO_STATE.scope, 'mistakes', 'Mistakes template keeps the mistakes scope');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_quiz_is_stable_across_unrelated_rerenders', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'quiz');
  env.APP.updatePdfStudioOption('grade', 5);
  env.APP.updatePdfStudioOption('limit', 15);

  const extractKey = (html) => {
    const m = html.match(/ANSWER KEY\):<\/div>\s*<div class="ws-answer-key-content">([^<]*)</);
    return m ? m[1].trim() : null;
  };
  const html1 = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  const key1 = extractKey(html1);
  assert(key1 && key1.length > 0, 'Answer key should be present in quiz output');

  // Alakasız bir ayar aç/kapa → şıklar ve cevap anahtarı DEĞİŞMEMELİ.
  env.APP.updatePdfStudioOption('showTr', false);
  env.APP.updatePdfStudioOption('includeAnswerKey', true);
  const html2 = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  assertEqual(extractKey(html2), key1, 'Toggling unrelated settings must NOT reshuffle quiz options/answer key');

  // Yeniden karıştır → düzen değişebilir (nonce artar).
  env.APP.reshufflePdfQuiz();
  assert(env.APP.PDF_STUDIO_STATE._quizNonce >= 1, 'reshufflePdfQuiz should bump the shuffle nonce');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_quiz_answer_key_matches_options', () => {
  const env = createFreshAppEnvironment();
  env.APP.updatePdfStudioOption('template', 'quiz');
  env.APP.updatePdfStudioOption('grade', 5);
  env.APP.updatePdfStudioOption('limit', 10);
  const words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  const model = env.APP.buildQuizModel(env.APP.PDF_STUDIO_STATE, words);
  assert(model.items.length > 0, 'Quiz model should have items');
  model.items.forEach((it, i) => {
    assert(it.correctIdx >= 0 && it.correctIdx <= 3, `Q${i + 1} correctIdx must be 0..3`);
    assertEqual(it.options.length, 4, `Q${i + 1} must have 4 options`);
    // Doğru şıktaki değer, kelimenin gerçek Türkçesi olmalı (anahtar şıkla tutarlı).
    assert(it.options[it.correctIdx] && it.options[it.correctIdx] !== '—', `Q${i + 1} correct option must be a real meaning`);
  });
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_unit_scope_shows_picker_and_changes_words', () => {
  const env = createFreshAppEnvironment();
  env.APP.openPdfStudio('daily');
  env.APP.updatePdfStudioOption('grade', 5);
  env.APP.updatePdfStudioOption('scope', 'unit');

  const body = env.document.getElementById('pdf-dialog-body');
  assert(body.innerHTML.includes('pdf-unit-select'), 'Unit scope must render a unit picker');
  assert(body.innerHTML.includes('Ünite Seçimi'), 'Unit picker must have a visible label');

  // Farklı üniteler farklı kelime kümeleri vermeli.
  env.APP.updatePdfStudioOption('unitNum', 1);
  const w1 = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE).map(w => w.en).join(',');
  env.APP.updatePdfStudioOption('unitNum', 3);
  const w3 = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE).map(w => w.en).join(',');
  assert(w1.length > 0 && w3.length > 0, 'Both units should yield words');
  assert(w1 !== w3, 'Different unit selection must change the selected words');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_settings_are_template_specific', () => {
  const env = createFreshAppEnvironment();
  env.APP.openPdfStudio('quiz');
  let body = env.document.getElementById('pdf-dialog-body');
  assert(body.innerHTML.includes('Şıkları Yeniden Karıştır'), 'Quiz panel should offer the reshuffle control');
  assert(body.innerHTML.includes('Cevap Anahtarı Ekle'), 'Quiz panel should offer the answer-key toggle');
  assert(!body.innerHTML.includes('Eşleştirme Bölümü Ekle'), 'Quiz panel must NOT show the matching toggle (inert there)');

  env.APP.updatePdfStudioOption('template', 'flashcards');
  body = env.document.getElementById('pdf-dialog-body');
  assert(body.innerHTML.includes('Türkçe Anlamları Göster'), 'Flashcards panel should offer the Turkish toggle');
  assert(!body.innerHTML.includes('3x Yazım Çizgisi'), 'Flashcards panel must NOT show the writing-practice toggle');

  // Flashcard şablonu showTr ayarını gerçekten uygular.
  env.APP.updatePdfStudioOption('showTr', false);
  const htmlNoTr = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  env.APP.updatePdfStudioOption('showTr', true);
  const htmlTr = env.APP.generateWorksheetHTML(env.APP.PDF_STUDIO_STATE);
  assert(htmlTr.length > htmlNoTr.length, 'Flashcard showTr toggle must actually change the output');
});

registerTest(1, 'PDF & Worksheet Studio', 'test_pdf_yds_oxford_scope_not_grade5', () => {
  const env = createFreshAppEnvironment();
  env.APP.openPdfStudio('mistakes');

  // YDS havuzu + şablon değişimi: kapsam 5. sınıfa düşmemeli, YDS havuzu gelmeli.
  env.APP.updatePdfStudioOption('grade', 'yds');
  env.APP.updatePdfStudioOption('template', 'flashcards');
  assertEqual(env.APP.PDF_STUDIO_STATE.scope, 'all', 'YDS + template switch must land on the full pool, not current_week');
  let words = env.APP.getWorksheetTargetWords(env.APP.PDF_STUDIO_STATE);
  assert(words.length > 0, 'YDS flashcards should produce words');
  const isYds = typeof env.APP.isYDSWord === 'function' ? env.APP.isYDSWord : null;
  if (isYds) {
    assert(words.every(w => isYds(w)), 'Every YDS worksheet word must come from the YDS pool, not grade 5');
  } else {
    // isYDSWord dışa verili değilse: en azından 5. sınıf ilkokul kelimesi gelmediğini doğrula.
    assert(!words.slice(0, 5).map(w => w.en).includes('rubbish'), 'YDS sheet must not start with grade-5 words');
  }

  // Sıra ters olsa da (önce şablon, sonra havuz) kapsam yine düzelmeli.
  env.APP.updatePdfStudioOption('template', 'quiz');
  env.APP.updatePdfStudioOption('grade', 'oxford');
  assert(env.APP.PDF_STUDIO_STATE.scope !== 'current_week' && env.APP.PDF_STUDIO_STATE.scope !== 'unit',
    'Switching grade to Oxford must drop grade-only scopes (current_week/unit)');
});

// --- 1.9 Feedback & Bug Reporter (5 Tests) ---

registerTest(1, 'Feedback & Bug Reporter', 'test_feedback_modal_elements_and_open_close', () => {
  const env = createFreshAppEnvironment();
  const backdrop = env.document.getElementById('feedback-modal-backdrop');
  const dialog = env.document.getElementById('feedback-dialog');
  const topicSelect = env.document.getElementById('feedback-topic');
  const messageArea = env.document.getElementById('feedback-message');
  const senderInput = env.document.getElementById('feedback-sender');
  const headerBtn = env.document.getElementById('header-feedback-btn');

  assert(backdrop, '#feedback-modal-backdrop should exist');
  assert(dialog, '#feedback-dialog should exist');
  assert(topicSelect, '#feedback-topic should exist');
  assert(messageArea, '#feedback-message should exist');
  assert(senderInput, '#feedback-sender should exist');
  assert(headerBtn, '#header-feedback-btn should exist');

  // Open modal
  env.APP.openFeedbackModal();
  assert(dialog.classList.contains('active'), 'Dialog should have active class when opened');
  assert(backdrop.classList.contains('active'), 'Backdrop should have active class when opened');
  assert(env.document.body.classList.contains('modal-open'), 'Body should have modal-open class');

  // Close modal
  env.APP.closeFeedbackModal();
  assert(!dialog.classList.contains('active'), 'Dialog should not have active class when closed');
  assert(!backdrop.classList.contains('active'), 'Backdrop should not have active class when closed');
  assert(!env.document.body.classList.contains('modal-open'), 'Body should remove modal-open class');

  // Test closeModals() also closes feedback dialog
  env.APP.openFeedbackModal();
  assert(dialog.classList.contains('active'), 'Dialog active before closeModals');
  env.APP.openGradeModal(); // opens grade modal
  env.APP.closeFeedbackModal();
});

registerTest(1, 'Feedback & Bug Reporter', 'test_feedback_topic_and_sender_handling', () => {
  const env = createFreshAppEnvironment();
  const topicSelect = env.document.getElementById('feedback-topic');
  const senderInput = env.document.getElementById('feedback-sender');

  env.APP.openFeedbackModal('Kelime / Çeviri Hatası');
  assert(topicSelect.value.includes('Kelime'), 'Feedback topic should be set to Kelime');

  senderInput.value = 'Ahmet Öğretmen';
  assertEqual(senderInput.value, 'Ahmet Öğretmen', 'Sender input should retain entered name');
  env.APP.closeFeedbackModal();
});

registerTest(1, 'Feedback & Bug Reporter', 'test_feedback_telemetry_generation', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchModule('maarif');
  env.APP.switchGrade(5);
  env.APP.switchView('quiz');

  const telemetryStr = env.APP.getFeedbackTelemetryString();
  assert(telemetryStr.includes('MEB Maarif Modeli (5. Sınıf)'), 'Telemetry should include active module and grade');
  assert(telemetryStr.includes('Quiz & Test'), 'Telemetry should include active view');
  assert(telemetryStr.includes('Learnish v12'), 'Telemetry should include app version');

  // Test preview update
  env.APP.openFeedbackModal();
  const preview = env.document.getElementById('feedback-telemetry-preview');
  assert(preview && preview.textContent.includes('MEB Maarif'), 'Telemetry preview box should be populated');
  env.APP.closeFeedbackModal();
});

registerTest(1, 'Feedback & Bug Reporter', 'test_feedback_report_validation_and_building', () => {
  const env = createFreshAppEnvironment();
  env.APP.openFeedbackModal();

  const msgArea = env.document.getElementById('feedback-message');
  const statusBanner = env.document.getElementById('feedback-status-banner');

  // Test empty validation
  msgArea.value = '   ';
  const invalidReport = env.APP.buildFeedbackReport();
  assertEqual(invalidReport, null, 'Empty feedback message should fail validation');
  assert(statusBanner.style.display !== 'none', 'Status banner should be displayed on error');

  // Test valid report building
  msgArea.value = 'Test ekranında 3. soruda seslendirme butonu tepki vermedi.';
  const validReport = env.APP.buildFeedbackReport();
  assert(validReport !== null, 'Valid message should generate feedback report object');
  assert(validReport.fullText.includes('Test ekranında 3. soruda'), 'Report text should include user message');
  assert(validReport.fullText.includes('LEARNISH ÖĞRETMEN & KULLANICI GERİ BİLDİRİM RAPORU'), 'Report should have header banner');
  env.APP.closeFeedbackModal();
});

registerTest(1, 'Feedback & Bug Reporter', 'test_feedback_actions_mailto_whatsapp_and_clipboard', () => {
  const env = createFreshAppEnvironment();
  env.APP.openFeedbackModal();

  const msgArea = env.document.getElementById('feedback-message');
  msgArea.value = 'Öğretmenler odasında test ettik, 6. sınıf kelime kartları çok başarılı.';

  // Test mailto action
  env.APP.sendFeedbackViaMail();
  const statusBanner = env.document.getElementById('feedback-status-banner');
  assert(statusBanner.textContent.includes('E-posta'), 'Status banner should indicate email action');

  // Test whatsapp action
  let openedUrl = null;
  env.window.open = function(url) { openedUrl = url; };
  env.APP.sendFeedbackViaWhatsApp();
  assert(openedUrl && openedUrl.startsWith('https://wa.me/?text='), 'WhatsApp url should be generated with wa.me scheme');

  // Test clipboard action
  let clipboardCopied = null;
  env.navigator.clipboard = {
    writeText: (txt) => {
      clipboardCopied = txt;
      return Promise.resolve();
    }
  };
  env.APP.copyFeedbackToClipboard();
  assert(clipboardCopied && clipboardCopied.includes('6. sınıf kelime kartları'), 'Clipboard text should receive full report');
  env.APP.closeFeedbackModal();
});

// ============================================================================
// 5. TEST DEFINITIONS: TIER 2 - BOUNDARY & CORNER CASES (10 TESTS)
// ============================================================================

registerTest(2, 'Boundary Cases', 'test_boundary_empty_search_query', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.getState().directoryFilters.search = '';
  env.APP.renderDirectoryView();
  const dirSection = env.document.getElementById('view-directory');
  assert(dirSection.innerHTML.includes(' KİTAP<'), 'Empty search query should display the shelf book count');
});

registerTest(2, 'Boundary Cases', 'test_boundary_special_characters_search', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  // Adversarial query with script tag and meta characters
  env.APP.getState().directoryFilters.search = '<script>alert(1)</script>&"\'%';
  env.APP.renderDirectoryView();
  const dirSection = env.document.getElementById('view-directory');
  if (dirSection.innerHTML.includes('<script>alert(1)</script>')) {
    throw new Error('Search input value attribute does not escapeHtml (Unescaped script injection detected)');
  }
}, { knownDefect: 'Search input value attribute does not escapeHtml', milestone: 'M2' });

registerTest(2, 'Boundary Cases', 'test_boundary_nonexistent_route_hash', () => {
  const env = createFreshAppEnvironment({ initialHash: '#completely-unknown-route-999' });
  // The system should fall back cleanly to #home without throw
  assertEqual(env.APP.getState().currentView, 'home', 'Invalid route hash should fall back to home view');
});

registerTest(2, 'Boundary Cases', 'test_boundary_routing_alias_word_list', () => {
  // #word-list and #words should route to #directory instead of falling back to #home
  const env = createFreshAppEnvironment({ initialHash: '#word-list' });
  if (env.APP.getState().currentView === 'home') {
    throw new Error('Hash #word-list unexpectedly redirected to home instead of directory');
  }
  assertEqual(env.APP.getState().currentView, 'directory', 'Routing alias #word-list should map to directory');
}, { knownDefect: 'Routing alias #word-list falls back to #home', milestone: 'M2' });

registerTest(2, 'Boundary Cases', 'test_boundary_grade_selection_boundaries_2_and_12', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(1);
  assertEqual(env.APP.getState().selectedGrade, 2, 'Grade 1 has no plan, should clamp to 2');

  env.APP.switchGrade(2);
  assertEqual(env.APP.getState().selectedGrade, 2, 'Selected grade should be 2');
  const sched2 = env.window.CURRICULUM_CLASSIFIER.getSchedule(2);
  assert(sched2 && sched2.grade === 2, 'Grade 2 schedule should be valid');

  env.APP.switchGrade(12);
  assertEqual(env.APP.getState().selectedGrade, 12, 'Selected grade should be 12');
  const sched12 = env.window.CURRICULUM_CLASSIFIER.getSchedule(12);
  assert(sched12 && sched12.grade === 12, 'Grade 12 schedule should be valid');
});

registerTest(2, 'Boundary Cases', 'test_boundary_rapid_answer_clicks', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qState = env.APP.getState().quizState;
  const q0 = qState.questions[0];
  const cIdx = q0.options.findIndex(o => o.isCorrect);

  // Click answer twice rapidly
  env.APP.handleQuizAnswer(cIdx);
  const scoreAfterFirst = qState.score;
  env.APP.handleQuizAnswer(cIdx);
  assertEqual(qState.score, scoreAfterFirst, 'Rapid double-clicking answer must not increment score twice');
});

registerTest(2, 'Boundary Cases', 'test_boundary_fab_click_in_quiz_view', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  try {
    env.APP.handleFabAction();
  } catch (err) {
    if (err.message && err.message.includes('startQuizSession is not defined')) {
      throw new Error('FAB in quiz view crashed: startQuizSession is not defined (M2 Defect 1)');
    }
    throw err;
  }
}, { knownDefect: 'handleFabAction calls undefined startQuizSession in quiz view', milestone: 'M2' });

registerTest(2, 'Boundary Cases', 'test_boundary_srs_consecutive_easy_interval_cap', () => {
  const env = createFreshAppEnvironment();
  for (let i = 0; i < 15; i++) {
    env.APP.markFlashcardSRS(100, 5);
  }
  const srsRecord = env.APP.getState().userData.srs[100];
  assert(srsRecord, 'SRS record must exist for word');
  assert(/^\d{4}-\d{2}-\d{2}$/.test(srsRecord.nextReview), `nextReview must be a valid YYYY-MM-DD date string, got: ${srsRecord.nextReview}`);
  assert(srsRecord.nextReview !== 'NaN-NaN-NaN', 'nextReview must not be NaN-NaN-NaN');
  assert(srsRecord.interval <= 3650, `Interval must be capped at 3650 days (10 years), got: ${srsRecord.interval}`);
});

registerTest(2, 'Boundary Cases', 'test_boundary_speech_synthesis_null_environment', () => {
  const env = createFreshAppEnvironment();
  env.window.speechSynthesis = null;
  let completed = false;
  env.APP.speakWord('test', () => {
    completed = true;
  });
  assert(completed, 'speakWord should invoke callback and complete safely when speechSynthesis is null');
  env.APP.speakWord('test');
});

registerTest(2, 'Boundary Cases', 'test_boundary_speech_synthesis_null_cold_boot', () => {
  const env = createFreshAppEnvironment({ speechSynthesis: null });
  assert(env.window.speechSynthesis === null, 'window.speechSynthesis must be null at initial evaluation time');
  assert(env.APP && typeof env.APP === 'object', 'app.js must load cleanly and define window.APP without throwing TypeError on cold boot');
  assert(typeof env.APP.speakWord === 'function', 'window.APP.speakWord must be a function');
  let completed = false;
  env.APP.speakWord('test-cold-boot', () => {
    completed = true;
  });
  assert(completed, 'speakWord should safely invoke callback without error in cold-boot null environment');
});

// ============================================================================
// 6. TEST DEFINITIONS: TIER 3 - CROSS-FEATURE COMBINATIONS (5 TESTS)
// ============================================================================

registerTest(3, 'Cross-Feature Combos', 'test_combo_switch_module_then_load_flashcards', () => {
  const env = createFreshAppEnvironment();
  // Switch to YDS module
  env.APP.switchModule('yds');
  assertEqual(env.APP.getState().activeModule, 'yds', 'Module should be yds');
  
  // Navigate to flashcards
  env.APP.switchView('flashcard');
  const state = env.APP.getState();
  const sampleWord = state.filteredFlashcards[0];
  assert(sampleWord.isYds || sampleWord.dataset === 'yds' || sampleWord.datasets?.includes('yds'), 'Flashcards in YDS module should be YDS words');
});

registerTest(3, 'Cross-Feature Combos', 'test_combo_directory_filter_then_mark_starred', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('directory');
  env.APP.setLibraryFilter('dataset', 'oxford');
  
  const targetId = 1;
  env.APP.toggleStarred(targetId);
  assert(env.APP.getState().userData.starred.has(targetId), 'Word should be marked as starred');
  const saved = env.localStorage.getItem('mk_starred');
  assertIncludes(saved, '1', 'Saved starred list in storage must include targetId');
});

registerTest(3, 'Cross-Feature Combos', 'test_combo_theme_change_then_open_modals', () => {
  const env = createFreshAppEnvironment();
  env.document.getElementById('theme-toggle-btn').click(); // Switch to dark
  assertEqual(env.document.documentElement.getAttribute('data-theme'), 'dark', 'Theme must be dark');
  
  env.APP.openSettingsModal();
  const settingsDialog = env.document.getElementById('settings-dialog');
  assert(settingsDialog.classList.contains('active'), 'Settings dialog should be active');
  env.APP.closeSettingsModal();
  assert(!settingsDialog.classList.contains('active'), 'Settings dialog should close');
});

registerTest(3, 'Cross-Feature Combos', 'test_combo_quiz_mistake_reflected_in_home_pedagogy', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const q0 = env.APP.getState().quizState.questions[0];
  const wrongIdx = q0.options.findIndex(o => !o.isCorrect);
  
  // Submit incorrect answer
  env.APP.handleQuizAnswer(wrongIdx);
  
  // Go to home view
  env.APP.switchView('home');
  const activeMistakes = env.APP.getActiveMistakeWords();
  assert(activeMistakes.length > 0, 'Mistake Camp on home view should reflect active mistakes');
});

registerTest(3, 'Cross-Feature Combos', 'test_combo_flashcard_srs_updates_stats', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('flashcard');
  const state = env.APP.getState();
  const w1 = state.filteredFlashcards[0].id;
  const w2 = state.filteredFlashcards[1].id;
  
  // Rate cards with SRS
  env.APP.markFlashcardSRS(w1, 4);
  env.APP.markFlashcardSRS(w2, 5);
  
  const srsStats = env.APP.getSRSStats();
  assert(srsStats.learningCount > 0 || srsStats.masteredCount > 0 || srsStats.reviewingCount > 0, 'SRS stats should show progress after card ratings');
});

// ============================================================================
// 7. TEST DEFINITIONS: TIER 4 - REAL-WORLD SCENARIOS (3 TESTS)
// ============================================================================

registerTest(4, 'Real-World Scenarios', 'test_scenario_complete_daily_study_session', () => {
  const env = createFreshAppEnvironment();
  
  // 1. User arrives on Home view
  env.APP.switchView('home');
  assertEqual(env.APP.getState().currentView, 'home', 'Step 1: Land on home');
  
  // 2. User checks Günün Çalışması (Daily view)
  env.APP.switchView('daily');
  assertEqual(env.APP.getState().currentView, 'daily', 'Step 2: Inspect daily');
  
  // 3. Mark 2 words as learned
  const w1 = 1;
  const w2 = 2;
  env.APP.toggleLearned(w1);
  env.APP.toggleLearned(w2);
  assertEqual(env.APP.getState().userData.learned.size, 2, 'Step 3: Learned 2 words');
  
  // 4. Study via Flashcards & rate with SRS
  env.APP.switchView('flashcard');
  env.APP.markFlashcardSRS(w1, 4);
  env.APP.markFlashcardSRS(w2, 5);
  assertEqual(env.APP.getState().currentView, 'flashcard', 'Step 4: Flashcard review');
  
  // 5. Check statistics
  env.APP.switchView('stats');
  assertEqual(env.APP.getState().currentView, 'stats', 'Step 5: View stats');
  assert(env.APP.getState().userData.learned.size >= 2, 'Stats should confirm learned words');
});

registerTest(4, 'Real-World Scenarios', 'test_scenario_10_question_quiz_session_flow', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qState = env.APP.getState().quizState;
  assertEqual(qState.questions.length, 10, 'Step 1: 10-question quiz initiated');
  
  // Answer 8 correct, 2 incorrect
  for (let i = 0; i < 10; i++) {
    const q = qState.questions[qState.currentIndex];
    const isCorrectTarget = (i !== 3 && i !== 7);
    const chosenIdx = isCorrectTarget
      ? q.options.findIndex(o => o.isCorrect)
      : q.options.findIndex(o => !o.isCorrect);
    
    env.APP.handleQuizAnswer(chosenIdx);
    env.APP.nextQuizQuestion();
  }
  
  assertEqual(qState.active, false, 'Quiz should be completed');
  assertEqual(qState.score, 8, 'Quiz final score should be 8');
  assert(env.APP.getActiveMistakeWords().length >= 2, 'Mistake Camp should hold the 2 incorrect words');
  assert(env.APP.getState().userData.activityLog.length >= 1, 'Activity log must register completed quiz');
});

registerTest(4, 'Real-World Scenarios', 'test_scenario_single_file_bundle_integrity', () => {
  assert(fs.existsSync(BUNDLE_HTML_PATH), 'Learnish_Tek_Dosya_Web_App.html must exist on disk');
  const bundleStat = fs.statSync(BUNDLE_HTML_PATH);
  assert(bundleStat.size > 2500000, `Bundle size should be > 2.5 MB (current: ${bundleStat.size} bytes)`);
  
  const bundleContent = fs.readFileSync(BUNDLE_HTML_PATH, 'utf8');
  assert(!/<link rel="stylesheet" href="app\.css.*?>/.test(bundleContent), 'Bundle must NOT contain unbundled app.css link');
  assert(!/<script src="words-data\.js.*?>/.test(bundleContent), 'Bundle must NOT contain unbundled words-data.js script');
  assert(bundleContent.includes('<style>'), 'Bundle must contain inlined <style>');
  assert(bundleContent.includes('<script>'), 'Bundle must contain inlined <script>');
});

// ============================================================================
// 7b. YILLIK PLAN TAKVİMİ & SINIF HAVUZU (Kasım 2026 düzeltmeleri)
// ============================================================================
registerTest(1, 'Curriculum Calendar', 'test_schedule_uses_real_plan_dates_and_breaks', () => {
  const K = SHARED_CURRICULUM_CLASSIFIER;
  const midterm = K.getSchedule(5, new Date(2026, 10, 18));          // 18 Kasım 2026: 1. ara tatil
  assert(midterm.isBreak === true, '18 Kasım 2026 ara tatil olarak işaretlenmeli');
  assertEqual(midterm.breakName, '1. Dönem Ara Tatili', 'Tatil adı');
  assertEqual(midterm.weekNum, 9, 'Tatilde son başlamış hafta (9) gösterilmeli');
  const after = K.getSchedule(5, new Date(2026, 10, 25));             // 25 Kasım: 10. hafta, Tema 2
  assertEqual(after.weekNum, 10, '25 Kasım 10. hafta');
  assertEqual(after.weekType, 'theme', '10. hafta ders haftası');
  assertEqual(after.unitTitle, 'CLASSROOM LIFE', '10. hafta Tema 2');
  const march = K.getSchedule(5, new Date(2027, 2, 16));              // 2. ara tatilden sonra 23. hafta
  assertEqual(march.weekNum, 23, '16 Mart 2027 23. hafta');
  const schoolBased = K.getSchedule(5, new Date(2026, 10, 11));
  assertEqual(schoolBased.weekType, 'school_based', '9-13 Kasım okul temelli planlama');
});

registerTest(1, 'Curriculum Calendar', 'test_every_grade_calendar_has_ordered_iso_dates', () => {
  for (const g of Object.keys(SHARED_CURRICULUM_DATA)) {
    const cal = SHARED_CURRICULUM_DATA[g].calendar;
    assert(cal.length >= 36, `${g}. sınıf en az 36 hafta`);
    cal.forEach((w, i) => {
      assert(/^\d{4}-\d{2}-\d{2}$/.test(w.start) && /^\d{4}-\d{2}-\d{2}$/.test(w.end), `${g}. sınıf ${w.weekNum}. hafta ISO tarih`);
      if (i) assert(w.start > cal[i - 1].end, `${g}. sınıf haftalar tarih sırasında olmalı (${w.weekNum})`);
    });
  }
});

registerTest(1, 'Curriculum Calendar', 'test_theme1_title_is_not_overwritten_by_orientation', () => {
  for (const g of [2, 3, 5, 6, 9, 10]) {
    const t = SHARED_CURRICULUM_DATA[g].units[0].title;
    assert(t.includes('SCHOOL LIFE'), `${g}. sınıf Tema 1 "SCHOOL LIFE" olmalı, bulunan: ${t}`);
  }
});

registerTest(1, 'Curriculum Calendar', 'test_weekly_progression_splits_theme_vocabulary', () => {
  for (const g of Object.keys(SHARED_CURRICULUM_DATA)) {
    const cal = SHARED_CURRICULUM_DATA[g].calendar.filter(w => w.weekType === 'theme');
    for (let i = 1; i < cal.length; i++) {
      if (cal[i].unitNum !== cal[i - 1].unitNum || !cal[i].targetWords.length) continue;
      const overlap = cal[i].targetWords.filter(x => cal[i - 1].targetWords.includes(x));
      assertEqual(overlap.length, 0, `${g}. sınıf ${cal[i].weekNum}. hafta önceki haftayı tekrar etmemeli`);
    }
  }
});

registerTest(3, 'Grade Pool', 'test_grade_pool_follows_selected_grade', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(7);
  const pool7 = env.APP.getActiveGradePool().map(w => w.en.toLowerCase());
  assert(pool7.includes('outgoing'), '7. sınıf havuzunda "outgoing" olmalı');
  assert(!pool7.includes('albeit'), '7. sınıf havuzuna YDS kelimesi girmemeli');
  env.APP.switchGrade(5);
  const pool5 = env.APP.getActiveGradePool();
  assert(pool5.some(w => w.en.toLowerCase() === 'uniform'), '5. sınıf havuzunda "uniform" olmalı');
  assert(!pool5.some(w => ['albeit', 'allocate', 'commence'].includes(w.en.toLowerCase())), '5. sınıf havuzunda YDS akademik kelimeleri olmamalı');
  pool5.forEach(w => assert(w.tr && w.tr.trim(), `"${w.en}" Türkçe karşılığı boş olmamalı`));
});

registerTest(3, 'Grade Pool', 'test_curriculum_word_ids_are_stable_unique_and_exact', () => {
  const env = createFreshAppEnvironment();
  for (const g of [2, 5, 9, 10]) {
    env.APP.switchGrade(g);
    const ids = env.APP.getActiveGradePool().map(w => w.id);
    assertEqual(new Set(ids).size, ids.length, `${g}. sınıf havuzunda tekrarlı id olmamalı`);
  }
  const a = env.APP.lookupCurriculumWord('a notice board');
  const b = env.APP.lookupCurriculumWord('notice board');
  assert(!a || !b || a.id === b.id, 'Aynı kelime aynı id ile çözülmeli');
  const pen = env.APP.lookupCurriculumWord('pen');
  assert(!pen || pen.en.toLowerCase() === 'pen', '"pen" başka bir kelimeye (ör. "open") eşleşmemeli');
});

registerTest(3, 'Grade Pool', 'test_distractors_come_from_selected_grade_pool', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(6);
  const pool = env.APP.getActiveGradePool();
  const ids = new Set(pool.map(w => w.id));
  for (const target of pool.slice(0, 15)) {
    const ds = env.APP.pickDistractors(target, 3, pool);
    assertEqual(ds.length, 3, 'Üç yanlış şık');
    ds.forEach(d => assert(ids.has(d.id), `"${target.en}" şıkları 6. sınıf havuzundan gelmeli ("${d.en}" değil)`));
  }
});

registerTest(4, 'Real-World Scenarios', 'test_scenario_daily_day_advances_each_school_day', () => {
  // Yeni günlük mantık: her okul günü = 10 benzersiz kelime.
  // 7 Ekim (Çarşamba) = 18. okul günü → pool[170..179]
  // 8 Ekim (Perşembe) = 19. okul günü → pool[180..189]  (farklı kelimeler)
  // 10-11 Ekim (hafta sonu) → tatil, sayılmaz
  // 12 Ekim (Pazartesi) = 21. okul günü
  const env = createFreshAppEnvironment();
  env.APP.switchGrade(5);
  const info7 = env.APP.getMEBCalendarInfo(new Date(2026, 9, 7));   // 7 Ekim (Çar)
  const info8 = env.APP.getMEBCalendarInfo(new Date(2026, 9, 8));   // 8 Ekim (Per)
  const info12 = env.APP.getMEBCalendarInfo(new Date(2026, 9, 12)); // 12 Ekim (Pzt)
  assertEqual(info7.day, 18, '7 Ekim 18. okul günü olmalı');
  assertEqual(info8.day, 19, '8 Ekim 19. okul günü olmalı');
  assertEqual(info12.day, 21, '12 Ekim 21. okul günü olmalı (hafta sonu atlandı)');
  // Her gün farklı kelime dilimi göstermeli
  const pool = env.APP.getActiveGradePool();
  const words7 = pool.slice((info7.day - 1) * 10, info7.day * 10).map(w => w.en);
  const words8 = pool.slice((info8.day - 1) * 10, info8.day * 10).map(w => w.en);
  assert(words7.length > 0 || pool.length < 10, '7 Ekim için kelime dilimi mevcut olmalı');
  assert(words7.join() !== words8.join(), '7 Ekim ve 8 Ekim farklı kelimeler göstermeli');
});

registerTest(1, 'Daily Advance', 'test_daily_autoadvances_when_saved_day_is_stale', () => {
  // Bayat (önceki bir tarihe ait) kayıtlı gün, Maarif modülünde bugünün MEB gününe ilerlemeli.
  const env = createFreshAppEnvironment({ initialStorage: {
    learnish_active_module: 'maarif', learnish_selected_grade: '5',
    mk_current_day: '3', mk_current_day_date: '2000-01-01'
  }});
  const today = env.APP.getMEBCalendarInfo().day;
  assertEqual(env.APP.getState().currentDay, today, 'bayat tarihli kayıt bugünün MEB gününe otomatik ilerlemeli');
});

registerTest(1, 'Daily Advance', 'test_daily_preserves_same_day_selection', () => {
  // Aynı güne ait kayıtlı seçim (kullanıcı bugün başka güne göz attıysa) korunmalı.
  const d = new Date();
  const todayKey = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const env = createFreshAppEnvironment({ initialStorage: {
    learnish_active_module: 'maarif', learnish_selected_grade: '5',
    mk_current_day: '3', mk_current_day_date: todayKey
  }});
  assertEqual(env.APP.getState().currentDay, 3, 'aynı güne ait manuel gün seçimi korunmalı');
});

registerTest(1, 'Daily Advance', 'test_daily_yds_keeps_manual_progress', () => {
  // YDS modülünde gün manuel ilerleme sayacıdır; tarihe bakılmaksızın kaldığı yerden devam eder.
  const env = createFreshAppEnvironment({ initialStorage: {
    learnish_active_module: 'yds',
    mk_current_day: '7', mk_current_day_date: '2000-01-01'
  }});
  assertEqual(env.APP.getState().currentDay, 7, 'YDS manuel gün ilerlemesi korunmalı');
});

// ============================================================================
// RENKLİ DEFTERLER v2 — Task 1: renk-butonu çekirdeği (renk + sabit takvim + aday)
// ============================================================================

registerTest(1, 'Renkli Defterler', 'test_rate_red_sets_color_and_interval', () => {
  const env = createFreshAppEnvironment();
  const id = env.sandbox.WORDS_DATA[0].id;
  env.APP.rateNotebookColor(id, 'red');
  const r = env.APP.getNotebookRecord(id);
  assertEqual(r.color, 'red', 'renk kırmızı olmalı');
  assertEqual(r.nextReview, env.APP.getTodayDateString(1), 'kırmızı 1 gün sonraya planlanmalı');
});

registerTest(1, 'Renkli Defterler', 'test_rate_yellow_green_intervals', () => {
  const env = createFreshAppEnvironment();
  const y = env.sandbox.WORDS_DATA[1].id, g = env.sandbox.WORDS_DATA[2].id;
  env.APP.rateNotebookColor(y, 'yellow');
  env.APP.rateNotebookColor(g, 'green');
  assertEqual(env.APP.getNotebookRecord(y).nextReview, env.APP.getTodayDateString(3), 'sarı 3 gün');
  assertEqual(env.APP.getNotebookRecord(g).nextReview, env.APP.getTodayDateString(5), 'yeşil 5 gün');
});

registerTest(1, 'Renkli Defterler', 'test_green_five_times_makes_candidate', () => {
  const env = createFreshAppEnvironment();
  const id = env.sandbox.WORDS_DATA[3].id;
  for (let i = 0; i < 5; i++) { const r = env.APP.getNotebookRecord(id); if (r) r.lastReview = null; env.APP.rateNotebookColor(id, 'green'); }
  assertEqual(env.APP.getNotebookRecord(id).candidate, true, '5 kez yeşil mezuniyet adayı yapmalı');
});

registerTest(1, 'Renkli Defterler', 'test_red_resets_kolay_streak', () => {
  const env = createFreshAppEnvironment();
  const id = env.sandbox.WORDS_DATA[4].id;
  const r = env.APP.getNotebookRecord(id) || env.APP.enrollNotebookWord(id);
  r.kolayStreak = 3;
  env.APP.rateNotebookColor(id, 'red');
  assertEqual(env.APP.getNotebookRecord(id).kolayStreak, 0, 'kırmızı kolay sayacını sıfırlamalı');
});

registerTest(1, 'Renkli Defterler', 'test_rate_same_day_does_not_double_streak', () => {
  const env = createFreshAppEnvironment();
  const id = env.sandbox.WORDS_DATA[5].id;
  env.APP.rateNotebookColor(id, 'green');
  env.APP.rateNotebookColor(id, 'green'); // aynı gün ikinci
  assertEqual(env.APP.getNotebookRecord(id).kolayStreak, 1, 'aynı gün kolay sayacı en fazla +1');
});

registerTest(1, 'Renkli Defterler', 'test_rate_does_not_touch_global_srs', () => {
  const env = createFreshAppEnvironment();
  const id = env.sandbox.WORDS_DATA[6].id;
  env.APP.rateNotebookColor(id, 'green');
  assert(env.APP.getState().userData.srs[id] == null, 'renk butonu küresel SRS yazmamalı');
  assert(!env.APP.getState().userData.learned.has(id), 'öğrenilenler setine yazmamalı');
});

registerTest(1, 'Renkli Defterler', 'test_enroll_stores_source_and_defaults', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const id = env.sandbox.WORDS_DATA[7].id;
  const r = env.APP.enrollNotebookWord(id);
  assertEqual(r.srcModule, 'yds', 'kaynak modül kayıtta saklanmalı');
  assertEqual(r.color, null, 'yeni kelime renksiz başlamalı');
  assertEqual(r.archived, false, 'yeni kelime arşivsiz olmalı');
});

registerTest(1, 'Renkli Defterler', 'test_v1_record_loads_without_crash', () => {
  const id = 54321;
  const env = createFreshAppEnvironment({ initialStorage: {
    mk_notebooks: JSON.stringify({ [id]: { color:'green', good:4, lastGoodDate:null, enrolledAt:'2026-01-01', promotedAt:null } })
  }});
  const r = env.APP.getNotebookRecord(id);
  assertEqual(r.color, 'green', 'v1 rengi korunmalı');
  assert(env.APP.getState().userData.notebooks[id] != null, 'v1 kaydı yüklenmeli, çökmemeli');
});

registerTest(1, 'Renkli Defterler', 'test_enroll_is_idempotent', () => {
  const env = createFreshAppEnvironment();
  const id = env.sandbox.WORDS_DATA[0].id;
  const r1 = env.APP.enrollNotebookWord(id);
  r1.kolayStreak = 3;
  const r2 = env.APP.enrollNotebookWord(id);
  assertEqual(r2.kolayStreak, 3, 'tekrar kayıt mevcut kaydı korumalı (üzerine yazmamalı)');
});

registerTest(1, 'Renkli Defterler', 'test_notebooks_absent_key_defaults_empty', () => {
  const env = createFreshAppEnvironment(); // mk_notebooks yok
  assertEqual(env.APP.getNotebookRecord(777777), null, 'kayıt yoksa null dönmeli, çökmemeli');
  assert(typeof env.APP.getState().userData.notebooks === 'object', 'notebooks daima nesne olmalı');
});

// ----- Task 3: açılmış havuz kaynağı, günlük küme ve flash kart entegrasyonu -----

registerTest(1, 'Renkli Defterler', 'test_unlocked_words_is_cumulative_slice', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  const unlocked = env.APP.getUnlockedModuleWords();
  assertEqual(unlocked.length, 60, '3. günde açılmış YDS kelime sayısı 3*20=60 olmalı');
});

registerTest(1, 'Renkli Defterler', 'test_daily_set_respects_count_and_pool', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  env.APP.setNotebookDailyCount(8);
  const set = env.APP.buildNotebookDailySet();
  assert(set.length <= 8, 'günlük küme ayarlanan adedi aşmamalı');
  assert(set.length >= 1, 'açılmış havuzdan en az bir kelime gelmeli');
});

registerTest(1, 'Renkli Defterler', 'test_daily_set_handles_small_pool_day1', () => {
  // YDS: gün manuel sayaç (auto-advance yok), gün 1 -> açılmış 20 kelime; adet havuzdan büyük.
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '1', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(50); // açılmış havuzdan (20) fazla
  const set = env.APP.buildNotebookDailySet();
  assert(Array.isArray(set) && set.length <= 20, 'açılmış havuzu (20) aşmadan, hatasız dönmeli');
  assert(set.length >= 1, 'en az bir kelime dönmeli');
});

registerTest(1, 'Renkli Defterler', 'test_daily_set_excludes_archived', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  const first = env.APP.getUnlockedModuleWords()[0].id;
  const r = env.APP.enrollNotebookWord(first); r.archived = true;
  const set = env.APP.buildNotebookDailySet();
  assert(!set.some(w => w.id === first), 'arşivlenen kelime günlük kümede olmamalı');
});

registerTest(1, 'Renkli Defterler', 'test_daily_set_due_by_nextreview', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  const u = env.APP.getUnlockedModuleWords();
  const future = env.APP.enrollNotebookWord(u[0].id); future.nextReview = env.APP.getTodayDateString(3); // bugün değil
  const set = env.APP.buildNotebookDailySet();
  assert(!set.some(w => w.id === u[0].id), 'ileri tarihli nextReview bugünkü kümede gelmemeli');
});

registerTest(1, 'Renkli Defterler', 'test_daily_cap_not_exceeded_on_repeat', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '5', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(8);
  const s1 = env.APP.buildNotebookDailySet();
  const s2 = env.APP.buildNotebookDailySet(); // tekrar "Bugünü Çalış"
  assert(s1.length <= 8, 'ilk küme adedi aşmamalı');
  const distinct = new Set([...s1, ...s2].map(w => w.id));
  assert(distinct.size <= 8, 'bir günde farklı kelime sayısı adedi aşmamalı (tekrar basmak yeni kelime eklememeli)');
});

registerTest(1, 'Renkli Defterler', 'test_daily_repeat_reshows_same_words_no_strand', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '5', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(8);
  const s1 = env.APP.buildNotebookDailySet();
  const s2 = env.APP.buildNotebookDailySet();
  const s1ids = new Set(s1.map(w => w.id));
  assert(s2.length === s1.length && s2.every(w => s1ids.has(w.id)), 'tekrar basınca aynı (puanlanmamış) kelimeler yeniden gelmeli, kaybolmamalı');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_keyboard_rating_isolated', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '2', mk_current_day_date: '2000-01-01' }});
  env.APP.startNotebookFlashcards();
  const id = env.APP.getState().filteredFlashcards[0].id;
  env.APP.rateCurrentFlashcardByKey(3); // KOLAY (yeşil)
  assert(env.APP.getState().userData.srs[id] == null, 'notebook klavye puanı küresel SRS yazmamalı');
  assert(!env.APP.getState().userData.review.has(id), 'notebook klavye puanı tekrar setine yazmamalı');
  assertEqual(env.APP.getNotebookRecord(id).color, 'green', 'notebook klavye 3 kelimeyi yeşil yapmalı');
});

registerTest(1, 'Renkli Defterler', 'test_v1_record_backfills_src_module_into_candidates', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  const id = env.sandbox.WORDS_DATA[0].id;
  // v1 kaydı: srcModule yok
  env.APP.getState().userData.notebooks[id] = { color:'red', good:4, candidate:true, enrolledAt:'2026-01-01' };
  const ids = env.APP.getNotebookCandidates().map(w => w.id);
  assert(ids.includes(id), 'srcModule olmayan v1 adayı aktif modülde görünmeli (backfill)');
});

registerTest(1, 'Renkli Defterler', 'test_daily_new_words_store_source', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '2', mk_current_day_date: '2000-01-01' }});
  const set = env.APP.buildNotebookDailySet();
  assert(set.length > 0, 'küme boş olmamalı');
  assertEqual(env.APP.getNotebookRecord(set[0].id).srcModule, 'yds', 'yeni kelime kaynağını saklamalı');
});

// ----- Task 4: deftere özel flash kart arayüzü (renkli butonlar + tamamlanma) -----

registerTest(1, 'Renkli Defterler', 'test_notebook_card_renders_color_buttons', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '2', mk_current_day_date: '2000-01-01' }});
  env.APP.startNotebookFlashcards();
  const html = env.document.getElementById('view-flashcard').innerHTML;
  assert(/rateNotebookColor\([0-9]+,\s*'red'\)/.test(html), 'kırmızı renk butonu olmalı');
  assert(/rateNotebookColor\([0-9]+,\s*'green'\)/.test(html), 'yeşil renk butonu olmalı');
  assert(/1 gün/.test(html) && /3 gün/.test(html) && /5 gün/.test(html), 'sabit aralık etiketleri olmalı');
  assert(!/markFlashcardSRS/.test(html), 'notebook kartında SRS puanlama butonu olmamalı');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_completion_screen_when_set_empty', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '2', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(1);
  const s = env.APP.buildNotebookDailySet(); // 1 kelime servis et
  env.APP.rateNotebookColor(s[0].id, 'green'); // puanla (kota 1 dolu, kelime artık due değil)
  env.APP.startNotebookFlashcards();
  const html = env.document.getElementById('view-flashcard').innerHTML;
  assert(/nb-complete|Bugünlük bitti/.test(html), 'kota dolup kelime puanlanınca tamamlanma ekranı gösterilmeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_session_ends_after_rating_all_no_loop', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '2', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(1);
  env.APP.startNotebookFlashcards(); // 1 kartlık oturum
  const cardId = env.APP.getState().filteredFlashcards[0].id;
  env.APP.rateNotebookColor(cardId, 'green'); // tek kartı puanla
  const html = env.document.getElementById('view-flashcard').innerHTML;
  assert(/nb-complete|Bugünlük bitti/.test(html), 'son kart puanlanınca sarmalamadan tamamlanmalı');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_study_today_shows_notebook_deck_not_stale_daily_dom', () => {
  // Regresyon: Flashcard görünümü önce 'daily' kaynakla açılıp DOM'daki #fc-source-select
  // 'daily' değerinde kalınca; sonradan Renkli Defterler'den "Bugünü Çalış"a basılması
  // (startNotebookFlashcards → STATE.flashcardSource='notebook') DOM'daki eski <select>
  // yüzünden günlük çalışma destesini göstermeye devam ediyordu.
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  env.APP.switchView('flashcard'); // 'daily' kaynakla render edilir
  assertEqual(env.APP.getState().flashcardSource, 'daily', 'ilk açılışta kaynak daily olmalı');

  const notebookSet = env.APP.buildNotebookDailySet();
  env.APP.startNotebookFlashcards();

  assertEqual(env.APP.getState().flashcardSource, 'notebook', 'Bugünü Çalış sonrası kaynak notebook olmalı, daily kalmamalı');
  const fcIds = env.APP.getState().filteredFlashcards.map(w => w.id);
  assertEqual(JSON.stringify(fcIds), JSON.stringify(notebookSet.map(w => w.id)), 'flashcard destesi renkli defterler kümesiyle aynı olmalı, günlük çalışma destesiyle değil');
});

registerTest(1, 'Renkli Defterler', 'test_studying_enrolls_words', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  const set = env.APP.buildNotebookDailySet();
  assert(set.length > 0, 'küme boş olmamalı');
  assert(env.APP.getNotebookRecord(set[0].id) !== null, 'günlük kümeye giren kelime otomatik kaydedilmeli');
});

// ----- Task 2: mezuniyet adayları, Seviye Geçme Testi ve arşivleme -----

registerTest(1, 'Renkli Defterler', 'test_candidates_scoped_to_active_module', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const a = env.sandbox.WORDS_DATA[0].id, b = env.sandbox.WORDS_DATA[1].id;
  const ra = env.APP.enrollNotebookWord(a); ra.candidate = true; ra.srcModule = 'yds';
  const rb = env.APP.enrollNotebookWord(b); rb.candidate = true; rb.srcModule = 'maarif';
  const ids = env.APP.getNotebookCandidates().map(w => w.id);
  assert(ids.includes(a) && !ids.includes(b), 'yalnızca aktif modülün adayları gelmeli');
});

registerTest(1, 'Renkli Defterler', 'test_levelup_offer_threshold_20_scoped', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const ids = env.sandbox.WORDS_DATA.slice(0, 20).map(w => w.id);
  ids.forEach((id, i) => { const r = env.APP.enrollNotebookWord(id); r.srcModule='yds'; r.candidate = i < 19; });
  assertEqual(env.APP.shouldOfferLevelUpTest(), false, '19 adayda test yok');
  env.APP.getNotebookRecord(ids[19]).candidate = true;
  assertEqual(env.APP.shouldOfferLevelUpTest(), true, '20 adayda test önerilmeli');
});

registerTest(1, 'Renkli Defterler', 'test_archive_label_maarif_and_yds', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const id = env.sandbox.WORDS_DATA[0].id;
  const r = env.APP.enrollNotebookWord(id); r.srcModule = 'yds';
  assert(/YDS/.test(env.APP.notebookArchiveLabel(r)), 'YDS etiketi YDS içermeli');
  r.srcModule = 'maarif'; r.srcGrade = 5;
  assert(/5\. Sınıf/.test(env.APP.notebookArchiveLabel(r)), 'maarif etiketi sınıfı içermeli');
});

registerTest(1, 'Renkli Defterler', 'test_archive_excludes_from_candidates', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const id = env.sandbox.WORDS_DATA[0].id;
  const r = env.APP.enrollNotebookWord(id); r.srcModule='yds'; r.candidate = true;
  env.APP.archiveNotebookWord(id);
  assert(env.APP.getNotebookRecord(id).archived === true, 'arşivlenmeli');
  assert(!env.APP.getNotebookCandidates().some(w => w.id === id), 'arşivlenen aday havuzundan düşmeli');
});

registerTest(1, 'Renkli Defterler', 'test_levelup_archives_correct_on_completion_not_midquit', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const ids = env.sandbox.WORDS_DATA.slice(0, 22).map(w => w.id);
  ids.forEach(id => { const r = env.APP.enrollNotebookWord(id); r.srcModule='yds'; r.candidate = true; });
  env.APP.startNotebookLevelUpTest();
  const qs = env.APP.getState().quizState;
  const firstTarget = qs.questions[0].targetWord.id;
  const correctIdx = qs.questions[0].options.findIndex(o => o.isCorrect);
  env.APP.handleQuizAnswer(correctIdx);
  assert(env.APP.getNotebookRecord(firstTarget).archived !== true, 'tek doğru cevapta (test bitmeden) arşivlenmemeli');
  // tamamlanmayı zorla: son soruya geç ve render et
  env.APP.getState().quizState.currentIndex = env.APP.getState().quizState.questions.length;
  env.APP.renderQuizView();
  assert(env.APP.getNotebookRecord(firstTarget).archived === true, 'test tamamlanınca doğru bilinen arşivlenmeli');
});

// ----- Task 5: Renkli Defterler görünümü, navigasyon ve stil -----

registerTest(1, 'Renkli Defterler', 'test_notebooks_view_section_and_nav_exist', () => {
  const env = createFreshAppEnvironment();
  assert(env.document.getElementById('view-notebooks'), 'view-notebooks section index.html içinde olmalı');
  assert(env.document.querySelector('[data-view="notebooks"]'), 'notebooks nav düğmesi olmalı');
});

registerTest(1, 'Renkli Defterler', 'test_switch_to_notebooks_activates_section', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  env.APP.switchView('notebooks');
  assertEqual(env.APP.getState().currentView, 'notebooks', 'currentView notebooks olmalı');
  assert(env.document.getElementById('view-notebooks').classList.contains('active'), 'section aktifleşmeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebooks_view_renders_three_buckets', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  const a = env.sandbox.WORDS_DATA[0].id, b = env.sandbox.WORDS_DATA[1].id, c = env.sandbox.WORDS_DATA[2].id;
  env.APP.enrollNotebookWord(a); env.APP.getNotebookRecord(a).color = 'red';
  env.APP.enrollNotebookWord(b); env.APP.getNotebookRecord(b).color = 'yellow';
  env.APP.enrollNotebookWord(c); env.APP.getNotebookRecord(c).color = 'green';
  env.APP.switchView('notebooks');
  const html = env.document.getElementById('view-notebooks').innerHTML;
  assert(/data-notebook-color="red"/.test(html) && /data-notebook-color="yellow"/.test(html) && /data-notebook-color="green"/.test(html), 'üç renk kovası da işaretli DOM üretmeli');
});

registerTest(1, 'Renkli Defterler', 'test_buckets_exclude_archived_and_other_modules', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', learnish_selected_grade: '5' }});
  const a = env.sandbox.WORDS_DATA[0].id, b = env.sandbox.WORDS_DATA[1].id, c = env.sandbox.WORDS_DATA[2].id;
  const ra = env.APP.enrollNotebookWord(a); ra.color='red'; ra.srcModule='yds';
  const rb = env.APP.enrollNotebookWord(b); rb.color='red'; rb.srcModule='yds'; rb.archived=true; rb.archiveLabel='YDS & YÖKDİL'; rb.archiveDate='2026-11-25';
  const rc = env.APP.enrollNotebookWord(c); rc.color='red'; rc.srcModule='maarif';
  env.APP.switchView('notebooks');
  const html = env.document.getElementById('view-notebooks').innerHTML;
  assert(new RegExp('#' + a + '(?![0-9])').test(html) || /data-notebook-color="red"/.test(html), 'aktif modül (yds) kelimesi kovada görünmeli');
  assert(!new RegExp('nb-card[^>]*>[^<]*#' + c).test(html), 'başka modülün (maarif) kelimesi aktif kovada olmamalı');
  assert(/data-nb-archive-group/.test(html), 'arşiv bölümü render edilmeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebooks_view_levelup_cta_at_20_candidates', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  env.sandbox.WORDS_DATA.slice(0, 20).forEach(w => { const r = env.APP.enrollNotebookWord(w.id); r.srcModule='yds'; r.candidate = true; });
  env.APP.switchView('notebooks');
  assert(/startNotebookLevelUpTest/.test(env.document.getElementById('view-notebooks').innerHTML), '20 adayda test CTA görünmeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebooks_copy_is_v2_accurate', () => {
  // M4: v1 "bir üst renge terfi" / "terfiye hazır" ibareleri kaldırılmalı (v2: öğrenci rengi seçer, test→arşiv).
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  env.APP.switchView('notebooks');
  const html = env.document.getElementById('view-notebooks').innerHTML;
  assert(!/bir üst renge terfi/.test(html), 'v1 "bir üst renge terfi" ibaresi olmamalı');
  assert(!/terfiye hazır/.test(html), 'v1 "terfiye hazır" ibaresi olmamalı (v2: teste hazır)');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_next_does_not_wrap', () => {
  // M5: notebook modunda son kartta "Sonraki" başa sarmamalı.
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '2', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(3);
  env.APP.startNotebookFlashcards();
  const n = env.APP.getState().filteredFlashcards.length;
  env.APP.getState().activeFlashcardIndex = n - 1; // son kart
  env.APP.nextFlashcard();
  assertEqual(env.APP.getState().activeFlashcardIndex, n - 1, 'son kartta Sonraki sarmamalı (indeks sabit)');
});

// ----- Final inceleme düzeltmeleri -----

registerTest(1, 'Renkli Defterler', 'test_notebook_flashcard_source_option_selected', () => {
  // #1: "Bugünü Çalış" sonrası kaynak seçicide 'notebook' seçeneği SEÇİLİ render edilmeli.
  // (Gerçek tarayıcıda seçili seçenek select.value='notebook' verir -> sonraki render deck'i korur.
  //  Mock iç içe getElementById'yi desteklemediğinden fix, render edilen seçenek dizgesiyle doğrulanır.)
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  env.APP.startNotebookFlashcards();
  assertEqual(env.APP.getState().flashcardSource, 'notebook', 'kaynak notebook olmalı');
  const html = env.document.getElementById('view-flashcard').innerHTML;
  assert(/<option value="notebook" selected>/.test(html), "kaynak seçicide 'notebook' seçeneği seçili render edilmeli (deck ilk puanlamadan sonra kaymasın)");
});

registerTest(1, 'Renkli Defterler', 'test_notebooks_in_valid_views', () => {
  // #2: #notebooks hash'i reload/ileri-geri ile notebooks görünümüne çözülmeli.
  const env = createFreshAppEnvironment({ initialHash: '#notebooks' });
  assertEqual(env.APP.getState().currentView, 'notebooks', '#notebooks geçerli görünüm olmalı, home\'a düşmemeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebooks_home_quick_action_exists', () => {
  // #3: Renkli Defterler mobilde de erişilebilir olmalı — home hızlı erişim kısayolu.
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' }});
  env.APP.switchView('home');
  const html = env.document.getElementById('view-home').innerHTML;
  assert(/switchView\('notebooks'\)/.test(html), 'home hızlı erişimde Renkli Defterler kısayolu olmalı');
});

registerTest(1, 'Renkli Defterler', 'test_reset_clears_notebook_daily_key', () => {
  // #5: notebookDailyCount null olunca (sıfırlama/import) saveUserData mk_notebook_daily anahtarını silmeli.
  const env = createFreshAppEnvironment();
  env.APP.setNotebookDailyCount(12);
  assert(env.localStorage.getItem('mk_notebook_daily') != null, 'ayar kaydedilmeli');
  env.APP.getState().userData.notebookDailyCount = null;      // sıfırlamanın yaptığı gibi
  env.APP.enrollNotebookWord(env.sandbox.WORDS_DATA[0].id);   // saveUserData'yı tetikler
  assertEqual(env.localStorage.getItem('mk_notebook_daily'), null, 'null değerde mk_notebook_daily anahtarı silinmeli');
});

// ----- Renkli Defterler çalışma modları: Karışık / Yeni / Geçmiş (Tekrar) -----

registerTest(1, 'Renkli Defterler', 'test_notebook_study_mode_defaults_to_mixed', () => {
  const env = createFreshAppEnvironment();
  assertEqual(env.APP.getNotebookStudyMode(), 'mixed', 'varsayılan mod karışık olmalı');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_new_mode_skips_already_studied_words', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(20);
  const unlocked = env.APP.getUnlockedModuleWords();
  // ilk kelimeyi daha önce çalışılmış/renklendirilmiş gibi işaretle (tekrarı gelen eski kelime)
  const already = unlocked[0].id;
  env.APP.rateNotebookColor(already, 'red'); // nextReview = yarın (tomorrow), bugün için due değil artık

  const set = env.APP.buildNotebookDailySet('new');
  assert(!set.some(w => w.id === already), '"Yeni Kelimelerle Çalış" modu daha önce çalışılmış kelimeyi getirmemeli');
  assert(set.length > 0, 'hiç çalışılmamış yeni kelimeler gelmeli');
  set.forEach(w => assert(env.APP.getNotebookRecord(w.id) != null, 'yeni modda servis edilen kelime kaydedilmeli'));
});

registerTest(1, 'Renkli Defterler', 'test_notebook_review_mode_never_enrolls_new_words', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  env.APP.setNotebookDailyCount(50); // kotayı bilerek bol tutuyoruz — review modunda hâlâ yeni kelime EKLENMEMELİ
  const before = Object.keys(env.APP.getState().userData.notebooks || {}).length;
  const set = env.APP.buildNotebookDailySet('review');
  assertEqual(set.length, 0, 'hiç çalışılmış kelime yokken review modu boş dönmeli');
  const after = Object.keys(env.APP.getState().userData.notebooks || {}).length;
  assertEqual(after, before, '"Geçmiş Kelimelerle Tekrar Et" modu hiçbir yeni kelimeyi deftere kaydetmemeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_review_mode_surfaces_due_old_word_ahead_of_quota_pressure', () => {
  // Kullanıcı şikâyeti: "Bugünü Çalış" kotası hep yeni kelimelerle doluyor, eski/testine gidecek
  // kelimeler tekrar gelemiyor. Review modu bunu, kotayı YALNIZCA eski due kelimelerle doldurarak çözer.
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  const unlocked = env.APP.getUnlockedModuleWords();
  const oldWordId = unlocked[0].id;
  const r = env.APP.enrollNotebookWord(oldWordId);
  r.nextReview = env.APP.getTodayDateString(); // bugün due
  r.candidate = true; // seviye geçme testine gidecek bir aday olsun

  env.APP.setNotebookDailyCount(5);
  const set = env.APP.buildNotebookDailySet('review');
  assert(set.some(w => w.id === oldWordId), 'seviye geçme testine gidecek eski aday kelime review modunda gelmeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_review_mode_prioritizes_most_overdue_first', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  const unlocked = env.APP.getUnlockedModuleWords();
  const older = env.APP.enrollNotebookWord(unlocked[0].id);
  older.nextReview = env.APP.getTodayDateString(-5); // 5 gün önce due olması gerekiyordu
  const newer = env.APP.enrollNotebookWord(unlocked[1].id);
  newer.nextReview = env.APP.getTodayDateString(); // bugün due

  env.APP.setNotebookDailyCount(1); // tek slot — hangisi önce gelecek?
  const set = env.APP.buildNotebookDailySet('review');
  assertEqual(set.length, 1, 'kota 1 iken tek kelime dönmeli');
  assertEqual(set[0].id, unlocked[0].id, 'en acil/eski tekrar (5 gün gecikmiş) önce gelmeli');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_start_flashcards_persists_chosen_mode', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  env.APP.startNotebookFlashcards('review');
  assertEqual(env.APP.getNotebookStudyMode(), 'review', 'startNotebookFlashcards(mode) kalıcı modu değiştirmeli');
  assertEqual(env.APP.getState().flashcardSource, 'notebook', 'kaynak notebook olmalı');
  // Mod kalıcı olduğu için argümansız tekrar çağrı da aynı modu (review) kullanmalı.
  const reviewSet = env.APP.buildNotebookDailySet();
  const explicitReviewSet = env.APP.buildNotebookDailySet('review');
  assertEqual(JSON.stringify(reviewSet.map(w => w.id)), JSON.stringify(explicitReviewSet.map(w => w.id)), 'argümansız çağrı kalıcı modu kullanmalı');
});

registerTest(1, 'Renkli Defterler', 'test_notebook_review_due_count_badge_matches_set', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_current_day: '3', mk_current_day_date: '2000-01-01' }});
  const unlocked = env.APP.getUnlockedModuleWords();
  const r1 = env.APP.enrollNotebookWord(unlocked[0].id); r1.nextReview = env.APP.getTodayDateString(-1);
  const r2 = env.APP.enrollNotebookWord(unlocked[1].id); r2.nextReview = env.APP.getTodayDateString(1); // henüz due değil
  assertEqual(env.APP.getNotebookReviewDueCount(), 1, 'yalnızca due olan 1 kelime sayılmalı');
});

// ============================================================================
// 7.X MENTOR CONCIERGE (Task 1)
// ============================================================================

registerTest(1, 'Mentor Concierge', 'test_mentor_normalize_turkish', () => {
  const env = createFreshAppEnvironment();
  const n = env.APP.buddy.normalize;
  assertEqual(n('ŞINAV'), 'sinav', 'Türkçe büyük harf ve ş normalize edilmeli');
  assertEqual(n('İstatistik'), 'istatistik', 'İ küçük i olmalı');
  assertEqual(n('  Çok   Güzel! '), 'cok guzel', 'diakritik/noktalama/boşluk temizlenmeli');
});

registerTest(2, 'Mentor Concierge', 'test_mentor_word_lookup_real_vs_fake', () => {
  const env = createFreshAppEnvironment();
  const realWord = env.sandbox.WORDS_DATA[0].en;
  const hit = env.APP.buddy.resolveWordLookup(realWord + ' anlamı');
  assert(hit && env.APP.buddy.normalize(hit.word) === env.APP.buddy.normalize(realWord), 'gerçek kelime çözülmeli');
  assertEqual(env.APP.buddy.resolveWordLookup('zzzqwxnotaword'), null, 'olmayan kelime null dönmeli');
});

registerTest(1, 'Mentor Concierge', 'test_mentor_catalog_has_core_commands', () => {
  const env = createFreshAppEnvironment();
  const ids = env.APP.buddy.getCommands().map(c => c.id);
  ['daily-quiz','srs-quiz','mistakes-flashcards','open-directory','speech-coach','pdf-studio','open-stats'].forEach(id =>
    assert(ids.includes(id), 'katalog ' + id + ' içermeli'));
  const reset = env.APP.buddy.getCommands().find(c => c.id === 'reset-progress');
  if (reset) assert(/openSettingsModal/.test(reset.run.toString()), 'sıfırlama yalnızca ayarlara götürmeli');
});

registerTest(1, 'Mentor Concierge', 'test_mentor_match_basic_and_turkish', () => {
  const env = createFreshAppEnvironment();
  const m = (q) => env.APP.buddy.matchCommands(q).map(r => r.id);
  assert(m('quiz').includes('daily-quiz') || m('quiz').some(id => /quiz/.test(id)), 'quiz eşleşmeli');
  assert(m('ŞINAV').length > 0, 'büyük harf/Türkçe girdi eşleşmeli');
  assert(m('tekrar').some(id => /srs|tekrar/.test(id)), 'tekrar SRS komutuna eşleşmeli');
});

registerTest(2, 'Mentor Concierge', 'test_mentor_match_empty_and_unmatched', () => {
  const env = createFreshAppEnvironment();
  assertEqual(env.APP.buddy.matchCommands('   ').length, 0, 'boşluk sorgusu boş dönmeli');
  assertEqual(env.APP.buddy.matchCommands('!!!').length, 0, 'noktalama sorgusu boş dönmeli');
  assertEqual(env.APP.buddy.matchCommands('zzzqwxnomatch').length, 0, 'eşleşmeyen sorgu boş dönmeli');
});

registerTest(3, 'Mentor Concierge', 'test_mentor_word_lookup_injected_result', () => {
  const env = createFreshAppEnvironment();
  const realWord = env.sandbox.WORDS_DATA[0].en;
  const res = env.APP.buddy.matchCommands(realWord);
  assert(res.length > 0 && res[0].id.indexOf('word-') === 0, 'gerçek kelime için ilk sonuç sözlük araması olmalı');
});

registerTest(2, 'Mentor Concierge', 'test_mentor_command_word_not_misrouted', () => {
  // 'quiz'/'test' hem gerçek sözcük hem komut tetikleyicisi: komut aksiyonu öne geçmeli,
  // sözlük araması (word-*) bastırılmalı (spec §5.1 / Review Focus #2).
  const env = createFreshAppEnvironment();
  ['quiz', 'test'].forEach(q => {
    const res = env.APP.buddy.matchCommands(q);
    assert(res.length > 0, q + ' için sonuç olmalı');
    assert(res[0].id.indexOf('word-') !== 0, q + ' ilk sonucu sözlük araması OLMAMALI');
  });
  assertEqual(env.APP.buddy.matchCommands('quiz')[0].id, 'daily-quiz', 'quiz ilk sonucu günün testi olmalı');
  // komut tetikleyicisi olmayan gerçek kelime hâlâ sözlük araması enjekte etmeli
  const realWord = env.sandbox.WORDS_DATA[0].en;
  assert(env.APP.buddy.matchCommands(realWord)[0].id.indexOf('word-') === 0, 'komut olmayan kelime sözlüğe gitmeli');
});

registerTest(3, 'Mentor Concierge', 'test_mentor_suggestions_due_review', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif' } });
  const pool = env.APP.getActiveGradePool();
  const ids = pool.slice(0, 3).map(w => w.id);
  env.APP.getState().userData.review = new Set(ids);
  const sug = env.APP.buddy.buildSuggestions();
  assert(sug.some(s => /tekrar/i.test(s.text) || /tekrar/i.test(s.actionLabel)), 'tekrar önerisi çıkmalı');
});

registerTest(3, 'Mentor Concierge', 'test_mentor_suggestions_all_clear_positive', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif' } });
  const sug = env.APP.buddy.buildSuggestions();
  assert(Array.isArray(sug) && sug.length >= 1, 'her durumda en az bir öneri dönmeli');
});

registerTest(3, 'Mentor Concierge', 'test_mentor_suggestions_cross_module_switch', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'oxford' } });
  env.APP.switchModule('maarif');
  // Oxford havuzuyla paylaşılmayan (sadece Maarif) kelimeler seç: aktif oxford modülü "temiz" kalsın
  const maarifIds = env.APP.getActiveGradePool().filter(w => !env.APP.isOxfordWord(w)).slice(0, 4).map(w => w.id);
  assert(maarifIds.length >= 1, 'en az bir Maarif-özel kelime bulunmalı');
  env.APP.switchModule('oxford');
  env.APP.getState().userData.review = new Set(maarifIds);
  const sug = env.APP.buddy.buildSuggestions();
  assert(sug.some(s => /geç|maarif/i.test(s.actionLabel + ' ' + s.text)), 'başka modüle yönlendiren öneri çıkmalı');
});

registerTest(1, 'Mentor Concierge', 'test_mentor_panel_opens_non_live', () => {
  const env = createFreshAppEnvironment();
  env.APP.buddy.openConcierge();
  const panel = env.document.getElementById('lb-concierge');
  assert(panel, 'concierge paneli oluşmalı');
  assertEqual(panel.getAttribute('role'), 'dialog', 'panel role=dialog olmalı');
  assert(panel.getAttribute('aria-live') == null, 'panel canlı bölge olmamalı');
  const input = panel.querySelector('input');
  assert(input, 'arama kutusu olmalı');
});

registerTest(1, 'Mentor Concierge', 'test_mentor_panel_lists_suggestions', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif' } });
  env.APP.buddy.openConcierge();
  const panel = env.document.getElementById('lb-concierge');
  assert(findByClass(panel, 'lb-plan').length === 1, 'öneri çipleri yerine plan alanı çizilmeli');
});

registerTest(5, 'Mentor Concierge', 'test_mentor_panel_reopen_no_duplicate', () => {
  const env = createFreshAppEnvironment();
  env.APP.buddy.openConcierge();
  env.APP.buddy.hide();
  env.APP.buddy.openConcierge();
  const all = env.document.querySelectorAll('#lb-concierge');
  assert(all.length <= 1, 'tekrar açılışta çift panel oluşmamalı');
});

registerTest(2, 'Mentor Concierge', 'test_mentor_preserves_tour_and_react', () => {
  const env = createFreshAppEnvironment();
  assert(typeof env.APP.buddy.startTour === 'function', 'tur korunmalı');
  assert(typeof env.APP.buddy.react === 'function', 'tepkiler korunmalı');
  env.APP.buddy.react('quizPass'); // çökmemeli
});

// Komutlar başka bir ekrandayken de doğru ekrana GÖTÜRMELİ
registerTest(4, 'Mentor Concierge', 'test_mentor_daily_command_navigates', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif' } });
  env.APP.switchView('home');
  const cmd = env.APP.buddy.getCommands().find(c => c.id === 'continue-daily');
  assert(cmd, 'continue-daily komutu olmalı');
  cmd.run();
  assertEqual(env.APP.getState().currentView, 'daily', '"Bugünün çalışmasına git" günlük ekrana götürmeli');
});

registerTest(4, 'Mentor Concierge', 'test_mentor_word_lookup_navigates_to_directory', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('home');
  const realWord = env.sandbox.WORDS_DATA[0].en;
  const res = env.APP.buddy.matchCommands(realWord);
  assertEqual(res[0].id.indexOf('word-'), 0, 'ilk sonuç sözlük araması olmalı');
  res[0].run();
  assertEqual(env.APP.getState().currentView, 'directory', 'kelime araması sözlük ekranına götürmeli');
});

// Erişilebilirlik: role=listbox yalnızca option içermeli; geri dönüş metni dışarıda
registerTest(2, 'Mentor Concierge', 'test_mentor_listbox_children_are_options', () => {
  const env = createFreshAppEnvironment();
  env.APP.buddy.openConcierge();
  const panel = env.document.getElementById('lb-concierge');
  const input = panel.querySelector('input');
  input.value = 'zzzqwxnomatch';
  input.dispatchEvent({ type: 'input', target: input });
  const listbox = panel.querySelector('[role="listbox"]');
  const kids = listbox.children;
  for (let i = 0; i < kids.length; i++) {
    assertEqual(kids[i].getAttribute('role'), 'option', 'listbox çocukları yalnızca option olmalı');
  }
  assert(panel.innerHTML.indexOf('anlamadım') === -1 || listbox.innerHTML.indexOf('anlamadım') === -1, 'geri dönüş metni listbox içinde olmamalı');
});

// Erişilebilirlik: ok tuşuyla aktif seçenek aria-activedescendant ile bildirilmeli
registerTest(2, 'Mentor Concierge', 'test_mentor_arrowkey_sets_activedescendant', () => {
  const env = createFreshAppEnvironment();
  env.APP.buddy.openConcierge();
  const panel = env.document.getElementById('lb-concierge');
  const input = panel.querySelector('input');
  input.dispatchEvent({ type: 'keydown', key: 'ArrowDown', target: input, preventDefault: function () {} });
  const ad = input.getAttribute('aria-activedescendant');
  assert(ad, 'ArrowDown sonrası aria-activedescendant set edilmeli');
  assert(panel.querySelector('#' + ad), 'aria-activedescendant var olan bir seçeneği göstermeli');
});

// ============================================================================
// 7.Y MENTOR 2.0 (Task 6: app.js kancaları)
// ============================================================================

function mentorLogDay(env, day) {
  const log = JSON.parse(env.localStorage.getItem('mk_mentor_log') || '{"d":{}}');
  return log.d[day || env.APP.getTodayDateString()] || null;
}
// Buddy öğeleri el.className ile kurulur (mock classList'i güncellemez): sınıf adına göre ağaçta ara.
function findByClass(root, cls) {
  const out = [], walk = n => (n.children || []).forEach(c => { if (String(c.className || '').split(/\s+/).includes(cls)) out.push(c); walk(c); });
  walk(root || {});
  return out;
}
function lbEl(env, cls) { return findByClass(env.document.body, cls)[0] || null; }
// Belirli gecikmeli zamanlayıcıları yakalar (gerçek zamanlayıcı beklemeden çalıştırmak için).
function captureTimers(env, ms) {
  const orig = env.sandbox.setTimeout, pending = [];
  env.sandbox.setTimeout = (cb, d) => { if (d === ms) { pending.push(cb); return 0; } return orig(cb, d); };
  return () => { env.sandbox.setTimeout = orig; pending.splice(0).forEach(cb => cb()); };
}

registerTest(4, 'Mentor 2.0', 'test_mentor2_quiz_answers_logged_and_nudge', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qs = env.APP.getState().quizState;
  for (let i = 0; i < 3; i++) {
    const q = qs.questions[qs.currentIndex];
    env.APP.handleQuizAnswer(q.options.findIndex(o => !o.isCorrect));
    env.APP.nextQuizQuestion();
  }
  const day = mentorLogDay(env);
  assert(day, 'bugünün günlük kaydı olmalı');
  assertEqual(day.a, 3, 'üç cevap sayılmalı');
  assertEqual(day.c, 0, 'doğru sayısı 0 olmalı');
  assertEqual(qs.mentorWrong.length, 3, 'yanlış kimlikleri oturumda tutulmalı');
  const bubble = lbEl(env, 'lb-bubble');
  assert(/doğal/.test(findByClass(bubble, 'lb-text')[0].textContent), 'üst üste 3 yanlışta teşvik balonu çıkmalı');
  assert(bubble.classList.contains('is-nudge'), 'balon is-nudge olmalı');
  assertEqual(findByClass(bubble, 'lb-btn').length, 0, 'teşvik balonunda düğme olmamalı');
});

registerTest(2, 'Mentor 2.0', 'test_mentor2_levelup_not_in_weak_data', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  env.sandbox.WORDS_DATA.slice(0, 22).forEach(w => { const r = env.APP.enrollNotebookWord(w.id); r.srcModule = 'yds'; r.candidate = true; });
  env.APP.startNotebookLevelUpTest();
  const st = env.APP.getState(), qs = st.quizState;
  assertEqual(qs.source, 'notebook_levelup', 'seviye testi başlamalı');
  const before = JSON.stringify([st.userData.srs, st.userData.mistakes]);
  env.APP.handleQuizAnswer(qs.questions[0].options.findIndex(o => !o.isCorrect));
  const day = mentorLogDay(env);
  assertEqual(day.a, 1, 'seviye testi cevabı sayılmalı');
  assertEqual(Object.keys(day.x).length, 0, 'seviye testi zayıf nokta verisine girmemeli');
  assertEqual(JSON.stringify([st.userData.srs, st.userData.mistakes]), before, 'SRS ve yanlışlar değişmemeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_flashcard_marks_studied_only', () => {
  const env = createFreshAppEnvironment();
  env.APP.markFlashcardSRS(env.sandbox.WORDS_DATA[0].id, 1);
  const day = mentorLogDay(env);
  assert(day, 'kart değerlendirmesi günü kaydetmeli');
  assertEqual(day.s, 1, 'gün çalışıldı sayılmalı');
  assertEqual(day.a, 0, 'kart cevap sayılmamalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_mini_quiz_new_word_not_learned', () => {
  const env = createFreshAppEnvironment();
  const st = env.APP.getState(), W = env.sandbox.WORDS_DATA;
  const [nA, nB, lA, lB] = [W[10].id, W[11].id, W[12].id, W[13].id];
  st.userData.learned.add(lA); st.userData.learned.add(lB);
  const learnedBefore = JSON.stringify([...st.userData.learned].sort());
  // yeni kelime, 3/3 doğru: learned'e girmez, SRS'e "learning" olarak girer
  env.APP.applyMentorQuizResult(nA, true);
  assertEqual(st.userData.learned.has(nA), false, 'yeni kelime test edildi diye learned olmamalı');
  assertEqual(st.userData.srs[nA].state, 'learning', 'SRS durumu learning olmalı');
  assertEqual(st.userData.srs[nA].nextReview, env.APP.getTodayDateString(1), 'tekrar yarın olmalı');
  // yeni kelime, yanlış: learned'e girmez, yanlışlara 'mentor' bağlamıyla eklenir
  env.APP.applyMentorQuizResult(nB, false);
  assertEqual(st.userData.learned.has(nB), false, 'yanlış yapılan yeni kelime learned olmamalı');
  assertEqual(st.userData.mistakes[nB].context, 'mentor', 'yanlış bağlamı mentor olmalı');
  assertEqual(JSON.stringify([...st.userData.learned].sort()), learnedBefore, 'yeni kelime dallarında learned değişmemeli');
  // çalışılmış kelime: doğruysa calculateSRS(id,4) ile aynı kayıt
  env.APP.applyMentorQuizResult(lA, true);
  const ref = createFreshAppEnvironment();
  ref.APP.getState().userData.learned.add(lA);
  ref.APP.calculateSRS(lA, 4);
  assertDeepEqual(st.userData.srs[lA], ref.APP.getState().userData.srs[lA], 'çalışılmış kelime normal SRS doğru tekrarı almalı');
  env.APP.applyMentorQuizResult(lB, false);
  assertEqual(st.userData.mistakes[lB].context, 'mentor', 'çalışılmış kelimenin yanlışı mentor bağlamıyla kaydedilmeli');
  const day = mentorLogDay(env);
  assertEqual(day.a, 4, 'mini test sonuçları günlüğe girmeli');
  assertEqual(day.c, 2, 'iki doğru sonuç');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_quiz_end_replaces_quizPass', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  let reacted = null;
  env.APP.buddy.react = (k) => { reacted = k; };
  env.APP.switchView('quiz');
  env.APP.startQuiz();
  const qs = env.APP.getState().quizState;
  const flush = captureTimers(env, 700);
  while (qs.currentIndex < qs.questions.length) {
    env.APP.handleQuizAnswer(qs.questions[qs.currentIndex].options.findIndex(o => o.isCorrect));
    env.APP.nextQuizQuestion();
  }
  assertEqual(qs.active, false, 'test bitmiş olmalı');
  flush();
  assertEqual(reacted, null, 'quizPass tepkisi artık çağrılmamalı');
  const text = lbEl(env, 'lb-text').textContent;
  const expected = env.APP.buddy.brain().t('quizPass', 'maarif');
  assert(text.includes(expected), 'balon test sonu metnini göstermeli: ' + text);
});

registerTest(2, 'Mentor 2.0', 'test_mentor2_export_import_reset_include_mentor_keys', () => {
  const env = createFreshAppEnvironment();
  const log = { v: 1, d: { '2026-01-01': { a: 1, c: 1, s: 1, r: 0, x: {} } } }, flags = { backfilled: true, ms: { maarif: [10] } };
  env.localStorage.setItem('mk_mentor_log', JSON.stringify(log));
  env.localStorage.setItem('mk_mentor_flags', JSON.stringify(flags));
  let parts = null;
  env.sandbox.Blob = class { constructor(p) { parts = p; } };
  env.APP.exportProgress();
  assert(parts, 'yedek oluşturulmalı');
  const payload = JSON.parse(parts[0]);
  assertDeepEqual(payload.userData.mentorLog, log, 'yedek mentorLog içermeli');
  assertDeepEqual(payload.userData.mentorFlags, flags, 'yedek mentorFlags içermeli');
  env.APP.resetProgress();
  assertEqual(env.localStorage.getItem('mk_mentor_log'), null, 'sıfırlama mk_mentor_log anahtarını silmeli');
  assertEqual(env.localStorage.getItem('mk_mentor_flags'), null, 'sıfırlama mk_mentor_flags anahtarını silmeli');
  // istatistik ekranındaki ikinci sıfırlama yolu da Mentor anahtarlarını siler
  env.localStorage.setItem('mk_mentor_log', JSON.stringify(log));
  env.localStorage.setItem('mk_mentor_flags', JSON.stringify(flags));
  env.APP.resetAllProgress();
  // sayfa yenilenmeden ana sayfa yeniden çizilir; Mentor günlüğü boş veriden yeniden kurulabilir, eski içerik kalmaz
  const rl = JSON.parse(env.localStorage.getItem('mk_mentor_log') || '{"d":{}}'), rf = JSON.parse(env.localStorage.getItem('mk_mentor_flags') || '{}');
  assertEqual(Object.keys(rl.d).length, 0, 'resetAllProgress eski Mentor günlerini silmeli');
  assertEqual(rf.ms, undefined, 'resetAllProgress eski eşik bayraklarını silmeli');
  // geri yükleme ham nesneleri geri yazar
  const env2 = createFreshAppEnvironment();
  env2.sandbox.FileReader = class { readAsText() { this.onload({ target: { result: JSON.stringify(payload) } }); } };
  env2.APP.handleImportFile({ files: [{}], value: 'x' });
  assertDeepEqual(JSON.parse(env2.localStorage.getItem('mk_mentor_log')), log, 'geri yükleme mentorLog yazmalı');
  assertDeepEqual(JSON.parse(env2.localStorage.getItem('mk_mentor_flags')), flags, 'geri yükleme mentorFlags yazmalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_home_strip_uses_mentor_days', () => {
  const now = new Date(), pad = n => String(n).padStart(2, '0');
  const d = new Date(now); if ((now.getDay() + 6) % 7 > 0) d.setDate(now.getDate() - 1); // dün; pazartesiyse bugün (şerit haftası)
  const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const env = createFreshAppEnvironment({ initialStorage: { mk_mentor_log: JSON.stringify({ v: 1, d: { [key]: { a: 0, c: 0, s: 1, r: 0, x: {} } } }) } });
  assertEqual((env.APP.getState().userData.activityLog || []).length, 0, 'etkinlik kaydı boş olmalı');
  env.APP.switchView('home');
  const done = (env.document.getElementById('view-home').innerHTML.match(/class="hw-day is-done/g) || []).length;
  assert(done >= 1, 'haftalık şerit Mentor günlüğündeki günü dolu göstermeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_run_action_mentor_quiz', () => {
  const env = createFreshAppEnvironment();
  const ids = env.sandbox.WORDS_DATA.slice(0, 2).map(w => w.id);
  env.APP.buddy.runAction('mentor-quiz', { wordIds: ids });
  const qs = env.APP.getState().quizState;
  assertEqual(qs.source, 'mentor_set', 'yanlışlar testi mentor_set kaynağıyla başlamalı');
  assert(qs.active, '4 kelimeden az olsa da test başlamalı');
  assertDeepEqual(qs.questions.map(q => q.targetWord.id).sort(), ids.slice().sort(), 'yalnızca verilen kelimeler sorulmalı');
  assertEqual(env.APP.getState().currentView, 'quiz', 'quiz ekranına geçmeli');
  env.APP.buddy.runAction('yok-boyle-bir-eylem'); // bilinmeyen kimlik: hiçbir şey yapmaz, çökmez
  assertEqual(env.APP.getState().quizState, qs, 'bilinmeyen eylem durumu değiştirmemeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_notebook_rating_marks_studied_only', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' }});
  const st = env.APP.getState(), id = env.sandbox.WORDS_DATA[0].id;
  env.APP.enrollNotebookWord(id);
  const before = JSON.stringify([st.userData.srs, st.userData.mistakes]);
  env.APP.rateNotebookColor(id, 'red');
  const day = mentorLogDay(env);
  assert(day, 'defter kartı puanlaması günü kaydetmeli');
  assertEqual(day.s, 1, 'gün çalışıldı sayılmalı');
  assertEqual(day.a, 0, 'defter puanlaması cevap sayılmamalı');
  assertEqual(JSON.stringify([st.userData.srs, st.userData.mistakes]), before, 'SRS ve yanlışlar değişmemeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_levelup_end_no_retry_action', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds', mk_buddy_seen: '1' }});
  env.sandbox.WORDS_DATA.slice(0, 22).forEach(w => { const r = env.APP.enrollNotebookWord(w.id); r.srcModule = 'yds'; r.candidate = true; });
  env.APP.startNotebookLevelUpTest();
  const qs = env.APP.getState().quizState;
  const flush = captureTimers(env, 700);
  while (qs.currentIndex < qs.questions.length) {
    env.APP.handleQuizAnswer(qs.questions[qs.currentIndex].options.findIndex(o => !o.isCorrect));
    env.APP.nextQuizQuestion();
  }
  assertEqual((qs.mentorWrong || []).length, 0, 'seviye testi yanlışları mentorWrong\'a girmemeli');
  flush();
  const b = env.APP.buddy.brain(), text = lbEl(env, 'lb-text').textContent;
  assert(text.includes(b.t('quizTry', 'yds')), 'test sonu metni gösterilmeli: ' + text);
  assert(!text.includes(b.t('quizRetry', 'yds')), 'seviye testi sonunda tekrar önerisi olmamalı');
  const labels = findByClass(lbEl(env, 'lb-bubble'), 'lb-btn').map(x => x.textContent);
  assert(!labels.includes(b.t('quizAction', 'yds')), '"Yanlışları çalış" düğmesi olmamalı: ' + labels.join(','));
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_mentor_set_ignores_level_and_count', () => {
  const env = createFreshAppEnvironment();
  const ids = env.sandbox.WORDS_DATA.filter(w => w.cefr && w.cefr !== 'C1').slice(0, 6).map(w => w.id);
  const orig = env.document.getElementById;
  env.document.getElementById = (id) => id === 'quiz-level-select' ? { value: 'C1' } : id === 'quiz-count-select' ? { value: '5' } : orig(id);
  env.APP.startMentorQuiz(ids);
  const qs = env.APP.getState().quizState;
  assertEqual(qs.source, 'mentor_set', 'mentor_set testi başlamalı');
  assertDeepEqual(qs.questions.map(q => q.targetWord.id).sort(), ids.slice().sort(), 'seviye ve sayı seçiminden bağımsız tüm kelimeler sorulmalı');
});

registerTest(2, 'Mentor 2.0', 'test_mentor2_snap_all_module_uses_shared_pool', () => {
  const env = createFreshAppEnvironment();
  const st = env.APP.getState();
  st.activeModule = 'all'; st.currentDay = 1;
  const u = env.APP.buddy.snap();
  assertEqual(u.module, 'oxford', 'all modülünde ton oxford olmalı');
  assertEqual(u.todayNewCount, 25, 'all modülü 25 kelimelik tüm kütüphane dilimini saymalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_quiz_end_silent_if_new_study_started', () => {
  ['quiz', 'flashcard'].forEach(next => {
    const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
    env.APP.switchView('quiz');
    env.APP.startQuiz();
    const qs = env.APP.getState().quizState;
    const flush = captureTimers(env, 700);
    while (qs.currentIndex < qs.questions.length) {
      env.APP.handleQuizAnswer(qs.questions[qs.currentIndex].options.findIndex(o => o.isCorrect));
      env.APP.nextQuizQuestion();
    }
    if (next === 'quiz') env.APP.startQuiz(); else env.APP.switchView('flashcard');
    flush();
    assert(!lbEl(env, 'lb-text').textContent.includes(env.APP.buddy.brain().t('quizPass', 'maarif')), 'yeni ' + next + ' sırasında test sonu balonu çıkmamalı');
  });
});

registerTest(2, 'Mentor 2.0', 'test_mentor2_no_autopanel_on_open', () => {
  const id = SHARED_WORDS_DATA[0].id;
  const srs = { [id]: { interval: 1, repetitions: 0, easeFactor: 2.5, lastReview: '2000-01-01', nextReview: '2000-01-02', streak: 0, state: 'learning' } };
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1', mk_srs: JSON.stringify(srs) } });
  const panel = env.document.getElementById('lb-concierge');
  assert(!panel || !panel.classList.contains('is-on'), 'açılışta panel kendiliğinden açılmamalı');
  const ping = lbEl(env, 'lb-ping');
  assert(ping && ping.style.display !== 'none', 'bekleyen iş varken köşe işareti görünmeli');
  assert(+ping.textContent >= 1, 'işaret sayısı en az 1 olmalı');
});

// ============================================================================
// 7.Z MENTOR 2.0 (Task 7: panel görünümleri)
// ============================================================================

function lbText(n) { return (n.textContent || '') + ' ' + (n.children || []).map(lbText).join(' '); }
function lbType(env, text) {
  env.APP.buddy.openConcierge();
  const input = env.document.getElementById('lb-concierge').querySelector('input');
  input.value = text;
  input.dispatchEvent({ type: 'keydown', key: 'Enter', target: input, preventDefault: () => {} });
  return input;
}
function lbBtn(root, label) { const out = []; const w = n => (n.children || []).forEach(c => { if (c.tagName === 'BUTTON' && lbText(c).trim() === label) out.push(c); w(c); }); w(root); return out[0] || null; }
function lbDueSrs(ids) {
  const o = {}; ids.forEach(id => { o[id] = { interval: 1, repetitions: 0, easeFactor: 2.5, lastReview: '2000-01-01', nextReview: '2000-01-02', streak: 0, state: 'learning' }; });
  return JSON.stringify(o);
}

registerTest(4, 'Mentor 2.0', 'test_mentor2_panel_plan_on_open', () => {
  const ids = [SHARED_WORDS_DATA[0].id, SHARED_WORDS_DATA[1].id];
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1', mk_srs: lbDueSrs(ids) } });
  env.APP.buddy.openConcierge();
  const plan = lbEl(env, 'lb-plan');
  assert(plan, 'açılışta .lb-plan görünmeli');
  assert(/\b2\b/.test(lbText(plan)), 'plan bekleyen 2 tekrarı göstermeli');
  const go = lbBtn(plan, 'Başlat');
  assert(go, 'Başlat düğmesi olmalı');
  go.click();
  assertEqual(env.APP.getState().quizState.source, 'srs_due', 'Başlat tekrar testini başlatmalı');
});

registerTest(4, 'Mentor 2.0', 'test_mentor2_define_shows_card_and_speaks', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  lbType(env, 'threshold ne demek');
  const card = lbEl(env, 'lb-card');
  assert(card, '.lb-card görünmeli');
  assert(lbText(card).includes('eşik'), 'kart Türkçe karşılığı içermeli');
  assert(/YDS/.test(lbText(card)), 'YDS kelimesinde YDS satırı olmalı');
  const before = env.spokenUtterances.length;
  lbBtn(card, 'Dinle').click();
  assert(env.spokenUtterances.length > before, 'Dinle konuşturmalı');
  assertEqual(env.spokenUtterances[env.spokenUtterances.length - 1].text, 'threshold', 'son konuşma threshold olmalı');
});

registerTest(4, 'Mentor 2.0', 'test_mentor2_mini_quiz_flow', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const st = env.APP.getState(), w = env.sandbox.WORDS_DATA.find(x => x.en === 'threshold');
  lbType(env, 'threshold ne demek');
  lbBtn(lbEl(env, 'lb-card'), 'Beni sına').click();
  const good = [w.en, w.tr.split(';')[0].trim()];
  for (let i = 1; i <= 3; i++) {
    const mq = lbEl(env, 'lb-mq');
    assert(mq, i + '. soruda .lb-mq olmalı');
    assert(lbText(mq).includes(i + '/3'), 'ilerleme ' + i + '/3 olmalı');
    const opts = findByClass(mq, 'lb-mq-opt');
    assert(opts.length >= 2, 'şıklar olmalı');
    const flush = captureTimers(env, 700);
    opts.find(o => good.includes(lbText(o).trim())).click();
    flush(); // 700 ms bekleme
  }
  assert(lbText(lbEl(env, 'lb-mq')).includes(env.APP.buddy.brain().t('mqDone', env.APP.getState().activeModule)), 'sonuç metni (mqDone) görünmeli');
  assertEqual(st.userData.srs[w.id].state, 'learning', 'SRS durumu learning olmalı');
  assertEqual(st.userData.learned.has(w.id), false, 'learned\'e eklenmemeli');
  assertEqual(mentorLogDay(env).a, 1, 'mini test tek kayıt yazmalı (soru başına değil)');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_did_you_mean', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  lbType(env, 'threshhold');
  assert(lbText(lbEl(env, 'lb-cg-status')).includes('Bunu mu demek istedin'), 'status "Bunu mu demek istedin" demeli');
  const opt = findByClass(env.document.body, 'lb-cg-opt').find(o => lbText(o).includes('threshold'));
  assert(opt, 'threshold seçeneği olmalı');
  assertEqual(opt.getAttribute('role'), 'option', 'seçenek role=option olmalı');
  opt.click();
  assert(lbEl(env, 'lb-card'), 'seçince kart açılmalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_report_maarif_no_jargon', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1', learnish_active_module: 'maarif' } });
  lbType(env, 'karnem');
  const rep = lbEl(env, 'lb-report');
  assert(rep, '.lb-report görünmeli');
  const txt = lbText(rep);
  assert(txt.trim().length > 5, 'karne metni olmalı');
  assert(!/CEFR|%/.test(txt), 'maarif karnesinde CEFR/% olmamalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_list_rows_open_card', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  lbType(env, "yds'de en çok çıkan fiiller");
  const v = lbEl(env, 'lb-listv');
  assert(v, '.lb-listv görünmeli');
  const rows = findByClass(v, 'lb-listv-row');
  assert(rows.length > 0 && rows.length <= 20, 'satırlar 1..20 olmalı, bulunan ' + rows.length);
  rows[0].click();
  assert(lbEl(env, 'lb-card'), 'satır tıklanınca kart açılmalı');
});

registerTest(2, 'Mentor 2.0', 'test_mentor2_unknown_fallback_and_aria', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const input = lbType(env, 'qqqq');
  const panel = env.document.getElementById('lb-concierge');
  assert(lbText(lbEl(env, 'lb-cg-status')).includes('anlamadım'), 'status geri dönüş metni vermeli');
  const kids = panel.querySelector('[role="listbox"]').children;
  for (let i = 0; i < kids.length; i++) assertEqual(kids[i].getAttribute('role'), 'option', 'listbox çocukları yalnızca option olmalı');
  input.dispatchEvent({ type: 'keydown', key: 'Escape', target: input, preventDefault: () => {} });
  assert(!panel.classList.contains('is-on'), 'Escape paneli kapatmalı');
});

// --- Task 7 fix round 1 ---
function lbStartQuiz(env, en) {
  const w = env.sandbox.WORDS_DATA.find(x => x.en === en);
  lbType(env, en + ' ne demek');
  lbBtn(lbEl(env, 'lb-card'), 'Beni sına').click();
  return { w, good: [w.en, w.tr.split(';')[0].trim()] };
}
function lbPick(env, good, wantRight) {
  const opts = findByClass(lbEl(env, 'lb-mq'), 'lb-mq-opt');
  const o = opts.find(x => good.includes(lbText(x).trim()) === wantRight);
  const flush = captureTimers(env, 700);
  o.click();
  return { flush, o };
}

registerTest(2, 'Mentor 2.0', 'test_mentor2_listbox_returns_after_clearing_input', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const input = lbType(env, 'threshold ne demek');
  const list = env.document.getElementById('lb-cg-listbox');
  assertEqual(list.style.display, 'none', 'kart açıkken listbox gizli olmalı');
  input.value = '';
  input.dispatchEvent({ type: 'input', target: input });
  assert(list.style.display !== 'none', 'giriş temizlenince listbox geri gelmeli');
  assertEqual(input.getAttribute('aria-expanded'), 'true', 'aria-expanded true olmalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_stale_bubble_timer_keeps_panel_and_quiz', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const flush = captureTimers(env, 3500);
  env.APP.buddy.nudge('kısa bir not');
  lbStartQuiz(env, 'threshold');
  flush(); // 3,5 sn'lik balon zamanlayıcısı şimdi çalışır
  assert(env.document.getElementById('lb-concierge').classList.contains('is-on'), 'panel açık kalmalı');
  assert(lbEl(env, 'lb-mq'), 'mini test bozulmamalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_mini_quiz_wrong_answer_path', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const st = env.APP.getState(), { w, good } = lbStartQuiz(env, 'threshold');
  let r = lbPick(env, good, false);
  assert(/Yanlış/.test(lbText(lbEl(env, 'lb-cg-status'))), 'yanlış cevap durumda metinle bildirilmeli');
  assert(findByClass(lbEl(env, 'lb-mq'), 'lb-mq-opt').some(o => /^✗/.test(lbText(o).trim()) && /Yanlış/.test(o.getAttribute('aria-label'))), 'seçilen yanlış şık glif ve etiket taşımalı');
  assert(findByClass(lbEl(env, 'lb-mq'), 'lb-mq-opt').some(o => /^✓/.test(lbText(o).trim()) && /Doğru/.test(o.getAttribute('aria-label'))), 'doğru şık işaretlenmeli');
  r.flush();
  for (let i = 0; i < 2; i++) { r = lbPick(env, good, true); r.flush(); }
  assertEqual(st.userData.learned.has(w.id), false, 'yanlış testte learned değişmemeli');
  assertEqual(st.userData.mistakes[w.id].context, 'mentor', 'yanlışlara mentor bağlamıyla girmeli');
  assertEqual(mentorLogDay(env).a, 1, 'tek kayıt yazılmalı');
  assertEqual(mentorLogDay(env).c || 0, 0, 'yanlış sonuç doğru sayılmamalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_abandoned_mini_quiz_writes_nothing', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const st = env.APP.getState(), { w, good } = lbStartQuiz(env, 'threshold');
  const r = lbPick(env, good, true);
  env.APP.buddy.hide(); // panel kapandı
  r.flush();
  assert(!st.userData.srs[w.id] && !st.userData.mistakes[w.id], 'yarım test SRS/hata yazmamalı');
  assert(!mentorLogDay(env), 'yarım test günlüğe yazmamalı');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_reminder_line_and_badge_refresh_on_close', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  const id = env.sandbox.WORDS_DATA[0].id;
  env.APP.getState().userData.srs[id] = { interval: 1, repetitions: 0, easeFactor: 2.5, lastReview: '2000-01-01', nextReview: '2000-01-02', streak: 0, state: 'learning' };
  env.localStorage.setItem('mk_mentor_log', JSON.stringify({ v: 1, d: { [env.APP.getTodayDateString(-1)]: { s: 1 } } }));
  env.sandbox.Date = class extends Date { getHours() { return 19; } };
  env.APP.buddy.openConcierge();
  const rem = lbEl(env, 'lb-cg-remind');
  assert(lbText(rem).includes(env.APP.buddy.brain().t('reminder', env.APP.getState().activeModule)), 'hatırlatma satırı görünmeli');
  const ping = lbEl(env, 'lb-ping');
  assertEqual(ping.style.display, 'none', 'panel açıkken işaret gizli');
  env.APP.buddy.hide();
  assert(ping.style.display !== 'none' && +ping.textContent >= 1, 'kapanınca işaret yenilenmeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_first_tips_quiz_flashcard_are_nudges', () => {
  ['quiz', 'flashcard'].forEach(view => {
    const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
    const flush = captureTimers(env, 650);
    env.APP.buddy.onView(view);
    flush();
    assert(lbEl(env, 'lb-text').textContent.length > 0, view + ' ipucu söylenmeli');
    assertEqual(lbEl(env, 'lb-acts').children.length, 0, view + ' ipucunda düğme olmamalı');
    assert(lbEl(env, 'lb-bubble').classList.contains('is-nudge'), view + ' ipucu is-nudge olmalı');
  });
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_card_tone_maarif_and_yds_line', () => {
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1', learnish_active_module: 'maarif' } });
  const b = env.APP.buddy;
  b.openConcierge();
  b.showIntent({ type: 'define', word: b.brain().wordById(1) });
  const txt = lbText(lbEl(env, 'lb-card'));
  assert(!/CEFR|\bA1\b|adjective|noun|verb|%|YDS/.test(txt), 'maarif/YDS olmayan kart teknik terim ve YDS satırı içermemeli: ' + txt);
  const y = env.sandbox.WORDS_DATA.find(w => w.en === 'threshold');
  b.showIntent({ type: 'define', word: b.brain().wordById(y.id) });
  const t2 = lbText(lbEl(env, 'lb-card'));
  assert(/YDS.de \d+ kez çıktı/.test(t2), 'YDS kelimesinde YDS satırı olmalı');
  if (y.ydsExample) assert(t2.includes('Örnek sorular'), 'örnek künyeler "Örnek sorular" başlığıyla gösterilmeli');
});

// ----- Final review fixes -----

registerTest(3, 'Mentor 2.0', 'test_mentor2_launch_shows_milestones_crossed_since_last_check', () => {
  const ids = createFreshAppEnvironment().APP.getActiveGradePool().slice(0, 50).map(w => w.id);
  assertEqual(ids.length, 50, 'havuzda 50 kelime olmalı');
  const opts = st => ({ immediateTimers: true, reducedMotion: true, initialStorage: st });
  // ilk çalıştırma: geçilmiş eşikler sessizce tohumlanır
  const env1 = createFreshAppEnvironment(opts({ mk_buddy_seen: '1', mk_learned: JSON.stringify(ids.slice(0, 10)) }));
  const t = env1.APP.buddy.brain().t;
  assert(!lbEl(env1, 'lb-text').textContent.includes(t('msLearned', 'maarif', { n: 10 })), 'ilk çalıştırma kutlamamalı');
  const stored = env1.localStorage._dump();
  // sonraki açılış: arada geçilen eşik gösterilir (düğmesiz)
  const env2 = createFreshAppEnvironment(opts(Object.assign({}, stored, { mk_learned: JSON.stringify(ids) })));
  assert(lbEl(env2, 'lb-text').textContent.includes(t('msLearned', 'maarif', { n: 50 })), 'açılışta arada geçilen eşik gösterilmeli: ' + lbEl(env2, 'lb-text').textContent);
  assertEqual(lbEl(env2, 'lb-acts').children.length, 0, 'açılış kutlamasında düğme olmamalı');
  const panel = env2.document.getElementById('lb-concierge');
  assert(!panel || !panel.classList.contains('is-on'), 'panel kapalı kalmalı');
  // karşılama turu henüz görülmediyse kutlama turun üstüne çıkmaz
  const st3 = Object.assign({}, stored, { mk_learned: JSON.stringify(ids) }); delete st3.mk_buddy_seen;
  const env3 = createFreshAppEnvironment(opts(st3));
  assert(/Merhaba, ben Mentor/.test(lbEl(env3, 'lb-text').textContent), 'karşılama balonu görünmeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_mini_quiz_never_learns_unlearned_word', () => {
  const env = createFreshAppEnvironment();
  const st = env.APP.getState(), W = env.sandbox.WORDS_DATA, a = W[20].id, b = W[21].id;
  st.userData.srs[b] = { interval: 3, repetitions: 1, easeFactor: 2.5, lastReview: '2000-01-01', nextReview: '2000-01-04', streak: 1, state: 'learning' };
  const before = JSON.stringify([...st.userData.learned].sort());
  env.APP.applyMentorQuizResult(a, true);
  env.APP.applyMentorQuizResult(a, true); // panelde "Tekrar" ile ikinci 3/3
  env.APP.applyMentorQuizResult(b, true); // eski 'learning' kaydı olan, learned'de olmayan kelime
  assertEqual(JSON.stringify([...st.userData.learned].sort()), before, 'learned hiçbir yolda değişmemeli');
  [a, b].forEach(id => {
    assertEqual(st.userData.srs[id].state, 'learning', 'kayıt learning kalmalı');
    assertEqual(st.userData.srs[id].lastReview, env.APP.getTodayDateString(), 'son tekrar bugün olmalı');
    assertEqual(st.userData.srs[id].nextReview, env.APP.getTodayDateString(1), 'sonraki tekrar yarın olmalı');
  });
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_activity_log_backfilled_before_first_home_render', () => {
  const now = new Date(), pad = n => String(n).padStart(2, '0');
  const d = new Date(now); if ((now.getDay() + 6) % 7 > 0) d.setDate(now.getDate() - 1);
  const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1', mk_activity_log: JSON.stringify([{ date: key + ' 10:00', module: 'X', result: 'Y' }]) } });
  assert(env.APP.buddy.brain().studiedDays().has(key), 'yükseltme öncesi etkinlik günü Mentor günlüğüne girmeli');
  const done = (env.document.getElementById('view-home').innerHTML.match(/class="hw-day is-done/g) || []).length;
  assert(done >= 1, 'ilk ana sayfa çiziminde şerit o günü dolu göstermeli');
});

registerTest(3, 'Mentor 2.0', 'test_mentor2_new_study_hides_buttoned_bubble', () => {
  ['quiz', 'flashcard'].forEach(next => {
    const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
    env.APP.switchView('quiz');
    env.APP.startQuiz();
    const qs = env.APP.getState().quizState;
    const flush = captureTimers(env, 700);
    while (qs.currentIndex < qs.questions.length) {
      env.APP.handleQuizAnswer(qs.questions[qs.currentIndex].options.findIndex(o => !o.isCorrect));
      env.APP.nextQuizQuestion();
    }
    flush();
    const bubble = lbEl(env, 'lb-bubble');
    assert(bubble.classList.contains('is-on') && lbEl(env, 'lb-acts').children.length > 0, 'test sonu balonu düğmeli açılmalı');
    if (next === 'quiz') env.APP.startQuiz(); else env.APP.startDailyFlashcards();
    assert(!bubble.classList.contains('is-on'), 'yeni ' + next + ' başlayınca düğmeli balon kapanmalı');
  });
  const env = createFreshAppEnvironment({ initialStorage: { mk_buddy_seen: '1' } });
  env.APP.buddy.nudge('Hata yapmak doğal.');
  env.APP.startQuiz();
  assert(lbEl(env, 'lb-bubble').classList.contains('is-on'), 'kısa teşvik balonu kapanmamalı');
});

// ============================================================================
// 7.Y GRAMER (Task 6: Ana Sayfa kutucuğu, liste/ders/pratik ekranları, dışa/içe aktarma)
// ============================================================================

registerTest(2, 'Gramer', 'test_grammar_home_tile_navigates_no_nav_active', () => {
  const env = createFreshAppEnvironment();
  const tile = env.document.querySelector('[onclick*="switchView(\'grammar\')"]');
  assert(tile, 'Ana Sayfa\'da Gramer kutucuğu bulunmalı');
  env.APP.switchView('grammar');
  assertEqual(env.document.getElementById('view-grammar').classList.contains('active'), true, 'view-grammar aktif olmalı');
  assertEqual([...env.document.querySelectorAll('.nav-btn')].some(b => b.getAttribute('data-view') !== 'grammar' && b.classList.contains('active')), false, 'gramer dışındaki hiçbir nav-btn aktif olmamalı');
});
registerTest(3, 'Gramer', 'test_grammar_list_groups_by_unit_real_content', () => {
  const env = createFreshAppEnvironment(); env.APP.switchView('grammar');
  const html = env.document.getElementById('view-grammar').innerHTML;
  assert(/Okul Yaşamı/.test(html), 'Ünite 1 başlığı görünmeli');
});
registerTest(3, 'Gramer', 'test_grammar_lesson_and_practice_isolated_from_quiz_srs', () => {
  const env = createFreshAppEnvironment(); env.APP.switchView('grammar');
  const firstId = env.sandbox.GRAMMAR_POINTS.find(p => p.grade === 5).id;
  env.APP.openGrammarPoint(firstId); env.APP.startGrammarPractice();
  env.APP.answerGrammarPractice(0); // hangi şık doğru olursa olsun
  assertEqual(env.APP.getState().quizState.active, false, 'kelime quiz oturumu başlatılmamalı');
  assertEqual(env.localStorage.getItem('mk_mistakes'), null, 'mk_mistakes\'e yazılmamalı');
  assertEqual(env.localStorage.getItem('mk_srs'), null, 'mk_srs\'e yazılmamalı');
  assert(env.localStorage.getItem('mk_grammar_progress'), 'mk_grammar_progress\'e yazılmalı');
});
registerTest(3, 'Gramer', 'test_grammar_mastery_persists_and_is_one_way', () => {
  // Her startGrammarPractice() çağrısı practiceIdx'i 0'a sıfırlar; bu test yalnızca her
  // oturumun ilk sorusunu cevaplar, böylece "kısa gecikmeyle practiceIdx++" ekran geçişinin
  // zamanlamasına bağlı kalmaz — recordAnswer'ın her çağrıda hemen (eş zamanlı) tetiklendiğini varsayar.
  const env = createFreshAppEnvironment();
  const id = env.sandbox.GRAMMAR_POINTS.find(p => p.grade === 5).id;
  env.APP.switchView('grammar'); env.APP.openGrammarPoint(id);
  for (let i = 0; i < 3; i++) {
    env.APP.startGrammarPractice();
    const item = env.APP.getState().grammarView.practiceItems[0];
    env.APP.answerGrammarPractice(item.options.findIndex(o => o.correct));
  }
  let progress = JSON.parse(env.localStorage.getItem('mk_grammar_progress'))[id];
  assertEqual(progress.mastered, true, 'üç ardışık doğru cevaptan sonra pekişmeli');
  env.APP.startGrammarPractice();
  const item = env.APP.getState().grammarView.practiceItems[0];
  env.APP.answerGrammarPractice(item.options.findIndex(o => !o.correct));
  progress = JSON.parse(env.localStorage.getItem('mk_grammar_progress'))[id];
  assertEqual(progress.mastered, true, 'pekişmiş rozet yanlış cevapla geri dönmemeli (tek yönlü)');
});
registerTest(3, 'Gramer', 'test_grammar_local_grade_does_not_hijack_global_state', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_selected_grade: '5', learnish_active_module: 'maarif' } });
  env.APP.switchView('grammar'); env.APP.switchGrammarGrade(9);
  assertEqual(env.APP.getState().selectedGrade, 5, 'global selectedGrade değişmemeli');
  assertEqual(env.APP.getState().activeModule, 'maarif', 'global activeModule değişmemeli');
  assertEqual(env.localStorage.getItem('learnish_selected_grade'), '5', 'kalıcı global sınıf anahtarı değişmemeli');
  assertEqual(env.localStorage.getItem('learnish_active_module'), 'maarif', 'kalıcı global modül anahtarı değişmemeli');
});
registerTest(2, 'Gramer', 'test_grammar_oxford_all_share_yds_empty_state', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' } });
  env.APP.switchView('grammar');
  const ydsHtml = env.document.getElementById('view-grammar').innerHTML;
  env.APP.switchModule('oxford'); env.APP.switchView('grammar');
  const oxfordHtml = env.document.getElementById('view-grammar').innerHTML;
  assert(/hazırlan/i.test(ydsHtml), 'yds boş durumu "hazırlanıyor" metnini göstermeli');
  assert(/hazırlan/i.test(oxfordHtml), 'oxford yds ile aynı boş durumu paylaşmalı');
});
registerTest(2, 'Gramer', 'test_grammar_module_switch_rerenders_without_explicit_switchview', () => {
  // Önceki test yds->oxford geçişinde zaten boş olan iki ekranı karşılaştırıyordu; bu da hâlâ
  // geçerli, ama switchModule -> updateUI -> renderGrammarView zincirini gerçekten sınamıyordu.
  // Burada maarif'te gerçek içerik gösteren açık bir gramer ekranından başlıyoruz, switchView'ı
  // tekrar çağırmadan sadece switchModule ile modülü değiştiriyoruz ve ekranın kendiliğinden
  // boş duruma yeniden çizildiğini doğruluyoruz.
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'maarif', learnish_selected_grade: '5' } });
  env.APP.switchView('grammar');
  const maarifHtml = env.document.getElementById('view-grammar').innerHTML;
  assert(/Okul Yaşamı/.test(maarifHtml), 'maarif gramer listesi gerçek Ünite 1 içeriğini göstermeli');

  env.APP.switchModule('yds'); // switchView('grammar') kasıtlı olarak tekrar çağrılmıyor
  const ydsHtml = env.document.getElementById('view-grammar').innerHTML;
  assert(/hazırlan/i.test(ydsHtml), 'switchModule, açık gramer görünümünü switchView çağrılmadan boş duruma yeniden çizmeli');
  assert(!/Okul Yaşamı/.test(ydsHtml), 'modül değişince eski maarif içeriği ekranda kalmamalı');
});
registerTest(2, 'Gramer', 'test_grammar_quiz_session_untouched_while_open', () => {
  const env = createFreshAppEnvironment();
  env.APP.startDailyQuiz();
  const before = JSON.stringify(env.APP.getState().quizState);
  env.APP.switchView('grammar'); env.APP.switchView('quiz');
  assertEqual(JSON.stringify(env.APP.getState().quizState), before, 'Gramer\'e girip çıkmak yarım kalan quiz oturumunu bozmamalı');
});
registerTest(2, 'Gramer', 'test_grammar_export_import_reset_include_progress', () => {
  // test_mentor2_export_import_reset_include_mentor_keys (app.js:1809/1858/1908) ile aynı kalıp.
  const env = createFreshAppEnvironment();
  const progress = { 501: { attempts: 1, correct: 1, consecutiveCorrect: 1, mastered: false, lastSeen: '2026-12-05' } };
  env.localStorage.setItem('mk_grammar_progress', JSON.stringify(progress));
  let parts = null;
  env.sandbox.Blob = class { constructor(p) { parts = p; } };
  env.APP.exportProgress();
  assert(parts, 'yedek oluşturulmalı');
  const payload = JSON.parse(parts[0]);
  assertDeepEqual(payload.userData.grammarProgress, progress, 'yedek grammarProgress içermeli');
  env.APP.resetProgress(); // sandbox'ın confirm() mock'u true döner (tests/e2e_test_runner.js:451)
  assertEqual(env.localStorage.getItem('mk_grammar_progress'), null, 'sıfırlama mk_grammar_progress anahtarını silmeli');

  const env2 = createFreshAppEnvironment();
  env2.sandbox.FileReader = class { readAsText() { this.onload({ target: { result: JSON.stringify(payload) } }); } };
  env2.APP.handleImportFile({ files: [{}], value: 'x' });
  assertDeepEqual(JSON.parse(env2.localStorage.getItem('mk_grammar_progress')), progress, 'geri yükleme mk_grammar_progress yazmalı');

  // İstatistik ekranındaki ayrı sıfırlama yolu (resetAllProgress) da aynı anahtarı silmeli.
  // sandbox'ın confirm() mock'u true döner (tests/e2e_test_runner.js:451).
  env2.APP.resetAllProgress();
  assertEqual(env2.localStorage.getItem('mk_grammar_progress'), null, 'resetAllProgress mk_grammar_progress anahtarını silmeli');
});

// --- Gramer görsel yenileme (plan 2026-12-06) ---
// Sahte DOM iç içe işaretlemeyi ve aria-*/data-* özniteliklerini ayrıştırmadığı için bu testler
// çizilen HTML dizesi üzerinde çalışır (mevcut Gramer testleriyle aynı yaklaşım).
function grammarPoints5(env) { return env.sandbox.GRAMMAR_POINTS.filter(p => p.grade === 5); }
function grammarEnvWithProgress(progress) {
  return createFreshAppEnvironment({ initialStorage: { mk_grammar_progress: JSON.stringify(progress) } });
}
function grammarProg(attempts, consecutiveCorrect, mastered) {
  return { attempts, correct: attempts, consecutiveCorrect, mastered, lastSeen: null };
}
// Bir yapı kartının HTML'i: data-point-id="ID" başlangıcından kartın </button> kapanışına kadar.
function grammarCardHtml(html, id) {
  const start = html.indexOf(`data-point-id="${id}"`);
  assert(start >= 0, `yapı kartı ${id} bulunamadı`);
  const cardStart = html.lastIndexOf('<button', start);
  return html.slice(cardStart, html.indexOf('</button>', start));
}
function countOf(str, needle) { return str.split(needle).length - 1; }
function grammarContinueId(html) {
  const m = html.match(/<button[^>]*class="gv-continue-btn[^"]*"[^>]*onclick="window\.APP\.openGrammarPoint\((\d+)\)"/);
  return m ? Number(m[1]) : null;
}

registerTest(3, 'Gramer', 'test_grammar_list_hero_shows_mastered_count', () => {
  const pts = grammarPoints5(createFreshAppEnvironment());
  const prog = {};
  prog[pts[0].id] = grammarProg(3, 3, true);
  prog[pts[1].id] = grammarProg(4, 0, true);
  const env = grammarEnvWithProgress(prog);
  env.APP.switchView('grammar');
  const html = env.document.getElementById('view-grammar').innerHTML;
  assert(/class="gv-hero[ "]/.test(html), '.gv-hero kartı olmalı');
  assert(html.includes(`2/${pts.length} pekişti`), 'hero pekişen/toplam sayısını göstermeli');
});
registerTest(3, 'Gramer', 'test_grammar_card_status_labels_and_ring', () => {
  const pts = grammarPoints5(createFreshAppEnvironment());
  const prog = {};
  prog[pts[1].id] = grammarProg(2, 1, false);
  prog[pts[2].id] = grammarProg(5, 0, true); // pekişti, sonra yanlış: sayaç 0 ama halka tam kalmalı
  const env = grammarEnvWithProgress(prog);
  env.APP.switchView('grammar');
  const html = env.document.getElementById('view-grammar').innerHTML;
  [[pts[0], 'Yeni', 0], [pts[1], '1/3', 1], [pts[2], 'Pekişti', 3]].forEach(([p, label, filled]) => {
    const card = grammarCardHtml(html, p.id);
    assert(/<svg[^>]*class="gv-ring[ "][^>]*aria-hidden="true"/.test(card), `${label}: halka aria-hidden SVG olmalı`);
    assertEqual(countOf(card, 'gv-ring-seg'), 3, `${label}: tam 3 segment`);
    assertEqual(countOf(card, 'is-filled'), filled, `${label}: dolu segment sayısı`);
    const aria = (card.match(/aria-label="([^"]*)"/) || [])[1] || '';
    assert(aria.includes(label), `${label}: kartın erişilebilir adı durumu içermeli`);
    assert(card.includes(`>${label}<`) || card.includes(`> ${label}<`), `${label}: durum görünür metin olmalı`);
  });
});
registerTest(3, 'Gramer', 'test_grammar_continue_target_selection', () => {
  const pts = grammarPoints5(createFreshAppEnvironment());
  const render = (prog) => {
    const env = grammarEnvWithProgress(prog);
    env.APP.switchView('grammar');
    return env.document.getElementById('view-grammar').innerHTML;
  };
  assertEqual(grammarContinueId(render({})), pts[0].id, 'ilerleme yokken ilk yapıya gitmeli');
  const partial = {};
  partial[pts[0].id] = grammarProg(1, 0, false); // denenmiş ama seri 0: yarım sayılmaz
  partial[pts[3].id] = grammarProg(2, 2, false);
  assertEqual(grammarContinueId(render(partial)), pts[3].id, 'yarım kalmış yapı önce gelmeli');
  const all = {};
  pts.forEach(p => { all[p.id] = grammarProg(3, 3, true); });
  const doneHtml = render(all);
  assertEqual(grammarContinueId(doneHtml), null, 'hepsi pekiştiyse Devam et olmamalı');
  assert(doneHtml.includes('Tümü pekişti'), 'hepsi pekiştiyse "Tümü pekişti" yazmalı');
});

registerTest(3, 'Gramer', 'test_grammar_lesson_header_shows_status', () => {
  const pts = grammarPoints5(createFreshAppEnvironment());
  const prog = {}; prog[pts[0].id] = grammarProg(2, 2, false);
  const env = grammarEnvWithProgress(prog);
  env.APP.switchView('grammar'); env.APP.openGrammarPoint(pts[0].id);
  const html = env.document.getElementById('view-grammar').innerHTML;
  const head = html.slice(html.indexOf('class="gv-lesson-head'), html.indexOf('class="gv-lesson-explanation'));
  assert(head.length > 0 && /<svg[^>]*class="gv-ring[ "]/.test(head), 'ders başlığında halka olmalı');
  assertEqual(countOf(head, 'is-filled'), 2, 'başlık halkası seriyi göstermeli');
  assert(head.includes('2/3'), 'başlık durum metnini göstermeli');
  assertEqual(countOf(html, 'class="gv-example"'), pts[0].examples.length, 'her örnek ayrı kart olmalı');
  assert(html.includes('class="gv-practice-btn"'), 'Alıştır düğmesi olmalı');
});

function grammarStartPractice(env, id) {
  env.APP.switchView('grammar'); env.APP.openGrammarPoint(id); env.APP.startGrammarPractice();
  return env.APP.getState().grammarView.practiceItems;
}
function grammarHtml(env) { return env.document.getElementById('view-grammar').innerHTML; }

registerTest(3, 'Gramer', 'test_grammar_practice_progress_segments', () => {
  const env = createFreshAppEnvironment();
  const items = grammarStartPractice(env, grammarPoints5(env)[0].id);
  const html = grammarHtml(env);
  const n = items.length;
  assertEqual((html.match(/class="gv-step( [^"]*)?"/g) || []).length, n, 'her soru için bir segment');
  assert(/class="gv-step is-current"/.test(html), 'ilk segment şu anki soru olmalı');
  assert(new RegExp(`class="gv-steps"[^>]*aria-label="Soru 1/${n}"`).test(html), 'segment grubunun erişilebilir adı soru sırasını vermeli');
});
registerTest(3, 'Gramer', 'test_grammar_practice_option_marks', () => {
  const env = createFreshAppEnvironment();
  const id = grammarPoints5(env)[0].id;
  let item = grammarStartPractice(env, id)[0];
  const wi = item.options.findIndex(o => !o.correct);
  const ci = item.options.findIndex(o => o.correct);
  env.APP.answerGrammarPractice(wi);
  let html = grammarHtml(env);
  const opts = html.match(/<button[^>]*class="gv-option[^"]*"[^>]*>[\s\S]*?<\/button>/g) || [];
  assertEqual(opts.length, item.options.length, 'tüm şıklar çizilmeli');
  const markIcon = (o, icon) => new RegExp(`gv-option-mark" aria-hidden="true"><svg[^>]*data-icon="${icon}"`).test(o);
  assert(opts[wi].includes('gv-option-incorrect') && markIcon(opts[wi], 'cross'), 'yanlış seçilen şık ✗ simgesi taşımalı');
  assert(opts[ci].includes('gv-option-correct') && markIcon(opts[ci], 'check'), 'doğru şık ✓ simgesi taşımalı');
  opts.forEach((o, i) => {
    if (i !== wi && i !== ci) assert(o.includes('gv-option-dim') && o.includes('gv-option-mark" aria-hidden="true"></span>'), 'diğer şıklar soluk ve işaretsiz olmalı');
  });
  assert(/aria-label="[^"]*yanlış"/.test(opts[wi]), 'yanlış şıkkın erişilebilir adı "yanlış" demeli');
  assert(/aria-label="[^"]*doğru cevap"/.test(opts[ci]), 'doğru şıkkın erişilebilir adı "doğru cevap" demeli');
  assert(opts.every(o => /\sdisabled[\s>]/.test(o)), 'geri bildirimde şıklar devre dışı');
  const fb = html.slice(html.indexOf('gv-feedback-title'));
  assert(fb.includes('Yanlış — doğrusu:') && fb.includes(item.options[ci].text), 'yanlışta doğru cevap yazılmalı');

  item = grammarStartPractice(env, id)[0];
  env.APP.answerGrammarPractice(item.options.findIndex(o => o.correct));
  html = grammarHtml(env);
  assert(html.slice(html.indexOf('gv-feedback-title')).includes('Doğru!'), 'doğruda "Doğru!" yazmalı');
});
registerTest(3, 'Gramer', 'test_grammar_summary_ring_and_celebration', () => {
  const env = createFreshAppEnvironment();
  const id = grammarPoints5(env)[0].id;
  for (let i = 0; i < 3; i++) {
    const item = grammarStartPractice(env, id)[0];
    env.APP.answerGrammarPractice(item.options.findIndex(o => o.correct));
  }
  const st = env.APP.getState().grammarView;
  st.practiceIdx = st.practiceItems.length;
  env.APP.switchView('grammar');
  const html = grammarHtml(env);
  assert(/class="gv-practice gv-practice-summary is-celebrate"/.test(html), 'pekiştiği oturumda kutlama sınıfı olmalı');
  assert(/<svg[^>]*class="gv-ring gv-ring-mastered"/.test(html), 'özette pekişmiş halka olmalı');
  assert(/<h2 tabindex="-1"/.test(html), 'odak hedefi başlık korunmalı');
});

registerTest(3, 'Gramer', 'test_grammar_celebration_survives_later_answers_in_session', () => {
  // Gerçek akış: tek oturumda tüm sorular doğru; yapı 3. soruda pekişir, 4./5. sorular kutlamayı silmemeli.
  const env = createFreshAppEnvironment();
  const items = grammarStartPractice(env, grammarPoints5(env)[0].id);
  for (let i = 0; i < items.length; i++) {
    const item = env.APP.getState().grammarView.practiceItems[env.APP.getState().grammarView.practiceIdx];
    env.APP.answerGrammarPractice(item.options.findIndex(o => o.correct));
    env.APP.nextGrammarPractice();
  }
  assert(items.length > 3, 'oturum pekişmeden sonra da soru içermeli');
  assert(/class="gv-practice gv-practice-summary is-celebrate"/.test(grammarHtml(env)), 'pekiştiği oturumun özeti kutlama göstermeli');
});
registerTest(3, 'Gramer', 'test_grammar_right_answer_waits_for_continue_button', () => {
  const env = createFreshAppEnvironment();
  const item = grammarStartPractice(env, grammarPoints5(env)[0].id)[0];
  const timers = [], orig = env.sandbox.setTimeout;
  env.sandbox.setTimeout = fn => { timers.push(fn); return 0; };
  env.APP.answerGrammarPractice(item.options.findIndex(o => o.correct));
  env.sandbox.setTimeout = orig;
  timers.forEach(fn => fn());
  assertEqual(env.APP.getState().grammarView.practiceIdx, 0, 'doğru cevaptan sonra soru kendiliğinden değişmemeli');
  assert(/gv-next-btn/.test(grammarHtml(env)), 'doğru cevapta da "Devam" düğmesi olmalı');
  env.APP.nextGrammarPractice();
  assertEqual(env.APP.getState().grammarView.practiceIdx, 1, '"Devam" bir soru ilerletmeli');
  env.APP.nextGrammarPractice();
  assertEqual(env.APP.getState().grammarView.practiceIdx, 1, 'cevaplanmamış soru "Devam" ile atlanmamalı');
});
registerTest(2, 'Gramer', 'test_grammar_status_and_mark_colors_meet_contrast', () => {
  const css = fs.readFileSync(path.join(PROJECT_ROOT, 'app.css'), 'utf8');
  const rule = (sel) => { const m = css.match(new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}')); return m ? m[1] : ''; };
  assert(!/ink-subtle/.test(rule('.gv-status-new')), '"Yeni" etiketi ink-subtle (≈3.1:1) kullanmamalı');
  assert(/color:\s*var\(--dp-color-surface\)/.test(rule('.gv-option-correct .gv-option-mark')), '✓ işareti koyu temada da okunmalı (surface rengi)');
});

registerTest(3, 'Gramer', 'test_grammar_lesson_and_practice_escape_data_text', () => {
  const env = createFreshAppEnvironment();
  const p = grammarPoints5(env)[0];
  p.titleTr = 'A <b>kalın</b>';
  p.formTable = { head: ['Kişi & Kalıp'], rows: [['<img src=x onerror=1>']] };
  p.usageTr = [{ use: 'Yer <u>', example: 'Ali & Ayşe <u>' }];
  p.pitfallTr = 'Yanlış: <script>x</script>';
  const item = env.sandbox.GRAMMAR_ITEMS.find(i => i.grammarPointId === p.id);
  item.options.forEach(o => { o.text = `${o.text} <i>`; });
  env.APP.switchView('grammar'); env.APP.openGrammarPoint(p.id);
  let html = grammarHtml(env);
  assert(!html.includes('<b>kalın</b>') && html.includes('&lt;b&gt;kalın&lt;/b&gt;'), 'ders başlığı kaçışlı olmalı');
  assert(!/<img src=x/.test(html) && html.includes('&lt;img src=x'), 'kalıp tablosu hücreleri kaçışlı olmalı');
  assert(!/<u>/.test(html) && html.includes('&amp;'), 'kullanım maddeleri kaçışlı olmalı, & korunmalı');
  assert(!/<script>/.test(html), 'dikkat notu kaçışlı olmalı');
  env.APP.startGrammarPractice();
  const cur = env.APP.getState().grammarView.practiceItems[0];
  env.APP.answerGrammarPractice(cur.options.findIndex(o => !o.correct));
  html = grammarHtml(env);
  assert(!html.includes('<b>kalın</b>'), 'alıştırma başlığı kaçışlı olmalı');
  assert(!/<i>/.test(html), 'şık metni ve "doğrusu" metni kaçışlı olmalı');
});
registerTest(2, 'Gramer', 'test_grammar_practice_title_and_counter_separated', () => {
  const env = createFreshAppEnvironment();
  const items = grammarStartPractice(env, grammarPoints5(env)[0].id);
  const html = grammarHtml(env);
  assert(/class="gv-practice-name"/.test(html), 'yapı adı kendi öğesinde olmalı (küçülebilir)');
  assert(new RegExp(`class="sr-only">, </span>1/${items.length}`).test(html), 'ekran okuyucu için ayraç olmalı');
});
registerTest(2, 'Gramer', 'test_grammar_css_minor_review_items', () => {
  const css = fs.readFileSync(path.join(PROJECT_ROOT, 'app.css'), 'utf8');
  const rule = (sel) => { const m = css.match(new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}')); return m ? m[1] : ''; };
  assert(/\.gv-practice-btn:hover[^{]*\{\s*transform:\s*none/.test(css.slice(css.indexOf('@media (prefers-reduced-motion: reduce) {\n  .gv-list'))), 'azaltılmış harekette Alıştır hover kalkışı sıfırlanmalı');
  assert(!/!important/.test(rule('.gv-feedback-title') + rule('.gv-practice-score')), 'özgüllük !important ile değil seçiciyle sağlanmalı');
  assert(!/transition/.test(rule('.gv-ring-seg')), 'halka her çizimde baştan kurulduğu için geçiş tanımı olmamalı');
  assert(/minmax\(min\(240px, 100%\), 1fr\)/.test(rule('.gv-point-grid')), 'ızgara dar kapta taşmamalı');
  assert(/from\s*\{\s*stroke:\s*var\(--gv-ring-empty\)/.test(css), 'kutlama boş segment renginden (temaya göre) başlamalı');
  assert(/\[data-theme="dark"\] \.gv-step\.is-done/.test(css), 'koyu temada cevaplanmış segment ayrışmalı');
});

// --- Zengin ders ekranı (plan 2026-12-08) ---
// Alanlar testin içinde kurulur: içerik görevlerinden (ünite ünite yazım) bağımsız kalsın.
function grammarRichPoint(env) {
  const p = grammarPoints5(env)[0];
  p.formTable = { head: ['Kişi', 'Kalıp', 'Örnek'], rows: [['I', 'am', 'I am here.'], ['Olumsuz', "isn't", "He isn't here."]] };
  p.usageTr = [{ use: 'Kimlik', example: 'She is a coach.' }, { use: 'Yer', example: 'He is in the lab.' }];
  p.pitfallTr = '"I am go" denmez.';
  return p;
}
function grammarLessonHtml(env, p) {
  env.APP.switchView('grammar');
  env.APP.openGrammarPoint(p.id);
  return grammarHtml(env);
}

registerTest(2, 'Gramer', 'test_grammar_lesson_renders_rich_sections', () => {
  const env = createFreshAppEnvironment();
  const p = grammarRichPoint(env);
  const html = grammarLessonHtml(env, p);
  assert(/class="gv-form-table"/.test(html), 'kalıp tablosu basılmalı');
  assert(/class="gv-usage-list"/.test(html), 'kullanım listesi basılmalı');
  assert(/class="gv-pitfall"/.test(html), 'dikkat kutusu basılmalı');
  assert(countOf(html, 'class="gv-example"') === p.examples.length, 'örnek kartları basılmalı');
  assertEqual(countOf(html, 'class="gv-section-title"'), 3, 'üç bölüm başlığı olmalı (Kalıp, Kullanım, Örnekler)');
  ['Kalıp', 'Kullanım', 'Örnekler', 'Dikkat'].forEach(t => assert(html.includes(t), `"${t}" başlığı olmalı`));
});

registerTest(2, 'Gramer', 'test_grammar_lesson_omits_absent_sections', () => {
  const env = createFreshAppEnvironment();
  const p = grammarRichPoint(env);
  delete p.formTable; delete p.usageTr; delete p.pitfallTr;
  const html = grammarLessonHtml(env, p);
  assert(!/gv-form-table/.test(html), 'alanı olmayan yapıda tablo basılmamalı');
  assert(!/gv-usage-list/.test(html), 'alanı olmayan yapıda kullanım listesi basılmamalı');
  assert(!/gv-pitfall/.test(html), 'alanı olmayan yapıda dikkat kutusu basılmamalı');
  assert(/class="gv-lesson-explanation"/.test(html) && /class="gv-example"/.test(html), 'açıklama ve örnekler yine basılmalı');
});

registerTest(2, 'Gramer', 'test_grammar_lesson_omits_empty_sections', () => {
  const env = createFreshAppEnvironment();
  const p = grammarRichPoint(env);
  p.formTable = { head: ['Kişi'], rows: [] };
  p.usageTr = [];
  p.pitfallTr = '   ';
  const html = grammarLessonHtml(env, p);
  assert(!/gv-form-table/.test(html), 'satırı olmayan tablo basılmamalı');
  assert(!/gv-usage-list/.test(html), 'boş kullanım listesi basılmamalı');
  assert(!/gv-pitfall/.test(html), 'boş dikkat notu basılmamalı');
  assert(/class="gv-practice-btn"/.test(html), 'ders ekranı yine çizilmeli (çökme yok)');
});

registerTest(2, 'Gramer', 'test_grammar_form_table_has_header_scope', () => {
  const env = createFreshAppEnvironment();
  const p = grammarRichPoint(env);
  const html = grammarLessonHtml(env, p);
  assertEqual(countOf(html, 'scope="col"'), p.formTable.head.length, 'her başlık hücresi scope="col" almalı');
  assertEqual(countOf(html, '<tr'), p.formTable.rows.length + 1, 'başlık satırı + veri satırları');
  // Satır etiketi de başlıktır: ekran okuyucu hücreyi satır+sütun kesişimi olarak okuyabilmeli.
  assertEqual(countOf(html, 'scope="row"'), p.formTable.rows.length, 'her satırın ilk hücresi scope="row" almalı');
  assertEqual(countOf(html, '<td'), p.formTable.rows.length * (p.formTable.head.length - 1), 'kalan hücreler <td> olmalı');
});

registerTest(2, 'Gramer', 'test_grammar_form_table_without_head_has_no_header_row', () => {
  const env = createFreshAppEnvironment();
  const p = grammarRichPoint(env);
  p.formTable = { head: [], rows: [['I', 'am'], ['Olumsuz', "isn't"]] };
  const html = grammarLessonHtml(env, p);
  assert(/class="gv-form-table"/.test(html), 'satırları olan tablo basılmalı');
  assert(!/<thead>/.test(html), 'başlığı olmayan tabloda boş başlık satırı olmamalı');
  assertEqual(countOf(html, '<tr'), p.formTable.rows.length, 'yalnız veri satırları');
});

// --- Çoklu sınıf (plan 2026-12-08, 6. sınıf) ---
function grammarPoints6(env) { return env.sandbox.GRAMMAR_POINTS.filter(p => p.grade === 6); }

registerTest(2, 'Gramer', 'test_grammar_grade_switcher_visible_with_two_grades', () => {
  const env = createFreshAppEnvironment();
  assert(grammarPoints6(env).length > 0, '6. sınıf verisi olmalı');
  env.APP.switchView('grammar');
  const html = grammarHtml(env);
  assert(/class="gv-grade-switcher"/.test(html), 'iki sınıf varken sınıf seçici basılmalı');
  assertEqual(countOf(html, 'class="gv-grade-btn'), 2, 'iki sınıf düğmesi olmalı');
  assert(/class="gv-grade-btn active"/.test(html), 'bir düğme aktif olmalı');
});

registerTest(2, 'Gramer', 'test_grammar_switch_grade_changes_unit_list', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('grammar');
  const id5 = grammarPoints5(env)[0].id;
  assert(grammarHtml(env).includes(`data-point-id="${id5}"`), '5. sınıf kartı başta görünmeli');
  env.APP.switchGrammarGrade(6);
  const html = grammarHtml(env);
  const id6 = grammarPoints6(env)[0].id;
  assert(html.includes(`data-point-id="${id6}"`), '6. sınıf kartı görünmeli');
  assert(!html.includes(`data-point-id="${id5}"`), '5. sınıf kartı kalmamalı');
});

registerTest(2, 'Gramer', 'test_grammar_opens_selected_grade', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_selected_grade: '6' } });
  env.APP.switchView('grammar');
  const html = grammarHtml(env);
  assert(html.includes(`data-point-id="${grammarPoints6(env)[0].id}"`), 'rota 6. sınıfsa gramer 6. sınıf açılmalı');
  assert(!html.includes(`data-point-id="${grammarPoints5(env)[0].id}"`), '5. sınıf kartları basılmamalı');
});

registerTest(2, 'Gramer', 'test_grammar_follows_route_grade_change', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('grammar');
  const id5 = grammarPoints5(env)[0].id;
  const id6 = grammarPoints6(env)[0].id;
  assert(grammarHtml(env).includes(`data-point-id="${id5}"`), 'rota 5 iken 5. sinif gorunmeli');
  env.APP.switchGrade(6);
  const html = grammarHtml(env);
  assert(html.includes(`data-point-id="${id6}"`), 'rota 6 olunca gramer 6. sinifa gecmeli');
  assert(!html.includes(`data-point-id="${id5}"`), '5. sinif kartlari kalmamali');
});

registerTest(2, 'Gramer', 'test_grammar_route_change_closes_open_lesson', () => {
  const env = createFreshAppEnvironment();
  env.APP.switchView('grammar');
  const id5 = grammarPoints5(env)[0].id;
  env.APP.openGrammarPoint(id5);
  assert(/class="gv-lesson"/.test(grammarHtml(env)), 'ders ekrani acilmali');
  env.APP.switchGrade(6);
  const html = grammarHtml(env);
  assert(!/class="gv-lesson"/.test(html), 'rota degisince acik ders kapanmali');
  assert(/class="gv-grade-switcher"/.test(html), 'listeye donulmeli');
});

registerTest(3, 'Gramer', 'test_grammar_grade6_progress_does_not_touch_grade5', () => {
  const env = createFreshAppEnvironment();
  const id6 = grammarPoints6(env)[0].id;
  const id5 = grammarPoints5(env)[0].id;
  for (let round = 0; round < 3; round++) {
    const items = grammarStartPractice(env, id6);
    items.forEach(it => assertEqual(it.grammarPointId, id6, 'oturum yalnız o yapının sorularını çekmeli'));
    items.forEach(() => {
      const cur = env.APP.getState().grammarView.practiceItems[env.APP.getState().grammarView.practiceIdx];
      env.APP.answerGrammarPractice(cur.options.findIndex(o => o.correct));
    });
  }
  const store = JSON.parse(env.localStorage.getItem('mk_grammar_progress'));
  assertEqual(store[id6].mastered, true, '6. sınıf yapısı pekişmeli');
  assert(!store[id5], '5. sınıf yapısının ilerlemesi oluşmamalı');
});

// ============================================================================
// 8. TEST EXECUTION & REPORTING
// ============================================================================

function runSuite() {
  const tStart = Date.now();
  console.log(`\n${COLORS.bright}${COLORS.blue}================================================================================${COLORS.reset}`);
  console.log(`${COLORS.bright}${COLORS.white} LEARNISH E2E & FUNCTIONAL TEST SUITE REPORT${COLORS.reset}`);
  console.log(`${COLORS.blue}================================================================================${COLORS.reset}`);
  console.log(`${COLORS.dim} Runtime: Node.js ${process.version} | Single Sandbox per Test | Zero Dependencies${COLORS.reset}\n`);

  let passed = 0;
  let failed = 0;
  let skipped = 0;
  const discoveredDefects = [];

  const tierGroups = {
    1: 'TIER 1: FEATURE COVERAGE (>=5 Tests Per Major Feature)',
    2: 'TIER 2: BOUNDARY & CORNER CASES',
    3: 'TIER 3: CROSS-FEATURE COMBINATIONS',
    4: 'TIER 4: REAL-WORLD APPLICATION SCENARIOS'
  };

  for (const tierNum of [1, 2, 3, 4]) {
    if (ALLOWED_TIERS && !ALLOWED_TIERS.includes(tierNum)) continue;

    const testsInTier = TEST_REGISTRY.filter(t => t.tier === tierNum);
    if (testsInTier.length === 0) continue;

    console.log(`${COLORS.bright}${COLORS.cyan} [${tierGroups[tierNum]}]${COLORS.reset}`);

    // Group by category
    const categories = Array.from(new Set(testsInTier.map(t => t.category)));
    for (const cat of categories) {
      console.log(`   ${COLORS.dim}--- ${cat} ---${COLORS.reset}`);
      const catTests = testsInTier.filter(t => t.category === cat);

      for (const testItem of catTests) {
        if (NAME_FILTER && !testItem.name.toLowerCase().includes(NAME_FILTER)) {
          skipped++;
          continue;
        }

        const t0 = Date.now();
        try {
          testItem.testFn();
          const duration = Date.now() - t0;
          console.log(`     ${COLORS.green}✔ PASS${COLORS.reset} ${testItem.name} ${COLORS.dim}(${duration}ms)${COLORS.reset}`);
          passed++;
        } catch (err) {
          const duration = Date.now() - t0;
          failed++;
          const defectTag = testItem.knownDefect ? ` ${COLORS.yellow}[KNOWN DEFECT: ${testItem.milestone}]${COLORS.reset}` : '';
          console.log(`     ${COLORS.red}✖ FAIL${COLORS.reset}${defectTag} ${testItem.name} ${COLORS.dim}(${duration}ms)${COLORS.reset}`);
          console.log(`       ${COLORS.red}└─ ${err.message}${COLORS.reset}`);

          discoveredDefects.push({
            tier: testItem.tier,
            category: testItem.category,
            name: testItem.name,
            error: err.message,
            milestone: testItem.milestone || 'UNASSIGNED',
            knownDefect: testItem.knownDefect
          });
        }
      }
    }
    console.log('');
  }

  const totalDuration = Date.now() - tStart;

  // Print Summary Table
  console.log(`${COLORS.bright}${COLORS.blue}================================================================================${COLORS.reset}`);
  console.log(`${COLORS.bright}${COLORS.white} EXECUTION SUMMARY${COLORS.reset}`);
  console.log(`${COLORS.blue}================================================================================${COLORS.reset}`);
  console.log(` Total Tests Registered : ${TEST_REGISTRY.length}`);
  console.log(` Total Tests Executed   : ${passed + failed}`);
  console.log(` Tests Passed           : ${COLORS.green}${passed}${COLORS.reset}`);
  console.log(` Tests Failed           : ${failed > 0 ? COLORS.red : COLORS.green}${failed}${COLORS.reset}`);
  if (skipped > 0) console.log(` Tests Skipped          : ${COLORS.yellow}${skipped}${COLORS.reset}`);
  console.log(` Total Execution Time   : ${totalDuration} ms\n`);

  if (discoveredDefects.length > 0) {
    console.log(`${COLORS.bright}${COLORS.yellow}================================================================================${COLORS.reset}`);
    console.log(`${COLORS.bright}${COLORS.yellow} DEFECT ESCALATION SUMMARY (Action Required for Milestones M1, M2, M3)${COLORS.reset}`);
    console.log(`${COLORS.yellow}================================================================================${COLORS.reset}`);
    discoveredDefects.forEach((d, idx) => {
      console.log(` ${idx + 1}. [${d.milestone}] ${d.name} (${d.category})`);
      console.log(`    Error   : ${d.error}`);
      if (d.knownDefect) console.log(`    Context : ${d.knownDefect}`);
      console.log('');
    });
  }

  console.log(`${COLORS.blue}================================================================================${COLORS.reset}\n`);

  if (IS_STRICT && failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

// Run test suite
if (require.main === module) {
  runSuite();
}

module.exports = {
  createFreshAppEnvironment,
  runSuite,
  TEST_REGISTRY
};
