/**
 * ============================================================
 *  CONTEÚDO DO SITE — edite tudo aqui.
 *  Textos entre [colchetes] são placeholders para trocar.
 *  Cada texto tem versão em português (pt) e inglês (en).
 * ============================================================
 */
import type { L } from '@/lib/utils';

export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  email: string;
  location: L;
  timezone: string;
  /** Ex.: '/images/portrait.jpg' — deixe vazio para usar o placeholder gerado. */
  portrait?: string;
  intro: L;
  /** Palavras entre *asteriscos* ganham destaque em itálico colorido. */
  manifesto: L;
  bio: L<string[]>;
  stats: { value: number; suffix?: string; label: L }[];
};

export const profile: Profile = {
  name: 'Rodrigo Justo',
  firstName: 'Rodrigo',
  lastName: 'Justo',
  initials: 'RJ',
  email: 'rodrigojst22@gmail.com',
  location: { pt: 'Lagoa Grande, MG', en: 'Lagoa Grande, Brazil' },
  timezone: 'America/Sao_Paulo',
  portrait: '/images/portrait.webp',
  intro: {
    pt: 'Sou eletricista e desenvolvedor. Minha formação em Eletrotécnica me levou à automação. Hoje estudo Análise e Desenvolvimento de Sistemas e construo interfaces para a web, sempre com IA como copiloto.',
    en: 'I am an electrician and a developer. My training in electrotechnics led me to automation. Today I study Systems Analysis and Development and build interfaces for the web, always with AI as my copilot.',
  },
  manifesto: {
    pt: 'Acredito que a *interface* é onde a engenharia encontra a *emoção*. Escrevo código como quem desenha: cada pixel, cada milissegundo de animação e cada linha tem um *porquê*. Estou buscando minha *primeira oportunidade* para construir produtos que as pessoas lembrem.',
    en: 'I believe the *interface* is where engineering meets *emotion*. I write code the way designers draw: every pixel, every millisecond of motion and every line has a *reason*. I am looking for my *first opportunity* to build products people remember.',
  },
  bio: {
    pt: [
      'Sou técnico em Eletrotécnica pelo IFTM — Campus Patos de Minas e estudo Análise e Desenvolvimento de Sistemas no IFTM — Campus Paracatu.',
      'Da elétrica veio minha paixão por automação: transformar tarefas repetitivas em sistemas que funcionam sozinhos. No software, levo isso do design ao deploy — pensar a experiência, prototipar a animação e escrever o código que faz tudo rodar liso.',
      'Gosto de interfaces simples, rápidas e acessíveis — com animações que ajudam, sem atrapalhar.',
      'Sou entusiasta de IA: todos os projetos daqui foram feitos com ela como copiloto. Eu defino o problema e o caminho, reviso e testo; a IA acelera a execução.',
    ],
    en: [
      'I am an electrotechnical technician from IFTM — Patos de Minas campus, and I study Systems Analysis & Development at IFTM — Paracatu campus.',
      'Electrical work gave me my passion for automation: turning repetitive tasks into systems that run on their own. In software I carry that from design to deploy — shaping the experience, prototyping the motion and writing the code that keeps it all running smoothly.',
      'I like simple, fast and accessible interfaces — with motion that helps instead of getting in the way.',
      'I am an AI enthusiast: every project here was built with AI as a copilot. I define the problem and the approach, review and test; AI speeds up the execution.',
    ],
  },
  stats: [
    { value: 5, label: { pt: 'projetos publicados', en: 'published projects' } },
    { value: 1320, label: { pt: 'horas de curso técnico', en: 'hours of technical training' } },
    { value: 100, suffix: '%', label: { pt: 'feitos com IA', en: 'built with AI' } },
  ],
};

export type Social = { name: string; handle: string; href: string };

export const socials: Social[] = [
  { name: 'GitHub', handle: '@Rodrigosx7', href: 'https://github.com/Rodrigosx7' },
  { name: 'LinkedIn', handle: 'Rodrigo Justo da Silva', href: 'https://www.linkedin.com/in/rodrigojustoo' },
  { name: 'Instagram', handle: '@rodrigo_justo7', href: 'https://www.instagram.com/rodrigo_justo7' },
  { name: 'WhatsApp', handle: '+55 34 99819-9811', href: 'https://wa.me/5534998199811' },
];

export type Study = {
  /** Opcional: ex. { pt: '2024 — atual', en: '2024 — present' } */
  period?: L;
  title: L;
  institution: string;
  description: L;
  tags: string[];
  status: 'progress' | 'done';
};

