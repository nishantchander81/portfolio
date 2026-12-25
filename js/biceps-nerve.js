/**
 * NISHANT CHANDER — Real Studio Flexed Biceps + Scroll-Highlighting Veins Engine
 * Pixel-locked to the 1344x756 studio flexed biceps photograph inside the same SVG viewBox.
 * Veins progressively illuminate & pulse as you scroll while FITTR's vision text lights word-by-word.
 */
(function initVisionBicepsVeins() {
  'use strict';

  const runway = document.getElementById('vision');
  const svg = document.getElementById('bicepsNerveSvg');
  const canvas = document.getElementById('nerveParticleCanvas');
  const stage = document.getElementById('bicepsBgStage');
  const textEl = document.getElementById('visionScrollText');
  const coreAura = document.getElementById('bicepsCoreAura');

  if (!runway || !svg || !canvas || !stage || !textEl) return;

  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Wrap vision words for FITTR-style progressive scroll illumination */
  const rawWords = textEl.textContent.trim().split(/\s+/);
  textEl.innerHTML = rawWords
    .map((w, i) => `<span class="vision-word${i === 0 ? ' is-lit' : ''}">${w}</span>`)
    .join(' ');
  const wordSpans = Array.from(textEl.querySelectorAll('.vision-word'));

  /* 2. Measure every anatomical vein path aligned to the 1344x756 biceps image */
  const veinPaths = Array.from(svg.querySelectorAll('.vein-highlight-path')).map((el, idx) => {
    const length = el.getTotalLength();
    el.style.strokeDasharray = `${length}`;
    el.style.strokeDashoffset = `${length}`;
    return {
      el,
      length,
      start: parseFloat(el.dataset.start || '0'),
      end: parseFloat(el.dataset.end || '1'),
      idx,
      reach: 0
    };
  });

  /* 3. Responsive ViewBox Framing + Pixel-Locked Retina Canvas Sync
        On phones, tightly crops empty dark margins so the flexed biceps, fist & glowing veins
        fill the mobile screen boldly without looking tiny or losing alignment. */
  let vb = { x: 90, y: 20, w: 1164, h: 716 };
  let cW = window.innerWidth;
  let cH = window.innerHeight;

  function getResponsiveViewBox(width, height) {
    const isPortrait = height > width;
    if (width <= 640 && isPortrait) {
      // Bold full-width mobile framing: sculpted shoulder -> huge biceps peak -> glowing forearm veins -> clenched fist
      return { x: 350, y: 110, w: 750, h: 530 };
    }
    if (width <= 960 && isPortrait) {
      // Portrait tablet framing
      return { x: 195, y: 35, w: 965, h: 685 };
    }
    // Desktop / widescreen framing (trims outer empty black margins cleanly)
    return { x: 90, y: 20, w: 1164, h: 716 };
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cW = Math.max(rect.width, 1);
    cH = Math.max(rect.height, 1);

    vb = getResponsiveViewBox(cW, cH);
    svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);

    canvas.width = Math.round(cW * dpr);
    canvas.height = Math.round(cH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  /* 4. Glowing Pulse Sparks Flowing Through the Real Biceps & Forearm Veins */
  const pulses = [];
  for (let i = 0; i < 20; i++) {
    const pathIdx = i % veinPaths.length;
    pulses.push({
      pathIdx,
      t: Math.random(),
      speed: 0.0038 + Math.random() * 0.0042,
      size: pathIdx < 3 ? 3.2 : 2.3,
      color: i % 3 === 0 ? '#FFFFFF' : '#86EFAC'
    });
  }

  let targetP = 0.06;
  let currentP = 0.06;
  let lastP = 0.06;
  let velocityBoost = 0;

  function clamp(v, min, max) {
    return Math.min(Math.max(v, min), max);
  }

  function getScrollProgress() {
    const rect = runway.getBoundingClientRect();
    const scrollable = runway.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0.5;
    return clamp(-rect.top / scrollable, 0, 1);
  }

  window.addEventListener(
    'scroll',
    () => {
      targetP = getScrollProgress();
    },
    { passive: true }
  );

  function updateWords(p) {
    const litCount = Math.max(1, Math.round(p * wordSpans.length));
    for (let i = 0; i < wordSpans.length; i++) {
      wordSpans[i].classList.toggle('is-lit', i < litCount);
    }
  }

  function updateVeins(p) {
    // Starts cleanly subtle on entry, highlights across biceps peak & forearm as you scroll
    const visualP = clamp(0.08 + p * 0.92, 0.08, 1);

    for (let i = 0; i < veinPaths.length; i++) {
      const m = veinPaths[i];
      const local = clamp((visualP - m.start) / (m.end - m.start), 0, 1);
      m.reach = local;
      m.el.style.strokeDashoffset = `${m.length * (1 - local)}`;
      m.el.style.opacity = local <= 0.01 ? '0' : `${(0.28 + local * 0.72).toFixed(3)}`;
    }

    if (coreAura) {
      coreAura.setAttribute('opacity', (0.14 + p * 0.58).toFixed(3));
    }
  }

  function drawVeinPulses(p) {
    ctx.clearRect(0, 0, cW, cH);

    const scale = Math.min(cW / vb.w, cH / vb.h);
    const offsetX = (cW - vb.w * scale) * 0.5;
    const offsetY = (cH - vb.h * scale) * 0.5;
    const speedMult = 1 + p * 1.5 + velocityBoost * 5.2;

    for (let i = 0; i < pulses.length; i++) {
      const orb = pulses[i];
      const m = veinPaths[orb.pathIdx];
      if (m.reach < 0.06) continue;

      if (!reducedMotion) {
        orb.t += orb.speed * speedMult;
        if (orb.t > m.reach) orb.t = 0;
      }

      const dist = clamp(orb.t, 0, m.reach) * m.length;
      const pt = m.el.getPointAtLength(dist);
      const x = offsetX + (pt.x - vb.x) * scale;
      const y = offsetY + (pt.y - vb.y) * scale;

      for (let t = 1; t <= 5; t++) {
        const td = Math.max(0, dist - t * 8);
        const tPt = m.el.getPointAtLength(td);
        const tx = offsetX + (tPt.x - vb.x) * scale;
        const ty = offsetY + (tPt.y - vb.y) * scale;
        const alpha = (1 - t / 6) * 0.46 * m.reach;
        ctx.beginPath();
        ctx.arc(tx, ty, Math.max(orb.size * scale * (1 - t * 0.14), 1.0), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74, 222, 128, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      const halo = Math.max(orb.size * 4 * scale, 6.5);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, halo);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      grad.addColorStop(0.35, 'rgba(134, 239, 172, 0.65)');
      grad.addColorStop(1, 'rgba(74, 222, 128, 0)');

      ctx.beginPath();
      ctx.arc(x, y, halo, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, Math.max(orb.size * 0.85 * scale, 1.6), 0, Math.PI * 2);
      ctx.fillStyle = orb.color;
      ctx.fill();
    }
  }

  let isNear = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        isNear = entries[0].isIntersecting;
      },
      { rootMargin: '250px 0px' }
    ).observe(runway);
  }

  function loop() {
    if (isNear) {
      targetP = getScrollProgress();
      currentP += (targetP - currentP) * 0.12;
      velocityBoost = velocityBoost * 0.88 + Math.abs(currentP - lastP) * 14;
      lastP = currentP;

      updateWords(currentP);
      updateVeins(currentP);
      drawVeinPulses(currentP);
    }
    requestAnimationFrame(loop);
  }

  targetP = getScrollProgress();
  currentP = targetP;
  updateWords(currentP);
  updateVeins(currentP);
  requestAnimationFrame(loop);
})();
