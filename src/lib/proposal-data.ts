export type ProposalIconName =
  | "target"
  | "monitorSmartphone"
  | "users"
  | "graphUp"
  | "bagHeart"
  | "unlink"
  | "cursorClick"
  | "cpuBolt"
  | "rocket"
  | "magnifier"
  | "route"
  | "layers"
  | "tuning"
  | "crown"
  | "shieldCheck"
  | "starShine"
  | "chatDots"
  | "letter"
  | "global"
  | "checkCircle"
  | "bagCheck"
  | "cartCheck"
  | "refreshCircle"
  | "heartPulse"
  | "diagramUp"
  | "pieChart"
  | "bolt"
  | "eye"
  | "magicWand"
  | "code"
  | "smartphone"
  | "shop";

export interface SlideMeta {
  index: number;
  number: string;
  slug: string;
  kicker: string;
  navTitle: string;
}

export const BRAND = {
  name: "JAGWAR",
  subtitle: "PERFORMANCE & GROWTH",
  signature: "JAGWAR Performance & Growth",
  slogan: "Mais performance para sua marca crescer mais.",
  segment: "E-commerces de moda.",
  whatsappDisplay: "(19) 99011-0101",
  email: "contato@jagwar.com.br",
  website: "jagwar.com.br",
  instagramHandle: null as string | null,
} as const;

export const PROPOSAL_ASSETS = {
  logoHorizontalLight: "/images/logos-jagwar/logo_textobranco_horizontal_transparente.png",
  logoVerticalLight: "/images/logos-jagwar/logo_textobranco_vertical_transparente.png",
  jaguarMark: "/images/logos-jagwar/favicon.png",
  coverModel: "/images/proposta/cover-editorial-v2.jpg",
  editorialPortrait: "/images/proposta/about-editorial-v2.jpg",
  fabricDetail: "/images/proposta/fashion-runway-detail-v2.jpg",
  closingModel: "/images/proposta/closing-editorial-v2.jpg",
  jaguarAccent: "/images/proposta/jaguar-obsidian-accent.jpg",
  boutiqueShowroom: "/images/hero-fashion-boutique.jpg",
  fashionSelection: "/images/img02-horizontal-hero.jpg",
  serviceTraffic3d: "/images/services/service-01-trafego-v2.jpg",
  serviceCreatives: "/images/services/service-02-criativos-v2.jpg",
  serviceCro3d: "/images/services/service-03-cro-v2.jpg",
  serviceCrm3d: "/images/services/service-04-crm-v2.jpg",
  serviceGrowth3d: "/images/services/service-05-growth-v2.jpg",
} as const;

export const PROPOSAL_SLIDES: SlideMeta[] = [
  { index: 0, number: "01", slug: "slide-01", kicker: "Capa", navTitle: "Capa" },
  { index: 1, number: "02", slug: "slide-02", kicker: "Quem Somos", navTitle: "Quem Somos" },
  { index: 2, number: "03", slug: "slide-03", kicker: "Especialização", navTitle: "Especialização em Moda" },
  { index: 3, number: "04", slug: "slide-04", kicker: "Diagnóstico", navTitle: "O Problema do Mercado" },
  { index: 4, number: "05", slug: "slide-05", kicker: "Proposta de Valor", navTitle: "Quatro Pilares" },
  { index: 5, number: "06", slug: "slide-06", kicker: "Metodologia", navTitle: "Sistema Contínuo" },
  { index: 6, number: "07", slug: "slide-07", kicker: "Pilar 01", navTitle: "Tráfego Pago" },
  { index: 7, number: "08", slug: "slide-08", kicker: "Pilar 02", navTitle: "Criação de Sites" },
  { index: 8, number: "09", slug: "slide-09", kicker: "Pilar 03", navTitle: "CRM" },
  { index: 9, number: "10", slug: "slide-10", kicker: "Pilar 04", navTitle: "Growth" },
  { index: 10, number: "11", slug: "slide-11", kicker: "IA & Tecnologia", navTitle: "IA & Automação" },
  { index: 11, number: "12", slug: "slide-12", kicker: "Marketing Integrado", navTitle: "Jornada Conectada" },
  { index: 12, number: "13", slug: "slide-13", kicker: "Diferenciais", navTitle: "Cultura JAGWAR" },
  { index: 13, number: "14", slug: "slide-14", kicker: "Experiência", navTitle: "Projetos Reais" },
  { index: 14, number: "15", slug: "slide-15", kicker: "Próximos Passos", navTitle: "Como Começamos" },
  { index: 15, number: "16", slug: "slide-16", kicker: "Diagnóstico", navTitle: "Encerramento" },
];