export const studies: Study[] = [
  {
    period: { pt: '2024 — atual', en: '2024 — present' },
    title: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis & Development' },
    institution: 'IFTM — Campus Paracatu',
    description: {
      pt: 'Graduação tecnológica focada em programação, banco de dados e engenharia de software.',
      en: 'Technology degree focused on programming, databases and software engineering.',
    },
    tags: ['Programação', 'Banco de dados', 'Eng. de software'],
    status: 'progress',
  },
  {
    title: { pt: 'Técnico em Eletrotécnica', en: 'Electrotechnical Technician' },
    institution: 'IFTM — Campus Patos de Minas',
    period: { pt: '2022 — 2023', en: '2022 — 2023' },
    description: {
      pt: 'Curso técnico de 1.320 h com estágio: instalações elétricas residenciais e industriais, comandos e máquinas elétricas, automação com CLP e projeto elétrico no computador. Foi onde nasceu minha paixão por automação.',
      en: '1,320-hour technical program with an internship: residential and industrial wiring, motor controls and electrical machines, PLC automation and computer-aided electrical design. It is where my passion for automation began.',
    },
    tags: ['Instalações elétricas', 'Comandos elétricos', 'Automação com CLP', 'Projeto elétrico (CAD)', 'Lógica de programação'],
    status: 'done',
  },
];

export const skills: string[] = ['HTML', 'CSS', 'C#', 'Java', 'PostgreSQL'];

export type Project = {
  slug: string;
  title: L;
  category: L;
  year: string;
  role: L;
  stack: string[];
  /** Duas cores (hex de 6 dígitos) usadas na arte gerada enquanto não há imagem. */
  colors: readonly [string, string];
  /** Ex.: '/images/project-nebula.jpg' (16:10, 2400×1500). */
  image?: string;
  summary: L;
  challenge: L;
  solution: L;
  learnings: L;
  links: { live?: string; repo?: string };
};

