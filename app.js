// ============================================================================
// ASHTRUTH — Mobile-Native Bilingual Smoking Awareness Interactive Logic
// Czech (default) & English · Zero dependencies · Progressive enhancement
// ============================================================================

import {
  DEFAULT_LANG,
  SUPPORTED_LANGS,
  TRANSLATIONS,
  getNumberFormat,
  formatDecimal,
  formatLifeLost,
  formatWater
} from './i18n.js';

// ----------------------------------------------------------------------------
// 0. Language Controller (URL ?lang= > localStorage > DEFAULT_LANG 'cs')
// ----------------------------------------------------------------------------
const STORAGE_KEY = 'ashtruth-lang';
const langListeners = new Set();

function resolveInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'en') return 'en';
    if (param === 'cs' || param === 'cz') return 'cs';
  } catch {
    // ignore invalid URL
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
  } catch {
    // localStorage may be blocked
  }

  return DEFAULT_LANG;
}

let currentLang = resolveInitialLang();

function onLangChange(fn) {
  langListeners.add(fn);
}

function renderSupportLinks(links) {
  const listEl = document.getElementById('support-links');
  if (!listEl) return;

  listEl.replaceChildren();
  for (const item of links) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = item.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = item.label;

    const arrowSpan = document.createElement('span');
    arrowSpan.setAttribute('aria-hidden', 'true');
    arrowSpan.textContent = '↗';

    a.append(labelSpan, arrowSpan);
    li.append(a);
    listEl.append(li);
  }
}

function updateMetaTags(meta) {
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.ogTitle);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.ogDescription);
}

function applyLanguage(lang, { persist = false, updateUrl = false, isInitial = false } = {}) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  const dict = TRANSLATIONS[lang];

  document.documentElement.lang = lang;
  updateMetaTags(dict.meta);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (Object.hasOwn(dict.text, key)) {
      el.textContent = dict.text[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (Object.hasOwn(dict.html, key)) {
      el.innerHTML = dict.html[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (Object.hasOwn(dict.aria, key)) {
      el.setAttribute('aria-label', dict.aria[key]);
    }
  });

  renderSupportLinks(dict.supportLinks);

  document.querySelectorAll('.lang-switch__btn[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }

  if (updateUrl) {
    try {
      const url = new URL(window.location.href);
      if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
      else url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url);
    } catch {
      // ignore history errors
    }
  }

  for (const listener of langListeners) {
    listener(lang, { isInitial });
  }
}

document.querySelectorAll('.lang-switch__btn[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang = btn.dataset.lang;
    if (nextLang === currentLang) return;
    applyLanguage(nextLang, { persist: true, updateUrl: true });
  });
});

// ----------------------------------------------------------------------------
// 1. Live Global Ticker (Pauses on hidden tab to save mobile battery)
//    Rates: 7,000,000 deaths/yr ≈ 0.22197/sec; 4.5 trillion butts/yr ≈ 142,694/sec
// ----------------------------------------------------------------------------
(() => {
  const timerEl = document.getElementById('session-timer');
  const deathsEl = document.getElementById('live-deaths');
  const buttsEl = document.getElementById('live-butts');
  if (!timerEl || !deathsEl || !buttsEl) return;

  const DEATHS_PER_SEC = 7_000_000 / 31_536_000;
  const BUTTS_PER_SEC = 4_500_000_000_000 / 31_536_000;

  let elapsedMs = 0;
  let lastTick = performance.now();
  let intervalId = null;

  function render() {
    const numFmt = getNumberFormat(currentLang);
    const secs = elapsedMs / 1000;
    const mins = Math.floor(secs / 60);
    const remSecs = Math.floor(secs % 60);
    timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')}`;
    deathsEl.textContent = numFmt.format(Math.floor(secs * DEATHS_PER_SEC));
    buttsEl.textContent = numFmt.format(Math.floor(secs * BUTTS_PER_SEC));
  }

  function start() {
    if (intervalId !== null) return;
    lastTick = performance.now();
    intervalId = window.setInterval(() => {
      const now = performance.now();
      elapsedMs += now - lastTick;
      lastTick = now;
      render();
    }, 250);
  }

  function stop() {
    if (intervalId === null) return;
    window.clearInterval(intervalId);
    intervalId = null;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  onLangChange(render);
  render();
  start();
})();

// ----------------------------------------------------------------------------
// 2. Interactive Chemical Explorer
// ----------------------------------------------------------------------------
(() => {
  const chips = document.querySelectorAll('.chip[data-chem]');
  const nameEl = document.getElementById('chem-name');
  const alsoEl = document.getElementById('chem-also');
  const effectEl = document.getElementById('chem-effect');
  if (!chips.length || !nameEl) return;

  let activeChem = 'arsenic';

  function renderChemical(lang) {
    const data = TRANSLATIONS[lang].chemicals[activeChem];
    if (!data) return;

    chips.forEach((c) => {
      const active = c.dataset.chem === activeChem;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });

    nameEl.textContent = data.name;
    alsoEl.textContent = data.also;
    effectEl.textContent = data.effect;
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!TRANSLATIONS[currentLang].chemicals[chip.dataset.chem]) return;
      activeChem = chip.dataset.chem;
      renderChemical(currentLang);
    });
  });

  onLangChange((lang) => renderChemical(lang));
})();

