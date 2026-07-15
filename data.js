export const SOURCES = {
  plaenge: 'https://www.plaenge.com.br/',
  essence: 'https://www.plaenge.com.br/a-plaenge',
  group: 'https://www.grupoplaenge.com.br/',
  history: 'https://www.grupoplaenge.com.br/historia/',
  momentum: 'https://www.plaenge.com.br/campo-grande/momentum',
  one: 'https://www.plaenge.com.br/joinville/one',
  atrio: 'https://blog.plaenge.com.br/plaenge-entrega-atrio-marco-estetico-da-arquitetura-contemporanea-em-londrina/',
  vitra: 'https://www.plaenge.com.br/vitra/',
};

export const STORY_FRAMES = [
  { id: 'cover', kind: 'cover', title: 'Abertura', x: 0, y: 0, w: 1600, h: 900, rotate: 0 },
  { id: 'origin', kind: 'origin', title: 'O começo', x: 1880, y: 130, w: 1260, h: 900, rotate: -3 },
  { id: 'essence', kind: 'essence', title: 'A essência', x: 3350, y: -280, w: 1600, h: 900, rotate: 2 },
  { id: 'scale', kind: 'scale', title: 'A escala', x: 5120, y: 80, w: 1500, h: 900, rotate: -2 },
  { id: 'territory', kind: 'territory', title: 'O território', x: 5000, y: 1370, w: 1550, h: 940, rotate: 2 },
  { id: 'innovation', kind: 'innovation', title: 'A inovação', x: 3190, y: 1580, w: 1520, h: 950, rotate: -2 },
  { id: 'architecture', kind: 'architecture', title: 'Arquitetura autoral', x: 1230, y: 1510, w: 1660, h: 960, rotate: 1.5 },
  { id: 'signatures', kind: 'signatures', title: 'Assinaturas', x: -620, y: 1890, w: 1580, h: 940, rotate: -2 },
  { id: 'interiors', kind: 'interiors', title: 'Interiores', x: -470, y: 3050, w: 1660, h: 960, rotate: 1.5 },
  { id: 'landscape', kind: 'landscape', title: 'Luz & paisagem', x: 1450, y: 3200, w: 1660, h: 960, rotate: -1.5 },
  { id: 'living', kind: 'living', title: 'O viver', x: 3380, y: 3060, w: 1660, h: 960, rotate: 2 },
  { id: 'panorama', kind: 'panorama', title: 'Encerramento', x: 3380, y: 4140, w: 1660, h: 960, rotate: 0 },
];

export const PHOTO_STORIES = {
  architecture: {
    index: '07',
    kicker: 'Arquitetura autoral',
    title: ['Formas que', 'mudam o horizonte.'],
    body: 'Volumes orgânicos, desenho preciso e presença urbana. Cada fachada nasce para ser reconhecida — e para permanecer atual.',
    imageA: './assets/images/momentum-fachada.jpg',
    imageAAlt: 'Fachada escultórica do empreendimento Momentum, em Campo Grande',
    imageALabel: 'Momentum · Campo Grande',
    imageB: './assets/images/one-fachada.jpg',
    imageBAlt: 'Fachada contemporânea do empreendimento ONE, em Joinville',
    imageBLabel: 'ONE · Joinville',
    source: 'Imagens oficiais · Momentum + ONE',
  },
  signatures: {
    index: '08',
    kicker: 'Identidade em escala',
    title: ['Uma cidade.', 'Múltiplas assinaturas.'],
    body: 'Duas torres, duas leituras de contemporaneidade: a verticalidade luminosa do Vitra e a geometria leve do Átrio.',
    imageA: './assets/images/vitra-fachada.jpg',
    imageAAlt: 'Fachada do empreendimento Vitra, em Campinas',
    imageALabel: 'Vitra · Campinas',
    imageB: './assets/images/atrio-fachada.png',
    imageBAlt: 'Fachada do empreendimento Átrio, em Londrina',
    imageBLabel: 'Átrio · Londrina',
    source: 'Imagens oficiais · Plaenge',
  },
  interiors: {
    index: '09',
    kicker: 'Design que acolhe',
    title: ['O luxo está', 'na experiência.'],
    body: 'Materiais naturais, proporções generosas e ambientes que aproximam pessoas. Sofisticação percebida nos detalhes, não no excesso.',
    imageA: './assets/images/momentum-interior.jpg',
    imageAAlt: 'Interior contemporâneo do empreendimento Momentum',
    imageALabel: 'Momentum · living',
    imageB: './assets/images/one-interior.jpg',
    imageBAlt: 'Espaço gourmet contemporâneo do empreendimento ONE',
    imageBLabel: 'ONE · gourmet',
    source: 'Galerias oficiais · Plaenge',
  },
  landscape: {
    index: '10',
    kicker: 'Luz & paisagem',
    title: ['Dentro e fora', 'em continuidade.'],
    body: 'Água, vegetação e arquitetura trabalham juntas para transformar áreas comuns em lugares de contemplação e encontro.',
    imageA: './assets/images/vitra-piscina.jpg',
    imageAAlt: 'Piscina e paisagismo do Vitra',
    imageALabel: 'Vitra · piscina',
    imageB: './assets/images/atrio-piscina.png',
    imageBAlt: 'Piscina e paisagismo do Átrio',
    imageBLabel: 'Átrio · convivência',
    source: 'Imagens oficiais · Vitra + Átrio',
  },
};

export const VALUES = [
  { index: '01', label: 'Ética', detail: 'Fazer o certo e cumprir a palavra.' },
  { index: '02', label: 'Bem-feito', detail: 'Qualidade que atravessa gerações.' },
  { index: '03', label: 'Perseverança', detail: 'Olhar longo, execução constante.' },
  { index: '04', label: 'Utilidade', detail: 'Ser relevante para pessoas e cidades.' },
  { index: '05', label: 'Equipe', detail: 'Construir confiança em conjunto.' },
  { index: '06', label: 'Longo prazo', detail: 'Decisões pensadas para permanecer.' },
];

export const GROUP_METRICS = [
  { value: 56, suffix: '+', label: 'anos de atuação', note: 'desde 1970' },
  { value: 529, prefix: '+', label: 'projetos entregues', note: 'Grupo Plaenge' },
  { value: 6, suffix: ' mi m²', label: 'construídos', note: 'engenharia em escala' },
];

export const CITIES = [
  'Curitiba', 'Londrina', 'Maringá', 'Cuiabá', 'Campo Grande',
  'Campinas', 'São Paulo', 'Joinville', 'Porto Alegre', 'Chile',
];

export const INNOVATION_MILESTONES = [
  { year: '2016', title: 'Porsche Consulting', text: 'Gestão da indústria automotiva aplicada aos processos construtivos.' },
  { year: '2017', title: 'BIM em escala', text: 'Projetos e execução convergindo em uma plataforma digital.' },
  { year: '2024', title: 'Pininfarina', text: 'Design autoral para elevar o patamar da arquitetura residencial.' },
];
