/**
 * NISHANT CHANDER — FITNESS COACH (Bangalore • Open to Online Coaching)
 * Powers: Food & Meal Calorie Calculator, BMI Calculator, Daily Calorie & Protein Tool,
 * Goal Selector Strip, Duration Switcher, UX Toasts & WhatsApp/Email Coaching Dispatch.
 */
(function initApp() {
  'use strict';

  /* ========================================================================
     REAL COACH CONTACT CONFIG — NISHANT CHANDER (BANGALORE)
  ======================================================================== */
  const SITE_CONFIG = {
    coachName: 'Nishant Chander',
    coachBioTag: 'Fitness Coach',
    location: 'Bangalore, India',
    whatsappNumber: '917892897133',
    email: 'nishantchander81@gmail.com',
    instagramUrl: 'https://www.instagram.com/nishantchander.fit?lqvp=dnVqdTR2eGIyYzRl',
    formspreeEndpoint: '' // Optional: paste your Formspree endpoint URL if desired
  };

  /* 1. Initialize Lucide Icons */
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  /* 2. UX Toast Helper */
  const toastEl = document.getElementById('uxToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add('is-shown'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-shown');
      setTimeout(() => {
        toastEl.hidden = true;
      }, 260);
    }, 2800);
  }

  const attachedPill = document.getElementById('attachedMetricPill');
  const attachedText = document.getElementById('attachedMetricText');
  function setAttachedMetric(label) {
    if (!attachedPill || !attachedText) return;
    attachedText.textContent = label;
    attachedPill.hidden = false;
  }

  /* Shared UI bridge for modular scripts (e.g. food-scanner.js) */
  window.NishantUI = { showToast, setAttachedMetric };

  /* 2B. Dark Mode / Light Mode Toggle with localStorage Persistence */
  const themeToggleBtns = [
    document.getElementById('themeToggleBtn'),
    document.getElementById('mobileThemeToggleBtn')
  ].filter(Boolean);
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, notify) {
    const mode = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mode);
    try {
      localStorage.setItem('nc_theme', mode);
    } catch (_) {}
    if (themeMeta) themeMeta.setAttribute('content', mode === 'light' ? '#F8FAFC' : '#000000');
    themeToggleBtns.forEach((btn) => {
      btn.setAttribute('aria-label', mode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode');
      btn.setAttribute('aria-pressed', String(mode === 'light'));
    });
    if (notify) showToast(mode === 'light' ? 'Light Mode enabled' : 'Dark Mode enabled');
  }

  const savedTheme = (function () {
    try {
      return localStorage.getItem('nc_theme');
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === 'light' ? 'light' : 'dark', false);

  themeToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(curr === 'light' ? 'dark' : 'light', true);
    });
  });

  /* 3. Dynamic Year & Real Direct Contact Links */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const defaultWaMsg = encodeURIComponent(
    `Hi ${SITE_CONFIG.coachName}! I visited your website and want to know more about your Online Fitness Coaching and Custom Workout & Diet plans.`
  );
  const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${defaultWaMsg}`;

  ['whatsappDirectLink', 'floatingWhatsappBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waHref;
  });

  const emailDirect = document.getElementById('emailDirectLink');
  const emailDisplay = document.getElementById('emailDisplayText');
  const igDirect = document.getElementById('instagramDirectLink');

  if (emailDirect) {
    emailDirect.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Online Fitness Coaching Inquiry — Nishant Chander')}`;
  }
  if (emailDisplay) emailDisplay.textContent = SITE_CONFIG.email;
  if (igDirect) igDirect.href = SITE_CONFIG.instagramUrl;

  /* 4. Scroll Progress Bar, Header Chrome & Nav Scroll-Spy */
  const scrollBar = document.getElementById('scrollProgressBar');
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navSections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function updateScrollChrome() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) scrollBar.style.width = `${h > 0 ? Math.min((y / h) * 100, 100).toFixed(2) : 0}%`;
    if (header) header.classList.toggle('is-scrolled', y > 24);

    let activeId = '';
    const probe = y + window.innerHeight * 0.35;
    for (let i = 0; i < navSections.length; i++) {
      if (probe >= navSections[i].offsetTop) activeId = `#${navSections[i].id}`;
    }
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
  }

  window.addEventListener('scroll', updateScrollChrome, { passive: true });
  updateScrollChrome();

  /* 5. Mobile Drawer with Body Scroll Lock */
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    if (!mobileBtn || !mobileDrawer) return;
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDrawerOpen(mobileBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawerOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > 768 && mobileDrawer.classList.contains('is-open')) {
          setDrawerOpen(false);
        }
      },
      { passive: true }
    );
  }

  /* 6. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 7. Quick Goal Spotlight Cards -> Select Goal & Scroll Smoothly to Contact */
  const goalHidden = document.getElementById('clientGoal');
  const goalChips = document.querySelectorAll('.goal-chip');

  function setSelectedGoal(goalValue) {
    goalChips.forEach((c) => c.classList.toggle('is-selected', c.dataset.goal === goalValue));
    if (goalHidden) goalHidden.value = goalValue;
  }

  document.querySelectorAll('[data-pick-goal]').forEach((card) => {
    card.addEventListener('click', () => {
      const g = card.dataset.pickGoal;
      setSelectedGoal(g);
      setAttachedMetric(`GOAL SELECTED: ${g.toUpperCase()}`);
      showToast(`Goal set: ${g}`);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* 8. Coaching Duration Switcher (4 / 12 / 24 Weeks) */
  const DURATION_COPY = {
    '4': {
      coaching: '4 Weekly Check-ins • Quick Kickstart & Habit Reset',
      prep: '4-Week Mini-Cut / Photoshoot Peak Prep',
      blueprint: '4-Week Custom Plan • 1 Free Plan Update Included'
    },
    '12': {
      coaching: '12 Weekly Check-ins • Direct WhatsApp Support',
      prep: '12-Week Contest Prep • Posing & Peak Week',
      blueprint: '12-Week Custom Plan • 2 Free Plan Updates Included'
    },
    '24': {
      coaching: '24 Weekly Check-ins • Full Body Transformation',
      prep: '24-Week Muscle Build + Stage Conditioning',
      blueprint: '24-Week Custom Plan • 4 Free Plan Updates Included'
    }
  };

  let activeDuration = '12';
  const durBtns = document.querySelectorAll('.dur-btn');
  durBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDuration = btn.dataset.duration || '12';
      durBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      const copy = DURATION_COPY[activeDuration];
      if (!copy) return;
      document.querySelectorAll('[data-plan-duration]').forEach((el) => {
        const k = el.dataset.planDuration;
        if (copy[k]) el.textContent = copy[k];
      });
    });
  });

  /* ========================================================================
     9. FREE FITNESS TOOLS TAB SWITCHER
  ======================================================================== */
  const toolTabs = document.querySelectorAll('.tool-tab');
  const toolPanels = document.querySelectorAll('.tool-panel');

  function activateToolTab(toolName) {
    toolTabs.forEach((t) => {
      const active = t.dataset.tool === toolName;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    toolPanels.forEach((panel) => {
      const match = panel.id === `panel-${toolName}`;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });
  }

  toolTabs.forEach((tab) => tab.addEventListener('click', () => activateToolTab(tab.dataset.tool)));
  document.querySelectorAll('[data-jump-tool]').forEach((card) => {
    card.addEventListener('click', () => activateToolTab(card.dataset.jumpTool));
  });

  /* Food & Meal Calorie Calculator is initialized in ./js/food-scanner.js */
  const messageTextarea = document.getElementById('clientMessage');

  /* ========================================================================
     11. BMI CALCULATOR
  ======================================================================== */
  let bmiUnit = 'metric';
  let latestBmi = null;

  const bmiUnitToggle = document.getElementById('bmiUnitToggle');
  const bmiMetricFields = document.getElementById('bmiMetricFields');
  const bmiImperialFields = document.getElementById('bmiImperialFields');
  const bmiHeightRange = document.getElementById('bmiHeightRange');
  const bmiHeightCm = document.getElementById('bmiHeightCm');
  const bmiHeightCmTag = document.getElementById('bmiHeightCmTag');
  const bmiWeightRange = document.getElementById('bmiWeightRange');
  const bmiWeightKg = document.getElementById('bmiWeightKg');
  const bmiWeightKgTag = document.getElementById('bmiWeightKgTag');
  const bmiFeet = document.getElementById('bmiFeet');
  const bmiInches = document.getElementById('bmiInches');
  const bmiLbs = document.getElementById('bmiLbs');

  const bmiValueEl = document.getElementById('bmiValue');
  const bmiCategoryBadge = document.getElementById('bmiCategoryBadge');
  const bmiMarker = document.getElementById('bmiMarker');
  const bmiHealthyRange = document.getElementById('bmiHealthyRange');
  const bmiDeltaText = document.getElementById('bmiDeltaText');
  const bmiAdviceText = document.getElementById('bmiAdviceText');
  const useBmiBtn = document.getElementById('useBmiBtn');

  function syncMetricToImperial(hCm, wKg) {
    const totalInches = Math.round(hCm / 2.54);
    const ft = Math.floor(totalInches / 12);
    const inc = totalInches % 12;
    const lbs = Math.round(wKg * 2.20462);
    if (bmiFeet) bmiFeet.value = String(Math.min(Math.max(ft, 3), 7));
    if (bmiInches) bmiInches.value = String(Math.min(Math.max(inc, 0), 11));
    if (bmiLbs) bmiLbs.value = String(Math.min(Math.max(lbs, 65), 500));
  }

  function syncImperialToMetric(ft, inc, lbs) {
    const hCm = Math.round((ft * 12 + inc) * 2.54);
    const wKg = Math.round(lbs * 0.45359237);
    if (bmiHeightCm) bmiHeightCm.value = String(Math.min(Math.max(hCm, 100), 240));
    if (bmiHeightRange) bmiHeightRange.value = String(Math.min(Math.max(hCm, 130), 220));
    if (bmiWeightKg) bmiWeightKg.value = String(Math.min(Math.max(wKg, 30), 250));
    if (bmiWeightRange) bmiWeightRange.value = String(Math.min(Math.max(wKg, 35), 160));
  }

  function computeBmi() {
    let hM = 1.76;
    let wKg = 74;

    if (bmiUnit === 'metric') {
      const hCm = Math.min(Math.max(parseFloat(bmiHeightCm?.value) || 176, 100), 240);
      wKg = Math.min(Math.max(parseFloat(bmiWeightKg?.value) || 74, 30), 250);
      hM = hCm / 100;
      if (bmiHeightCmTag) bmiHeightCmTag.textContent = `${Math.round(hCm)} cm`;
      if (bmiWeightKgTag) bmiWeightKgTag.textContent = `${Math.round(wKg)} kg`;
    } else {
      const ft = Math.min(Math.max(parseFloat(bmiFeet?.value) || 5, 3), 7);
      const inc = Math.min(Math.max(parseFloat(bmiInches?.value) || 9, 0), 11);
      const lbs = Math.min(Math.max(parseFloat(bmiLbs?.value) || 163, 65), 500);
      hM = (ft * 12 + inc) * 0.0254;
      wKg = lbs * 0.45359237;
    }

    const bmi = wKg / (hM * hM);
    const bmiFixed = bmi.toFixed(1);

    let category = 'Healthy Weight';
    let badgeClass = 'is-normal';
    let advice =
      "You're in a healthy weight zone! Focus on strength training and enough daily protein to look leaner and more athletic.";

    if (bmi < 18.5) {
      category = 'Underweight';
      badgeClass = 'is-under';
      advice =
        'Your BMI is on the lower side. A structured muscle-building plan with balanced calories and strength workouts will help you gain clean weight.';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      badgeClass = 'is-over';
      advice =
        'A little above the healthy range (or you carry solid muscle). A steady fat-loss diet with high protein and 4x/week training will help you lean out cleanly.';
    } else if (bmi >= 30) {
      category = 'High BMI';
      badgeClass = 'is-obese';
      advice =
        'A guided fat-loss plan with everyday foods, daily steps, and joint-friendly workouts will help you drop weight safely and keep it off.';
    }

    const minKg = 18.5 * hM * hM;
    const maxKg = 24.9 * hM * hM;
    const rangeText =
      bmiUnit === 'metric'
        ? `${minKg.toFixed(1)} – ${maxKg.toFixed(1)} kg`
        : `${(minKg * 2.20462).toFixed(0)} – ${(maxKg * 2.20462).toFixed(0)} lbs`;

    let deltaLabel = 'In Healthy Range';
    if (wKg > maxKg) {
      const diff = wKg - maxKg;
      deltaLabel = bmiUnit === 'metric' ? `-${diff.toFixed(1)} kg to healthy max` : `-${(diff * 2.20462).toFixed(0)} lbs to healthy max`;
    } else if (wKg < minKg) {
      const diff = minKg - wKg;
      deltaLabel = bmiUnit === 'metric' ? `+${diff.toFixed(1)} kg to healthy min` : `+${(diff * 2.20462).toFixed(0)} lbs to healthy min`;
    }

    const pct = ((Math.min(Math.max(bmi, 15), 40) - 15) / 25) * 100;

    if (bmiValueEl) bmiValueEl.textContent = bmiFixed;
    if (bmiCategoryBadge) {
      bmiCategoryBadge.textContent = category;
      bmiCategoryBadge.className = `bmi-badge ${badgeClass}`;
    }
    if (bmiMarker) bmiMarker.style.left = `${pct.toFixed(1)}%`;
    if (bmiHealthyRange) bmiHealthyRange.textContent = rangeText;
    if (bmiDeltaText) bmiDeltaText.textContent = deltaLabel;
    if (bmiAdviceText) bmiAdviceText.textContent = advice;

    latestBmi = { bmi: bmiFixed, category, hCm: Math.round(hM * 100), wKg: Math.round(wKg), rangeText, deltaLabel };
  }

  if (bmiUnitToggle) {
    bmiUnitToggle.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextUnit = btn.dataset.unit || 'metric';
        if (nextUnit === bmiUnit) return;
        // Two-way convert current user numbers so BMI stays identical across unit switch
        if (nextUnit === 'imperial') {
          syncMetricToImperial(parseFloat(bmiHeightCm?.value) || 176, parseFloat(bmiWeightKg?.value) || 74);
        } else {
          syncImperialToMetric(parseFloat(bmiFeet?.value) || 5, parseFloat(bmiInches?.value) || 9, parseFloat(bmiLbs?.value) || 163);
        }
        bmiUnitToggle.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        bmiUnit = nextUnit;
        if (bmiMetricFields) bmiMetricFields.hidden = bmiUnit !== 'metric';
        if (bmiImperialFields) bmiImperialFields.hidden = bmiUnit !== 'imperial';
        computeBmi();
      });
    });
  }

  if (bmiHeightRange && bmiHeightCm) {
    bmiHeightRange.addEventListener('input', () => {
      bmiHeightCm.value = bmiHeightRange.value;
      computeBmi();
    });
    bmiHeightCm.addEventListener('input', () => {
      bmiHeightRange.value = Math.min(Math.max(parseFloat(bmiHeightCm.value) || 176, 130), 220);
      computeBmi();
    });
  }
  if (bmiWeightRange && bmiWeightKg) {
    bmiWeightRange.addEventListener('input', () => {
      bmiWeightKg.value = bmiWeightRange.value;
      computeBmi();
    });
    bmiWeightKg.addEventListener('input', () => {
      bmiWeightRange.value = Math.min(Math.max(parseFloat(bmiWeightKg.value) || 74, 35), 160);
      computeBmi();
    });
  }
  [bmiFeet, bmiInches, bmiLbs].forEach((el) => el && el.addEventListener('input', computeBmi));
  computeBmi();

  if (useBmiBtn) {
    useBmiBtn.addEventListener('click', () => {
      if (!latestBmi) return;
      if (messageTextarea) {
        messageTextarea.value =
          `My BMI Results:\n• BMI: ${latestBmi.bmi} (${latestBmi.category})\n• Height / Weight: ${latestBmi.hCm} cm / ${latestBmi.wKg} kg\n• Healthy Range: ${latestBmi.rangeText}\nI want a custom workout & diet plan from Nishant!`;
      }
      setAttachedMetric(`BMI ${latestBmi.bmi} (${latestBmi.category.toUpperCase()}) ATTACHED`);
      showToast('BMI results added to your inquiry');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ========================================================================
     12. DAILY CALORIES & PROTEIN CALCULATOR
  ======================================================================== */
  const macroState = { gender: 'male', goal: 'cut' };
  const ageEl = document.getElementById('calcAge');
  const heightEl = document.getElementById('calcHeight');
  const weightEl = document.getElementById('calcWeight');
  const activityEl = document.getElementById('calcActivity');

  const resCalories = document.getElementById('resCalories');
  const resProtein = document.getElementById('resProtein');
  const resCarbs = document.getElementById('resCarbs');
  const resFats = document.getElementById('resFats');
  const resWater = document.getElementById('resWater');
  const resSteps = document.getElementById('resSteps');
  const barProtein = document.getElementById('barProtein');
  const barCarbs = document.getElementById('barCarbs');
  const barFats = document.getElementById('barFats');
  const donutProtein = document.getElementById('donutProtein');
  const donutCarbs = document.getElementById('donutCarbs');
  const donutFats = document.getElementById('donutFats');

  const CIRC = 2 * Math.PI * 72;
  let latestMacros = null;

  function computeMacros() {
    const age = Math.min(Math.max(parseFloat(ageEl?.value) || 25, 14), 80);
    const height = Math.min(Math.max(parseFloat(heightEl?.value) || 176, 120), 230);
    const weight = Math.min(Math.max(parseFloat(weightEl?.value) || 75, 35), 200);
    const activity = parseFloat(activityEl?.value) || 1.55;

    const bmr =
      macroState.gender === 'male'
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    const tdee = bmr * activity;

    let targetCal = tdee;
    let pFactor = 2.0;
    let fRatio = 0.25;
    let steps = '9,000+';

    if (macroState.goal === 'cut') {
      targetCal = Math.max(tdee - 450, macroState.gender === 'male' ? 1500 : 1250);
      pFactor = 2.2;
      fRatio = 0.24;
      steps = '10,000+';
    } else if (macroState.goal === 'recomp') {
      targetCal = tdee - 100;
      pFactor = 2.1;
    } else {
      targetCal = tdee + 280;
      pFactor = 1.9;
      steps = '8,000+';
    }

    const calories = Math.round(targetCal / 10) * 10;
    const proteinG = Math.round(weight * pFactor);
    const fatsG = Math.round((calories * fRatio) / 9);
    const carbsG = Math.round(Math.max(calories - proteinG * 4 - fatsG * 9, 200) / 4);
    const waterL = Math.max(2.5, Math.min(5.5, +(weight * 0.045).toFixed(1)));

    const totalCal = proteinG * 4 + carbsG * 4 + fatsG * 9;
    const pPct = (proteinG * 4) / totalCal;
    const cPct = (carbsG * 4) / totalCal;
    const fPct = (fatsG * 9) / totalCal;

    latestMacros = { calories, proteinG, carbsG, fatsG, weight, height, age, goal: macroState.goal };

    if (resCalories) resCalories.textContent = calories.toLocaleString('en-IN');
    if (resProtein) resProtein.textContent = `${proteinG}g`;
    if (resCarbs) resCarbs.textContent = `${carbsG}g`;
    if (resFats) resFats.textContent = `${fatsG}g`;
    if (resWater) resWater.textContent = `${waterL} L`;
    if (resSteps) resSteps.textContent = steps;

    if (barProtein) barProtein.style.width = `${Math.round(pPct * 100)}%`;
    if (barCarbs) barCarbs.style.width = `${Math.round(cPct * 100)}%`;
    if (barFats) barFats.style.width = `${Math.round(fPct * 100)}%`;

    const pL = pPct * CIRC;
    const cL = cPct * CIRC;
    const fL = fPct * CIRC;
    if (donutProtein) {
      donutProtein.style.strokeDasharray = `${pL} ${CIRC}`;
      donutProtein.style.strokeDashoffset = '0';
    }
    if (donutCarbs) {
      donutCarbs.style.strokeDasharray = `${cL} ${CIRC}`;
      donutCarbs.style.strokeDashoffset = `${-pL}`;
    }
    if (donutFats) {
      donutFats.style.strokeDasharray = `${fL} ${CIRC}`;
      donutFats.style.strokeDashoffset = `${-(pL + cL)}`;
    }
  }

  function bindSegment(id, key) {
    const g = document.getElementById(id);
    if (!g) return;
    g.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        g.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        macroState[key] = btn.dataset.value;
        computeMacros();
      });
    });
  }

  bindSegment('calcGenderGroup', 'gender');
  bindSegment('calcGoalGroup', 'goal');
  [ageEl, heightEl, weightEl, activityEl].forEach((el) => el && el.addEventListener('input', computeMacros));
  computeMacros();

  document.getElementById('useMacrosBtn')?.addEventListener('click', () => {
    if (!latestMacros) return;
    const goalMap = { cut: 'Fat Loss & Shred', recomp: 'Body Recomposition', bulk: 'Lean Muscle Gain' };
    const label = goalMap[latestMacros.goal] || 'Fat Loss & Shred';
    setSelectedGoal(label);
    if (messageTextarea) {
      messageTextarea.value =
        `My Daily Nutrition Targets (${latestMacros.age} yrs, ${latestMacros.height}cm, ${latestMacros.weight}kg):\n` +
        `• Calories: ${latestMacros.calories} kcal/day\n` +
        `• Protein: ${latestMacros.proteinG}g | Carbs: ${latestMacros.carbsG}g | Fats: ${latestMacros.fatsG}g\n` +
        `I want a custom diet & workout plan built around these targets!`;
    }
    setAttachedMetric(`${latestMacros.calories} KCAL TARGETS ATTACHED`);
    showToast('Calorie & protein targets added to inquiry');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  /* ========================================================================
     13. PLAN SELECTION, FAQ & CONTACT APPLICATION
  ======================================================================== */
  const programSelect = document.getElementById('clientProgram');
  document.querySelectorAll('.select-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan;
      if (programSelect && plan) programSelect.value = plan;
      if (messageTextarea && !messageTextarea.value.includes('Preferred duration:')) {
        messageTextarea.value = `Preferred duration: ${activeDuration} Weeks.\n` + messageTextarea.value;
      }
      setAttachedMetric(`${(plan || 'PROGRAM').toUpperCase()} (${activeDuration} WKS) SELECTED`);
      showToast(`Selected: ${plan} (${activeDuration} Weeks)`);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      faqItems.forEach((o) => {
        o.classList.remove('is-open');
        o.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
      });
      if (open) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  goalChips.forEach((chip) => {
    chip.addEventListener('click', () => setSelectedGoal(chip.dataset.goal || ''));
  });

  const coachingForm = document.getElementById('coachingForm');
  const errorBanner = document.getElementById('formErrorBanner');
  const successPanel = document.getElementById('formSuccessPanel');
  const successSummaryText = document.getElementById('successSummaryText');
  const sendViaWhatsAppBtn = document.getElementById('sendViaWhatsAppBtn');
  const sendViaEmailBtn = document.getElementById('sendViaEmailBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (coachingForm) {
    coachingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('clientName')?.value || '').trim();
      const phone = (document.getElementById('clientPhone')?.value || '').trim();
      const email = (document.getElementById('clientEmail')?.value || '').trim();
      const program = programSelect?.value || '1-on-1 Online Fitness Coaching';
      const goal = goalHidden?.value || 'Fat Loss & Shred';
      const message = (messageTextarea?.value || '').trim();

      if (!name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errorBanner) {
          errorBanner.textContent = 'Please enter your name, WhatsApp/phone number, and a valid email address.';
          errorBanner.hidden = false;
        }
        return;
      }
      if (errorBanner) errorBanner.hidden = true;

      const brief =
        `Hi ${SITE_CONFIG.coachName} (${SITE_CONFIG.coachBioTag}),\n\n` +
        `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProgram: ${program}\nGoal: ${goal}` +
        (message ? `\n\nDetails:\n${message}` : '');

      if (SITE_CONFIG.formspreeEndpoint) {
        try {
          await fetch(SITE_CONFIG.formspreeEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, phone, email, program, goal, message })
          });
        } catch (_) {}
      }

      if (sendViaWhatsAppBtn) {
        sendViaWhatsAppBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(brief)}`;
      }
      if (sendViaEmailBtn) {
        sendViaEmailBtn.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Coaching Inquiry: ${program} — ${name}`)}&body=${encodeURIComponent(brief)}`;
      }
      if (successSummaryText) {
        successSummaryText.textContent = `Thanks, ${name}! Your ${program} inquiry is ready — tap below to message ${SITE_CONFIG.coachName} directly on WhatsApp or Email.`;
      }

      coachingForm.hidden = true;
      if (successPanel) successPanel.hidden = false;
      showToast('Ready — tap WhatsApp or Email to send!');
    });
  }

  if (resetFormBtn && coachingForm && successPanel) {
    resetFormBtn.addEventListener('click', () => {
      successPanel.hidden = true;
      coachingForm.hidden = false;
    });
  }
})();
