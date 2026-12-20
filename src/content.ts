export type Lang = "pt" | "en";

export const profile = {
  name: "John Lenes Silva",
  email: "john.lenes@hotmail.com",
  linkedin: "https://www.linkedin.com/in/john-lenes",
  github: "https://github.com/john-lenes",
  resume: {
    pt: "/John_Lenes_Silva_Curriculo.pdf",
    en: "/John_Lenes_Silva_Resume_EN.pdf",
  },
};

type Job = {
  role: string;
  company: string;
  period: string;
  context?: string;
  groups: { title?: string; items: string[] }[];
};

type Project = {
  name: string;
  tag: string;
  description: string;
  stack: string[];
};

export type Content = {
  nav: { about: string; skills: string; projects: string; experience: string; education: string; contact: string };
  hero: {
    greeting: string;
    title: string;
    location: string;
    pitch: string;
    ctaContact: string;
    ctaResume: string;
    available: string;
  };
  stats: { value: string; label: string }[];
  about: { heading: string; paragraphs: string[] };
  skills: { heading: string; intro: string; groups: { title: string; items: string[] }[] };
  projects: { heading: string; intro: string; items: Project[] };
  experience: { heading: string; jobs: Job[] };
  education: {
    heading: string;
    degree: string;
    school: string;
    date: string;
    certsHeading: string;
    certs: { issuer: string; detail: string; date: string }[];
    langHeading: string;
    lang: string;
  };
  contact: { heading: string; text: string; email: string; linkedin: string; github: string; resume: string };
  footer: string;
};

const skillItems = {
  eng: ["OOP", "System Design", "REST APIs", "Git", "Spec-Driven Development", "Quality Gates"],
  full: ["Java", "Python", "FastAPI", "SQL", "JavaScript", "TypeScript", "React", "HTML", "CSS", "Tailwind CSS", "shadcn/ui", "Design System"],
  ai: ["Claude API", "Gemini", "LLM Integration", "Agentic AI", "Prompt Engineering", "Context Engineering", "Model Context Protocol (MCP)", "Custom AI Skills"],
  aiEng: ["Claude Code", "AI-Assisted Software Engineering"],
  llmops: ["LLM Evals"],
  data: ["PostgreSQL", "MySQL", "Oracle", "Firebird", "Supabase", "Pandas", "scikit-learn", "ETL/ELT", "Data Pipelines", "n8n", "Zendesk", "Mitra Lab"],
  sec: ["OAuth 2.0", "JWT", "RBAC", "Kubernetes", "Rancher", "Helm", "Linux", "GitLab"],
};

