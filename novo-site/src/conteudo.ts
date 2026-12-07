// Todo o texto do site fica aqui. Reescreve do seu jeito: o resto do código só lê este arquivo.
// Onde tem "TODO" é um texto provisório que eu deixei pra você trocar.

export const pessoa = {
  nome: 'Guilherme Canina',
  apelido: 'guinino',
  cargo: 'desenvolvedor full stack',
  cidade: 'Amparo - SP',
  email: 'caninaguilherme33@gmail.com',
  github: 'https://github.com/GuilhermeCanina',
  linkedin: 'https://www.linkedin.com/in/guilhermecanina/',
  instagram: 'https://www.instagram.com/gui7337_/',
  curriculo: '/docs/curriculo-guilherme-canina.pdf',
};

// Frase curta do topo da página inicial.
export const chamada =
  'Desenvolvedor full stack júnior. Já coloquei um app em produção na Google Play, com API em C# e telas mobile. Busco oportunidades como Desenvolvedor de Software Júnior ou Estagiário em Desenvolvimento.';

// Cada item da lista vira um parágrafo do sobre.txt.
export const sobre = [
  'Sou desenvolvedor de software em formação, com foco em desenvolvimento web Full Stack. Minha formação inclui o curso técnico em Desenvolvimento de Sistemas pelo SENAI, onde tive contato com lógica de programação, desenvolvimento de aplicações e bancos de dados.',
  'Nos meus projetos pessoais e acadêmicos, trabalho principalmente com JavaScript, TypeScript, React, Node.js e Python. No front-end, desenvolvo interfaces utilizando React. No back-end, trabalho com Node.js e Express, incluindo a criação de APIs REST e integração com bancos de dados. Profissionalmente, na Build Solutions, desenvolvi endpoints de API em C# e telas de um app mobile publicado na Google Play.',
  'Também tenho contato com PostgreSQL, MySQL, Prisma ORM, Git e GitHub. Gosto de desenvolver projetos próprios porque é uma oportunidade de aplicar conceitos de programação, testar tecnologias e entender melhor cada etapa do desenvolvimento de software.',
  'Atualmente, meu foco é aprofundar meus conhecimentos em desenvolvimento Full Stack e buscar oportunidades como Desenvolvedor de Software Júnior ou Estagiário em Desenvolvimento.',
];

export const formacao = [
  { curso: 'Ciência da Computação', onde: 'UniFAJ', quando: 'fev. 2026 – atual' },
  { curso: 'Técnico em Desenvolvimento de Sistemas', onde: 'SENAI', quando: 'jan. 2024 – dez. 2025' },
];

export type Credencial = {
  nome: string;
  emissor: string;
  tipo: string;
  data: string;
  emblema: string;
  link?: string;
};

export const credenciais: Credencial[] = [
  {
    nome: 'AWS Data Visualization Demonstrated',
    emissor: 'AWS',
    tipo: 'microcredencial',
    data: 'out. 2026',
    emblema: '/img/aws-data-visualization-demonstrated.png',
  },
  {
    nome: 'Get started developing agents in Microsoft Foundry',
    emissor: 'Microsoft',
    tipo: 'Applied Skills',
    data: 'out. 2026',
    emblema: '/img/microsoft-applied-skills-badge.png',
    link: 'https://learn.microsoft.com/en-us/credentials/applied-skills/get-started-developing-agents-in-microsoft-foundry/',
  },
];

export const stack = {
  linguagens: ['C#', 'JavaScript', 'TypeScript', 'Python'],
  'front-end': ['React', 'Electron', 'HTML', 'CSS'],
  'back-end': ['Node.js', 'Express', 'Prisma', 'APIs REST'],
  bancos: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB'],
  ferramentas: ['Git', 'Docker', 'CI/CD'],
};

export type Projeto = {
  slug: string;
  arquivo: string; // nome que aparece no ícone
  titulo: string;
  tipo: string;
  status?: string;
  descricao: string;
  minhaParte?: string[];
  tags: string[];
  imagem?: { src: string; alt: string };
  links: { rotulo: string; href: string }[];
  nota?: string;
};

