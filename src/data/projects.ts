export interface Project {
  title: string
  description: string
  tech: string[]
  url?: string
  github: string
  category: 'fullstack' | 'frontend' | 'ai' | 'tool' | 'backend'
  highlight?: boolean
}

export interface Experience {
  role: string
  company: string
  type: string
  period: string
  location: string
  description: string
  tech: string[]
}

export interface Education {
  institution: string
  degree: string
  period: string
  description?: string
}

export const projects: Project[] = [
  {
    title: 'MWM Portal',
    description: 'Dashboard de BI para monitoramento em tempo real de operações agroindustriais. KPIs, gráficos interativos, relatórios de abastecimento e faturamento com RBAC.',
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Recharts', 'Vite', 'Bulma', 'Playwright'],
    url: 'https://mwm-portal.vercel.app',
    github: 'https://github.com/renanfrontend/mwm-portal',
    category: 'fullstack',
    highlight: true,
  },
  {
    title: 'Escudo Cidadão',
    description: 'Aplicação B2C de cibersegurança para proteger cidadãos contra fraudes digitais. Arquitetura fullstack com inteligência contra ameaças.',
    tech: ['React', 'TypeScript', 'Material UI', 'Node.js', 'Express', 'Vite'],
    url: 'https://escudo-cidadao.netlify.app',
    github: 'https://github.com/renanfrontend/escudo-cidadao',
    category: 'fullstack',
    highlight: true,
  },
  {
    title: 'Gemini Beyond Prompts',
    description: 'Plataforma de IA avançada integrando Google Gemini, RAG e LangGraph. Chat contextual, análise de documentos com busca semântica e agentes autônomos.',
    tech: ['Next.js', 'TypeScript', 'Google Gemini', 'LangGraph', 'Tailwind', 'shadcn/ui'],
    url: 'https://gemini-beyond-prompts.vercel.app',
    github: 'https://github.com/renanfrontend/gemini-beyond-prompts',
    category: 'ai',
    highlight: true,
  },
  {
    title: 'GasControl',
    description: 'Interface para gestão de consumo de gás em condomínios. Dashboard analítico, gerenciamento de medidores, alertas e temas claro/escuro.',
    tech: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Zustand', 'Recharts', 'Vite'],
    github: 'https://github.com/renanfrontend/gascontrol-frontend',
    category: 'frontend',
    highlight: true,
  },
  {
    title: 'Booksy Mate',
    description: 'Plataforma open-source de agendamento inspirada no Booksy. Conecta prestadores de serviço a clientes com gestão de agenda em tempo real.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Firebase'],
    github: 'https://github.com/renanfrontend/booksy-mate-app',
    category: 'fullstack',
  },
  {
    title: 'Insta Smart Unfollow',
    description: 'Ferramenta inteligente em Python para gerenciamento automatizado de seguidores no Instagram.',
    tech: ['Python'],
    github: 'https://github.com/renanfrontend/insta-smart-unfollow',
    category: 'tool',
  },
  {
    title: 'MWM Portal Backend',
    description: 'API backend em Java para o sistema MWM Portal de gestão agroindustrial.',
    tech: ['Java', 'Spring Boot', 'SQL Server'],
    github: 'https://github.com/renanfrontend/mwm-portal-backend',
    category: 'backend',
  },
  {
    title: 'Agenda Acadêmica TI',
    description: 'Sistema de agenda acadêmica para gestão de atividades e cronogramas universitários.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/renanfrontend/agenda-academica-ti',
    category: 'frontend',
  },
]

