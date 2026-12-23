// ============================================================================
// ASHTRUTH — Mobile-Native Smoking Awareness Interactive Logic
// Zero dependencies, progressive enhancement fallbacks per Modern Web Guidance
// ============================================================================

const CHEMICALS = {
  arsenic: {
    name: 'Arsenic',
    also: 'Also found in: Rat poison & wood preservatives',
    effect:
      'Absorbed by tobacco plants from soil pesticides. Damages blood vessels, heart tissue, and interferes with your cells’ ability to repair DNA.'
  },
  formaldehyde: {
    name: 'Formaldehyde',
    also: 'Also found in: Embalming fluid & industrial resin',
    effect:
      'A proven Group 1 human carcinogen that irritates airways, kills protective cilia, and is linked to leukemia and throat cancers.'
  },
  polonium: {
    name: 'Polonium-210',
    also: 'Also found in: Radioactive nuclear decay products',
    effect:
      'A radioactive alpha-emitter absorbed from phosphate fertilizers. Deposits directly into lung tissue—giving a pack-a-day smoker radiation exposure comparable to ~300 chest X-rays per year.'
  },
  co: {
    name: 'Carbon Monoxide',
    also: 'Also found in: Car exhaust fumes',
    effect:
      'Binds to red blood cells 200× more strongly than oxygen—starving your heart, brain, and muscles of oxygen and forcing your heart to work overtime.'
  },
  cyanide: {
    name: 'Hydrogen Cyanide',
    also: 'Also found in: Chemical weapons & industrial fumigants',
    effect:
      'One of the most toxic agents in cigarette smoke. Rapidly paralyzes the lung’s self-cleaning cilia so other poisons stay trapped inside your airways.'
  },
  benzene: {
    name: 'Benzene',
    also: 'Also found in: Crude oil & gasoline',
    effect:
      'A well-documented carcinogen that damages bone marrow and significantly raises the risk of acute myeloid leukemia.'
  },
  ammonia: {
    name: 'Ammonia',
    also: 'Also found in: Household toilet & floor cleaners',
    effect:
      'Added by tobacco manufacturers to alter smoke pH—creating "freebase" nicotine that crosses into your bloodstream and brain even faster, intensifying addiction.'
  }
};

