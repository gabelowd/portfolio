let activeSubjectIdx = 0;
let activeCaseFilter = 'Todos';
const caseFilterOptions = ['Todos', 'IA & Automação', 'SQL', 'Power BI', 'JavaScript'];

function filterCases(tag) {
  activeCaseFilter = tag;
  renderCasesList();
}

function renderCasesList() {
  const filterBar = document.getElementById('caseFilterBar');
  if (filterBar) {
    filterBar.innerHTML = caseFilterOptions.map(tag => {
      const isActive = activeCaseFilter === tag;
      return `
        <button
          onclick="filterCases('${tag}')"
          aria-pressed="${isActive}"
          class="no-halo font-mono-tech text-[11px] px-2.5 py-1 transition-colors cursor-pointer hairline-all ${isActive ? 'font-medium text-ink' : 'text-muted hover:text-ink'}"
          style="${isActive ? 'background-color: var(--accent-soft); border-color: var(--accent);' : ''}"
        >
          ${tag}
        </button>
      `;
    }).join('');
  }

  const container = document.getElementById('casesListContainer');
  if (!container) return;

  const filtered = activeCaseFilter === 'Todos'
    ? casesData
    : casesData.filter(item => item.filterKeys && item.filterKeys.includes(activeCaseFilter));

  container.innerHTML = filtered.map(item => `
    <article
      onclick="openCaseDrawer('${item.id}')"
      class="case-row py-6 cursor-pointer group"
    >
      <div class="flex items-baseline justify-between gap-4 text-xs text-muted">
        <span class="font-mono-tech text-[11px] text-crimson font-medium">${item.num} • ${item.category}</span>
        <span class="font-mono-tech text-[11px] text-slate-accent shrink-0">${item.period}</span>
      </div>

      <div class="flex items-start justify-between gap-4 mt-1.5">
        <h3 class="font-display text-lg sm:text-xl font-medium text-ink group-hover:text-crimson transition-colors">
          <button type="button" class="text-left cursor-pointer">${item.title}</button>
        </h3>
        <span class="text-xs text-muted group-hover:text-crimson transition-colors shrink-0 mt-1">
          Ler estudo →
        </span>
      </div>

      <p class="text-sm text-muted leading-relaxed mt-2">
        ${item.lead}
      </p>

      <div class="flex flex-wrap gap-2 mt-3.5">
        ${item.stack.map(tech => `
          <span class="no-halo font-mono-tech text-[11px] text-slate-accent px-2 py-0.5 hairline-all">
            ${tech}
          </span>
        `).join('')}
      </div>
    </article>
  `).join('');
}

