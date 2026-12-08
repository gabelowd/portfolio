// -------------------------------------------------------------------------
// THEME STATE & SWISS ARCHITECTURAL GRID OVERLAY
// -------------------------------------------------------------------------
let currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function drawSwissGrid() {
  const gridCanvas = document.getElementById('swissGridCanvas');
  if (!gridCanvas) return;
  const ctx = gridCanvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;

  gridCanvas.width = Math.floor(w * dpr);
  gridCanvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  // Keep mobile clean; render architectural hairline grid & + crosshairs on desktop
  if (w < 1024) return;

  const isDark = currentTheme === 'dark';
  const lineStroke = isDark ? 'rgba(230, 228, 223, 0.045)' : 'rgba(26, 25, 24, 0.05)';
  const crossStroke = isDark ? 'rgba(127, 166, 201, 0.22)' : 'rgba(35, 72, 106, 0.18)';

  const cols = 6;
  const colW = w / cols;
  const rowH = Math.max(160, h / 4);

  ctx.strokeStyle = lineStroke;
  ctx.lineWidth = 1;

  for (let c = 1; c < cols; c++) {
    const x = Math.round(c * colW) + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  for (let r = 1; r * rowH < h; r++) {
    const y = Math.round(r * rowH) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.strokeStyle = crossStroke;
  ctx.lineWidth = 1;
  const arm = 4;
  for (let c = 1; c < cols; c++) {
    const x = Math.round(c * colW) + 0.5;
    for (let r = 1; r * rowH < h; r++) {
      const y = Math.round(r * rowH) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();
    }
  }
}

function setTheme(mode, persist) {
  currentTheme = mode === 'dark' ? 'dark' : 'light';
  if (persist) { try { localStorage.setItem('theme', currentTheme); } catch (e) {} }
  const htmlEl = document.documentElement;
  const btnLight = document.getElementById('btnLight');
  const btnDark = document.getElementById('btnDark');

  if (currentTheme === 'dark') {
    htmlEl.classList.add('dark');
    if (btnDark) {
      btnDark.classList.add('font-medium', 'text-ink');
      btnDark.classList.remove('text-muted');
    }
    if (btnLight) {
      btnLight.classList.remove('font-medium', 'text-ink');
      btnLight.classList.add('text-muted');
    }
  } else {
    htmlEl.classList.remove('dark');
    if (btnLight) {
      btnLight.classList.add('font-medium', 'text-ink');
      btnLight.classList.remove('text-muted');
    }
    if (btnDark) {
      btnDark.classList.remove('font-medium', 'text-ink');
      btnDark.classList.add('text-muted');
    }
  }

  if (btnLight) btnLight.setAttribute('aria-pressed', String(currentTheme === 'light'));
  if (btnDark) btnDark.setAttribute('aria-pressed', String(currentTheme === 'dark'));
  drawSwissGrid();
}

window.addEventListener('resize', drawSwissGrid);
