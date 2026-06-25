export interface Project {
  title: string
  description: string
  tech: string[]
  url?: string
  github: string
  category: 'fullstack' | 'frontend' | 'ai' | 'tool' | 'backend'
  highlight?: boolean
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

export const skills = {
  frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Material UI', 'shadcn/ui', 'Bulma', 'Redux Toolkit', 'Zustand', 'Recharts', 'Three.js'],
  backend: ['Node.js', 'Express', 'Java', 'Spring Boot', 'Python', 'Firebase', 'SQL Server'],
  tools: ['Vite', 'Git', 'Playwright', 'Vitest', 'ESLint', 'Vercel', 'Netlify', 'Render'],
  ai: ['Google Gemini', 'LangGraph', 'RAG', 'Claude Code'],
}

export const profile = {
  name: 'Renan Augusto',
  fullName: 'Renan Augusto dos Santos',
  role: 'Desenvolvedor Frontend Senior',
  github: 'https://github.com/renanfrontend',
  linkedin: 'https://linkedin.com/in/renan-augusto-santos',
  email: 'renan.gabba@gmail.com',
  avatar: 'https://avatars.githubusercontent.com/u/146970438?v=4',
}