export const experiences: Experience[] = [
  {
    role: 'Desenvolvedor Frontend Sênior',
    company: 'MWM Motores e Geradores',
    type: 'Tempo integral',
    period: 'Set 2025 — Presente',
    location: 'São Paulo · Híbrido',
    description: 'Modernização de sistemas corporativos e logísticos (MWM Portal e Bio Plantas). Dashboards de logística e qualidade com Google Charts, migração de UI legada para Tailwind CSS e Shadcn/UI. Orquestração de infraestrutura Azure com Docker e Azure Container Apps. CI/CD via Azure DevOps.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Azure DevOps', 'Docker', 'Nginx', 'Spring Boot'],
  },
  {
    role: 'Desenvolvedor Frontend SR',
    company: 'Portal Telemedicina',
    type: 'Tempo integral',
    period: 'Out 2024 — Jan 2025',
    location: 'Barueri, SP · Remoto',
    description: 'Modelagem, documentação e implementação de interfaces responsivas com Angular. Foco em UI/UX, testes abrangentes e integração com APIs. CI/CD com GitHub Actions.',
    tech: ['Angular', 'TypeScript', 'HTML', 'CSS', 'GitHub Actions'],
  },
  {
    role: 'Desenvolvedor Frontend Pleno',
    company: 'Olos Tecnologia',
    type: 'Tempo integral',
    period: 'Out 2023 — Jun 2024',
    location: 'São Paulo · Presencial',
    description: 'Desenvolvimento de interfaces com React e Next.js. Implementação de práticas UI/UX, layouts responsivos, CI/CD e integração com APIs. Styled Components e Material UI.',
    tech: ['React', 'TypeScript', 'Next.js', 'Styled Components', 'Material UI', 'GitHub Actions'],
  },
  {
    role: 'Desenvolvedor Frontend Pleno',
    company: 'SAFIRA Soluções & Tecnologia',
    type: 'Tempo integral',
    period: 'Mar 2022 — Set 2023',
    location: 'São Paulo · Híbrido',
    description: 'Único frontend do projeto — definição de tecnologias e estruturação completa. Componentes reutilizáveis, autenticação JWT, Cloud AWS/Azure. Mentoria de devs júnior. Decisões técnicas de desempenho, escalabilidade e segurança.',
    tech: ['React', 'TypeScript', 'CSS', 'JWT', 'AWS', 'Azure', 'CI/CD'],
  },
  {
    role: 'Analista Desenvolvedor Frontend',
    company: 'Clude',
    type: 'Tempo integral',
    period: 'Fev 2020 — Mar 2022',
    location: 'São Paulo',
    description: 'Desenvolvimento de aplicações web responsivas com React.JS. HTML, CSS + Sass, Bootstrap, JavaScript, WordPress e Elementor. Foco em usabilidade e experiência do usuário.',
    tech: ['React', 'JavaScript', 'Sass', 'Bootstrap', 'WordPress', 'Git'],
  },
]

export const education: Education[] = [
  {
    institution: 'Universidade São Judas Tadeu',
    degree: 'Pós-graduação — Inteligência Artificial e Ciência de Dados',
    period: 'Jun 2026 — Cursando',
    description: 'Deep Learning, Big Data, Analytics e automação de sistemas inteligentes. Modelos de ML e redes neurais aplicados ao desenvolvimento de software.',
  },
  {
    institution: 'Universidade São Judas Tadeu',
    degree: 'Análise e Desenvolvimento de Sistemas',
    period: 'Jul 2025 — Jul 2026',
  },
]

export const skills = {
  frontend: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Material UI', 'shadcn/ui', 'Styled Components', 'Bulma', 'Sass', 'Redux Toolkit', 'Zustand', 'Recharts', 'Three.js'],
  backend: ['Node.js', 'Express', 'Java', 'Spring Boot', 'Python', 'Firebase', 'SQL Server', 'REST APIs'],
  cloud: ['Azure DevOps', 'Azure Container Apps', 'Docker', 'AWS', 'Nginx', 'Vercel', 'Netlify', 'Render'],
  tools: ['Git', 'GitHub Actions', 'CI/CD', 'Playwright', 'Vitest', 'ESLint', 'Vite', 'WordPress'],
  ai: ['Google Gemini', 'LangGraph', 'RAG', 'Claude Code', 'Deep Learning', 'Big Data'],
}

export const certifications = [
  'Interação Humano-Computador e UX — Universidade São Judas Tadeu',
  'Acessibilidade com React — Rocketseat',
  '75+ certificações em tecnologias frontend, backend e cloud',
]

export const profile = {
  name: 'Renan Augusto',
  fullName: 'Renan Augusto dos Santos',
  role: 'Senior Frontend Engineer',
  headline: 'Especialista em Ecossistema React, TypeScript & Next.js | Arquitetura de Software & Cloud (Azure DevOps)',
  location: 'São Paulo, Brasil',
  github: 'https://github.com/renanfrontend',
  linkedin: 'https://linkedin.com/in/renan-augusto-santos',
  email: 'renan.gabba@gmail.com',
  avatar: 'https://avatars.githubusercontent.com/u/146970438?v=4',
  connections: '500+',
  yearsExperience: '+5',
}
