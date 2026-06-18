import {
  BedDouble,
  BriefcaseBusiness,
  CheckCheck,
  Compass,
  Diamond,
  Ear,
  LampDesk,
  LampFloor,
  Layers3,
  Lightbulb,
  MapPin,
  PanelTop,
  Ruler,
  Settings2,
  SlidersVertical,
  Sofa,
  Sparkles,
  Table2,
  Trees,
  Utensils,
  Wine,
} from "lucide-react";

export const brand = {
  name: "Vénno Mobiliário",
  domain: "www.vennomobiliario.com.br",
  instagram: "@venno.mobiliario",
  email: "vendas@vennomobiliario.com.br",
  address: "Shopping Lar Center, Av. Otto Baumgart, 500 - 1° Piso, Lj 128",
  whatsappNumber: "",
  whatsappMessage:
    "Olá, vim pelo site da Vénno Mobiliário e gostaria de agendar um atendimento para conhecer melhor os projetos planejados de alto padrão.",
};

export const navItems = [
  { label: "Conceito", href: "#conceito" },
  { label: "Ambientes", href: "#ambientes" },
  { label: "Showroom", href: "#showroom" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Detalhes", href: "#detalhes" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export const environments = [
  {
    title: "Cozinhas",
    text: "Cozinhas planejadas para reunir, receber e viver o cotidiano com beleza.",
    image: "cozinha",
    icon: Utensils,
  },
  {
    title: "Closets",
    text: "Organização, iluminação e acabamento em composições elegantes e funcionais.",
    image: "closet",
    icon: PanelTop,
  },
  {
    title: "Livings",
    text: "Painéis, estantes e soluções sob medida para salas com presença.",
    image: "living",
    icon: Sofa,
  },
  {
    title: "Áreas gourmet",
    text: "Ambientes pensados para receber com conforto, textura e sofisticação.",
    image: "gourmet",
    icon: Wine,
  },
  {
    title: "Offices",
    text: "Espaços de trabalho planejados com ergonomia, elegância e concentração.",
    image: "office",
    icon: LampDesk,
  },
  {
    title: "Dormitórios",
    text: "Refúgios sob medida para desacelerar, acolher e revelar textura.",
    image: "dormitorios",
    icon: BedDouble,
  },
];

export const conceptCards = [
  {
    title: "Madeira com presença",
    text: "Texturas naturais que aquecem, acolhem e tornam cada ambiente único.",
    icon: Trees,
  },
  {
    title: "Pedra e matéria-prima",
    text: "Superfícies marcantes, bancadas e detalhes que elevam o projeto.",
    icon: Layers3,
  },
  {
    title: "Design contemporâneo",
    text: "Linhas limpas, proporções equilibradas e soluções inteligentes.",
    icon: Ruler,
  },
  {
    title: "Acolhimento sofisticado",
    text: "Ambientes elegantes, pensados para serem vividos todos os dias.",
    icon: Sparkles,
  },
];

export const experienceSteps = [
  {
    title: "Escuta",
    text: "Entendemos sua rotina, seu estilo e o que o ambiente precisa transmitir.",
    icon: Ear,
  },
  {
    title: "Conceito",
    text: "Criamos uma direção estética alinhada ao seu modo de viver.",
    icon: Lightbulb,
  },
  {
    title: "Projeto",
    text: "Desenvolvemos soluções sob medida com foco em proporção, função e acabamento.",
    icon: Compass,
  },
  {
    title: "Materiais",
    text: "Selecionamos texturas, cores e combinações que dão identidade ao espaço.",
    icon: Layers3,
  },
  {
    title: "Execução",
    text: "Acompanhamos cada detalhe para que o resultado seja fiel ao projeto.",
    icon: CheckCheck,
  },
];

export const detailCards = [
  {
    title: "Ferragens premium",
    text: "Dobradiças, corrediças e sistemas de abertura que trazem suavidade, estabilidade e precisão ao uso diário.",
    image: "detalhe-ferragem",
    icon: Settings2,
  },
  {
    title: "Diferenciais de movimento",
    text: "Portas, gavetas e módulos pensados para abrir, fechar e deslizar com conforto silencioso.",
    image: "detalhe-gaveta",
    icon: SlidersVertical,
  },
  {
    title: "Iluminação integrada",
    text: "LEDs aplicados em prateleiras, nichos, closets, gavetas e painéis.",
    image: "detalhe-led",
    icon: LampFloor,
  },
  {
    title: "Detalhes que encantam",
    text: "Encontros entre madeira, pedra, vidro e metal que revelam cuidado, acabamento e intenção.",
    image: "detalhe-materiais",
    icon: Diamond,
  },
];

export const differentials = [
  ["Atendimento consultivo", "Cada projeto começa pela escuta, não por um catálogo."],
  [
    "Projeto personalizado",
    "Soluções desenhadas de acordo com o ambiente, a rotina e o estilo do cliente.",
  ],
  [
    "Curadoria de materiais",
    "Combinações pensadas para criar estética, conforto e durabilidade.",
  ],
  ["Showroom premium", "Um espaço físico criado para inspirar e facilitar escolhas."],
  [
    "Experiência completa",
    "Da primeira conversa ao projeto final, cada etapa é conduzida com cuidado.",
  ],
  ["Estética autoral", "Ambientes com personalidade, longe do padrão genérico."],
];

export const showroomHighlights = [
  { label: "Showroom no Larcenter", sublabel: "Av. Otto Baumgart, 500 — 1° Piso, Lj 128", icon: MapPin },
  { label: "Ambientes planejados para inspiração", icon: Table2 },
  { label: "Atendimento consultivo", icon: BriefcaseBusiness },
  { label: "Experiência sensorial com materiais", icon: Layers3 },
];