const RECOVERY_STAGES = [
  {
    badge: 'After 20 Minutes',
    title: 'Heart rate & blood pressure drop',
    body: 'Your elevated pulse begins returning toward normal, and blood flow to your hands and feet starts improving almost immediately.',
    pct: 16
  },
  {
    badge: 'After 12 Hours',
    title: 'Carbon monoxide levels normalize',
    body: 'Poisonous carbon monoxide clears from your bloodstream, letting your red blood cells carry full oxygen to your brain and muscles again.',
    pct: 32
  },
  {
    badge: 'After 48 Hours',
    title: 'Taste & smell sharpen',
    body: 'Damaged nerve endings begin regrowing and nicotine has largely left your body. Food tastes richer and scents become clearer.',
    pct: 48
  },
  {
    badge: 'After 2–12 Weeks',
    title: 'Circulation & lung power rebound',
    body: 'Walking, stairs, and exercise get noticeably easier as circulation improves and lung function climbs by up to 30%.',
    pct: 66
  },
  {
    badge: 'After 1 Year',
    title: 'Heart disease risk cut in half',
    body: 'Your excess risk of coronary heart disease drops to roughly half that of someone who still smokes—and you’ve likely saved thousands.',
    pct: 84
  },
  {
    badge: 'After 10 Years',
    title: 'Lung cancer death risk halved',
    body: 'Your risk of dying from lung cancer falls to about half that of a current smoker, and risks of throat, mouth, and pancreatic cancers drop sharply.',
    pct: 100
  }
];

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
  const numFmt = new Intl.NumberFormat();

  let elapsedMs = 0;
  let lastTick = performance.now();
  let intervalId = null;

  function render() {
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

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const data = CHEMICALS[chip.dataset.chem];
      if (!data) return;

      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });

      nameEl.textContent = data.name;
      alsoEl.textContent = data.also;
      effectEl.textContent = data.effect;
    });
  });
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
    EUR: { symbol: '€', prefix: true, min: 3, max: 20, step: 0.5, def: 8, usdFactor: 1.08 },
    USD: { symbol: '$', prefix: true, min: 4, max: 25, step: 0.5, def: 10, usdFactor: 1 },
    GBP: { symbol: '£', prefix: true, min: 6, max: 25, step: 0.5, def: 15, usdFactor: 1.27 },
    CZK: { symbol: 'Kč', prefix: false, min: 100, max: 260, step: 5, def: 150, usdFactor: 0.043 }
  };

  let currency = 'EUR';
  let years = 1;
  const intFmt = new Intl.NumberFormat();

  function formatMoney(amount, cfg) {
    const rounded = Math.round(amount);
    const formatted = intFmt.format(rounded);
    return cfg.prefix ? `${cfg.symbol}${formatted}` : `${formatted} ${cfg.symbol}`;
  }

  function formatPrice(val, cfg) {
    const num = Number(val);
    const str = Number.isInteger(num) ? String(num) : num.toFixed(1);
    return cfg.prefix ? `${cfg.symbol}${str}` : `${str} ${cfg.symbol}`;
  }

  function getComparisonNote(usdEquivalent) {
    if (usdEquivalent < 500) return 'Enough for a flagship pair of noise-canceling headphones';
    if (usdEquivalent < 1200) return 'Enough for a brand-new smartphone or weekend getaway';
    if (usdEquivalent < 2500) return 'Equivalent to a week-long international vacation';
    if (usdEquivalent < 6000) return 'Enough for a reliable e-bike or high-end laptop setup';
    if (usdEquivalent < 15000) return 'Equivalent to a solid used car—literally gone up in smoke';
    return 'Enough for a home down payment or a brand-new car';
  }

  function formatLifeLost(totalMinutes) {
    const days = totalMinutes / 1440;
    if (days >= 365) {
      return `${(days / 365).toFixed(1)} years`;
    }
    if (days >= 2) {
      return `${days.toFixed(1)} days`;
    }
    return `${Math.round(totalMinutes / 60)} hours`;
  }

  function formatWater(liters) {
    if (liters >= 1_000_000) {
      return `${(liters / 1_000_000).toFixed(2)}M L`;
    }
    return `${intFmt.format(liters)} L`;
  }

  function update() {
    const cigsPerDay = Number(cigsRange.value);
    const packPrice = Number(priceRange.value);
    const cfg = CURRENCY_CONFIG[currency];

    cigsOut.textContent = String(cigsPerDay);
    priceOut.textContent = formatPrice(packPrice, cfg);

    const totalCigs = Math.round(cigsPerDay * 365 * years);
    const totalCost = (totalCigs / 20) * packPrice;
    const totalMinutesLost = totalCigs * 20; // UCL 2024: ~20 min/cig
    const waterLiters = totalCigs * 1000;

    resMoney.textContent = formatMoney(totalCost, cfg);
    resMoneyNote.textContent = getComparisonNote(totalCost * cfg.usdFactor);
    resLife.textContent = formatLifeLost(totalMinutesLost);
    resCigs.textContent = intFmt.format(totalCigs);
    resWater.textContent = `Keep every filter in your pocket ashtray—if littered, that's ${formatWater(waterLiters)} of water at risk.`;

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.preset) === cigsPerDay);
    });
  }

  cigsRange.addEventListener('input', update);
  priceRange.addEventListener('input', update);

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      cigsRange.value = btn.dataset.preset;
      update();
    });
  });

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.dataset.currency;
      const cfg = CURRENCY_CONFIG[currency];
      priceRange.min = String(cfg.min);
      priceRange.max = String(cfg.max);
      priceRange.step = String(cfg.step);
      priceRange.value = String(cfg.def);

      currBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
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

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const stage = RECOVERY_STAGES[Number(pill.dataset.stage)];
      if (!stage) return;

      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      timeEl.textContent = stage.badge;
      titleEl.textContent = stage.title;
      bodyEl.textContent = stage.body;
      fillEl.style.width = `${stage.pct}%`;
    });
  });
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
    const shareData = {
      title: 'Before You Light the Next One — The Real Cost of Smoking',
      text: '20 minutes of life per cigarette. 7,000+ chemicals. Check out these verified numbers & cost calculator:',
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
        showToast('Link copied to clipboard');
        return;
      } catch {
        // fall through
      }
    }

    showToast('Copy the URL from your browser bar to share');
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
