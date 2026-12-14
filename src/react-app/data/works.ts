// =====================================================================
//  TRABALHOS — para adicionar um vídeo novo, copie um bloco abaixo,
//  coloque o arquivo em /public/videos (e a capa em /public/posters)
//  e preencha os campos. A ordem aqui é a ordem no site.
//
//  category: '2d' | '3d' | 'mmv'
//  featured: true  -> aparece na vitrine da página inicial
//  year:     opcional (ex.: 2026) — aparece na "fita" se preenchido
// =====================================================================

export type WorkCategory = '2d' | '3d' | 'mmv';

export interface Work {
  id: string;
  title: string;
  client?: string; // artista / cliente
  clientPhoto?: string;
  category: WorkCategory;
  role: string;
  description: string;
  tools: string[];
  year?: number;
  video?: string; // mp4 local (versão leve: toca ao passar o mouse)
  videoHD?: string; // versão 1080p usada na janela de prévia
  poster?: string; // capa (jpg/png/webp)
  gif?: string; // gif/imagem animada (alternativa ao vídeo)
  link?: string; // link externo (ex.: Behance)
  featured?: boolean;
  highlight?: boolean; // destaque: aparece primeiro e maior no Índice
}

export const categoryLabels: Record<WorkCategory, string> = {
  '2d': '2D',
  '3d': '3D',
  mmv: 'MMV',
};

export const works: Work[] = [
  {
    id: 'mmv',
    title: 'Projetos MMV',
    category: 'mmv',
    role: 'Edição • Motion Design',
    description:
      'Projetos de MMV que destacam edição criativa, motion design e narrativa visual.',
    tools: ['After Effects', 'Premiere', 'Motion Design'],
    poster: '/posters/mmv-thumb.jpg',
    link: 'https://www.behance.net/gallery/220541143/MMV-PROJECTS',
    highlight: true,
  },
  {
    id: 'sayal',
    title: 'Sayal',
    client: 'Sayal',
    clientPhoto: '/images/artist-sayal.jpg',
    category: '2d',
    role: 'Animação 2D • Rigging',
    description: 'Animação 2D com rigging de personagem para o artista Sayal.',
    tools: ['After Effects', 'Photoshop'],
    video: '/videos/MARINEFORD_2_1.mp4',
    videoHD: '/videos/hd/MARINEFORD_2_1.mp4',
    poster: '/posters/MARINEFORD_2_1.jpg',
    featured: true,
  },
  {
    id: 'kaji-raps',
    title: 'Kaji Raps',
    client: 'Kaji Raps',
    clientPhoto: '/images/artist-kaji.jpg',
    category: '2d',
    role: 'Animação 2D • Motion Design',
    description: 'Animação 2D e motion design para o artista Kaji Raps.',
    tools: ['After Effects', 'Photoshop'],
    video: '/videos/SAITAMA_KAJI_1.mp4',
    videoHD: '/videos/hd/SAITAMA_KAJI_1.mp4',
    poster: '/posters/SAITAMA_KAJI_1.jpg',
    featured: true,
  },
  {
    id: 'jrp',
    title: 'JRP',
    client: 'JRP',
    clientPhoto: '/images/artist-jrp.jpg',
    category: '2d',
    role: 'Animação 2D • Rigging',
    description: 'Animação 2D com rigging de personagem para o artista JRP.',
    tools: ['After Effects', 'Photoshop'],
    video: '/videos/OBITO_2_1.mp4',
    poster: '/posters/OBITO_2_1.jpg',
    featured: true,
  },
  {
    id: 'kballero',
    title: 'Kballero',
    client: 'Kballero',
    category: '2d',
    role: 'Animação 2D',
    description: 'Animação do Katakuri feita para o Kballero.',
    tools: ['After Effects', 'Photoshop'],
    video: '/videos/KATAKURI_KBALLERO.mp4',
    videoHD: '/videos/hd/KATAKURI_KBALLERO.mp4',
    poster: '/posters/KATAKURI_KBALLERO.jpg',
    featured: true,
  },
  {
    id: 'sayal-loki',
    title: 'Sayal',
    client: 'Sayal',
    clientPhoto: '/images/artist-sayal.jpg',
    category: '2d',
    role: 'Animação 2D',
    description: 'Animação 2D feita para o artista Sayal.',
    tools: ['After Effects', 'Photoshop'],
    video: '/videos/LOKI_X_IMU_1.mp4',
    videoHD: '/videos/hd/LOKI_X_IMU_1.mp4',
    poster: '/posters/LOKI_X_IMU_1.jpg',
  },
  {
    id: 'davzz',
    title: 'Davzz',
    client: 'Davzz',
    category: '2d',
    role: 'Animação 2D',
    description: 'Animação 2D feita para o artista Davzz.',
    tools: ['After Effects', 'Photoshop'],
    video: '/videos/BIBLOMANIA.mp4',
    videoHD: '/videos/hd/BIBLOMANIA.mp4',
    poster: '/posters/BIBLOMANIA.jpg',
  },
];

export const featuredWorks = works.filter((w) => w.featured);