// ----------------------------------------------------------------------------
// 3. Personal Cost & Life-Lost Calculator
// ----------------------------------------------------------------------------
(() => {
  const cigsRange = document.getElementById('cigs-range');
  const priceRange = document.getElementById('price-range');
  const cigsOut = document.getElementById('cigs-output');
  const priceOut = document.getElementById('price-output');
  const resMoney = document.getElementById('res-money');
  const resMoneyNote = document.getElementById('res-money-note');
  const resLife = document.getElementById('res-life');
  const resCigs = document.getElementById('res-cigs');
  const resWater = document.getElementById('res-water');
  if (!cigsRange || !priceRange) return;

  const presetBtns = document.querySelectorAll('.mini-pill[data-preset]');
  const currBtns = document.querySelectorAll('.curr-btn[data-currency]');
  const horizonBtns = document.querySelectorAll('.horizon-btn[data-years]');

  const CURRENCY_CONFIG = {
    CZK: { symbol: 'Kč', prefix: false, min: 100, max: 260, step: 5, def: 150, usdFactor: 0.043 },
    EUR: { symbol: '€', prefix: true, min: 3, max: 20, step: 0.5, def: 8, usdFactor: 1.08 },
    USD: { symbol: '$', prefix: true, min: 4, max: 25, step: 0.5, def: 10, usdFactor: 1 },
    GBP: { symbol: '£', prefix: true, min: 6, max: 25, step: 0.5, def: 15, usdFactor: 1.27 }
  };

  let currency = currentLang === 'cs' ? 'CZK' : 'EUR';
  let years = 1;
  let userCustomizedCurrency = false;

  function applyCurrency(code, { resetPrice = true } = {}) {
    const cfg = CURRENCY_CONFIG[code];
    if (!cfg) return;
    currency = code;
    priceRange.min = String(cfg.min);
    priceRange.max = String(cfg.max);
    priceRange.step = String(cfg.step);
    if (resetPrice) {
      priceRange.value = String(cfg.def);
    }

    currBtns.forEach((b) => {
      const active = b.dataset.currency === code;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function formatMoney(amount, cfg, lang) {
    const rounded = Math.round(amount);
    const formatted = getNumberFormat(lang).format(rounded);
    return cfg.prefix ? `${cfg.symbol}${formatted}` : `${formatted} ${cfg.symbol}`;
  }

  function formatPrice(val, cfg, lang) {
    const num = Number(val);
    const str = Number.isInteger(num) ? String(num) : formatDecimal(num, 1, lang);
    return cfg.prefix ? `${cfg.symbol}${str}` : `${str} ${cfg.symbol}`;
  }

  function getComparisonNote(usdEquivalent, lang) {
    const notes = TRANSLATIONS[lang].calc.notes;
    if (usdEquivalent < 500) return notes[0];
    if (usdEquivalent < 1200) return notes[1];
    if (usdEquivalent < 2500) return notes[2];
    if (usdEquivalent < 6000) return notes[3];
    if (usdEquivalent < 15000) return notes[4];
    return notes[5];
  }

  function update(lang = currentLang) {
    const cigsPerDay = Number(cigsRange.value);
    const packPrice = Number(priceRange.value);
    const cfg = CURRENCY_CONFIG[currency];
    const intFmt = getNumberFormat(lang);

    cigsOut.textContent = String(cigsPerDay);
    priceOut.textContent = formatPrice(packPrice, cfg, lang);

    const totalCigs = Math.round(cigsPerDay * 365 * years);
    const totalCost = (totalCigs / 20) * packPrice;
    const totalMinutesLost = totalCigs * 20; // UCL 2024: ~20 min/cig
    const waterLiters = totalCigs * 1000;

    resMoney.textContent = formatMoney(totalCost, cfg, lang);
    resMoneyNote.textContent = getComparisonNote(totalCost * cfg.usdFactor, lang);
    resLife.textContent = formatLifeLost(totalMinutesLost, lang);
    resCigs.textContent = intFmt.format(totalCigs);
    resWater.textContent = TRANSLATIONS[lang].calc.waterNote(formatWater(waterLiters, lang));

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.preset) === cigsPerDay);
    });
  }

  cigsRange.addEventListener('input', () => update());
  priceRange.addEventListener('input', () => {
    userCustomizedCurrency = true;
    update();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      cigsRange.value = btn.dataset.preset;
      update();
    });
  });

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      userCustomizedCurrency = true;
      applyCurrency(btn.dataset.currency, { resetPrice: true });
      update();
    });
  });

  horizonBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      years = Number(btn.dataset.years);
      horizonBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      update();
    });
  });

  onLangChange((lang) => {
    if (!userCustomizedCurrency) {
      applyCurrency(lang === 'cs' ? 'CZK' : 'EUR', { resetPrice: true });
    }
    update(lang);
  });

  applyCurrency(currency, { resetPrice: true });
  update();
})();

