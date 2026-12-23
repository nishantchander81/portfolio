/**
 * NISHANT CHANDER — FITNESS COACH (Bangalore & Online Worldwide)
 * Powers: Food Photo Calorie Checker, BMI Calculator, Daily Calorie & Protein Tool,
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
    mobileBtn.addEventListener('click', () => setDrawerOpen(mobileBtn.getAttribute('aria-expanded') !== 'true'));
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawerOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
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

  /* ========================================================================
     10. FOOD PHOTO & MEAL CALORIE CHECKER
  ======================================================================== */
  const FOOD_DB = [
    { name: 'Grilled Chicken & Rice Bowl', keywords: ['chicken', 'rice', 'bowl', 'grilled'], serving: '1 bowl (~350g)', kcal: 510, p: 46, c: 54, f: 11, fib: 4, profile: 'light', verdict: 'High protein and clean carbs — great for building lean muscle and losing fat.' },
    { name: 'Paneer Bhurji & 2 Roti', keywords: ['paneer', 'bhurji', 'roti', 'chapati', 'veg'], serving: '150g paneer + 2 rotis', kcal: 540, p: 30, c: 46, f: 24, fib: 7, profile: 'warm', verdict: 'Tasty vegetarian protein meal; use low-fat paneer if you are focused on fat loss.' },
    { name: 'Masala Dosa with Sambar', keywords: ['dosa', 'masala', 'sambar', 'south', 'chutney'], serving: '1 medium dosa + sambar', kcal: 385, p: 10, c: 62, f: 11, fib: 6, profile: 'golden', verdict: 'Great South Indian energy meal — add boiled eggs or a protein shake to boost protein.' },
    { name: 'Idli Sambar (3 Pieces)', keywords: ['idli', 'sambar', 'south', 'breakfast'], serving: '3 steamed idlis + sambar', kcal: 290, p: 10, c: 54, f: 3, fib: 5, profile: 'light', verdict: 'Light, easy-to-digest carbs — ideal before a morning workout.' },
    { name: 'Boiled Eggs (3 Whole)', keywords: ['egg', 'eggs', 'boiled', 'anda'], serving: '3 large boiled eggs', kcal: 234, p: 19, c: 2, f: 16, fib: 0, profile: 'light', verdict: 'Simple, filling high-quality protein. Add 2–3 egg whites for extra lean protein.' },
    { name: 'Egg White Omelette (6 Whites)', keywords: ['omelette', 'egg white', 'whites'], serving: '6 egg whites + veggies', kcal: 145, p: 24, c: 4, f: 3, fib: 1, profile: 'light', verdict: 'Super low-calorie, high-protein favorite for fast fat loss.' },
    { name: 'Chicken Biryani (1 Plate)', keywords: ['biryani', 'chicken biryani', 'dum'], serving: '1 plate (~350g)', kcal: 640, p: 32, c: 68, f: 24, fib: 4, profile: 'golden', verdict: 'Delicious weekend meal — pair with cucumber raita and keep the rest of your day lighter.' },
    { name: 'Oats & Whey Protein Bowl', keywords: ['oats', 'whey', 'protein', 'porridge', 'breakfast'], serving: '50g oats + 1 scoop whey + banana', kcal: 410, p: 34, c: 52, f: 7, fib: 8, profile: 'golden', verdict: 'One of the best fitness breakfasts — keeps you full and energized for hours.' },
    { name: 'Ragi Mudde & Sambar', keywords: ['ragi', 'mudde', 'karnataka', 'millet', 'sambar'], serving: '1 ragi ball + sambar', kcal: 340, p: 11, c: 64, f: 4, fib: 9, profile: 'dark', verdict: 'Classic Karnataka superfood — high fiber, rich in calcium, and steady energy.' },
    { name: 'Dal Chawal & Curd', keywords: ['dal', 'chawal', 'rice', 'curd', 'thali'], serving: '1 bowl dal + rice + curd', kcal: 470, p: 16, c: 76, f: 10, fib: 8, profile: 'warm', verdict: 'Comforting everyday meal — add paneer, soya, or chicken to hit your protein target.' },
    { name: 'Grilled Chicken Breast (200g)', keywords: ['chicken breast', 'breast', 'lean chicken'], serving: '200g cooked weight', kcal: 330, p: 62, c: 0, f: 7, fib: 0, profile: 'golden', verdict: 'Top lean protein choice for dropping fat while keeping muscle.' },
    { name: 'Paneer Tikka (200g)', keywords: ['paneer tikka', 'tikka', 'tandoori'], serving: '200g grilled paneer + peppers', kcal: 480, p: 34, c: 12, f: 32, fib: 3, profile: 'warm', verdict: 'High-protein veg option; keep oil/butter light when cutting weight.' },
    { name: 'Soya Chunks Curry (60g Dry)', keywords: ['soya', 'soy', 'chunks', 'curry'], serving: '60g dry soya chunks cooked', kcal: 265, p: 31, c: 22, f: 5, fib: 8, profile: 'warm', verdict: 'Budget-friendly vegetarian protein booster packed with 31g protein.' },
    { name: 'Whole Wheat Roti / Chapati (2 pcs)', keywords: ['roti', 'chapati', 'phulka', 'wheat'], serving: '2 medium rotis (~70g)', kcal: 210, p: 7, c: 42, f: 2, fib: 6, profile: 'golden', verdict: 'Clean everyday carbs — pair with a protein-rich sabzi or curry.' },
    { name: 'Steamed White Rice (1 Bowl)', keywords: ['white rice', 'rice', 'chawal', 'steamed'], serving: '200g cooked', kcal: 260, p: 5, c: 57, f: 1, fib: 1, profile: 'light', verdict: 'Simple, clean energy source — great before or after workouts.' },
    { name: 'Rajma Chawal (1 Bowl)', keywords: ['rajma', 'kidney beans', 'rice'], serving: '1 bowl rajma + rice', kcal: 430, p: 15, c: 74, f: 7, fib: 11, profile: 'warm', verdict: 'Filling and fiber-rich — keep extra ghee light if cutting calories.' },
    { name: 'Poha with Peanuts (1 Bowl)', keywords: ['poha', 'flattened rice'], serving: '200g cooked', kcal: 295, p: 7, c: 48, f: 9, fib: 4, profile: 'golden', verdict: 'Light morning breakfast — add sprouts, paneer, or eggs for protein.' },
    { name: 'Protein Salad Bowl (Chicken/Tofu)', keywords: ['salad', 'green', 'veggies', 'bowl'], serving: '1 large bowl (~320g)', kcal: 340, p: 32, c: 22, f: 12, fib: 9, profile: 'green', verdict: 'Filling, low-calorie lunch or dinner packed with protein and veggies.' },
    { name: 'Whey Protein Shake (1 Scoop)', keywords: ['whey', 'protein shake', 'shake', 'scoop'], serving: '1 scoop (33g) in water', kcal: 125, p: 24, c: 3, f: 2, fib: 0, profile: 'dark', verdict: 'Quick, convenient way to hit your daily protein goal after training.' },
    { name: 'Peanut Butter Banana Toast', keywords: ['peanut butter', 'toast', 'bread', 'banana'], serving: '2 wheat slices + 1 tbsp PB + banana', kcal: 390, p: 12, c: 58, f: 13, fib: 7, profile: 'golden', verdict: 'Tasty pre-workout energy or muscle-gain snack.' },
    { name: 'Fish Curry & Steamed Rice', keywords: ['fish', 'seafood', 'salmon', 'curry'], serving: '150g fish + rice', kcal: 460, p: 36, c: 48, f: 13, fib: 3, profile: 'warm', verdict: 'High in protein and healthy Omega-3 fats for heart health and recovery.' },
    { name: 'South Indian Veg Thali', keywords: ['thali', 'meals', 'south indian', 'lunch'], serving: '1 full plate', kcal: 680, p: 19, c: 112, f: 16, fib: 13, profile: 'green', verdict: 'Nutritious full meal — watch the rice portion and add curd or paneer.' },
    { name: 'Chole Bhature (1 Plate)', keywords: ['chole', 'bhature', 'puri'], serving: '2 bhaturas + chole', kcal: 760, p: 18, c: 96, f: 34, fib: 10, profile: 'golden', verdict: 'Enjoy as an occasional treat — keep your other meals lighter and high in protein.' },
    { name: 'Cheese Pizza (2 Slices)', keywords: ['pizza', 'cheese', 'slice'], serving: '2 medium slices', kcal: 560, p: 22, c: 66, f: 22, fib: 4, profile: 'warm', verdict: 'Fine once in a while when balanced with lean protein and steps.' },
    { name: 'Curd / Greek Yogurt & Fruit', keywords: ['yogurt', 'curd', 'dahi', 'berries'], serving: '200g curd + fruit', kcal: 210, p: 16, c: 22, f: 6, fib: 3, profile: 'light', verdict: 'Gut-friendly, cool high-protein snack or sweet craving fix.' }
  ];

  let activeFoodItem = { ...FOOD_DB[0] };
  let activePortionMult = 1;
  const mealPlate = [];

  const foodDropzone = document.getElementById('foodDropzone');
  const foodCameraInput = document.getElementById('foodImageInput');
  const foodUploadInput = document.getElementById('foodUploadInput');
  const openCameraBtn = document.getElementById('openCameraBtn');
  const openUploadBtn = document.getElementById('openUploadBtn');
  const dropzoneEmpty = document.getElementById('dropzoneEmpty');
  const dropzonePreview = document.getElementById('dropzonePreview');
  const foodPreviewImg = document.getElementById('foodPreviewImg');
  const scanLaser = document.getElementById('scanLaser');
  const previewScanStatus = document.getElementById('previewScanStatus');
  const clearFoodImgBtn = document.getElementById('clearFoodImgBtn');
  const detectedSuggestions = document.getElementById('detectedSuggestions');
  const suggestionChips = document.getElementById('suggestionChips');

  const foodSearchInput = document.getElementById('foodSearchInput');
  const analyzeTextFoodBtn = document.getElementById('analyzeTextFoodBtn');
  const foodAutocomplete = document.getElementById('foodAutocomplete');

  const foodMatchMode = document.getElementById('foodMatchMode');
  const foodResultName = document.getElementById('foodResultName');
  const foodServingNote = document.getElementById('foodServingNote');
  const foodResultCal = document.getElementById('foodResultCal');
  const foodResultProtein = document.getElementById('foodResultProtein');
  const foodResultCarbs = document.getElementById('foodResultCarbs');
  const foodResultFats = document.getElementById('foodResultFats');
  const foodResultFiber = document.getElementById('foodResultFiber');
  const foodCoachVerdict = document.getElementById('foodCoachVerdict');
  const portionPills = document.getElementById('portionPills');

  const addToPlateBtn = document.getElementById('addToPlateBtn');
  const sendFoodToCoachBtn = document.getElementById('sendFoodToCoachBtn');
  const plateCount = document.getElementById('plateCount');
  const plateList = document.getElementById('plateList');
  const plateTotals = document.getElementById('plateTotals');
  const plateTotalCal = document.getElementById('plateTotalCal');
  const plateTotalP = document.getElementById('plateTotalP');
  const plateTotalC = document.getElementById('plateTotalC');
  const plateTotalF = document.getElementById('plateTotalF');
  const clearPlateBtn = document.getElementById('clearPlateBtn');

  const geminiKeyInput = document.getElementById('geminiApiKeyInput');
  const saveGeminiKeyBtn = document.getElementById('saveGeminiKeyBtn');
  const geminiKeyStatus = document.getElementById('geminiKeyStatus');
  const GEMINI_STORAGE_KEY = 'nishant_coaching_gemini_key';

  if (geminiKeyInput && localStorage.getItem(GEMINI_STORAGE_KEY)) {
    geminiKeyInput.value = localStorage.getItem(GEMINI_STORAGE_KEY);
    if (geminiKeyStatus) geminiKeyStatus.textContent = 'Live Gemini Vision key active in browser.';
  }

  if (saveGeminiKeyBtn && geminiKeyInput) {
    saveGeminiKeyBtn.addEventListener('click', () => {
      const val = geminiKeyInput.value.trim();
      if (val) {
        localStorage.setItem(GEMINI_STORAGE_KEY, val);
        if (geminiKeyStatus) geminiKeyStatus.textContent = 'Key saved. Meal photos will now use live AI recognition.';
        showToast('Gemini Vision key saved');
      } else {
        localStorage.removeItem(GEMINI_STORAGE_KEY);
        if (geminiKeyStatus) geminiKeyStatus.textContent = 'Key cleared. Using built-in Indian & global food database.';
        showToast('API key cleared');
      }
    });
  }

  function renderActiveFood(modeLabel) {
    const m = activePortionMult;
    if (foodMatchMode && modeLabel) foodMatchMode.textContent = modeLabel;
    if (foodResultName) foodResultName.textContent = activeFoodItem.name;
    if (foodServingNote) {
      foodServingNote.textContent = m === 1 ? activeFoodItem.serving : `${m}x (${activeFoodItem.serving})`;
    }
    if (foodResultCal) foodResultCal.textContent = Math.round(activeFoodItem.kcal * m).toLocaleString('en-IN');
    if (foodResultProtein) foodResultProtein.textContent = `${Math.round(activeFoodItem.p * m)}g`;
    if (foodResultCarbs) foodResultCarbs.textContent = `${Math.round(activeFoodItem.c * m)}g`;
    if (foodResultFats) foodResultFats.textContent = `${Math.round(activeFoodItem.f * m)}g`;
    if (foodResultFiber) foodResultFiber.textContent = `${Math.round((activeFoodItem.fib || 0) * m)}g`;
    if (foodCoachVerdict) {
      const span = foodCoachVerdict.querySelector('span');
      if (span) span.textContent = activeFoodItem.verdict;
    }
  }

  if (portionPills) {
    portionPills.querySelectorAll('.portion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        portionPills.querySelectorAll('.portion-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activePortionMult = parseFloat(btn.dataset.mult || '1');
        renderActiveFood();
      });
    });
  }

  function selectFoodByName(name, mode = 'ESTIMATED NUTRITION') {
    const found = FOOD_DB.find((f) => f.name.toLowerCase() === name.toLowerCase());
    if (!found) return;
    activeFoodItem = { ...found };
    activePortionMult = 1;
    portionPills?.querySelectorAll('.portion-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.mult === '1'));
    renderActiveFood(mode);
  }

  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => selectFoodByName(chip.dataset.food, 'QUICK MEAL CHECK'));
  });

  function estimateFromText(raw) {
    const text = raw.trim().toLowerCase();
    if (!text) return;

    const parts = text.split(/,|and|\+/i).map((s) => s.trim()).filter(Boolean);
    const matched = [];

    parts.forEach((part) => {
      const qtyMatch = part.match(/^(\d+(?:\.\d+)?)\s*(x|pcs|pieces|bowls?|plates?|cups?|slices?|scoops?)?/i);
      const qty = qtyMatch ? Math.min(Math.max(parseFloat(qtyMatch[1]), 0.25), 10) : 1;

      let best = null;
      let bestScore = 0;
      FOOD_DB.forEach((item) => {
        let score = 0;
        if (item.name.toLowerCase().includes(part) || part.includes(item.name.toLowerCase())) score += 5;
        item.keywords.forEach((kw) => {
          if (part.includes(kw)) score += kw.length > 4 ? 3 : 2;
        });
        if (score > bestScore) {
          bestScore = score;
          best = item;
        }
      });

      if (best) {
        let mult = qty;
        if (/3 whole|3 pieces/i.test(best.name) && qtyMatch) mult = qty / 3;
        if (/2 pcs|2 slices/i.test(best.name) && qtyMatch) mult = qty / 2;
        matched.push({ item: best, mult });
      }
    });

    if (matched.length === 1) {
      activeFoodItem = { ...matched[0].item };
      activePortionMult = Math.round(matched[0].mult * 10) / 10;
      renderActiveFood('MEAL ESTIMATE');
    } else if (matched.length > 1) {
      const sum = matched.reduce(
        (acc, e) => {
          acc.kcal += e.item.kcal * e.mult;
          acc.p += e.item.p * e.mult;
          acc.c += e.item.c * e.mult;
          acc.f += e.item.f * e.mult;
          acc.fib += (e.item.fib || 0) * e.mult;
          return acc;
        },
        { kcal: 0, p: 0, c: 0, f: 0, fib: 0 }
      );
      activeFoodItem = {
        name: matched.map((m) => m.item.name.split('(')[0].trim()).join(' + '),
        serving: `Combined meal (${matched.length} items)`,
        kcal: Math.round(sum.kcal),
        p: Math.round(sum.p),
        c: Math.round(sum.c),
        f: Math.round(sum.f),
        fib: Math.round(sum.fib),
        verdict:
          sum.p >= 30
            ? 'Great protein-rich meal to keep you full and support muscle growth.'
            : 'Tasty meal — adding egg whites, paneer, chicken, or curd will boost protein nicely.'
      };
      activePortionMult = 1;
      renderActiveFood('COMBINED MEAL');
    } else {
      activeFoodItem = {
        name: raw.trim().replace(/\b\w/g, (l) => l.toUpperCase()),
        serving: 'Approx. 1 standard serving (~250g)',
        kcal: 360,
        p: 16,
        c: 44,
        f: 12,
        fib: 5,
        verdict: 'Estimated homemade serving. Message Nishant for an exact custom diet plan around your favorite dishes.'
      };
      activePortionMult = 1;
      renderActiveFood('ESTIMATED SERVING');
    }
  }

  if (foodSearchInput && foodAutocomplete) {
    foodSearchInput.addEventListener('input', () => {
      const q = foodSearchInput.value.trim().toLowerCase();
      if (q.length < 2) {
        foodAutocomplete.hidden = true;
        return;
      }
      const matches = FOOD_DB.filter(
        (f) => f.name.toLowerCase().includes(q) || f.keywords.some((k) => k.includes(q))
      ).slice(0, 6);

      if (!matches.length) {
        foodAutocomplete.hidden = true;
        return;
      }
      foodAutocomplete.innerHTML = matches
        .map(
          (m) =>
            `<button type="button" class="autocomplete-item" data-food="${m.name.replace(/"/g, '&quot;')}">
              <strong>${m.name}</strong>
              <span>${m.kcal} kcal &bull; ${m.p}g P</span>
            </button>`
        )
        .join('');
      foodAutocomplete.hidden = false;

      foodAutocomplete.querySelectorAll('.autocomplete-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          foodSearchInput.value = btn.dataset.food;
          foodAutocomplete.hidden = true;
          selectFoodByName(btn.dataset.food, 'FOOD MATCH');
        });
      });
    });

    foodSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        foodAutocomplete.hidden = true;
        estimateFromText(foodSearchInput.value);
      }
    });

    document.addEventListener('click', (e) => {
      if (!foodSearchInput.contains(e.target) && !foodAutocomplete.contains(e.target)) {
        foodAutocomplete.hidden = true;
      }
    });
  }

  if (analyzeTextFoodBtn && foodSearchInput) {
    analyzeTextFoodBtn.addEventListener('click', () => {
      if (foodAutocomplete) foodAutocomplete.hidden = true;
      estimateFromText(foodSearchInput.value);
    });
  }

  function analyzeImageColorProfile(imgEl) {
    try {
      const c = document.createElement('canvas');
      c.width = 48;
      c.height = 48;
      const g = c.getContext('2d');
      g.drawImage(imgEl, 0, 0, 48, 48);
      const d = g.getImageData(0, 0, 48, 48).data;
      let rS = 0, bS = 0, grP = 0, wP = 0, lP = 0, dP = 0;
      const tot = d.length / 4;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], gr = d[i + 1], b = d[i + 2];
        rS += r; bS += b;
        if (gr > r * 1.08 && gr > b * 1.08) grP++;
        else if (r > gr && r > b * 1.25 && r > 120) wP++;
        if ((r + gr + b) / 3 > 175) lP++;
        if ((r + gr + b) / 3 < 75) dP++;
      }
      if (grP / tot > 0.16) return 'green';
      if (wP / tot > 0.24) return 'warm';
      if (dP / tot > 0.35) return 'dark';
      if (lP / tot > 0.3) return 'light';
      return rS > bS ? 'golden' : 'light';
    } catch (_) {
      return 'golden';
    }
  }

  async function analyzeWithGeminiVision(base64Url, apiKey) {
    const m = base64Url.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!m) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const prompt =
      'Identify the food in this image and estimate calories & macros for the visible serving. Return ONLY JSON with keys: name, serving, kcal, p, c, f, fib, verdict.';
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: m[1], data: m[2] } }] }]
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const block = txt.match(/\{[\s\S]*\}/);
    if (!block) return null;
    const parsed = JSON.parse(block[0]);
    if (typeof parsed.kcal === 'number' && parsed.name) {
      return {
        name: String(parsed.name),
        serving: String(parsed.serving || 'Visible portion'),
        kcal: Math.round(parsed.kcal),
        p: Math.round(parsed.p || 0),
        c: Math.round(parsed.c || 0),
        f: Math.round(parsed.f || 0),
        fib: Math.round(parsed.fib || 0),
        verdict: String(parsed.verdict || 'AI photo estimate complete.')
      };
    }
    return null;
  }

  function renderVisualSuggestions(items) {
    if (!detectedSuggestions || !suggestionChips) return;
    suggestionChips.innerHTML = items
      .map(
        (it, idx) =>
          `<button type="button" class="suggestion-chip ${idx === 0 ? 'is-selected' : ''}" data-food="${it.name.replace(/"/g, '&quot;')}">${it.name} (${it.kcal} kcal)</button>`
      )
      .join('');
    detectedSuggestions.hidden = false;
    suggestionChips.querySelectorAll('.suggestion-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        suggestionChips.querySelectorAll('.suggestion-chip').forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        selectFoodByName(chip.dataset.food, 'PHOTO MATCH');
      });
    });
  }

  function handleFoodImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (!foodPreviewImg || !dropzoneEmpty || !dropzonePreview) return;
      foodPreviewImg.src = dataUrl;
      dropzoneEmpty.hidden = true;
      dropzonePreview.hidden = false;
      if (scanLaser) scanLaser.hidden = false;
      if (previewScanStatus) previewScanStatus.textContent = 'SCANNING MEAL...';

      foodPreviewImg.onload = async () => {
        const key = localStorage.getItem(GEMINI_STORAGE_KEY);
        if (key) {
          try {
            const aiRes = await analyzeWithGeminiVision(dataUrl, key);
            if (aiRes) {
              activeFoodItem = aiRes;
              activePortionMult = 1;
              if (scanLaser) scanLaser.hidden = true;
              if (previewScanStatus) previewScanStatus.textContent = 'AI VISION MATCH';
              if (detectedSuggestions) detectedSuggestions.hidden = true;
              renderActiveFood('AI PHOTO ESTIMATE');
              showToast(`Detected: ${aiRes.name} (${aiRes.kcal} kcal)`);
              return;
            }
          } catch (_) {}
        }

        setTimeout(() => {
          const fname = (file.name || '').toLowerCase();
          const profile = analyzeImageColorProfile(foodPreviewImg);
          const ranked = FOOD_DB.map((item) => {
            let score = 0;
            item.keywords.forEach((kw) => {
              if (fname.includes(kw)) score += 10;
            });
            if (item.profile === profile) score += 4;
            return { item, score };
          }).sort((a, b) => b.score - a.score);

          const top = ranked.slice(0, 4).map((r) => r.item);
          if (scanLaser) scanLaser.hidden = true;
          if (previewScanStatus) previewScanStatus.textContent = 'PHOTO SCANNED • CONFIRM DISH';
          renderVisualSuggestions(top);
          selectFoodByName(top[0].name, 'PHOTO ESTIMATE');
          showToast('Meal scanned — tap a suggestion to confirm');
        }, 700);
      };
    };
    reader.readAsDataURL(file);
  }

  if (openCameraBtn && foodCameraInput) {
    openCameraBtn.addEventListener('click', () => foodCameraInput.click());
    foodCameraInput.addEventListener('change', (e) => handleFoodImageFile(e.target.files?.[0]));
  }
  if (openUploadBtn && foodUploadInput) {
    openUploadBtn.addEventListener('click', () => foodUploadInput.click());
    foodUploadInput.addEventListener('change', (e) => handleFoodImageFile(e.target.files?.[0]));
  }
  if (clearFoodImgBtn) {
    clearFoodImgBtn.addEventListener('click', () => {
      if (dropzonePreview) dropzonePreview.hidden = true;
      if (dropzoneEmpty) dropzoneEmpty.hidden = false;
      if (detectedSuggestions) detectedSuggestions.hidden = true;
      if (foodCameraInput) foodCameraInput.value = '';
      if (foodUploadInput) foodUploadInput.value = '';
    });
  }
  if (foodDropzone) {
    ['dragenter', 'dragover'].forEach((ev) => {
      foodDropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        foodDropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      foodDropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        foodDropzone.classList.remove('is-dragover');
      });
    });
    foodDropzone.addEventListener('drop', (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) handleFoodImageFile(f);
    });
  }

  function renderMealPlate() {
    if (!plateList || !plateCount || !plateTotals) return;
    plateCount.textContent = String(mealPlate.length);
    if (!mealPlate.length) {
      plateList.innerHTML = '<li class="plate-empty">Add dishes above to add up your total meal calories.</li>';
      plateTotals.hidden = true;
      return;
    }
    plateList.innerHTML = mealPlate
      .map(
        (it, i) =>
          `<li class="plate-item">
            <span>${it.label}</span>
            <span class="mono">${it.kcal} kcal <button type="button" class="plate-item-rm" data-rm="${i}" aria-label="Remove">&times;</button></span>
          </li>`
      )
      .join('');
    const s = mealPlate.reduce(
      (a, b) => ({ kcal: a.kcal + b.kcal, p: a.p + b.p, c: a.c + b.c, f: a.f + b.f }),
      { kcal: 0, p: 0, c: 0, f: 0 }
    );
    if (plateTotalCal) plateTotalCal.textContent = `${s.kcal.toLocaleString('en-IN')} kcal`;
    if (plateTotalP) plateTotalP.textContent = `${s.p}g`;
    if (plateTotalC) plateTotalC.textContent = `${s.c}g`;
    if (plateTotalF) plateTotalF.textContent = `${s.f}g`;
    plateTotals.hidden = false;

    plateList.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mealPlate.splice(parseInt(btn.dataset.rm, 10), 1);
        renderMealPlate();
      });
    });
  }

  if (addToPlateBtn) {
    addToPlateBtn.addEventListener('click', () => {
      const m = activePortionMult;
      const label = m === 1 ? activeFoodItem.name : `${m}x ${activeFoodItem.name}`;
      mealPlate.push({
        label,
        kcal: Math.round(activeFoodItem.kcal * m),
        p: Math.round(activeFoodItem.p * m),
        c: Math.round(activeFoodItem.c * m),
        f: Math.round(activeFoodItem.f * m)
      });
      renderMealPlate();
      showToast(`Added ${label} to Meal Plate`);
    });
  }

  if (clearPlateBtn) {
    clearPlateBtn.addEventListener('click', () => {
      mealPlate.length = 0;
      renderMealPlate();
    });
  }

  const messageTextarea = document.getElementById('clientMessage');
  if (sendFoodToCoachBtn) {
    sendFoodToCoachBtn.addEventListener('click', () => {
      const summary = mealPlate.length
        ? mealPlate.map((i) => `${i.label} (${i.kcal} kcal)`).join(', ')
        : `${activeFoodItem.name} (${Math.round(activeFoodItem.kcal * activePortionMult)} kcal)`;
      if (messageTextarea) {
        messageTextarea.value = `Sample meal I eat: ${summary}.\nI'd love a custom workout and diet plan built around my daily foods!`;
      }
      setAttachedMetric('MEAL DETAILS ATTACHED TO YOUR INQUIRY');
      showToast('Meal details added to contact form');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderActiveFood('ESTIMATED NUTRITION');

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
  const bmiAdviceText = document.getElementById('bmiAdviceText');
  const useBmiBtn = document.getElementById('useBmiBtn');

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

    const pct = ((Math.min(Math.max(bmi, 15), 40) - 15) / 25) * 100;

    if (bmiValueEl) bmiValueEl.textContent = bmiFixed;
    if (bmiCategoryBadge) {
      bmiCategoryBadge.textContent = category;
      bmiCategoryBadge.className = `bmi-badge ${badgeClass}`;
    }
    if (bmiMarker) bmiMarker.style.left = `${pct.toFixed(1)}%`;
    if (bmiHealthyRange) bmiHealthyRange.textContent = rangeText;
    if (bmiAdviceText) bmiAdviceText.textContent = advice;

    latestBmi = { bmi: bmiFixed, category, hCm: Math.round(hM * 100), wKg: Math.round(wKg), rangeText };
  }

  if (bmiUnitToggle) {
    bmiUnitToggle.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        bmiUnitToggle.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        bmiUnit = btn.dataset.unit || 'metric';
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
