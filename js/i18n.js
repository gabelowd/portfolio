// Versão em inglês: o texto em português é a chave; edite o par quando mudar uma frase.
const LANG = (() => {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'pt') return fromUrl;
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'pt'; } catch (e) { return 'pt'; }
})();

const EN = {
  // geral e navegação
  "Gabriel Martins — Desenvolvimento de Sistemas, Dados & Automação": "Gabriel Martins — Software Development, Data & Automation",
  "Portfólio técnico de Gabriel Martins — Estudante de Análise e Desenvolvimento de Sistemas (início em 2026) com 4 anos de experiência no setor financeiro em dados, crédito, implantação de sistemas e automação.": "Gabriel Martins' tech portfolio: Systems Analysis and Development student (started 2026) with 4 years of experience in the financial sector in data, credit, system implementation and automation.",
  "Pular para o conteúdo": "Skip to content",
  "Visão Geral": "Overview",
  "4 anos": "4 years",
  "Experiência corporativa": "Corporate experience",
  "Dados, crédito e implantação de sistemas financeiros.": "Data, credit and financial system implementation.",
  "até 30%": "up to 30%",
  "Menos prazo operacional": "Shorter turnaround",
  "Automação de indicadores e projeto de IA em operação.": "Automated KPIs and an AI project in production.",
  "Inglês": "English",
  "Fluente": "Fluent",
  "Documentação técnica e times internacionais.": "Technical documentation and international teams.",
  "Excel e Salesforce": "Excel and Salesforce",
  "Ferramentas do dia a dia; lógica de programação em formação.": "Everyday tools; programming logic in training.",
  "Sobre": "About",
  "Cases": "Cases",
  "Trajetória": "Experience",
  "Base ADS": "Education",
  "Contato": "Contact",
  "00 Visão Geral": "00 Overview",
  "01 Sobre": "01 About",
  "02 Cases": "02 Cases",
  "03 Trajetória": "03 Experience",
  "04 Base ADS": "04 Education",
  "05 Contato": "05 Contact",
  "↻ Rasgar Capa": "↻ Tear Cover",
  "Claro": "Light",
  "Escuro": "Dark",
  "Navegação por seções": "Section navigation",
  "Navegação mobile": "Mobile navigation",
  "Voltar ao topo e refazer o efeito de rasgar": "Back to top and replay the tear effect",
  "Alternar tema": "Switch theme",

  // capa
  "Portfólio": "Portfolio",
  "Desenvolvimento de Sistemas, Dados & Automação": "Software Development, Data & Automation",
  "Em busca de estágio em tecnologia": "Looking for a tech internship",
  "Ver projetos": "View projects",
  "Baixar CV (PDF)": "Download résumé (PDF)",
  "Toque no papel para rasgar": "Tap the paper to tear it",
  "Passe o cursor ou deslize para rasgar o papel": "Hover or swipe to tear the paper",
  "Papel rasgado • Role para explorar": "Paper torn • Scroll to explore",
  "Som: Mudo": "Sound: Off",
  "Som: Ativo": "Sound: On",
  "Ativar ou silenciar o som sutil de fibra de papel ao rasgar": "Turn the paper tearing sound on or off",
  "Deslizar para baixo": "Scroll down",
  "SISTEMAS • DADOS • AUTOMAÇÃO": "SOFTWARE  •  DATA  •  AUTOMATION",
  "Estudante de Análise e Desenvolvimento de Sistemas": "Systems Analysis and Development student",

  // visão geral
  "00 — Visão Geral": "00 — Overview",
  "Em busca de estágio em Desenvolvimento de Sistemas, Dados ou Automação": "Looking for an internship in Software Development, Data or Automation",
  "Sorocaba, SP · presencial, híbrido ou remoto": "Sorocaba, Brazil · on-site, hybrid or remote",
  "Desenvolvimento de Sistemas, Dados & Automação com": "Software Development, Data & Automation with",
  "visão real de negócio.": "real business insight.",
  "Estudante de": "Student of",
  "Análise e Desenvolvimento de Sistemas": "Systems Analysis and Development",
  "(início em 2026) com": "(started 2026) with",
  "4 anos de experiência corporativa": "4 years of corporate experience",
  "em dados, crédito e implantação de sistemas financeiros. Tenho experiência prática com": "in data, credit and financial system implementation. I have hands-on experience with",
  "Power BI, Excel e CRM": "Power BI, Excel and CRM",
  ", automatizando processos e reduzindo prazos operacionais, e estou construindo minha base em programação.": ", automating processes and cutting turnaround times, and I am building my programming foundation.",
  "Explorar Cases & Projetos ↓": "Explore Cases & Projects ↓",
  "Baixar CV (PDF) ↓": "Download résumé (PDF) ↓",
  "gmr9904@gmail.com (copiar)": "gmr9904@gmail.com (copy)",

  // sobre
  "01 — Sobre mim": "01 — About me",
  "De operações financeiras para a tecnologia": "From financial operations to tech",
  "Sou o Gabriel, de Sorocaba, SP. Passei 4 anos na Afinz, primeiro como assistente administrativo e depois como analista de implantação, lidando com dados, crédito e sistemas financeiros.": "I'm Gabriel, from Sorocaba, Brazil. I spent 4 years at Afinz, first as an administrative assistant and then as an implementation analyst, working with data, credit and financial systems.",
  "No dia a dia, automatizei rotinas em Excel, criei dashboards em Power BI e trabalhei em um projeto de IA para o onboarding de parceiros. Agora quero fazer da tecnologia a minha área.": "Day to day, I automated routines in Excel, built Power BI dashboards and worked on an AI project for partner onboarding. Now I want to make tech my field.",
  "Estudando agora": "Currently studying",
  "Análise e Desenvolvimento de Sistemas, com estudo intensivo de programação e IA em dezembro de 2026.": "Systems Analysis and Development, with intensive study of programming and AI in December 2026.",
  "O que procuro": "What I'm looking for",
  "Estágio em desenvolvimento de sistemas, dados ou automação: presencial em Sorocaba, híbrido ou remoto.": "An internship in software development, data or automation: on-site in Sorocaba, hybrid or remote.",

  // cases
  "02 — Cases & Projetos": "02 — Cases & Projects",
  "Problema → Decisão Técnica → Impacto": "Problem → Technical Decision → Impact",
  "Filtre por competência ou clique em qualquer projeto ao lado para abrir o estudo de caso completo com arquitetura visual e resultados detalhados.": "Filter by skill or click any project to open the full case study, with visuals and detailed results.",
  "Filtrar projetos por competência": "Filter projects by skill",
  "Todos": "All",
  "IA & Automação": "AI & Automation",
  "Ler estudo →": "Read case →",
  "IA Generativa & Automação • Iniciativa Própria": "Generative AI & Automation • Own Initiative",
  "Automação com IA & Chatbot para Onboarding de Parceiros": "AI & Chatbot Automation for Partner Onboarding",
  "Idealização e execução ponta a ponta de trilha de treinamento em vídeo com IA generativa (HeyGen) e atendimento automatizado via Trello + WhatsApp, eliminando gargalos de agenda.": "Designed and delivered end to end a video training track with generative AI (HeyGen) and automated support via Trello + WhatsApp, removing scheduling bottlenecks.",
  "HeyGen (IA Generativa)": "HeyGen (Generative AI)",
  "WhatsApp Fluxos": "WhatsApp Flows",
  "Dados, BI & Processos • Operações Financeiras": "Data, BI & Processes • Financial Operations",
  "Pipeline de Indicadores de Crédito & Eficiência Operacional": "Credit KPI Pipeline & Operational Efficiency",
  "Substituição de relatórios manuais por dashboards analíticos em Power BI e tratamento estruturado de bases de crédito e inadimplência.": "Replaced manual reports with Power BI dashboards and structured processing of credit and delinquency data.",
  "Excel Avançado": "Advanced Excel",
  "Front-end • Projeto Pessoal": "Front-end • Personal Project",
  "Este Portfólio: Site Interativo em JavaScript Puro": "This Portfolio: Interactive Site in Vanilla JavaScript",
  "Site responsivo, sem framework de JavaScript, com capa interativa em Canvas, efeito de fluido em WebGL, tema claro e escuro e currículo em PDF.": "Responsive site with no JavaScript framework: interactive Canvas cover, WebGL fluid effect, light and dark themes and a PDF résumé.",

  // gaveta
  "Estudo de caso": "Case study",
  "Estudo de Caso • Arquitetura & Resultado": "Case Study • Architecture & Result",
  "Fechar (Esc)": "Close (Esc)",
  "Gabriel Martins • Portfólio Técnico": "Gabriel Martins • Tech Portfolio",
  "Contexto & Problema": "Context & Problem",
  "Decisão Técnica & Execução": "Technical Decision & Execution",
  "Resultado": "Result",
  "Ferramentas & Conceitos Aplicados": "Tools & Concepts",
  "Cada novo parceiro exigia agendamento individual, envio de links e condução manual de treinamentos ao vivo via Microsoft Teams, além de suporte manual recorrente pelo WhatsApp — gerando gargalos de agenda e consumo de horas operacionais.": "Each new partner required individual scheduling, link sharing and live manual training over Microsoft Teams, plus recurring manual support on WhatsApp, which created scheduling bottlenecks and consumed operational hours.",
  "Idealizei e executei duas frentes integradas: (1) criação de treinamento automatizado com IA generativa (HeyGen) em módulos reutilizáveis, permitindo gerar rapidamente vídeos personalizados para parceiros com regras específicas e disponibilizá-los em estrutura organizada no Google Drive para adoção imediata dentro das diretrizes de governança da empresa; e (2) construção de fluxo automatizado no Trello integrado ao WhatsApp para triagem e interação automática, direcionando aos analistas apenas dúvidas específicas ou bloqueios de plataforma.": "I designed and delivered two integrated fronts: (1) automated training with generative AI (HeyGen) in reusable modules, making it quick to produce tailored videos for partners with specific rules and share them through an organized Google Drive structure, within company governance guidelines; and (2) an automated Trello flow integrated with WhatsApp for triage and replies, sending analysts only specific questions or platform blocks.",
  "Eliminação completa da necessidade de agendar horários no Microsoft Teams para treinamentos padrão, redução significativa do atendimento manual repetitivo no WhatsApp e ganho de escala no onboarding — com evolução futura mapeada para portal web dedicado.": "Standard training no longer needs to be scheduled on Microsoft Teams, repetitive manual support on WhatsApp dropped significantly and onboarding gained scale, with a dedicated web portal mapped as a next step.",
  "Em operação na Afinz": "In production at Afinz",
  "Consolidação manual de planilhas operacionais de crédito e pós-venda atrasava a leitura de indicadores de inadimplência e criava retrabalho diário entre áreas.": "Manually consolidating credit and after-sales spreadsheets delayed delinquency reporting and caused daily rework across teams.",
  "Padronização da extração e saneamento das bases de dados, estruturando indicadores de performance (KPIs) automatizados em Power BI e rotinas otimizadas para uma leitura executiva mais rápida.": "Standardized data extraction and cleansing, building automated KPIs in Power BI and streamlined routines for faster executive reading.",
  "Redução de até 30% nos prazos operacionais das rotinas envolvidas e maior confiabilidade na tomada de decisão de produto e operação.": "Up to 30% shorter turnaround on the routines involved and more reliable product and operations decisions.",
  "Implementado em ambiente corporativo (Afinz)": "Implemented in a corporate environment (Afinz)",
  "Quem recruta tem pouco tempo e precisa entender rapidamente quem é o candidato, o que ele fez e como entrar em contato.": "Recruiters have little time and need to quickly understand who the candidate is, what they have done and how to reach them.",
  "Página única organizada em visão geral, cases, trajetória, formação e contato. O código é separado por responsabilidade, as animações pausam quando não estão em uso e a preferência por menos movimento é respeitada.": "A single page organized into overview, cases, experience, education and contact. Code is split by responsibility, animations pause when idle and the reduced motion preference is respected.",
  "Site publicado como página estática, navegável por teclado e adaptado a celular e computador.": "Published as a static page, keyboard navigable and adapted to mobile and desktop.",
  "Código disponível no GitHub": "Code available on GitHub",
  "Ver código no GitHub ↗": "View code on GitHub ↗",

  // diagrama e ilustrações
  "Arquitetura do Fluxo • Antes vs. Depois": "Flow Architecture • Before vs. After",
  "Comparativo entre o processo manual anterior e o fluxo automatizado com WhatsApp, Trello, HeyGen e Google Drive": "Comparison between the previous manual process and the automated flow with WhatsApp, Trello, HeyGen and Google Drive",
  "ANTES • FLUXO MANUAL (GARGALO OPERACIONAL)": "BEFORE • MANUAL FLOW (BOTTLENECK)",
  "Novo Parceiro": "New Partner",
  "Agenda Manual": "Manual Booking",
  "Call no Teams": "Teams Call",
  "Suporte 1:1": "1:1 Support",
  "DEPOIS • ARQUITETURA AUTOMATIZADA (IA + CHATBOT)": "AFTER • AUTOMATED FLOW (AI + CHATBOT)",
  "Triagem & Resposta Auto": "Triage & Auto Reply",
  "Vídeo IA Modular (HeyGen)": "Modular AI Video (HeyGen)",
  "Entrega via Google Drive": "Delivery via Google Drive",
  "Dúvidas específicas / Bloqueios → Direcionamento ao Analista": "Specific questions / Blocks → Routed to an Analyst",
  "Exemplo do atendimento automatizado": "Sample automated conversation",
  "Olá! Sou o assistente de treinamento. Como posso ajudar?": "Hi! I'm the training assistant. How can I help?",
  "Preciso do treinamento da plataforma.": "I need the platform training.",
  "Aqui está o vídeo do seu módulo: [link de exemplo]": "Here is your module video: [sample link]",
  "Meu acesso aparece bloqueado.": "My access shows as blocked.",
  "Vou direcionar você para um analista.": "I'll connect you with an analyst.",
  "Ilustração com dados fictícios. Não é uma tela real da empresa.": "Illustration with fictitious data. Not a real company screen.",
  "Exemplo de painel de indicadores": "Sample KPI dashboard",
  "Propostas": "Applications",
  "Aprovação": "Approval",
  "Inadimplência": "Delinquency",
  "Contratos por mês": "Contracts per month",
  "Gráfico de barras de exemplo": "Sample bar chart",
  "Fev": "Feb", "Abr": "Apr", "Mai": "May",
  "1.240": "1,240", "3,8%": "3.8%",

  // trajetória
  "03 — Trajetória Profissional": "03 — Work Experience",
  "4 anos resolvendo gargalos de dados, crédito e sistemas": "4 years solving data, credit and system bottlenecks",
  "Vivência prática na ponte entre negócio, operações financeiras e tecnologia na Afinz.": "Hands-on experience bridging business, financial operations and technology at Afinz.",
  "Analista de Implantação Jr.": "Junior Implementation Analyst",
  "Afinz • Produtos Financeiros, Crédito & B2B / B2B2C": "Afinz • Financial Products, Credit & B2B / B2B2C",
  "• Coleta, tratamento e análise de dados de produtos de crédito para suporte direto à tomada de decisão.": "• Collected, processed and analyzed credit product data to directly support decisions.",
  "• Desenvolvimento de dashboards em": "• Built dashboards in",
  "substituindo relatórios manuais e reduzindo prazos operacionais em até": "replacing manual reports and cutting turnaround times by up to",
  "• Mapeamento de fluxos de sistema, homologação de regras de negócio e interface entre equipes de tecnologia, produto e operação.": "• Mapped system flows, tested business rules and liaised between tech, product and operations teams.",
  "• Idealização e execução de treinamento em vídeo com": "• Designed and delivered video training with",
  "IA generativa (HeyGen)": "generative AI (HeyGen)",
  "e fluxo conversacional automatizado via": "and an automated conversation flow via",
  "para onboarding de parceiros (2025 – 2026).": "for partner onboarding (2025 – 2026).",
  "Assistente Administrativo": "Administrative Assistant",
  "Afinz • Operações Bancárias & Dados": "Afinz • Banking Operations & Data",
  "• Credenciamento de parceiros em sistemas bancários e tratamento estruturado de bases de dados.": "• Registered partners in banking systems and processed structured datasets.",
  "• Elaboração de indicadores de performance e otimização de rotinas por meio de automações em": "• Built performance indicators and streamlined routines with automations in",
  "Excel avançado": "advanced Excel",
  "Requisitos & QA": "Requirements & QA",
  "Vivência homologando fluxos reais facilita o levantamento de requisitos e testes de software.": "Testing real business flows helps with requirements gathering and software testing.",
  "Rigor com Dados": "Data Rigor",
  "Experiência com saneamento de bases financeiras e análise de KPIs.": "Experience cleansing financial data and analyzing KPIs.",
  "Ponte Negócio–TI": "Business–IT Bridge",
  "Comunicação objetiva entre stakeholders, produto e desenvolvedores em PT e EN.": "Clear communication between stakeholders, product and developers in Portuguese and English.",

  // formação
  "04 — Base ADS & Formação": "04 — Education",
  "Fundamentos de Computação & Formação Acadêmica": "Computing Fundamentals & Academic Background",
  "Base teórica em Análise e Desenvolvimento de Sistemas aliada à graduação em Processos Gerenciais e certificação USP/Esalq.": "Theoretical foundation in Systems Analysis and Development, plus a degree in Management Processes and a USP/Esalq certificate.",
  "1º Ano de ADS — O que estou estudando": "Year 1 — What I'm studying",
  "Construção de Algoritmos": "Algorithm Design",
  "Banco de Dados & SQL": "Databases & SQL",
  "Programação Orientada a Objetos": "Object-Oriented Programming",
  "Engenharia de Software": "Software Engineering",
  "Arquitetura & Sistemas de Informação": "Architecture & Information Systems",
  "Lógica & Estruturas": "Logic & Structures",
  "Modelagem & Queries": "Modeling & Queries",
  "Arquitetura Modular": "Modular Design",
  "Ciclo de Vida & Requisitos": "Lifecycle & Requirements",
  "Infra & Integração": "Infrastructure & Integration",
  "Decomposição de problemas, controle de fluxo, estruturas de repetição, manipulação de arrays/objetos e validação rigorosa de entradas em JavaScript.": "Problem decomposition, control flow, loops, arrays and objects, and strict input validation in JavaScript.",
  "Modelagem relacional, chaves primárias e estrangeiras, integridade referencial e escrita de consultas SQL para extração e cruzamento de indicadores.": "Relational modeling, primary and foreign keys, referential integrity and SQL queries to extract and cross-reference indicators.",
  "Encapsulamento, abstração, responsabilidade única e organização de entidades de negócio (parceiros, contratos, etapas de implantação) em código reutilizável.": "Encapsulation, abstraction, single responsibility and modeling business entities (partners, contracts, implementation stages) as reusable code.",
  "Levantamento de requisitos funcionais e não funcionais, documentação de fluxos, critérios de aceite e homologação alinhados ao negócio.": "Functional and non-functional requirements, flow documentation, acceptance criteria and business-aligned testing.",
  "Compreensão de como aplicações, bancos de dados, APIs e processos organizacionais se comunicam ponta a ponta em ambientes corporativos.": "Understanding how applications, databases, APIs and business processes communicate end to end in corporate environments.",
  "Formação Acadêmica": "Academic Background",
  "Início em 2026 • Estudando algoritmos, banco de dados, POO e engenharia de software": "Started 2026 • Studying algorithms, databases, OOP and software engineering",
  "Tecnólogo em Processos Gerenciais": "Associate Degree in Management Processes",
  "Universidade Anhembi Morumbi • Concluído": "Anhembi Morumbi University • Completed",
  "Certificações & Idiomas": "Certificates & Languages",
  "Introdução a Machine Learning com Python": "Introduction to Machine Learning with Python",
  "MBA USP/Esalq • mar/2026": "MBA USP/Esalq • Mar 2026",
  "Introdução à Administração": "Introduction to Business Administration",
  "Idiomas:": "Languages:",
  "Português (Nativo) • Inglês (Fluente) • Espanhol (Intermediário)": "Portuguese (Native) • English (Fluent) • Spanish (Intermediate)",

  // contato
  "05 — Contato Direto": "05 — Contact",
  "Vamos conversar?": "Let's talk?",
  "Baseado em Sorocaba, SP — disponível para estágio presencial, híbrido ou remoto.": "Based in Sorocaba, Brazil. Open to on-site, hybrid or remote internships.",
  "E-mail": "Email",
  "(copiar)": "(copy)",
  "Currículo Completo (ATS)": "Full Résumé (ATS)",
  "Baixar PDF ↓": "Download PDF ↓",
  "Voltar ao topo ↑": "Back to top ↑",
  "E-mail copiado: gmr9904@gmail.com": "Email copied: gmr9904@gmail.com",

  // currículo (base: Curriculo_Estagio_TI_GabrielMartins.pdf)
  "Sorocaba – SP | gmr9904@gmail.com | linkedin.com/in/gabriel-martins-7a453ab6 | github.com/gabelowd": "Sorocaba, Brazil | gmr9904@gmail.com | linkedin.com/in/gabriel-martins-7a453ab6 | github.com/gabelowd",
  "Objetivo": "Objective",
  "Sobre mim": "About Me",
  "Formação": "Education",
  "Habilidades técnicas": "Technical Skills",
  "Experiência profissional": "Work Experience",
  "Projetos": "Projects",
  "Certificações": "Certificates",
  "Idiomas": "Languages",
  "Diferenciais": "Strengths",
  "Estágio em Tecnologia / Desenvolvimento de Sistemas. Busco aplicar minha formação em ADS e minha experiência corporativa em análise de dados e sistemas para contribuir com equipes de TI.": "Internship in Technology / Software Development. I aim to apply my Systems Analysis and Development studies and my corporate experience in data and systems analysis to help IT teams.",
  "Cursando Análise e Desenvolvimento de Sistemas, com 4 anos de experiência em ambiente corporativo nas áreas financeira e de dados. Perfil analítico, com vivência em BI, CRM e análise de indicadores. Inglês fluente e facilidade para integrar equipes técnicas e de negócio.": "Studying Systems Analysis and Development, with 4 years of corporate experience in finance and data. Analytical profile with experience in BI, CRM and KPI analysis. Fluent English and comfortable bridging technical and business teams.",
  "Análise e Desenvolvimento de Sistemas": "Systems Analysis and Development",
  "– Cursando (previsão: 2028)": "– In progress (expected 2028)",
  "Tecnólogo em Processos Gerenciais": "Associate Degree in Management Processes",
  "– Universidade Anhembi Morumbi (concluído 2025)": "– Anhembi Morumbi University (completed 2025)",
  "Power BI – dashboards, relatórios e análise de KPIs": "Power BI – dashboards, reports and KPI analysis",
  "Microsoft Excel avançado – automações, fórmulas e análise de dados": "Advanced Microsoft Excel – automations, formulas and data analysis",
  "Salesforce CRM – administração e customização básica": "Salesforce CRM – administration and basic customization",
  "Documentação e análise de processos e requisitos": "Process and requirements documentation and analysis",
  "Lógica de programação e conceitos de banco de dados (em formação)": "Programming logic and database concepts (in training)",
  "Analista de Implantação Jr. – Afinz": "Junior Implementation Analyst – Afinz",
  "Análise e tratamento de dados financeiros, gerando relatórios para stakeholders": "Analyzed and processed financial data, producing reports for stakeholders",
  "Criação de dashboards em Power BI em substituição a relatórios manuais": "Built Power BI dashboards replacing manual reports",
  "Mapeamento de fluxos de sistema e apoio na implantação de soluções digitais": "Mapped system flows and supported the rollout of digital solutions",
  "Melhorias de processo que reduziram prazos operacionais em até 30%": "Process improvements that cut turnaround times by up to 30%",
  "Assistente Administrativo – Afinz": "Administrative Assistant – Afinz",
  "Operação e credenciamento em sistemas bancários": "Operated and registered partners in banking systems",
  "Tratamento de dados e extração de relatórios de performance": "Processed data and extracted performance reports",
  "Otimização de rotinas com automações em Excel": "Streamlined routines with Excel automations",
  "IA para Treinamento de Parceiros – Afinz": "AI for Partner Training – Afinz",
  "Idealizador e co-líder do projeto de substituição do treinamento presencial de parceiros por solução baseada em Inteligência Artificial": "Originator and co-lead of the project to replace in-person partner training with an AI-based solution",
  "Solução em operação, com potencial de escalar o onboarding sem dependência de colaboradores": "Solution in operation, with the potential to scale onboarding without relying on staff",
  "Envolveu mapeamento de conteúdo, definição de fluxos de interação e validação com usuários reais": "Included content mapping, interaction flow design and validation with real users",
  "Introdução a Machine Learning com Python – MBA USP/Esalq (mar/2026)": "Introduction to Machine Learning with Python – MBA USP/Esalq (Mar 2026)",
  "Excel Avançado – Alura (2022) | Introdução à Administração – Fundação Bradesco (2020)": "Advanced Excel – Alura (2022) | Introduction to Business Administration – Fundação Bradesco (2020)",
  "Português – Nativo | Inglês – Fluente | Espanhol – Intermediário": "Portuguese – Native | English – Fluent | Spanish – Intermediate",
  "Experiência corporativa real – visão de negócio aplicada a TI": "Real corporate experience – business insight applied to IT",
  "Inglês fluente: apto para documentação técnica e times internacionais": "Fluent English: ready for technical documentation and international teams",
  "Comunicação eficaz entre áreas técnicas e não técnicas": "Effective communication between technical and non-technical teams"
};

