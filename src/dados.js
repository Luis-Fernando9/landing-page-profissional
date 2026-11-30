export const pessoa = {
  nome: 'Luis Fernando da Silva Bento',
  titulo: 'Técnico em Informática',
  frase:
    'Desenvolvo sites e sistemas web e dou suporte técnico em computadores e redes.',
  cidade: 'Doutor Severiano, RN',
  ano: 2026,
  foto: '/public/foto-luis.svg',
  fotoAlt: 'Ilustração de um jovem de camisa azul diante de um sol amarelo',
}

export const menu = [
  { id: 1, texto: 'Sobre', href: '#sobre' },
  { id: 2, texto: 'Serviços', href: '#servicos' },
  { id: 3, texto: 'Habilidades', href: '#habilidades' },
  { id: 4, texto: 'Projetos', href: '#projetos' },
  { id: 5, texto: 'Trajetória', href: '#trajetoria' },
  { id: 6, texto: 'Contato', href: '#contato' },
]

export const sobre = {
  paragrafo:
    'Sou de Doutor Severiano, no Rio Grande do Norte, e estudo no curso Técnico Integrado em Informática do IFRN, campus Pau dos Ferros. No curso aprendi a programar, a montar projetos em equipe e a publicar o que construo na internet. Meu objetivo é conseguir o primeiro estágio em desenvolvimento web e continuar aprendendo na prática.',
}

export const servicos = [
  {
    id: 1,
    nome: 'Criação de sites',
    descricao:
      'Páginas simples e sites responsivos que funcionam bem no celular.',
  },
  {
    id: 2,
    nome: 'Sistemas web',
    descricao:
      'Telas em React que se conectam a uma API para cadastrar e consultar dados.',
  },
  {
    id: 3,
    nome: 'Manutenção de computadores',
    descricao:
      'Limpeza, formatação, instalação de programas e troca de peças.',
  },
  {
    id: 4,
    nome: 'Redes e suporte técnico',
    descricao:
      'Configuração de redes domésticas e pequenas, e ajuda no uso do dia a dia.',
  },
]

export const habilidades = [
  {
    id: 1,
    grupo: 'Desenvolvimento',
    itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Python'],
  },
  {
    id: 2,
    grupo: 'Infraestrutura',
    itens: ['Redes de computadores', 'Montagem e manutenção', 'Sistemas operacionais'],
  },
  {
    id: 3,
    grupo: 'Ferramentas',
    itens: ['Git e GitHub', 'VS Code', 'Vite', 'Vercel'],
  },
  {
    id: 4,
    grupo: 'Comportamentais',
    itens: ['Trabalho em equipe', 'Comunicação', 'Organização', 'Vontade de aprender'],
  },
]

export const projetos = [
  {
    id: 1,
    nome: 'Ótica Support',
    descricao:
      'Site de uma ótica com catálogo de óculos de sol, carrinho, checkout e agendamento de consultas de vista. Esta é a parte visual, que usa a API do projeto.',
    tecnologias: ['React', 'Vite', 'React Router', 'Tailwind CSS'],
    imagem: '/projeto-otica.svg',
    imagemAlt: 'Capa azul-esverdeada do projeto Ótica Support, com o texto Loja e agendamento',
    codigo: 'https://github.com/Limalls/Otica_Support_Front',
    online: '',
  },
  {
    id: 2,
    nome: 'Vitalidade Academia',
    descricao:
      'API do projeto da disciplina de PDS para uma academia. Guarda os dados em banco e cuida da parte de segurança do acesso.',
    tecnologias: ['Python', 'API', 'SQLite'],
    imagem: '/projeto-vitalidade.svg',
    imagemAlt: 'Capa azul-escura do projeto Vitalidade Academia, com o texto API da academia',
    codigo: 'https://github.com/Vitalidade-Academia/vitalidade-academia-api',
    online: '',
  },
  {
    id: 3,
    nome: 'Achados IFRN',
    descricao:
      'Sistema web para registrar e procurar objetos achados e perdidos no IFRN.',
    tecnologias: ['JavaScript', 'Web'],
    imagem: '/projeto-achados.svg',
    imagemAlt: 'Capa verde do projeto Achados IFRN, com o texto Achados e perdidos',
    codigo: 'https://github.com/Luis-Fernando9/achados-ifrn',
    online: '',
  },
]

export const trajetoria = [
  {
    id: 1,
    marco: 'Entrada no curso',
    descricao:
      'Comecei o Técnico Integrado em Informática no IFRN, campus Pau dos Ferros.',
  },
  {
    id: 2,
    marco: 'Primeiros projetos',
    descricao:
      'Escrevi as primeiras páginas em HTML e CSS e os primeiros programas em lógica de programação.',
  },
  {
    id: 3,
    marco: 'Projeto Integrador',
    descricao:
      'Trabalhei em equipe para criar um sistema completo, do banco de dados às telas.',
  },
  {
    id: 4,
    marco: 'Próximos passos',
    descricao:
      'Conseguir o primeiro estágio em desenvolvimento web e aprofundar meus estudos em React e APIs.',
  },
]

export const contatos = [
  {
    id: 1,
    nome: 'E-mail',
    texto: 'b,luis@escolar,ifrn,edu,br',
    href: 'mailto:b,luis@escolar,ifrn,edu,br',
  },
  {
    id: 2,
    nome: 'LinkedIn',
    texto: 'https://profile.indeed.com/?hl=pt_BR&co=BR&from=gnav-menu-homepage', 
    href: 'https://profile.indeed.com/?hl=pt_BR&co=BR&from=gnav-menu-homepage',
  },
  {
    id: 3,
    nome: 'GitHub',
    texto: 'github.com/Luis-Fernando9',
    href: 'https://github.com/Luis-Fernando9',
  },
]