function renderEducationSection() {
  const container = document.getElementById('educationStageContainer');
  if (!container) return;

  const selected = adsFoundations[activeSubjectIdx] || adsFoundations[0];
  container.innerHTML = `
    <div class="pt-5 hairline-t">
      <div class="flex items-center justify-between mb-3">
        <span class="font-mono-tech text-xs uppercase tracking-[0.12em] text-crimson font-medium">
          1º Ano de ADS — Disciplinas & Aplicação Prática
        </span>
        <span class="font-mono-tech text-xs text-slate-accent">0${activeSubjectIdx + 1} / 0${adsFoundations.length}</span>
      </div>

      <div class="flex flex-wrap gap-2 mb-4">
        ${adsFoundations.map((subj, idx) => {
          const active = idx === activeSubjectIdx;
          return `
            <button
              onclick="selectSubject(${idx})"
              class="no-halo px-3 py-1.5 text-xs transition-colors cursor-pointer hairline-all ${active ? 'font-medium text-ink' : 'text-muted hover:text-ink'}"
              style="${active ? 'background-color: var(--accent-soft); border-color: var(--accent);' : ''}"
            >
              ${subj.title}
            </button>
          `;
        }).join('')}
      </div>

      <div class="p-4 hairline-all" style="background-color: var(--accent-soft);">
        <div class="flex items-center justify-between">
          <span class="font-display text-sm font-medium text-ink">${selected.title}</span>
          <span class="no-halo font-mono-tech text-[11px] text-slate-accent font-medium">${selected.tag}</span>
        </div>
        <p class="text-sm text-muted leading-relaxed mt-2">
          ${selected.summary}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-7 pt-6 hairline-t">
      <div>
        <h3 class="font-mono-tech text-xs uppercase tracking-[0.12em] text-crimson font-medium mb-3">
          Formação Acadêmica
        </h3>
        <div class="space-y-4">
          <div class="pb-4 hairline-b">
            <div class="flex items-baseline justify-between gap-2">
              <span class="font-display text-sm font-medium text-ink">Análise e Desenvolvimento de Sistemas</span>
              <span class="font-mono-tech text-xs text-crimson font-medium shrink-0">2026 – 2028</span>
            </div>
            <p class="text-xs text-muted mt-0.5">Início em 2026 • Base em Algoritmos, SQL, POO e Engenharia de Software</p>
          </div>

          <div>
            <div class="flex items-baseline justify-between gap-2">
              <span class="font-display text-sm font-medium text-ink">Tecnólogo em Processos Gerenciais</span>
              <span class="font-mono-tech text-xs text-slate-accent shrink-0">2025</span>
            </div>
            <p class="text-xs text-muted mt-0.5">Universidade Anhembi Morumbi • Concluído</p>
          </div>
        </div>
      </div>

      <div>
        <h3 class="font-mono-tech text-xs uppercase tracking-[0.12em] text-crimson font-medium mb-3">
          Certificações & Idiomas
        </h3>
        <ul class="space-y-2.5 text-xs">
          <li class="flex justify-between gap-2 pb-2 hairline-b">
            <span class="text-ink font-medium">Introdução a Machine Learning com Python</span>
            <span class="font-mono-tech text-[11px] text-crimson font-medium shrink-0">MBA USP/Esalq • mar/2026</span>
          </li>
          <li class="flex justify-between gap-2 pb-2 hairline-b">
            <span class="text-ink">Excel Avançado</span>
            <span class="font-mono-tech text-[11px] text-slate-accent shrink-0">Alura • 2022</span>
          </li>
          <li class="flex justify-between gap-2 pb-2 hairline-b">
            <span class="text-ink">Introdução à Administração</span>
            <span class="font-mono-tech text-[11px] text-slate-accent shrink-0">Fundação Bradesco • 2020</span>
          </li>
          <li class="pt-0.5 text-muted">
            <strong class="font-medium text-ink">Idiomas:</strong> Português (Nativo) • Inglês (Fluente) • Espanhol (Intermediário)
          </li>
        </ul>
      </div>
    </div>
  `;
}

function selectSubject(idx) {
  activeSubjectIdx = idx;
  renderEducationSection();
}

// -------------------------------------------------------------------------
// SCROLL REVEAL & STICKY HEADER SCROLL-SPY OBSERVER
// -------------------------------------------------------------------------
function initScrollObservers() {
  const revealBlocks = document.querySelectorAll('.reveal-block');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.01 });

  revealBlocks.forEach(block => revealObserver.observe(block));

  function ensureBlocksVisibleOnScroll() {
    const triggerLine = window.innerHeight * 0.94;
    revealBlocks.forEach(block => {
      if (!block.classList.contains('is-visible')) {
        const rect = block.getBoundingClientRect();
        if (rect.top < triggerLine) {
          block.classList.add('is-visible');
        }
      }
    });
  }

  const sections = document.querySelectorAll('#editorialMain section[id]');
  const navLinks = document.querySelectorAll('.scroll-nav-link');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const isMatch = link.getAttribute('data-scroll-nav') === id;
          if (isMatch) {
            link.classList.remove('text-muted');
            link.classList.add('text-crimson', 'font-medium');
          } else {
            link.classList.remove('text-crimson', 'font-medium');
            link.classList.add('text-muted');
          }
        });
      }
    });
  }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });

  sections.forEach(sec => spyObserver.observe(sec));

  // Top 4px Crimson Reading Progress Bar
  const progressBar = document.getElementById('scrollProgressBar');
  function updateScrollProgress() {
    ensureBlocksVisibleOnScroll();
    if (!progressBar) return;
    const scrollTop = Math.max(
      window.scrollY || 0,
      window.pageYOffset || 0,
      document.documentElement ? document.documentElement.scrollTop : 0,
      document.body ? document.body.scrollTop : 0
    );
    const fullHeight = Math.max(
      document.body ? document.body.scrollHeight : 0,
      document.documentElement ? document.documentElement.scrollHeight : 0
    );
    const docHeight = fullHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  document.addEventListener('scroll', updateScrollProgress, { passive: true });
  document.body.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress, { passive: true });
  window.addEventListener('load', updateScrollProgress, { passive: true });
  updateScrollProgress();
}