const normalize = s => s.replace(/\s+/g, ' ').trim();

function t(text) {
  if (LANG !== 'en') return text;
  const key = normalize(text);
  if (EN[key]) return EN[key];
  // rótulos numerados, como "01 • Categoria" ou "01. Título"
  const m = key.match(/^(\d\d(?: •|\.) )(.*)$/);
  return m && EN[m[2]] ? m[1] + EN[m[2]] : text;
}

function translateNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (['SCRIPT', 'STYLE'].includes(node.parentNode && node.parentNode.nodeName)) return;
    const raw = node.nodeValue;
    const out = t(raw);
    if (out !== raw) node.nodeValue = raw.match(/^\s*/)[0] + out + raw.match(/\s*$/)[0];
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  ['title', 'aria-label'].forEach(a => {
    const v = node.getAttribute(a);
    if (v && t(v) !== v) node.setAttribute(a, t(v));
  });
  node.childNodes.forEach(translateNode);
}

function toggleLang() {
  const next = LANG === 'en' ? 'pt' : 'en';
  try { localStorage.setItem('lang', next); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  url.hash = '';
  location.href = url.toString();
}

(() => {
  const btn = document.getElementById('btnLang');
  btn.textContent = LANG === 'en' ? 'PT' : 'EN';
  btn.setAttribute('aria-label', LANG === 'en' ? 'Ver em português' : 'View in English');
  if (LANG !== 'en') return;

  document.documentElement.lang = 'en';
  document.title = t(document.title);
  const meta = document.querySelector('meta[name="description"]');
  meta.content = t(meta.content);
  document.querySelectorAll('a[download]').forEach(a => {
    a.setAttribute('href', 'assets/Gabriel-Martins-CV-EN.pdf');
  });

  translateNode(document.body);
  new MutationObserver(records => {
    records.forEach(r => {
      if (r.type === 'characterData') translateNode(r.target);
      else r.addedNodes.forEach(translateNode);
    });
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
})();