export const projetos: Projeto[] = [
  {
    slug: 'forca-de-vendas',
    arquivo: 'forca-de-vendas.app',
    titulo: 'Aplicativo de força de vendas',
    tipo: 'Profissional · Build Solutions',
    status: 'publicado na Google Play',
    descricao:
      'App mobile usado por equipes de vendas no dia a dia. Trabalhei nas duas pontas: nas telas do aplicativo e na API em C# que o abastece, do desenvolvimento até a publicação na loja.',
    minhaParte: [
      'Mobile: telas e funcionalidades do aplicativo.',
      'Backend: endpoints de API em C# e integração com o banco de dados.',
      'Entrega: testes, correções e preparação da versão publicada.',
    ],
    tags: ['C#', 'APIs REST', 'SQL', 'Mobile'],
    links: [],
    nota: 'Projeto privado de cliente: código, dados e detalhes internos não são públicos.',
  },
  {
    slug: 'kageshelf',
    arquivo: 'kageshelf.exe',
    titulo: 'KageShelf',
    tipo: 'Pessoal · código aberto',
    descricao:
      'App desktop que transforma uma pasta de episódios baixados numa biblioteca organizada para o Jellyfin. Mostra um plano para revisar antes de mexer em qualquer arquivo, copia com verificação SHA-256 sem alterar a origem e consegue desfazer a operação. Os dados dos animes vêm do AniList.',
    tags: ['Electron', 'React', 'TypeScript', 'Vitest', 'GitHub Actions'],
    imagem: {
      src: '/img/projetos/kageshelf.webp',
      alt: 'Tela do KageShelf com a prévia de uma biblioteca: 11 vídeos encontrados e a lista de episódios com o nome proposto para cada um',
    },
    links: [
      { rotulo: 'baixar', href: 'https://github.com/GuilhermeCanina/kageshelf/releases/latest' },
      { rotulo: 'código', href: 'https://github.com/GuilhermeCanina/kageshelf' },
    ],
  },
  {
    slug: 'synaplearn',
    arquivo: 'synaplearn',
    titulo: 'SynapLearn',
    tipo: 'TCC · SENAI 2025',
    descricao:
      'Plataforma de estudos gamificada: sessões cronometradas salvas no banco, relatórios de desempenho, medalhas por metas cumpridas e um chat com IA para tirar dúvidas. Login com autenticação JWT.',
    tags: ['React', 'Node.js', 'Express', 'Prisma', 'MySQL', 'JWT', 'IA'],
    imagem: {
      src: '/img/projetos/synaplearn.webp',
      alt: 'Página inicial do SynapLearn com o título Organize seus estudos com facilidade',
    },
    links: [
      { rotulo: 'abrir projeto', href: 'https://synaplearn.vercel.app/' },
      { rotulo: 'código', href: 'https://github.com/GuilhermeCanina/TCC-Senai2025' },
    ],
  },
  {
    slug: 'manga-reader',
    arquivo: 'manga-reader',
    titulo: 'Manga Reader',
    tipo: 'Pessoal',
    descricao:
      'Leitor de mangás em React e TypeScript que consome uma API pública para listar e exibir títulos, com foco na construção da interface e na integração com o serviço externo.',
    tags: ['React', 'TypeScript', 'Axios', 'API REST'],
    links: [{ rotulo: 'código', href: 'https://github.com/GuilhermeCanina/Manga-reader' }],
  },
  {
    slug: 'lanchonete',
    arquivo: 'lanchonete-delivery',
    titulo: 'Lanchonete Delivery',
    tipo: 'Avaliação prática · SENAI',
    descricao:
      'Sistema de pedidos para uma lanchonete: cadastro de pedidos, quadro de pedidos em execução e a caminho e histórico de finalizados salvo no navegador. Responsivo.',
    tags: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    imagem: {
      src: '/img/projetos/delivery.webp',
      alt: 'Tela do Lanchonete Delivery com formulário de pedido e colunas Em execução e A caminho',
    },
    links: [
      {
        rotulo: 'abrir projeto',
        href: 'https://guilhermecanina.github.io/pfe1-projeto-lanchonete-delivery-2025/pages/home.html',
      },
      { rotulo: 'código', href: 'https://github.com/GuilhermeCanina/pfe1-projeto-lanchonete-delivery-2025' },
    ],
  },
];

export const trabalho = [
  {
    cargo: 'Desenvolvedor Full Stack',
    empresa: 'Build Solutions',
    periodo: 'mar. 2026 – set. 2026',
    pontos: [
      'Telas e funcionalidades de um aplicativo mobile de força de vendas.',
      'Endpoints de API em C# e integração com banco de dados SQL.',
      'Testes e correções até a publicação do app na Google Play.',
    ],
  },
  {
    cargo: 'Aprendiz em Desenvolvimento de Sistemas',
    empresa: 'FILO S/A',
    periodo: 'out. 2024 – dez. 2025',
    pontos: ['Programa de aprendizagem em desenvolvimento de sistemas, em paralelo ao curso técnico do SENAI.'],
  },
];

// TODO: texto da janela de contato.
export const contato =
  'Estou aberto a novas oportunidades como desenvolvedor full stack. O jeito mais rápido de falar comigo é por e-mail ou LinkedIn.';

// TODO: a pasta "gostos" é sua. Troca este texto pelo que você curte (animes, mangás, músicas, jogos...).
export const gostos = {
  leiaMe: ['— em construção —', 'aqui vão as coisas que eu curto.'],
};

// TODO: o que aparece quando alguém abre a lixeira.
export const lixeira = {
  arquivo: 'portfolio-antigo.html',
  texto: ['a versão antiga deste site.', 'era roxa.'],
};

// Versão curta do sobre, pra página inicial (o texto completo continua no sobre.txt do navi).
// São frases do próprio sobre, só que juntas.
export const sobreCurto =
  'Sou desenvolvedor de software em formação, com foco em desenvolvimento web Full Stack. Gosto de desenvolver projetos próprios porque é uma oportunidade de aplicar conceitos de programação, testar tecnologias e entender melhor cada etapa do desenvolvimento de software.';

// Janela "propriedades" do navi (botão direito na área de trabalho) e o neofetch do terminal.
export const sistema = {
  nome: 'navi 1.4',
  feitoCom: ['Astro, React e TypeScript', 'CSS escrito à mão, sem framework'],
  hospedagem: 'GitHub Pages, publicado pelo GitHub Actions a cada push',
  codigo: 'https://github.com/GuilhermeCanina/GuilhermeCanina.github.io',
};
