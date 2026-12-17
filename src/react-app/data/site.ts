// =====================================================================
//  DADOS GERAIS DO SITE — edite aqui textos, links e preços.
// =====================================================================

export const site = {
  name: 'Drop Studio',
  owner: 'Pedro',
  tagline: 'Animação 2D, rigging e motion design',
  years: '2+',
  social: {
    behanceProfile: 'https://www.behance.net/drop_aex',
    behanceMmv: 'https://www.behance.net/gallery/220541143/MMV-PROJECTS',
    x: 'https://x.com/Drop_aex',
    xHandle: '@Drop_aex',
    discord: 'https://discord.com/users/950790563530166282',
    discordHandle: 'drop_aex',
  },
  // Ícone/ilustração usada na seção Sobre (arquivo em /public/images)
  avatar: '/images/icon-drop.webp',
};

export const navItems = [
  { label: 'Início', to: '/' },
  { label: 'Trabalhos', to: '/indice' },
  { label: 'Loja', to: '/loja' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contatos', to: '/contatos' },
];

export interface Skill {
  label: string;
  text: string;
  video: string; // vídeo da etapa (aparece ao passar o mouse)
  poster: string; // capa da etapa
}

export const skills: Skill[] = [
  {
    label: 'Rigging 2D',
    text: 'Personagens montados em camadas e ossos para animar com liberdade e fluidez.',
    video: '/videos/etapas/01-rigging.mp4',
    poster: '/posters/etapas/01-rigging.jpg',
  },
  {
    label: 'Animação',
    text: 'Poses, intervalos e atuação: o movimento nasce no desenho de cada cena.',
    video: '/videos/etapas/02-animacao.mp4',
    poster: '/posters/etapas/02-animacao.jpg',
  },
  {
    label: 'Motion Graphics',
    text: 'Efeitos, transições e textos em movimento que dão ritmo ao vídeo.',
    video: '/videos/etapas/03-motion.mp4',
    poster: '/posters/etapas/03-motion.jpg',
  },
  {
    label: 'Câmera e Shake',
    text: 'Movimentos de câmera e tremidas que dão peso e impacto às cenas.',
    video: '/videos/etapas/04-camera.mp4',
    poster: '/posters/etapas/04-camera.jpg',
  },
  {
    label: 'Composição Final',
    text: 'Cor, luz e camadas montadas para o quadro final ter impacto.',
    video: '/videos/etapas/05-composicao.mp4',
    poster: '/posters/etapas/05-composicao.jpg',
  },
];

// ---------------------------------------------------------------------
//  TABELA DE VALORES (alimenta o formulário e a tabela da página Contato)
// ---------------------------------------------------------------------
export interface PriceOption {
  value: string;
  label: string;
  price?: string;
}
export interface ServiceGroup {
  id: string;
  label: string;
  options: PriceOption[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'animacao-2d',
    label: 'Animação 2D',
    options: [
      { value: 'rapido-15s', label: 'Rápido (15s)', price: 'R$150' },
      { value: 'curto-30s', label: 'Curto (30s)', price: 'R$300' },
      { value: 'medio-1min', label: 'Médio (1 min)', price: 'R$600' },
      { value: 'longo-2min', label: 'Longo (2 min)', price: 'R$1.300' },
    ],
  },
  {
    id: 'rigging',
    label: 'Loop Rigging',
    options: [{ value: 'loop-10s', label: 'Loop Animation (10s)', price: 'R$300' }],
  },
  {
    id: 'motion-design',
    label: 'Motion Design',
    options: [
      { value: 'rapido-15s', label: 'Rápido (15s)', price: 'R$250' },
      { value: 'curto-30s', label: 'Curto (30s)', price: 'R$420' },
      { value: 'medio-1min', label: 'Médio (1 min)', price: 'R$750' },
      { value: 'longo-2min', label: 'Longo (2 min)', price: 'R$1.380' },
      { value: 'estendido-3min', label: 'Estendido (3 min)', price: 'R$1.950' },
      { value: 'completo-5min', label: 'Completo (5 min)', price: 'R$3.200' },
    ],
  },
  {
    id: 'outro',
    label: 'Outro',
    options: [
      {
        value: 'flexivel',
        label: 'O preço é flexível, variando conforme as especificações do projeto.',
      },
    ],
  },
];

// ---------------------------------------------------------------------
//  DROP MARKET (loja de projetos) — textos da página /loja
// ---------------------------------------------------------------------
export const store = {
  name: 'Drop Market',
  // Faixa de promoção no topo da loja. Deixe vazio ('') para esconder.
  banner: '',
  title: 'Projetos reais, para estudo',
  intro:
    'Abrir uma animação de verdade por dentro é o jeito mais rápido de aprender e conseguir seus próprios trabalhos. Cada projeto é um arquivo .aep de uma edição que eu entreguei para clientes como Kballero, Sayal, Kaji Raps e Davzz, com as camadas, os keyframes e as composições abertos para você estudar linha a linha.',
  steps: [
    { title: 'Escolha o projeto', text: 'Veja a descrição, as técnicas, os plugins e o nível de cada edição antes de comprar.' },
    { title: 'Escolha como pagar', text: 'Compre pela Hotmart ou chame no meu PV do Discord para comprar direto comigo, sem as taxas.' },
    { title: 'Receba o arquivo', text: 'Você recebe o .aep pronto para abrir no After Effects e desmontar a edição.' },
  ],
  warning: 'Leia todas as informações do projeto com atenção antes de comprar. Elas mostram os plugins necessários e a versão do After Effects.',
  doubt: 'Ficou com dúvida sobre algum projeto? Me chama antes de comprar se quiser saber se o nível combina com o que você já sabe de After Effects.',
  note: 'Projetos vendidos para uso e estudo individual — não redistribua os arquivos.',
  discordNote: 'Chame no meu privado do Discord e compre direto comigo, sem as taxas da Hotmart.',
};