export const SLIDE_02_DATA = {
  lead: "Estratégia, tecnologia e dados para escalar marcas de moda.",
  pillars: [
    { label: "ESTRATÉGIA", desc: "Direção comercial", icon: "route" as ProposalIconName },
    { label: "TECNOLOGIA", desc: "Escala digital", icon: "cpuBolt" as ProposalIconName },
    { label: "PERFORMANCE", desc: "Margem e lucro", icon: "graphUp" as ProposalIconName },
  ],
};

export const SLIDE_03_DATA = {
  items: [
    { text: "Posicionamento", icon: "crown" as ProposalIconName },
    { text: "Aquisição qualificada", icon: "target" as ProposalIconName },
    { text: "Experiência de compra", icon: "bagCheck" as ProposalIconName },
    { text: "Relacionamento e recompra", icon: "users" as ProposalIconName },
    { text: "Inteligência de dados", icon: "diagramUp" as ProposalIconName },
  ],
  quote: "Cada clique aproxima uma venda. Cada cliente abre um relacionamento.",
};

export const SLIDE_04_DATA = {
  problems: [
    { num: "01", title: "Aquisição sem estratégia", icon: "target" as ProposalIconName },
    { num: "02", title: "Baixa conversão", icon: "cursorClick" as ProposalIconName },
    { num: "03", title: "Sem relacionamento", icon: "users" as ProposalIconName },
    { num: "04", title: "Métricas superficiais", icon: "pieChart" as ProposalIconName },
    { num: "05", title: "Operação desconectada", icon: "unlink" as ProposalIconName },
  ],
  conclusion: "Ações isoladas não escalam. Operação integrada sim.",
};

export const SLIDE_05_DATA = {
  pillars: [
    {
      num: "01",
      name: "TRÁFEGO PAGO",
      role: "Aquisição",
      summary: "Mídia paga · Criativos · Escala",
      icon: "target" as ProposalIconName,
    },
    {
      num: "02",
      name: "CRIAÇÃO DE SITES",
      role: "Conversão",
      summary: "UX · Mobile-first · Checkout",
      icon: "monitorSmartphone" as ProposalIconName,
    },
    {
      num: "03",
      name: "CRM",
      role: "Relacionamento",
      summary: "WhatsApp · E-mail · Recompra",
      icon: "users" as ProposalIconName,
    },
    {
      num: "04",
      name: "GROWTH",
      role: "Inteligência",
      summary: "Dados · Testes · Margem",
      icon: "graphUp" as ProposalIconName,
    },
  ],
};

export const SLIDE_06_DATA = {
  stages: [
    { num: "01", name: "AQUISIÇÃO", sub: "Atrair demanda", icon: "target" as ProposalIconName },
    { num: "02", name: "CONVERSÃO", sub: "Transformar em vendas", icon: "cartCheck" as ProposalIconName },
    { num: "03", name: "RETENÇÃO", sub: "Gerar recorrência", icon: "refreshCircle" as ProposalIconName },
    { num: "04", name: "ESCALA", sub: "Ampliar o que funciona", icon: "rocket" as ProposalIconName },
  ],
  returnLabel: "NOVA AQUISIÇÃO",
};

export const SLIDE_07_DATA = {
  title: "TRÁFEGO PAGO",
  thesis: "Investimento convertido em aquisição estratégica.",
  deliverables: [
    "Meta & Google Ads",
    "Aquisição & Remarketing",
    "Segmentação de Públicos",
    "Testes A/B de Criativos",
    "Escala com Rentabilidade",
  ],
};

export const SLIDE_08_DATA = {
  title: "CRIAÇÃO DE SITES",
  thesis: "Sua loja preparada para vender.",
  deliverables: [
    "Lojas Virtuais & LPs",
    "Design Mobile-First",
    "Páginas de Produto",
    "Copywriting & UX",
    "Rastreamento & CRO",
  ],
};

export const SLIDE_09_DATA = {
  title: "CRM",
  thesis: "Compradores transformados em clientes recorrentes.",
  deliverables: [
    "Automação de WhatsApp",
    "E-mail Marketing",
    "Recuperação de Carrinho",
    "Segmentação da Base",
    "Campanhas de Recompra",
  ],
};

export const SLIDE_10_DATA = {
  title: "GROWTH",
  thesis: "Estratégia, dados e experimentação.",
  deliverables: [
    "Diagnóstico do Funil",
    "Dashboards & KPIs",
    "CAC, LTV & ROAS",
    "Testes de Crescimento",
    "Plano Prioritário",
  ],
};