// -------------------------------------------------------------------------
// CASE STUDY DRAWER
// -------------------------------------------------------------------------
function openCaseDrawer(caseId) {
  const item = casesData.find(c => c.id === caseId);
  if (!item) return;

  const body = document.getElementById('drawerBody');
  body.innerHTML = `
    <div>
      <div class="flex items-center justify-between text-xs text-muted">
        <span class="text-crimson font-medium uppercase tracking-wider">${item.num} • ${item.category}</span>
        <span class="tabular-num">${item.period}</span>
      </div>
      <h2 class="text-2xl font-light text-ink mt-2 leading-snug">
        ${item.title}
      </h2>
    </div>

    ${item.hasDiagram ? renderAutomationDiagram() : ''}
    ${renderIllustration(item.id)}

    <div class="space-y-5 pt-5 hairline-t text-sm leading-relaxed">
      <div>
        <h3 class="text-xs uppercase tracking-[0.14em] text-crimson font-medium mb-1.5">
          01. Contexto & Problema
        </h3>
        <p class="text-muted">${item.problem}</p>
      </div>

      <div>
        <h3 class="text-xs uppercase tracking-[0.14em] text-crimson font-medium mb-1.5">
          02. Decisão Técnica & Execução
        </h3>
        <p class="text-muted">${item.decision}</p>
      </div>

      <div class="p-4 hairline-all" style="background-color: var(--accent-soft);">
        <h3 class="text-xs uppercase tracking-[0.14em] text-crimson font-medium mb-1.5">
          03. Resultado
        </h3>
        <p class="text-ink font-medium text-xs sm:text-sm">${item.impact}</p>
      </div>
    </div>

    <div class="pt-5 hairline-t">
      <span class="text-xs uppercase tracking-[0.12em] text-muted block mb-2.5">
        Ferramentas & Conceitos Aplicados
      </span>
      <div class="flex flex-wrap gap-2">
        ${item.stack.map(s => `
          <span class="text-xs text-muted px-2.5 py-1 hairline-all">${s}</span>
        `).join('')}
      </div>
    </div>

    <div class="pt-5 hairline-t flex items-center justify-between text-xs">
      <span class="text-muted">${item.statusLabel}</span>
      ${item.repoUrl ? `
        <a href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" class="font-medium text-crimson hover:opacity-80">
          Ver código no GitHub ↗
        </a>
      ` : ''}
    </div>
  `;

  lastFocused = document.activeElement;
  document.getElementById('drawerBackdrop').classList.remove('hidden');
  const drawer = document.getElementById('projectDrawer');
  drawer.classList.remove('translate-x-full');
  setBackgroundInert(true);
  drawer.inert = false;
  body.scrollTop = 0;
  document.getElementById('drawerClose').focus({ preventScroll: true });
}

let lastFocused = null;

function setBackgroundInert(value) {
  ['topUtilityBar', 'tearHeroSection', 'editorialMain'].forEach(id => {
    document.getElementById(id).inert = value;
  });
  document.documentElement.style.overflow = value ? 'hidden' : '';
}

function closeCaseDrawer() {
  document.getElementById('drawerBackdrop').classList.add('hidden');
  const drawer = document.getElementById('projectDrawer');
  if (drawer.inert) return;
  drawer.classList.add('translate-x-full');
  drawer.inert = true;
  setBackgroundInert(false);
  if (lastFocused) lastFocused.focus({ preventScroll: true });
}

// -------------------------------------------------------------------------
// CLIPBOARD
// -------------------------------------------------------------------------
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  document.getElementById('toastText').textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-2');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
  }, 2600);
}

async function copyText(text, feedback) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(feedback);
  } catch (err) {
    showToast(text);
  }
}

function copyEmail() {
  copyText('gmr9904@gmail.com', 'E-mail copiado: gmr9904@gmail.com');
}

// -------------------------------------------------------------------------
// KEYBOARD SHORTCUT (ESC FOR DRAWER) & INITIALIZATION
// -------------------------------------------------------------------------
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCaseDrawer();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  setTheme(currentTheme);
  renderCasesList();
  renderEducationSection();
  initScrollObservers();
});
