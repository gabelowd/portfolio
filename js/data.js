// -------------------------------------------------------------------------
// ARCHITECTURE SVG DIAGRAM FOR CASE 01 (BEFORE VS. AFTER)
// -------------------------------------------------------------------------
function renderAutomationDiagram() {
  return `
    <div class="pt-5 hairline-t">
      <span class="text-xs uppercase tracking-[0.14em] text-crimson font-medium block mb-3">
        Arquitetura do Fluxo • Antes vs. Depois
      </span>
      <div class="p-4 hairline-all" style="background-color: var(--bg);">
        <svg viewBox="0 0 540 198" class="w-full h-auto block" role="img" aria-label="Comparativo entre o processo manual anterior e o fluxo automatizado com WhatsApp, Trello, HeyGen e Google Drive">
          <!-- ROW 1: ANTES (MANUAL) -->
          <text x="6" y="16" fill="var(--muted)" font-size="9.5" font-family="Inter, sans-serif" font-weight="600" letter-spacing="1.2">
            ANTES • FLUXO MANUAL (GARGALO OPERACIONAL)
          </text>

          <rect x="6" y="26" width="114" height="36" fill="none" stroke="var(--border)" stroke-width="1"/>
          <text x="63" y="48" fill="var(--muted)" font-size="10.5" font-family="Inter, sans-serif" text-anchor="middle">Novo Parceiro</text>

          <line x1="120" y1="44" x2="142" y2="44" stroke="var(--border)" stroke-width="1"/>
          <polygon points="142,41 148,44 142,47" fill="var(--muted)"/>

          <rect x="148" y="26" width="124" height="36" fill="none" stroke="var(--border)" stroke-width="1"/>
          <text x="210" y="48" fill="var(--muted)" font-size="10.5" font-family="Inter, sans-serif" text-anchor="middle">Agenda Manual</text>

          <line x1="272" y1="44" x2="294" y2="44" stroke="var(--border)" stroke-width="1"/>
          <polygon points="294,41 300,44 294,47" fill="var(--muted)"/>

          <rect x="300" y="26" width="118" height="36" fill="none" stroke="var(--border)" stroke-width="1"/>
          <text x="359" y="48" fill="var(--muted)" font-size="10.5" font-family="Inter, sans-serif" text-anchor="middle">Call no Teams</text>

          <line x1="418" y1="44" x2="438" y2="44" stroke="var(--border)" stroke-width="1"/>
          <polygon points="438,41 444,44 438,47" fill="var(--muted)"/>

          <rect x="444" y="26" width="90" height="36" fill="none" stroke="var(--border)" stroke-width="1"/>
          <text x="489" y="48" fill="var(--muted)" font-size="10.5" font-family="Inter, sans-serif" text-anchor="middle">Suporte 1:1</text>

          <!-- DIVIDER -->
          <line x1="6" y1="80" x2="534" y2="80" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>

          <!-- ROW 2: DEPOIS (AUTOMATIZADO) -->
          <text x="6" y="100" fill="var(--accent)" font-size="9.5" font-family="Inter, sans-serif" font-weight="600" letter-spacing="1.2">
            DEPOIS • ARQUITETURA AUTOMATIZADA (IA + CHATBOT)
          </text>

          <!-- Node 1: WhatsApp + Bot Trello -->
          <rect x="6" y="114" width="142" height="58" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
          <text x="77" y="139" fill="var(--ink)" font-size="10.5" font-family="Inter, sans-serif" font-weight="600" text-anchor="middle">WhatsApp + Trello Bot</text>
          <text x="77" y="154" fill="var(--muted)" font-size="9.5" font-family="Inter, sans-serif" text-anchor="middle">Triagem &amp; Resposta Auto</text>

          <!-- Branch connectors -->
          <line x1="148" y1="132" x2="188" y2="124" stroke="var(--accent)" stroke-width="1"/>
          <polygon points="188,121 194,123 189,127" fill="var(--accent)"/>

          <line x1="148" y1="154" x2="188" y2="168" stroke="var(--border)" stroke-width="1"/>
          <polygon points="188,165 194,169 187,171" fill="var(--muted)"/>

          <!-- Upper Branch: HeyGen IA -->
          <rect x="194" y="106" width="156" height="36" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
          <text x="272" y="128" fill="var(--ink)" font-size="10.5" font-family="Inter, sans-serif" font-weight="500" text-anchor="middle">Vídeo IA Modular (HeyGen)</text>

          <line x1="350" y1="124" x2="378" y2="124" stroke="var(--accent)" stroke-width="1"/>
          <polygon points="378,121 384,124 378,127" fill="var(--accent)"/>

          <!-- Upper End: Google Drive -->
          <rect x="384" y="106" width="150" height="36" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
          <text x="459" y="128" fill="var(--ink)" font-size="10.5" font-family="Inter, sans-serif" font-weight="500" text-anchor="middle">Entrega via Google Drive</text>

          <!-- Lower Branch: Escalonamento Analista -->
          <rect x="194" y="152" width="340" height="32" fill="none" stroke="var(--border)" stroke-width="1"/>
          <text x="364" y="172" fill="var(--muted)" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">
            Dúvidas específicas / Bloqueios → Direcionamento ao Analista
          </text>
        </svg>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------------------
// STRUCTURED PORTFOLIO DATA (PROBLEMA -> DECISÃO TÉCNICA -> IMPACTO)
// -------------------------------------------------------------------------
// Ilustrações recriadas com dados fictícios (não são telas reais)
function renderIllustration(id) {
  const box = (title, inner) => `
    <figure class="pt-5 hairline-t">
      <figcaption class="text-xs uppercase tracking-[0.14em] text-crimson font-medium mb-3">${title}</figcaption>
      <div class="p-4 hairline-all" style="background-color: var(--bg);">${inner}</div>
      <p class="text-[11px] text-muted mt-2">Ilustração com dados fictícios. Não é uma tela real da empresa.</p>
    </figure>`;

  if (id === 'automacao-ia-parceiros') {
    const msg = (text, mine) => `
      <div class="flex ${mine ? 'justify-end' : 'justify-start'}">
        <p class="text-xs px-3 py-2 hairline-all text-ink" style="max-width: 82%; border-radius: 10px; background-color: ${mine ? 'var(--slate-soft)' : 'var(--accent-soft)'};">${text}</p>
      </div>`;
    return box('Exemplo do atendimento automatizado', `<div class="space-y-2">
      ${msg('Olá! Sou o assistente de treinamento. Como posso ajudar?')}
      ${msg('Preciso do treinamento da plataforma.', true)}
      ${msg('Aqui está o vídeo do seu módulo: [link de exemplo]')}
      ${msg('Meu acesso aparece bloqueado.', true)}
      ${msg('Vou direcionar você para um analista.')}
    </div>`);
  }

  if (id === 'pipeline-dados-eficiencia') {
    const kpi = (label, value) => `
      <div class="p-3 hairline-all">
        <p class="text-[11px] text-muted">${label}</p>
        <p class="font-display text-lg font-medium text-ink mt-1">${value}</p>
      </div>`;
    const bars = [52, 61, 58, 70, 76, 88];
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return box('Exemplo de painel de indicadores', `
      <div class="grid grid-cols-3 gap-2">
        ${kpi('Propostas', '1.240')}${kpi('Aprovação', '64%')}${kpi('Inadimplência', '3,8%')}
      </div>
      <p class="text-[11px] text-muted mt-4 mb-2">Contratos por mês</p>
      <svg viewBox="0 0 300 110" class="w-full h-auto block" role="img" aria-label="Gráfico de barras de exemplo">
        ${bars.map((v, i) => `
          <rect x="${i * 50 + 10}" y="${92 - v}" width="30" height="${v}" fill="var(--accent)" opacity="${i === bars.length - 1 ? 1 : 0.45}"/>
          <text x="${i * 50 + 25}" y="106" text-anchor="middle" font-size="9" fill="var(--muted)">${months[i]}</text>`).join('')}
      </svg>`);
  }
  return '';
}

const casesData = [
  {
    id: 'automacao-ia-parceiros',
    num: '01',
    period: '2025 – 2026',
    category: 'IA Generativa & Automação • Iniciativa Própria',
    filterKeys: ['IA & Automação'],
    title: 'Automação com IA & Chatbot para Onboarding de Parceiros',
    lead: 'Idealização e execução ponta a ponta de trilha de treinamento em vídeo com IA generativa (HeyGen) e atendimento automatizado via Trello + WhatsApp, eliminando gargalos de agenda.',
    stack: ['HeyGen (IA Generativa)', 'Trello Automation', 'WhatsApp Fluxos', 'Google Drive'],
    problem: 'Cada novo parceiro exigia agendamento individual, envio de links e condução manual de treinamentos ao vivo via Microsoft Teams, além de suporte manual recorrente pelo WhatsApp — gerando gargalos de agenda e consumo de horas operacionais.',
    decision: 'Idealizei e executei duas frentes integradas: (1) criação de treinamento automatizado com IA generativa (HeyGen) em módulos reutilizáveis, permitindo gerar rapidamente vídeos personalizados para parceiros com regras específicas e disponibilizá-los em estrutura organizada no Google Drive para adoção imediata dentro das diretrizes de governança da empresa; e (2) construção de fluxo automatizado no Trello integrado ao WhatsApp para triagem e interação automática, direcionando aos analistas apenas dúvidas específicas ou bloqueios de plataforma.',
    impact: 'Eliminação completa da necessidade de agendar horários no Microsoft Teams para treinamentos padrão, redução significativa do atendimento manual repetitivo no WhatsApp e ganho de escala no onboarding — com evolução futura mapeada para portal web dedicado.',
    hasDiagram: true,
    repoUrl: null,
    statusLabel: 'Em operação na Afinz'
  },
  {
    id: 'pipeline-dados-eficiencia',
    num: '02',
    period: '2024 – 2026',
    category: 'Dados, BI & Processos • Operações Financeiras',
    filterKeys: ['SQL', 'Power BI'],
    title: 'Pipeline de Indicadores de Crédito & Eficiência Operacional',
    lead: 'Substituição de relatórios manuais por dashboards analíticos em Power BI e tratamento estruturado de bases de crédito e inadimplência.',
    stack: ['Power BI', 'SQL / Modelagem', 'Excel Avançado', 'Salesforce CRM'],
    problem: 'Consolidação manual de planilhas operacionais de crédito e pós-venda atrasava a leitura de indicadores de inadimplência e criava retrabalho diário entre áreas.',
    decision: 'Padronização da extração e saneamento das bases de dados, estruturando indicadores de performance (KPIs) automatizados em Power BI e rotinas otimizadas para uma leitura executiva mais rápida.',
    impact: 'Redução de até 30% nos prazos operacionais das rotinas envolvidas e maior confiabilidade na tomada de decisão de produto e operação.',
    hasDiagram: false,
    repoUrl: null,
    statusLabel: 'Implementado em ambiente corporativo (Afinz)'
  },
  {
    id: 'portfolio-interativo',
    num: '03',
    period: '2026',
    category: 'Front-end • Projeto Pessoal',
    filterKeys: ['JavaScript'],
    title: 'Este Portfólio: Site Interativo em JavaScript Puro',
    lead: 'Site responsivo, sem framework de JavaScript, com capa interativa em Canvas, efeito de fluido em WebGL, tema claro e escuro e currículo em PDF.',
    stack: ['HTML & CSS', 'JavaScript', 'Canvas 2D & WebGL', 'Tailwind CSS', 'Netlify'],
    problem: 'Quem recruta tem pouco tempo e precisa entender rapidamente quem é o candidato, o que ele fez e como entrar em contato.',
    decision: 'Página única organizada em visão geral, cases, trajetória, formação e contato. O código é separado por responsabilidade, as animações pausam quando não estão em uso e a preferência por menos movimento é respeitada.',
    impact: 'Site publicado como página estática, navegável por teclado e adaptado a celular e computador.',
    hasDiagram: false,
    repoUrl: 'https://github.com/gabelowd/portfolio',
    statusLabel: 'Código disponível no GitHub'
  }
];

const adsFoundations = [
  {
    title: 'Construção de Algoritmos',
    tag: 'Lógica & Estruturas',
    summary: 'Decomposição de problemas, controle de fluxo, estruturas de repetição, manipulação de arrays/objetos e validação rigorosa de entradas em JavaScript.'
  },
  {
    title: 'Banco de Dados & SQL',
    tag: 'Modelagem & Queries',
    summary: 'Modelagem relacional, chaves primárias e estrangeiras, integridade referencial e escrita de consultas SQL para extração e cruzamento de indicadores.'
  },
  {
    title: 'Programação Orientada a Objetos',
    tag: 'Arquitetura Modular',
    summary: 'Encapsulamento, abstração, responsabilidade única e organização de entidades de negócio (parceiros, contratos, etapas de implantação) em código reutilizável.'
  },
  {
    title: 'Engenharia de Software',
    tag: 'Ciclo de Vida & Requisitos',
    summary: 'Levantamento de requisitos funcionais e não funcionais, documentação de fluxos, critérios de aceite e homologação alinhados ao negócio.'
  },
  {
    title: 'Arquitetura & Sistemas de Informação',
    tag: 'Infra & Integração',
    summary: 'Compreensão de como aplicações, bancos de dados, APIs e processos organizacionais se comunicam ponta a ponta em ambientes corporativos.'
  }
];