export const SLIDE_11_DATA = {
  applications: [
    { label: "Análise de Dados", icon: "diagramUp" as ProposalIconName },
    { label: "Automação Comercial", icon: "bolt" as ProposalIconName },
    { label: "Qualificação de Leads", icon: "users" as ProposalIconName },
    { label: "Agentes de IA", icon: "cpuBolt" as ProposalIconName },
    { label: "Apoio a Criativos", icon: "magicWand" as ProposalIconName },
    { label: "Fluxos Operacionais", icon: "tuning" as ProposalIconName },
  ],
  principle: "A tecnologia acelera. A direção continua humana.",
};

export const SLIDE_12_DATA = {
  steps: [
    { num: "01", label: "Anúncio", icon: "eye" as ProposalIconName },
    { num: "02", label: "Loja", icon: "monitorSmartphone" as ProposalIconName },
    { num: "03", label: "Compra", icon: "bagCheck" as ProposalIconName },
    { num: "04", label: "Base", icon: "users" as ProposalIconName },
    { num: "05", label: "Oferta", icon: "chatDots" as ProposalIconName },
    { num: "06", label: "Recompra", icon: "refreshCircle" as ProposalIconName },
  ],
  roles: [
    { pillar: "Tráfego", verb: "atrai", icon: "target" as ProposalIconName },
    { pillar: "Site", verb: "converte", icon: "monitorSmartphone" as ProposalIconName },
    { pillar: "CRM", verb: "retém", icon: "users" as ProposalIconName },
    { pillar: "Growth", verb: "otimiza", icon: "graphUp" as ProposalIconName },
  ],
};

export const SLIDE_13_DATA = {
  differentials: [
    { num: "01", title: "Especialização", sub: "Foco em moda", icon: "crown" as ProposalIconName },
    { num: "02", title: "Performance Real", sub: "Vendas e margem", icon: "graphUp" as ProposalIconName },
    { num: "03", title: "Estratégia", sub: "Decisões por dados", icon: "starShine" as ProposalIconName },
    { num: "04", title: "Longo Prazo", sub: "Crescimento sustentável", icon: "shieldCheck" as ProposalIconName },
  ],
  signature: "Evolução real para o negócio.",
};

export const SLIDE_14_DATA = {
  portfolioBrands: [
    "Wise Up",
    "Shot Café",
    "Euro Colchões",
    "ImportNow",
    "Tecmark",
    "Affectus",
    "Evidências",
    "Green4All",
    "CABJ / Boca Escola de Futebol",
  ],
  ecosystemPartners: [
    { name: "Meta Business Partner", src: "/images/logos-marketing-partners/meta-business-partner.png", invertOnDark: true },
    { name: "TikTok Marketing Partner", src: "/images/logos-marketing-partners/tipdilz7wysq-3w7mlZOV5GO03vIfCpUki2.png", invertOnDark: true },
    { name: "Shopify", src: "/images/logos-dark/shopify-dark.png", invertOnDark: false },
    { name: "Nuvemshop", src: "/images/logos-ecommerce-partners/nuvemshop-logo-png_seeklogo-445979.png", invertOnDark: true },
    { name: "Tray", src: "/images/logos-ecommerce-partners/logo_tray.webp", invertOnDark: true },
    { name: "Bling", src: "/images/logos-dark/bling-dark.png", invertOnDark: false },
    { name: "Phibo ERP", src: "/images/logos-dark/phibo-dark.png", invertOnDark: false },
    { name: "TikTok Shop", src: "/images/logos-dark/tiktok-shop-dark.png", invertOnDark: false },
  ],
  transparencyNote:
    "Portfólio histórico da liderança · Exibição institucional sem métricas não auditadas",
};

export const SLIDE_15_DATA = {
  steps: [
    { num: "01", title: "Diagnóstico", sub: "Gargalos e oportunidades", icon: "magnifier" as ProposalIconName },
    { num: "02", title: "Estratégia", sub: "Metas e prioridades", icon: "route" as ProposalIconName },
    { num: "03", title: "Implementação", sub: "Pilares em operação", icon: "layers" as ProposalIconName },
    { num: "04", title: "Otimização", sub: "Escala contínua", icon: "tuning" as ProposalIconName },
  ],
};

export const SLIDE_16_DATA = {
  ctaLabel: "FAÇA SEU DIAGNÓSTICO GRATUITO",
};
