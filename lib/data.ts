export type Lesson = {
  id: string
  title: string
  duration: string
  youtubeId: string
}

export type Module = {
  id: string
  title: string
  lessons: Lesson[]
}

export type Material = {
  id: string
  title: string
  pages: number
  size: string
}

export type Course = {
  id: string
  title: string
  description: string
  cover: string
  hours: number
  category: string
  instructor: string
  price: number
  checkoutUrl: string
  modules: Module[]
  materials: Material[]
}

export type Product = {
  id: string
  name: string
  description: string
  image: string
  price: number
  checkoutUrl: string
  tag?: string
}

export type Notification = {
  id: string
  title: string
  body: string
  time: string
  read: boolean
}

export const STUDENT = {
  name: 'Mariana Souza',
  email: 'mariana.souza@email.com',
  username: 'mariana.souza',
  phone: '(11) 98765-4321',
  city: 'São Paulo, SP',
  memberSince: 'março de 2026',
}

function lessons(prefix: string, items: [string, string, string][]): Lesson[] {
  return items.map(([title, duration, youtubeId], i) => ({
    id: `${prefix}-${i + 1}`,
    title,
    duration,
    youtubeId,
  }))
}

export const COURSES: Course[] = [
  {
    id: 'seguranca-informacao',
    title: 'Formação Completa em Segurança da Informação',
    description:
      'Do básico ao avançado: proteja redes, sistemas e dados com as práticas usadas pelas equipes de segurança mais exigentes do mercado.',
    cover: '/images/course-seguranca.png',
    hours: 80,
    category: 'Segurança',
    instructor: 'Prof. Rafael Martins',
    price: 497,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-seguranca',
    modules: [
      {
        id: 'si-m1',
        title: 'Módulo 1 · Fundamentos de segurança',
        lessons: lessons('si-m1', [
          ['Boas-vindas e como estudar nesta formação', '08:12', 'zOjov-2OZ0E'],
          ['Pilares da segurança: confidencialidade, integridade e disponibilidade', '22:40', 'hdI2bqOjy3c'],
          ['Ameaças, vulnerabilidades e riscos', '18:05', 'UB1O30fR-EE'],
        ]),
      },
      {
        id: 'si-m2',
        title: 'Módulo 2 · Proteção de redes',
        lessons: lessons('si-m2', [
          ['Firewalls e segmentação de rede', '26:30', 'yfoY53QXEnI'],
          ['VPN, criptografia e túneis seguros', '24:18', 'PkZNo7MFNFg'],
          ['Monitoramento e detecção de intrusão', '29:44', 'rfscVS0vtbw'],
        ]),
      },
      {
        id: 'si-m3',
        title: 'Módulo 3 · Segurança de aplicações',
        lessons: lessons('si-m3', [
          ['OWASP Top 10 na prática', '31:02', 'kqtD5dpn9C8'],
          ['Autenticação e gestão de senhas', '19:47', 'SqcY0GlETPk'],
          ['Testes de invasão: primeiros passos', '35:20', 'bMknfKXIFA8'],
        ]),
      },
      {
        id: 'si-m4',
        title: 'Módulo 4 · Governança e LGPD',
        lessons: lessons('si-m4', [
          ['Políticas de segurança corporativa', '17:55', 'zOjov-2OZ0E'],
          ['LGPD aplicada ao dia a dia', '23:10', 'hdI2bqOjy3c'],
          ['Plano de resposta a incidentes', '27:36', 'UB1O30fR-EE'],
        ]),
      },
    ],
    materials: [
      { id: 'si-pdf-1', title: 'Apostila — Fundamentos de Segurança', pages: 42, size: '2,1 MB' },
      { id: 'si-pdf-2', title: 'Checklist de hardening de servidores', pages: 8, size: '480 KB' },
      { id: 'si-pdf-3', title: 'Guia rápido LGPD para equipes de TI', pages: 16, size: '1,2 MB' },
    ],
  },
  {
    id: 'python-profissional',
    title: 'Python do Zero ao Profissional',
    description:
      'Aprenda lógica de programação e Python com projetos reais: automações, análise de dados e scripts para o seu dia a dia.',
    cover: '/images/course-python.png',
    hours: 40,
    category: 'Programação',
    instructor: 'Profa. Juliana Ribeiro',
    price: 297,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-python',
    modules: [
      {
        id: 'py-m1',
        title: 'Módulo 1 · Primeiros passos',
        lessons: lessons('py-m1', [
          ['Instalando o Python e o VS Code', '12:20', 'kqtD5dpn9C8'],
          ['Variáveis, tipos e operadores', '21:15', 'rfscVS0vtbw'],
          ['Estruturas condicionais', '18:42', 'kqtD5dpn9C8'],
        ]),
      },
      {
        id: 'py-m2',
        title: 'Módulo 2 · Projetos práticos',
        lessons: lessons('py-m2', [
          ['Listas, dicionários e laços', '25:08', 'rfscVS0vtbw'],
          ['Funções e organização de código', '20:33', 'kqtD5dpn9C8'],
          ['Projeto final: automação de planilhas', '38:50', 'rfscVS0vtbw'],
        ]),
      },
    ],
    materials: [
      { id: 'py-pdf-1', title: 'Apostila — Python essencial', pages: 56, size: '3,4 MB' },
      { id: 'py-pdf-2', title: 'Lista de exercícios resolvidos', pages: 22, size: '900 KB' },
    ],
  },
  {
    id: 'redes-pratica',
    title: 'Redes de Computadores na Prática',
    description:
      'Entenda como as redes funcionam de verdade: endereçamento IP, roteamento, Wi-Fi corporativo e diagnóstico de problemas.',
    cover: '/images/course-redes.png',
    hours: 30,
    category: 'Infraestrutura',
    instructor: 'Prof. Diego Almeida',
    price: 247,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-redes',
    modules: [
      {
        id: 'rd-m1',
        title: 'Módulo 1 · Conceitos de rede',
        lessons: lessons('rd-m1', [
          ['Modelo OSI e TCP/IP', '24:10', 'zOjov-2OZ0E'],
          ['Endereçamento IPv4 e sub-redes', '32:45', 'hdI2bqOjy3c'],
        ]),
      },
      {
        id: 'rd-m2',
        title: 'Módulo 2 · Configuração e diagnóstico',
        lessons: lessons('rd-m2', [
          ['Configurando roteadores e switches', '28:15', 'UB1O30fR-EE'],
          ['Wi-Fi corporativo seguro', '19:30', 'yfoY53QXEnI'],
          ['Ferramentas de diagnóstico: ping, traceroute e Wireshark', '34:05', 'PkZNo7MFNFg'],
        ]),
      },
    ],
    materials: [
      { id: 'rd-pdf-1', title: 'Tabela de sub-redes e máscaras', pages: 4, size: '220 KB' },
      { id: 'rd-pdf-2', title: 'Apostila — Redes na prática', pages: 38, size: '2,6 MB' },
    ],
  },
  {
    id: 'web-moderno',
    title: 'Desenvolvimento Web Moderno',
    description:
      'HTML, CSS, JavaScript e React para criar sites e aplicações responsivas, rápidas e acessíveis.',
    cover: '/images/course-web.png',
    hours: 60,
    category: 'Programação',
    instructor: 'Prof. Lucas Ferreira',
    price: 397,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-web',
    modules: [
      {
        id: 'wb-m1',
        title: 'Módulo 1 · Fundamentos da web',
        lessons: lessons('wb-m1', [
          ['HTML semântico', '22:00', 'UB1O30fR-EE'],
          ['CSS moderno e layouts responsivos', '30:12', 'yfoY53QXEnI'],
          ['JavaScript essencial', '35:40', 'hdI2bqOjy3c'],
        ]),
      },
      {
        id: 'wb-m2',
        title: 'Módulo 2 · React',
        lessons: lessons('wb-m2', [
          ['Componentes e propriedades', '27:25', 'SqcY0GlETPk'],
          ['Estado, eventos e formulários', '31:18', 'bMknfKXIFA8'],
        ]),
      },
    ],
    materials: [{ id: 'wb-pdf-1', title: 'Guia de referência HTML e CSS', pages: 30, size: '1,8 MB' }],
  },
  {
    id: 'ia-aplicada',
    title: 'Inteligência Artificial Aplicada ao Trabalho',
    description:
      'Use ferramentas de IA para escrever, analisar dados e automatizar tarefas com segurança e responsabilidade.',
    cover: '/images/course-ia.png',
    hours: 25,
    category: 'Inteligência Artificial',
    instructor: 'Profa. Camila Torres',
    price: 197,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-ia',
    modules: [],
    materials: [],
  },
  {
    id: 'excel-dados',
    title: 'Excel e Análise de Dados para Negócios',
    description:
      'Fórmulas, tabelas dinâmicas e dashboards para tomar decisões melhores com os dados da sua empresa.',
    cover: '/images/course-dados.png',
    hours: 20,
    category: 'Dados',
    instructor: 'Prof. André Lima',
    price: 147,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-excel',
    modules: [],
    materials: [],
  },
]