export const content: Record<Lang, Content> = {
  pt: {
    nav: {
      about: "Sobre",
      skills: "Habilidades",
      projects: "Projetos",
      experience: "Experiência",
      education: "Formação",
      contact: "Contato",
    },
    hero: {
      greeting: "Olá, eu sou",
      title: "Software Engineer · Full Stack & IA Aplicada",
      location: "Uberlândia – MG, Brasil",
      pitch:
        "Construo APIs, integrações, pipelines de dados e interfaces — e coloco LLMs e agentes de IA para trabalhar em produção, com atenção a arquitetura, qualidade, segurança e custo.",
      ctaContact: "Entrar em contato",
      ctaResume: "Baixar currículo",
      available: "Aberto a novas oportunidades",
    },
    stats: [
      { value: "5+", label: "anos em sistemas ERP corporativos" },
      { value: "LLMs", label: "avaliação, agentes e Evals em produção" },
      { value: "Full Stack", label: "Java · Python · React · TypeScript" },
    ],
    about: {
      heading: "Sobre mim",
      paragraphs: [
        "Sou Software Engineer com atuação full stack e inteligência artificial aplicada, e mais de cinco anos de experiência em sistemas corporativos ERP. Desenvolvo APIs, integrações, pipelines de dados e interfaces com Java, Python, FastAPI, React e TypeScript.",
        "Trabalho com LLMs, agentes de IA, engenharia de prompt e de contexto, avaliação de modelos e desenvolvimento assistido por IA — sempre considerando arquitetura, qualidade, segurança e custos. Tenho bagagem sólida em bancos de dados relacionais e em regras de negócio fiscais e tributárias.",
      ],
    },
    skills: {
      heading: "Habilidades técnicas",
      intro: "Ferramentas e práticas que uso no dia a dia.",
      groups: [
        { title: "Engenharia de software", items: [...skillItems.eng, "Arquitetura de software", "Documentação técnica", "Testes automatizados e regressivos"] },
        { title: "Back-end e front-end", items: skillItems.full },
        { title: "IA aplicada e agentes", items: [...skillItems.ai, "Orquestração de agentes"] },
        { title: "Engenharia assistida por IA", items: [...skillItems.aiEng, "Especificações e contexto para agentes", "Revisão e validação de código"] },
        { title: "LLMOps e avaliação", items: [...skillItems.llmops, "Versionamento de prompts", "Testes de regressão", "Critérios de aprovação", "Auditoria de tokens", "Controle de custos"] },
        { title: "Dados e automação", items: [...skillItems.data, "Ingestão incremental"] },
        { title: "Segurança e infraestrutura", items: [...skillItems.sec, "Gestão de credenciais", "Revisão de segurança", "Privacidade e retenção de dados"] },
      ],
    },
    projects: {
      heading: "Projetos em destaque",
      intro: "Iniciativas que desenvolvi ou conduzi na Sankhya, no time de Service Desk e Inovação em Customer Experience.",
      items: [
        {
          name: "CX Quality",
          tag: "Plataforma de avaliação com IA",
          description:
            "Avaliação automatizada de tickets fechados do Zendesk com LLMs e critérios ponderados configuráveis pela área de negócio. Versionamento de prompts, laboratório de comparação entre versões, testes regressivos, Quality Gates, RBAC e retenção de registros.",
          stack: ["LLMs", "Evals", "RBAC", "Design System", "Claude Code"],
        },
        {
          name: "Central de Dados",
          tag: "Engenharia e orquestração de dados",
          description:
            "Ingestão incremental do Zendesk e da CallWe com agendamento, controle de concorrência e validação de completude antes da avaliação por IA. Pipeline de transcrição de chamadas e auditoria da integração CallWe–Zendesk.",
          stack: ["ETL/ELT", "Data Pipelines", "Zendesk API", "CallWe"],
        },
        {
          name: "SD Copilot",
          tag: "Automação com agentes de IA",
          description:
            "Automação em n8n com agentes Gemini e API da BIA para publicar soluções diretamente nos tickets do Zendesk, incluindo o diagnóstico de falhas de autenticação JWT.",
          stack: ["n8n", "Gemini", "Agentic AI", "JWT"],
        },
        {
          name: "Painel SEFAZ",
          tag: "Monitoramento de disponibilidade",
          description:
            "Painel de disponibilidade dos serviços da SEFAZ, com API em FastAPI consumida pelo SD Copilot para contextualizar o atendimento.",
          stack: ["Python", "FastAPI", "REST"],
        },
        {
          name: "Framework de testes do ERP",
          tag: "Qualidade e automação",
          description:
            "Framework de testes automatizados com arquitetura em camadas e cenários declarativos em YAML, cobrindo a matriz fiscal por UF, contribuinte e TOP.",
          stack: ["Testes automatizados", "YAML", "Arquitetura em camadas"],
        },
        {
          name: "Revisão de segurança n8n",
          tag: "Segurança em produção",
          description:
            "Revisão de workflows n8n em produção, identificando credenciais expostas, riscos de privacidade e fragilidades na leitura de respostas de LLMs.",
          stack: ["Security Review", "Privacidade", "LLMs"],
        },
      ],
    },
    experience: {
      heading: "Experiência profissional",
      jobs: [
        {
          role: "Software Engineer I",
          company: "Sankhya",
          period: "08/2025 – Atual",
          context: "Service Desk e Inovação em Customer Experience",
          groups: [
            {
              title: "CX Quality · Plataforma de avaliação com IA",
              items: [
                "Desenvolvo a plataforma de avaliação automatizada de tickets fechados do Zendesk com LLMs, critérios ponderados e configuráveis pela área de negócio.",
                "Evoluí o motor de avaliação com versionamento de prompts, laboratório de comparação entre versões, testes regressivos e critérios de aprovação (Quality Gates).",
                "Implementei controles de acesso por perfil (RBAC), retenção e proteção de registros; conduzo a evolução de interfaces com Design System.",
                "Utilizo desenvolvimento assistido por Claude Code, documentação de contexto e validação de entregas; auditei consumo de tokens para controle de custos.",
              ],
            },
            {
              title: "Central de Dados · Engenharia e orquestração de dados",
              items: [
                "Projetei a ingestão incremental do Zendesk e da CallWe, com agendamento, controle de concorrência e validação de completude antes da avaliação por IA.",
                "Estruturei o pipeline de transcrição de chamadas e auditei a integração CallWe–Zendesk, encaminhando falhas ao fornecedor.",
              ],
            },
            {
              title: "Integrações, automação, segurança e sustentação",
              items: [
                "SD Copilot: automação em n8n com agentes Gemini e API da BIA para publicar soluções nos tickets do Zendesk; diagnóstico de falha de autenticação JWT.",
                "Sankhya Service Bridge (Java): análise e correção de falhas em produção.",
                "Painel de disponibilidade da SEFAZ, com API em FastAPI consumida pelo SD Copilot.",
                "Framework de testes automatizados do ERP com arquitetura em camadas e cenários declarativos em YAML, cobrindo a matriz fiscal (UF, contribuinte e TOP).",
                "Revisão de segurança de workflows n8n em produção, identificando credenciais expostas, riscos de privacidade e fragilidades na leitura de respostas de LLMs.",
                "Diagnóstico fiscal em bases de clientes: CFOP, crédito de ICMS, ECD e tags IBS/CBS em XML de NFS-e.",
              ],
            },
          ],
        },
        {
          role: "Analista de Sistemas",
          company: "Linx",
          period: "03/2021 – 03/2025",
          groups: [
            {
              items: [
                "Criei pipelines e dashboards em Python (Pandas, scikit-learn) para identificar divergências de valores em bases do ERP.",
                "Administrei bases PostgreSQL, MySQL e Firebird e diagnostiquei falhas em produção com o time de desenvolvimento.",
                "Atuei em suporte N2/N3 e análise das rotinas fiscais do ERP EMSys: ICMS, PIS/COFINS, ISS, DIFAL, SPED, SINTEGRA, DIEF e SCANC.",
              ],
            },
          ],
        },
      ],
    },
    education: {
      heading: "Formação e certificações",
      degree: "Bacharelado em Sistemas de Informação",
      school: "Faculdade UNA de Uberlândia",
      date: "Concluído em 07/2023",
      certsHeading: "Cursos e certificações",
      certs: [
        {
          issuer: "Anthropic · Claude Academy",
          detail: "Building with the Claude API (9 h), Claude Code 101, Claude 101, Claude Cowork e Claude Tag",
          date: "10/2026",
        },
        {
          issuer: "Udemy",
          detail: "Java – Programação Orientada a Objetos, Arquitetura de Software, Oracle e Inteligência Artificial",
          date: "07/2026",
        },
        { issuer: "Udemy", detail: "React e GitLab", date: "05/2026" },
        { issuer: "Udemy", detail: "Cientista de Dados Completo", date: "06/2025" },
      ],
      langHeading: "Idiomas",
      lang: "Inglês intermediário (leitura técnica e documentação)",
    },
    contact: {
      heading: "Vamos conversar?",
      text: "Estou aberto a oportunidades em engenharia de software, IA aplicada e dados. Me mande uma mensagem.",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      resume: "Currículo (PDF)",
    },
    footer: "Feito com React, TypeScript e Tailwind CSS.",
  },

  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      title: "Software Engineer · Full Stack & Applied AI",
      location: "Uberlândia, MG, Brazil",
      pitch:
        "I build APIs, integrations, data pipelines and user interfaces — and put LLMs and AI agents to work in production, with a focus on architecture, quality, security and cost.",
      ctaContact: "Get in touch",
      ctaResume: "Download resume",
      available: "Open to new opportunities",
    },
    stats: [
      { value: "5+", label: "years in enterprise ERP systems" },
      { value: "LLMs", label: "evaluation, agents and Evals in production" },
      { value: "Full Stack", label: "Java · Python · React · TypeScript" },
    ],
    about: {
      heading: "About me",
      paragraphs: [
        "I'm a Software Engineer specializing in full-stack development and applied artificial intelligence, with over five years of experience in enterprise ERP systems. I develop APIs, integrations, data pipelines and user interfaces using Java, Python, FastAPI, React and TypeScript.",
        "My work includes LLMs, AI agents, prompt and context engineering, model evaluation and AI-assisted development — with a focus on architecture, quality, security and cost efficiency. I'm experienced in relational databases and complex tax-related business rules.",
      ],
    },
    skills: {
      heading: "Technical skills",
      intro: "Tools and practices I use every day.",
      groups: [
        { title: "Software engineering", items: [...skillItems.eng, "Software architecture", "Technical documentation", "Automated & regression testing"] },
        { title: "Back-end & front-end", items: skillItems.full },
        { title: "Applied AI & agents", items: [...skillItems.ai, "Agent orchestration"] },
        { title: "AI-assisted engineering", items: [...skillItems.aiEng, "Agent specs & context", "Code review & validation"] },
        { title: "LLMOps & evaluation", items: [...skillItems.llmops, "Prompt versioning", "Regression testing", "Acceptance criteria", "Token usage auditing", "Cost control"] },
        { title: "Data & automation", items: [...skillItems.data, "Incremental ingestion"] },
        { title: "Security & infrastructure", items: [...skillItems.sec, "Credential management", "Security reviews", "Data privacy & retention"] },
      ],
    },
    projects: {
      heading: "Featured projects",
      intro: "Initiatives I built or led at Sankhya, on the Service Desk and Customer Experience Innovation team.",
      items: [
        {
          name: "CX Quality",
          tag: "AI-powered evaluation platform",
          description:
            "Automated evaluation of closed Zendesk tickets using LLMs and weighted, business-configurable criteria. Prompt versioning, a side-by-side version testing lab, regression tests, quality gates, RBAC and record retention.",
          stack: ["LLMs", "Evals", "RBAC", "Design System", "Claude Code"],
        },
        {
          name: "Data Hub",
          tag: "Data engineering & orchestration",
          description:
            "Incremental ingestion from Zendesk and CallWe with scheduling, concurrency control and completeness checks before AI evaluation. Call transcription pipeline and an audit of the CallWe–Zendesk integration.",
          stack: ["ETL/ELT", "Data Pipelines", "Zendesk API", "CallWe"],
        },
        {
          name: "SD Copilot",
          tag: "AI agent automation",
          description:
            "n8n automation with Gemini agents and the BIA API that publishes solutions straight to Zendesk tickets, including diagnosing JWT authentication failures.",
          stack: ["n8n", "Gemini", "Agentic AI", "JWT"],
        },
        {
          name: "SEFAZ Dashboard",
          tag: "Availability monitoring",
          description:
            "Availability dashboard for SEFAZ (Brazilian state tax authority) services, with a FastAPI API consumed by SD Copilot to give support agents context.",
          stack: ["Python", "FastAPI", "REST"],
        },
        {
          name: "ERP testing framework",
          tag: "Quality & automation",
          description:
            "Automated testing framework with a layered architecture and declarative YAML scenarios covering tax combinations by state, taxpayer status and transaction type (TOP).",
          stack: ["Automated testing", "YAML", "Layered architecture"],
        },
        {
          name: "n8n security review",
          tag: "Production security",
          description:
            "Security review of production n8n workflows, identifying exposed credentials, privacy risks and weaknesses in LLM response handling.",
          stack: ["Security review", "Privacy", "LLMs"],
        },
      ],
    },
    experience: {
      heading: "Professional experience",
      jobs: [
        {
          role: "Software Engineer I",
          company: "Sankhya",
          period: "Aug 2025 – Present",
          context: "Service Desk and Customer Experience Innovation",
          groups: [
            {
              title: "CX Quality · AI-powered evaluation platform",
              items: [
                "Develop an automated platform for evaluating closed Zendesk tickets using LLMs and weighted, business-configurable criteria.",
                "Enhanced the evaluation engine with prompt versioning, a comparative testing environment for different versions, regression tests and quality gates.",
                "Implemented role-based access control (RBAC), record retention and protection; lead interface improvements using a design system.",
                "Use Claude Code for AI-assisted development, context documentation and deliverable validation; audited token usage to control costs.",
              ],
            },
            {
              title: "Data Hub · Data engineering & orchestration",
              items: [
                "Designed incremental data ingestion from Zendesk and CallWe, including scheduling, concurrency control and completeness checks before AI evaluation.",
                "Developed the call transcription pipeline architecture and audited the CallWe–Zendesk integration, escalating issues to the vendor.",
              ],
            },
            {
              title: "Integrations, automation, security & production support",
              items: [
                "SD Copilot: built n8n automation with Gemini agents and the BIA API to publish solutions to Zendesk tickets; diagnosed JWT authentication failures.",
                "Sankhya Service Bridge (Java): analyzed and resolved production issues.",
                "Developed a SEFAZ (Brazilian state tax authority) availability dashboard with a FastAPI API consumed by SD Copilot.",
                "Developed an automated ERP testing framework with layered architecture and declarative YAML scenarios covering tax combinations (state, taxpayer status and transaction type/TOP).",
                "Reviewed production n8n workflows for security, identifying exposed credentials, privacy risks and weaknesses in LLM response handling.",
                "Investigated tax-related issues in customer databases: CFOP, ICMS tax credits, ECD and IBS/CBS tags in NFS-e XML files.",
              ],
            },
          ],
        },
        {
          role: "Systems Analyst",
          company: "Linx",
          period: "Mar 2021 – Mar 2025",
          groups: [
            {
              items: [
                "Built Python data pipelines and dashboards (Pandas, scikit-learn) to identify value discrepancies in ERP databases.",
                "Administered PostgreSQL, MySQL and Firebird databases and diagnosed production issues with the development team.",
                "Provided Tier 2/Tier 3 support and analyzed tax routines in the EMSys ERP: ICMS, PIS/COFINS, ISS, DIFAL, SPED, SINTEGRA, DIEF and SCANC.",
              ],
            },
          ],
        },
      ],
    },
    education: {
      heading: "Education & certifications",
      degree: "Bachelor's Degree in Information Systems",
      school: "Faculdade UNA de Uberlândia",
      date: "Completed Jul 2023",
      certsHeading: "Courses & certifications",
      certs: [
        {
          issuer: "Anthropic · Claude Academy",
          detail: "Building with the Claude API (9 hours), Claude Code 101, Claude 101, Claude Cowork and Claude Tag",
          date: "Oct 2026",
        },
        {
          issuer: "Udemy",
          detail: "Java – Object-Oriented Programming, Software Architecture, Oracle and Artificial Intelligence",
          date: "Jul 2026",
        },
        { issuer: "Udemy", detail: "React and GitLab", date: "May 2026" },
        { issuer: "Udemy", detail: "Complete Data Scientist", date: "Jun 2025" },
      ],
      langHeading: "Languages",
      lang: "English: intermediate (technical reading and documentation)",
    },
    contact: {
      heading: "Let's talk",
      text: "I'm open to opportunities in software engineering, applied AI and data. Feel free to reach out.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      resume: "Resume (PDF)",
    },
    footer: "Built with React, TypeScript and Tailwind CSS.",
  },
};