export const projects: Project[] = [
  {
    slug: 'portal-eletrico',
    title: { pt: 'Portal Elétrico', en: 'Portal Elétrico' },
    category: { pt: 'Sistema de gestão (SaaS)', en: 'Management system (SaaS)' },
    year: '2026',
    role: { pt: 'Design & desenvolvimento', en: 'Design & development' },
    stack: ['JavaScript', 'HTML', 'CSS', 'Netlify'],
    colors: ['#f5c04a', '#1e3a5f'],
    image: '/images/project-portal-eletrico.jpg',
    summary: {
      pt: 'Gestão para empresas elétricas: do orçamento ao recebimento — clientes, propostas, ordens de serviço, materiais e financeiro.',
      en: 'Management for electrical companies, from quote to payment: clients, proposals, work orders, materials and finances.',
    },
    challenge: {
      pt: 'Eletricistas perdem tempo com orçamentos no papel, materiais anotados em qualquer lugar e pagamentos sem controle.',
      en: 'Electricians lose time with paper quotes, materials written down anywhere and payments without control.',
    },
    solution: {
      pt: 'Um portal com área do cliente e login (incluindo Google) que organiza o fluxo Orçar → Executar → Receber numa rotina simples para o campo e o escritório.',
      en: 'A portal with a client area and login (including Google) that organizes the Quote → Execute → Get paid flow into a simple routine for field and office.',
    },
    learnings: {
      pt: 'Unir minha experiência em elétrica com software: entender o problema real antes de escrever código.',
      en: 'Combining my electrical background with software: understanding the real problem before writing code.',
    },
    links: { live: 'https://eletricaweb.netlify.app' },
  },
  {
    slug: 'sg-camisas',
    title: { pt: 'SG Camisas de Time', en: 'SG Football Jerseys' },
    category: { pt: 'Loja virtual', en: 'Online store' },
    year: '2026',
    role: { pt: 'Design & desenvolvimento', en: 'Design & development' },
    stack: ['Next.js', 'Vercel', 'WhatsApp'],
    colors: ['#e11d2e', '#111111'],
    image: '/images/project-sg-camisas.jpg',
    summary: {
      pt: 'Catálogo de camisas de time com carrinho e pedido finalizado pelo WhatsApp, para uma loja de Lagoa Grande.',
      en: 'Football jersey catalog with a cart and orders completed through WhatsApp, for a store in Lagoa Grande.',
    },
    challenge: {
      pt: 'A loja vendia só pelo boca a boca e precisava mostrar os modelos e tamanhos de forma organizada.',
      en: 'The store sold only by word of mouth and needed to show models and sizes in an organized way.',
    },
    solution: {
      pt: 'Catálogo por categoria (Brasileirão, Europeus, Seleções), carrinho e envio do pedido direto para o WhatsApp do vendedor, com área do lojista.',
      en: 'Catalog by category (Brazilian league, European clubs, national teams), a cart and orders sent straight to the seller’s WhatsApp, plus a store-owner area.',
    },
    learnings: {
      pt: 'Fazer um site para um cliente de verdade: ouvir o que ele precisa e entregar algo simples de usar.',
      en: 'Building a site for a real client: listening to what they need and delivering something simple to use.',
    },
    links: { live: 'https://sgcamisas.vercel.app' },
  },
  {
    slug: 'truco-da-casa',
    title: { pt: 'Truco da Casa', en: 'Truco da Casa' },
    category: { pt: 'Jogo online multiplayer', en: 'Online multiplayer game' },
    year: '2026',
    role: { pt: 'Design & desenvolvimento', en: 'Design & development' },
    stack: ['React', 'WebSocket', 'Vercel'],
    colors: ['#7a1428', '#1f4d36'],
    image: '/images/project-truco-da-casa.jpg',
    summary: {
      pt: 'Truco online para jogar com os amigos: cria a mesa, manda o convite e joga 1×1 ou em duplas, sem download nem cadastro.',
      en: 'Online truco to play with friends: create a table, send the invite and play 1v1 or in pairs, no download or sign-up.',
    },
    challenge: {
      pt: 'Levar o truco de mesa para o navegador mantendo o clima de jogo entre amigos e tudo sincronizado em tempo real.',
      en: 'Bringing table truco to the browser while keeping the friends-around-a-table feel and everything synced in real time.',
    },
    solution: {
      pt: 'Salas em tempo real com convite por link, lista de salas abertas, modos normal e personalizado (fotos e áudios da turma) e mesas temáticas.',
      en: 'Real-time rooms with link invites, a list of open rooms, normal and custom modes (the group’s photos and audio) and themed tables.',
    },
    learnings: {
      pt: 'Sincronizar estado de jogo entre vários jogadores e desenhar uma interface com personalidade.',
      en: 'Syncing game state across several players and designing an interface with personality.',
    },
    links: { live: 'https://truco-da-casa.vercel.app' },
  },
  {
    slug: 'portallive',
    title: { pt: 'PortalLive', en: 'PortalLive' },
    category: { pt: 'Compartilhamento de tela', en: 'Screen sharing' },
    year: '2026',
    role: { pt: 'Design & desenvolvimento', en: 'Design & development' },
    stack: ['WebRTC', 'Node.js', 'Render', 'Windows'],
    colors: ['#3ddc97', '#0b2a33'],
    image: '/images/project-portallive.jpg',
    summary: {
      pt: 'Compartilhe sua tela em Full HD com amigos: salas criadas em segundos, chat e áudio, direto do navegador ou no app para Windows.',
      en: 'Share your screen in Full HD with friends: rooms in seconds, chat and audio, right from the browser or the Windows app.',
    },
    challenge: {
      pt: 'Transmitir tela com boa qualidade e baixa latência sem obrigar ninguém a instalar nada.',
      en: 'Streaming a screen with good quality and low latency without forcing anyone to install anything.',
    },
    solution: {
      pt: 'Transmissão ponto a ponto com ajuste de resolução, FPS e taxa de bits, login com Google ou sem conta, e app para Windows.',
      en: 'Peer-to-peer streaming with adjustable resolution, FPS and bitrate, Google sign-in or no account, plus a Windows app.',
    },
    learnings: {
      pt: 'Lidar com mídia em tempo real, rede e qualidade de vídeo na prática.',
      en: 'Handling real-time media, networking and video quality in practice.',
    },
    links: { live: 'https://portallive.onrender.com' },
  },
  {
    slug: 'este-portfolio',
    title: { pt: 'Este portfólio', en: 'This portfolio' },
    category: { pt: 'Site pessoal', en: 'Personal site' },
    year: '2026',
    role: { pt: 'Design & desenvolvimento', en: 'Design & development' },
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'next-intl', 'Resend'],
    colors: ['#ff8a3d', '#3b82f6'],
    summary: {
      pt: 'Portfólio bilíngue, limpo e rápido, com cards interativos e formulário de contato funcionando.',
      en: 'A clean, fast bilingual portfolio with interactive cards and a working contact form.',
    },
    challenge: {
      pt: 'Mostrar quem eu sou de forma direta, com boa aparência, sem pesar no celular.',
      en: 'Showing who I am in a direct way, looking good without being heavy on phones.',
    },
    solution: {
      pt: 'Layout simples, animações leves em CSS, versão PT/EN e envio de e-mail pela API do Next com Resend.',
      en: 'A simple layout, light CSS animations, PT/EN versions and e-mail sending through a Next API route with Resend.',
    },
    learnings: {
      pt: 'Internacionalização, acessibilidade, validação de formulários e deploy.',
      en: 'Internationalization, accessibility, form validation and deployment.',
    },
    links: { live: 'https://rodrigojusto.vercel.app', repo: 'https://github.com/Rodrigosx7/rodrigo-justo-portfolio' },
  },
];