export const ENROLLED_IDS = ['seguranca-informacao', 'python-profissional', 'redes-pratica', 'web-moderno']

function allLessonIds(courseId: string) {
  const course = COURSES.find((c) => c.id === courseId)
  return course ? course.modules.flatMap((m) => m.lessons.map((l) => l.id)) : []
}

export const INITIAL_COMPLETED: string[] = [
  ...allLessonIds('python-profissional'),
  ...allLessonIds('seguranca-informacao').slice(0, 7),
  ...allLessonIds('redes-pratica').slice(0, 2),
]

export const PRODUCTS: Product[] = [
  {
    id: 'kit-oficial',
    name: 'Kit Oficial Cyber Tutor',
    description: 'Camiseta, caneca, caderno e adesivos exclusivos para alunos.',
    image: '/images/product-kit.png',
    price: 189.9,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-kit-oficial',
    tag: 'Mais vendido',
  },
  {
    id: 'camiseta',
    name: 'Camiseta Cyber Tutor',
    description: '100% algodão, modelagem unissex, disponível do P ao GG.',
    image: '/images/product-camiseta.png',
    price: 79.9,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-camiseta',
  },
  {
    id: 'caneca',
    name: 'Caneca do Estudante',
    description: 'Caneca de porcelana de 325 ml para acompanhar suas aulas.',
    image: '/images/product-caneca.png',
    price: 49.9,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-caneca',
  },
  {
    id: 'mochila',
    name: 'Mochila para Notebook',
    description: 'Compartimento acolchoado para notebook de até 15,6 polegadas.',
    image: '/images/product-mochila.png',
    price: 229.9,
    checkoutUrl: 'https://pay.hotmart.com/cybertutor-mochila',
    tag: 'Novo',
  },
]

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Nova aula disponível',
    body: 'A aula "Plano de resposta a incidentes" foi liberada na Formação em Segurança da Informação.',
    time: 'há 2 horas',
    read: false,
  },
  {
    id: 'n2',
    title: 'Certificado emitido',
    body: 'Parabéns! Seu certificado de "Python do Zero ao Profissional" já está disponível.',
    time: 'ontem',
    read: false,
  },
  {
    id: 'n3',
    title: 'Pedido enviado',
    body: 'Seu Kit Oficial Cyber Tutor saiu para entrega. Código de rastreio: BR482910374SP.',
    time: 'há 3 dias',
    read: true,
  },
  {
    id: 'n4',
    title: 'Live de dúvidas',
    body: 'Quinta-feira às 20h teremos uma live ao vivo sobre carreira em segurança.',
    time: 'há 5 dias',
    read: true,
  },
]

export function certificateCode(courseId: string, studentId: string) {
  let hash = 0
  const input = `${courseId}|${studentId}`
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return `CT-2026-${hash.toString(36).toUpperCase().padStart(7, '0').slice(0, 7)}`
}

export const PUBLIC_CERTIFICATES = [
  { code: 'CT-2026-7KQ2M9A', student: 'Carlos Henrique Pereira', course: 'Redes de Computadores na Prática', hours: 30, date: '14/08/2026' },
  { code: 'CT-2026-3PX8L1D', student: 'Fernanda Oliveira', course: 'Python do Zero ao Profissional', hours: 40, date: '02/10/2026' },
]