// ----------------------------------------------------------------------------
// 4. Recovery Timeline Interactive Selector
// ----------------------------------------------------------------------------
(() => {
  const pills = document.querySelectorAll('.tl-pill[data-stage]');
  const timeEl = document.getElementById('tl-time');
  const titleEl = document.getElementById('tl-title');
  const bodyEl = document.getElementById('tl-body');
  const fillEl = document.getElementById('tl-fill');
  if (!pills.length || !timeEl) return;

  let activeStage = 0;

  function renderStage(lang) {
    const stage = TRANSLATIONS[lang].recovery[activeStage];
    if (!stage) return;

    pills.forEach((p) => {
      const active = Number(p.dataset.stage) === activeStage;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });

    timeEl.textContent = stage.badge;
    titleEl.textContent = stage.title;
    bodyEl.textContent = stage.body;
    fillEl.style.width = `${stage.pct}%`;
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.dataset.stage);
      if (!TRANSLATIONS[currentLang].recovery[idx]) return;
      activeStage = idx;
      renderStage(currentLang);
    });
  });

  onLangChange((lang) => renderStage(lang));
})();

// ----------------------------------------------------------------------------
// 5. Accordion Expand/Collapse All (Invoker Commands + Fallback)
// ----------------------------------------------------------------------------
(() => {
  function toggleAccordion(accordion, sourceBtn) {
    const expand = sourceBtn.getAttribute('aria-expanded') !== 'true';
    for (const details of accordion.querySelectorAll(':scope > details')) {
      details.open = expand;
    }
    sourceBtn.setAttribute('aria-expanded', String(expand));
  }

  // Native Invoker Commands handler
  document.addEventListener(
    'command',
    (event) => {
      if (event.command !== '--toggle-all') return;
      toggleAccordion(event.target, event.source);
    },
    { capture: true }
  );

  // Fallback for browsers without Invoker Commands
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.querySelectorAll('[data-toggle-all]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.toggleAll);
        if (target) toggleAccordion(target, btn);
      });
    });

    // Also provide fallback for dialog invoker buttons
    document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dialog = document.getElementById(btn.dataset.openDialog);
        if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
          dialog.showModal();
        }
      });
    });
  }

  // Keep button aria-expanded in sync when individual <details> toggle
  document.addEventListener(
    'toggle',
    (event) => {
      if (!event.target.matches('.accordion > details')) return;
      const accordion = event.target.parentElement;
      const button = accordion.querySelector('[data-toggle-all]');
      if (!button) return;
      const items = accordion.querySelectorAll(':scope > details');
      const allOpen = Array.prototype.every.call(items, (d) => d.open);
      button.setAttribute('aria-expanded', String(allOpen));
    },
    { capture: true }
  );
})();

// ----------------------------------------------------------------------------
// 6. Native <dialog closedby="any"> Fallback (Modern Web Guidance Pattern)
// ----------------------------------------------------------------------------
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, dialog)) dialog.close();
    });
  }
}

// Reset dialog returnValue on close to prevent stale values
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });
}

// ----------------------------------------------------------------------------
// 7. Bottom Navigation Active State Tracking
// ----------------------------------------------------------------------------
(() => {
  const navItems = document.querySelectorAll('.bottom-nav__item[data-nav]');
  const sections = ['numbers', 'calculator', 'body', 'recovery']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!navItems.length || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const activeId = entry.target.id;
        navItems.forEach((item) => {
          const isCurrent = item.dataset.nav === activeId;
          item.classList.toggle('is-active', isCurrent);
          if (isCurrent) item.setAttribute('aria-current', 'true');
          else item.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
})();

// ----------------------------------------------------------------------------
// 8. Native Web Share API + Clipboard Fallback
// ----------------------------------------------------------------------------
(() => {
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function handleShare() {
    const shareCopy = TRANSLATIONS[currentLang].share;
    const shareData = {
      title: shareCopy.title,
      text: shareCopy.text,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast(shareCopy.copiedToast);
        return;
      } catch {
        // fall through
      }
    }

    showToast(shareCopy.fallbackToast);
  }

  document.getElementById('share-btn')?.addEventListener('click', handleShare);
  document.getElementById('share-btn-bottom')?.addEventListener('click', handleShare);
})();

// ----------------------------------------------------------------------------
// 9. Scroll-Driven Animations Fallbacks (Strictly Feature-Detected)
// ----------------------------------------------------------------------------
(() => {
  const prefersNoReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  // Scroll Progress Bar Fallback
  if (!CSS.supports('animation-timeline', 'scroll()') && prefersNoReducedMotion) {
    const progress = document.getElementById('scroll-progress');
    if (progress) {
      const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progress.style.transform = `scaleX(${pct})`;
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }
  }

  // Scroll Reveal Fallback
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)') && prefersNoReducedMotion) {
    const targets = document.querySelectorAll('.reveal');
    if (targets.length && 'IntersectionObserver' in window) {
      targets.forEach((el) => el.classList.add('js-reveal-ready'));
      const io = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08 }
      );
      targets.forEach((el) => io.observe(el));
    }
  }
})();

// Apply resolved language after all interactive listeners are registered
applyLanguage(currentLang, { isInitial: true });
