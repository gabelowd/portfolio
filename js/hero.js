// -------------------------------------------------------------------------
// INTERACTIVE TORN-PAPER HERO ENGINE (PRE-NOTCHED, 2-LAYER FIBERS & DUAL SHADOW)
// -------------------------------------------------------------------------
const tearHeroEngine = (() => {
  const canvas = document.getElementById('tearHeroCanvas');
  if (!canvas) return { reset: () => {}, isRevealed: () => true };

  const ctx = canvas.getContext('2d');
  const SEGMENTS = 240;
  let width = 0;
  let height = 0;
  let dpr = 1;

  // Per-segment tear state
  let openCurrent = new Float32Array(SEGMENTS + 1);
  let openTarget = new Float32Array(SEGMENTS + 1);
  let baseTearY = new Float32Array(SEGMENTS + 1);
  let topEdgeNoise = new Float32Array(SEGMENTS + 1);
  let botEdgeNoise = new Float32Array(SEGMENTS + 1);
  let topRimWidth = new Float32Array(SEGMENTS + 1);
  let botRimWidth = new Float32Array(SEGMENTS + 1);

  let autoExpandTriggered = false;
  const cover = document.getElementById('heroCover');
  let heroVisible = true;
  let rafId = null;
  let lastPointerX = null;
  let lastPointerY = null;
  let pointerDownPos = null;

  // Pre-render tactile paper grain pattern for realistic matte paper feel
  function createPaperGrainPattern() {
    const off = document.createElement('canvas');
    off.width = 128;
    off.height = 128;
    const octx = off.getContext('2d');
    octx.fillStyle = '#191817';
    octx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1800; i++) {
      const gx = Math.random() * 128;
      const gy = Math.random() * 128;
      const bright = Math.random() > 0.5;
      octx.fillStyle = bright ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.045)';
      octx.fillRect(gx, gy, 1.3, 1.3);
    }
    return ctx.createPattern(off, 'repeat');
  }

  const paperPattern = createPaperGrainPattern();

  function buildTearGeometry() {
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      // Gentle diagonal slope across screen
      const slope = height * (0.54 - 0.10 * t);
      const macroWave =
        Math.sin(t * Math.PI * 5.2) * 11 +
        Math.sin(t * Math.PI * 13.7 + 1.1) * 5.5 +
        Math.cos(t * Math.PI * 29.0) * 2.5;
      baseTearY[i] = slope + macroWave;

      // Jagged micro-fibers along top and bottom torn edges
      topEdgeNoise[i] =
        Math.sin(i * 0.65) * 3.2 +
        Math.cos(i * 1.45 + 0.7) * 2.1 +
        (Math.sin(i * 3.1) * 1.2);
      botEdgeNoise[i] =
        Math.cos(i * 0.58 + 0.4) * 3.2 +
        Math.sin(i * 1.38) * 2.1 +
        (Math.cos(i * 2.9) * 1.2);

      // Variable white cotton fiber rim thickness
      topRimWidth[i] = 5.5 + Math.abs(Math.sin(i * 0.42 + 0.3)) * 6.5 + Math.abs(Math.cos(i * 1.15)) * 3.2;
      botRimWidth[i] = 5.5 + Math.abs(Math.cos(i * 0.39 + 0.8)) * 6.5 + Math.abs(Math.sin(i * 1.22)) * 3.2;
    }
  }

  function applyStarterNotch() {
    const notchSegments = 16;
    for (let i = 0; i <= notchSegments; i++) {
      const falloff = Math.cos((i / notchSegments) * (Math.PI * 0.5));
      const notchOpen = 28 * falloff * falloff;
      openTarget[i] = Math.max(openTarget[i], notchOpen);
      openCurrent[i] = Math.max(openCurrent[i], notchOpen);
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width || window.innerWidth);
    height = Math.max(1, rect.height || (window.innerHeight - 50));

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    buildTearGeometry();

    if (autoExpandTriggered) {
      for (let i = 0; i <= SEGMENTS; i++) {
        openTarget[i] = height * 0.76;
      }
    } else {
      applyStarterNotch();
    }
  }

  function reset() {
    autoExpandTriggered = false;
    lastPointerX = null;
    lastPointerY = null;
    for (let i = 0; i <= SEGMENTS; i++) {
      openCurrent[i] = 0;
      openTarget[i] = 0;
    }
    applyStarterNotch();
    const label = document.getElementById('tearProgressLabel');
    if (label) {
      label.textContent = 'Passe o cursor ou deslize para rasgar o papel';
    }
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function isRevealed() {
    if (autoExpandTriggered) return true;
    if (window.scrollY > height * 0.42) return true;
    let sum = 0;
    for (let i = 0; i <= SEGMENTS; i += 8) {
      sum += openCurrent[i];
    }
    return (sum / (SEGMENTS / 8 + 1)) > 48;
  }

  function triggerFullReveal() {
    if (!autoExpandTriggered) {
      autoExpandTriggered = true;
      paperSoundEngine.triggerRipPulse(0.7);
      const label = document.getElementById('tearProgressLabel');
      if (label) {
        label.textContent = 'Papel rasgado • Role para explorar';
      }
    }
    for (let i = 0; i <= SEGMENTS; i++) {
      openTarget[i] = height * 0.76;
    }
  }

  function applyTearAt(clientX, clientY, speed) {
    if (autoExpandTriggered) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < -20 || x > width + 20 || y < -20 || y > height + 20) return;

    const centerIdx = Math.max(0, Math.min(SEGMENTS, Math.round((x / Math.max(1, width)) * SEGMENTS)));
    const distFromLine = Math.abs(y - baseTearY[centerIdx]);
    const grabThreshold = Math.max(130, height * 0.26);

    if (distFromLine > grabThreshold) return;

    const radiusSegs = Math.max(12, Math.round(SEGMENTS * 0.085));
    const desiredOpening = Math.min(height * 0.72, Math.max(height * 0.30, height * 0.28 + speed * 2.4));

    let newlyTorn = 0;
    for (let i = Math.max(0, centerIdx - radiusSegs); i <= Math.min(SEGMENTS, centerIdx + radiusSegs); i++) {
      const norm = (i - centerIdx) / radiusSegs;
      const weight = Math.cos(norm * Math.PI * 0.5);
      const candidate = desiredOpening * weight * weight;
      if (candidate > openTarget[i]) {
        newlyTorn += (candidate - openTarget[i]);
        openTarget[i] = candidate;
      }
    }

    if (newlyTorn > 1.5) {
      paperSoundEngine.triggerRipPulse(Math.min(1, 0.22 + speed * 0.035));
    }

    // Check if more than 52% of the horizontal span is torn open
    let openedCount = 0;
    for (let i = 0; i <= SEGMENTS; i++) {
      if (openTarget[i] > height * 0.20) openedCount++;
    }
    if (openedCount / (SEGMENTS + 1) >= 0.52) {
      triggerFullReveal();
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY, time: performance.now() };
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    applyTearAt(e.clientX, e.clientY, 12);
  }, { passive: true });

  canvas.addEventListener('pointermove', (e) => {
    if (lastPointerX === null || lastPointerY === null) {
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      applyTearAt(e.clientX, e.clientY, 8);
      return;
    }
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    const dist = Math.hypot(dx, dy);
    const steps = Math.min(8, Math.max(1, Math.ceil(dist / 14)));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      applyTearAt(lastPointerX + dx * t, lastPointerY + dy * t, dist);
    }
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  }, { passive: true });

  canvas.addEventListener('pointerup', (e) => {
    if (!pointerDownPos) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    const elapsed = performance.now() - pointerDownPos.time;
    if (dist < 14 && elapsed < 380 && !autoExpandTriggered) {
      triggerFullReveal();
    }
    pointerDownPos = null;
  }, { passive: true });

  canvas.addEventListener('pointerleave', () => {
    lastPointerX = null;
    lastPointerY = null;
  }, { passive: true });

  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const isMobile = width < 640;
    const cx = width * 0.5;
    const cy = height * 0.5;

    // Smooth spring interpolation toward target tear opening
    for (let i = 0; i <= SEGMENTS; i++) {
      openCurrent[i] += (openTarget[i] - openCurrent[i]) * 0.14;
    }

    // 1. Crimson Interior Layer (Revealed Underneath)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#781015');
    bgGrad.addColorStop(0.5, '#A82026');
    bgGrad.addColorStop(1, '#6B0D12');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle inner vignette for depth inside the tear
    const radGrad = ctx.createRadialGradient(cx, cy, width * 0.08, cx, cy, Math.max(width, height) * 0.65);
    radGrad.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
    radGrad.addColorStop(1, 'rgba(12, 4, 5, 0.42)');
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Revealed Typography inside the Crimson Tear
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Eyebrow tag
    ctx.fillStyle = 'rgba(250, 248, 243, 0.8)';
    ctx.font = `500 ${isMobile ? 9.5 : 11.5}px "JetBrains Mono", monospace`;
    ctx.fillText(t('SISTEMAS  •  DADOS  •  AUTOMAÇÃO'), cx, cy - (isMobile ? 38 : 54));

    // Main Hero Name inside the Crimson Tear (Syne)
    const nameSize = isMobile ? 33 : Math.min(68, width * 0.052);
    ctx.fillStyle = '#FAF8F3';
    ctx.font = `600 ${nameSize}px "Syne", sans-serif`;
    ctx.fillText('Gabriel Martins', cx, cy);

    // Subtitle
    ctx.fillStyle = 'rgba(250, 248, 243, 0.88)';
    ctx.font = `400 ${isMobile ? Math.min(13, width * 0.036) : 17}px Inter, sans-serif`;
    ctx.fillText(t('Estudante de Análise e Desenvolvimento de Sistemas'), cx, cy + (isMobile ? 36 : 54));
    ctx.restore();

    // Compute upper & lower torn edge coordinates
    const stepX = width / SEGMENTS;
    const topY = new Float32Array(SEGMENTS + 1);
    const botY = new Float32Array(SEGMENTS + 1);
    for (let i = 0; i <= SEGMENTS; i++) {
      topY[i] = baseTearY[i] - openCurrent[i] * 0.52 + topEdgeNoise[i];
      botY[i] = baseTearY[i] + openCurrent[i] * 0.48 + botEdgeNoise[i];
    }

    // 3. Upper Torn Paper Flap (Dual-layer cotton fiber + drop shadow)
    ctx.save();
    // Outer grey-cotton fiber rim
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    for (let i = SEGMENTS; i >= 0; i--) {
      ctx.lineTo(i * stepX, topY[i] + topRimWidth[i] * 1.35);
    }
    ctx.closePath();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 7;
    ctx.fillStyle = '#CBC5BA';
    ctx.fill();

    // Inner bright white paper fiber rim
    ctx.shadowColor = 'transparent';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    for (let i = SEGMENTS; i >= 0; i--) {
      ctx.lineTo(i * stepX, topY[i] + topRimWidth[i] * 0.72);
    }
    ctx.closePath();
    ctx.fillStyle = '#F5F2EB';
    ctx.fill();

    // Dark matte surface sheet
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    for (let i = SEGMENTS; i >= 0; i--) {
      ctx.lineTo(i * stepX, topY[i]);
    }
    ctx.closePath();
    ctx.fillStyle = paperPattern || '#191817';
    ctx.fill();
    ctx.restore();

    // 4. Lower Torn Paper Flap (Dual-layer cotton fiber + upward drop shadow)
    ctx.save();
    // Outer grey-cotton fiber rim
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(width, height);
    for (let i = SEGMENTS; i >= 0; i--) {
      ctx.lineTo(i * stepX, botY[i] - botRimWidth[i] * 1.35);
    }
    ctx.closePath();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = -6;
    ctx.fillStyle = '#CBC5BA';
    ctx.fill();

    // Inner bright white paper fiber rim
    ctx.shadowColor = 'transparent';
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(width, height);
    for (let i = SEGMENTS; i >= 0; i--) {
      ctx.lineTo(i * stepX, botY[i] - botRimWidth[i] * 0.72);
    }
    ctx.closePath();
    ctx.fillStyle = '#F5F2EB';
    ctx.fill();

    // Dark matte surface sheet
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(width, height);
    for (let i = SEGMENTS; i >= 0; i--) {
      ctx.lineTo(i * stepX, botY[i]);
    }
    ctx.closePath();
    ctx.fillStyle = paperPattern || '#191817';
    ctx.fill();
    ctx.restore();

    // 5. Linha picotada e esmaecimento da capa conforme o papel abre
    let avgOpen = 0;
    for (let i = 0; i <= SEGMENTS; i += 6) avgOpen += openCurrent[i];
    avgOpen /= (SEGMENTS / 6 + 1);
    const fade = autoExpandTriggered ? 0 : Math.max(0, 1 - avgOpen / 34);

    if (fade > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(26, 25, 24, ${0.35 * fade})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      for (let i = 16; i <= SEGMENTS - 6; i++) ctx.lineTo(i * stepX, baseTearY[i]);
      ctx.stroke();
      ctx.restore();
    }

    if (cover) {
      cover.style.opacity = fade.toFixed(2);
      cover.style.visibility = fade < 0.15 ? 'hidden' : 'visible';
    }

    // Só continua animando enquanto a capa está na tela
    rafId = heroVisible ? requestAnimationFrame(render) : null;
  }

  window.addEventListener('resize', resize);
  resize();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => resize());
  }
  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    if (heroVisible && rafId === null) rafId = requestAnimationFrame(render);
  }).observe(canvas);
  rafId = requestAnimationFrame(render);

  return { reset, isRevealed };
})();

function resetPaperTear() {
  tearHeroEngine.reset();
}
