// =====================================================================
//  DROP MARKET — produtos à venda
//
//  Para preencher depois:
//   - price:        preço na Hotmart, ex.: 'R$ 49,90'
//   - priceDiscord: preço no PV do Discord (sem taxas), ex.: 'R$ 39,90' (opcional)
//   - oldPrice:     preço riscado, para promoções (opcional)
//   - hotmartUrl:   link de compra da Hotmart (sem ele o botão aparece como "em breve")
//
//  Para adicionar um projeto novo, copie um bloco abaixo e troque os dados.
//  Vídeo de prévia: /public/videos  |  Capa: /public/posters
// =====================================================================

export type ProductLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export interface Product {
  id: string;
  title: string;
  price?: string;
  priceDiscord?: string;
  oldPrice?: string;
  level?: ProductLevel;
  highlight?: boolean; // destaque: primeiro e maior na loja
  client?: string;
  image?: string;
  video?: string;
  description: string;
  specs?: { label: string; value: string }[]; // ficha técnica
  techniques?: string[]; // técnicas usadas
  plugins?: string[]; // plugins de terceiros necessários
  nativeEffects?: string[]; // efeitos nativos do After Effects
  includes?: string[]; // o que vem no pacote
  hotmartUrl?: string;
}

const AE = 'After Effects 2025 ou mais novo';

const HD = (name: string) => `/videos/hd/${name}.mp4`; // prévia em 1080p

export const products: Product[] = [
  {
    id: 'marineford-sayal',
    hotmartUrl: 'https://pay.hotmart.com/O109018571P',
    price: 'R$ 70,00',
    highlight: true,
    title: 'Marineford — Sayal (refrão)',
    level: 'Avançado',
    client: 'Sayal',
    image: '/posters/MARINEFORD_2_1.jpg',
    video: HD('MARINEFORD_2_1'),
    description:
      'Edição do refrão de Marineford (One Piece) entregue para o Sayal. É o projeto mais completo da loja: 562 composições e mais de 2.600 camadas, com muito rig de personagens, explosões, impactos, chuva e correção de cor. Para quem quer ver como uma cena de batalha inteira é montada por dentro.',
    specs: [
      { label: 'Software', value: AE },
      { label: 'Resolução', value: '1920×1080' },
      { label: 'Taxa de quadros', value: '23,976 fps' },
      { label: 'Duração do vídeo', value: '23 s' },
      { label: 'Composições', value: '562' },
      { label: 'Camadas', value: '2.600+' },
    ],
    techniques: ['Rigging com Duik (IK e bone linker)', 'Explosões e impactos em camadas', 'Chuva e atmosfera', 'Dia para noite e correção de cor', 'Profundidade de campo e bokeh', 'Expressões (wiggle, valueAtTime, ease)'],
    plugins: ['Duik (Bassel)', 'Deep Glow', 'Sapphire (GlowDarks, Shake)', 'BCC Day for Night', 'Video Copilot Twitch', 'Crossphere Bokeh', 'CSRainfall (chuva)', 'AutoSway', 'Ramp+ (Andrew YY)'],
    nativeEffects: ['CC Toner', 'Curves', 'Wave Warp', 'Camera Lens Blur', 'CC RepeTile', 'CC Threshold', 'Tint', 'Turbulent Displace', 'Motion Tile', 'Fractal Noise', 'Radial Blur', 'Keylight'],
    includes: ['Arquivo .aep do After Effects 2025', 'Composições, camadas, keyframes e expressões abertos'],
  },
  {
    id: 'katakuri-kballero',
    hotmartUrl: 'https://pay.hotmart.com/M109018446D',
    price: 'R$ 65,00',
    title: 'Katakuri — Kballero',
    level: 'Avançado',
    client: 'Kballero',
    image: '/posters/KATAKURI_KBALLERO.jpg',
    video: HD('KATAKURI_KBALLERO'),
    description:
      'Edição do Katakuri (One Piece) entregue para o Kballero. O projeto abre 214 composições e mais de 1.800 camadas, e traz uma arena em 360° montada com volumes reutilizáveis (abóbada, cúpula quadriculada, torre ondulada, arco de mochi, colina de espelhos). É o que mais usa controles por slider para dirigir a animação.',
    specs: [
      { label: 'Software', value: AE },
      { label: 'Resolução', value: '1920×1080' },
      { label: 'Taxa de quadros', value: '23,976 fps' },
      { label: 'Duração do vídeo', value: '16 s' },
      { label: 'Composições', value: '214' },
      { label: 'Camadas', value: '1.800+' },
    ],
    techniques: ['Arena em 360° com volumes reutilizáveis', 'Rigging com Duik (IK, bones e controladores)', 'Animação dirigida por Slider, Checkbox e Angle Control', 'Overshoot e balanço (AutoSway)', 'Transições e glow', 'Expressões (valueAtTime, linear, loopOut)'],
    plugins: ['Duik (Bassel)', 'Sapphire (GlowDarks, Shake, WipeLine, WipeFlux, Vignette, EdgeDetect, WarpVortex)', 'Deep Glow', 'Magic Bullet Looks', 'AutoSway', 'Ramp+ (Andrew YY)'],
    nativeEffects: ['Slider, Checkbox e Angle Control', 'Wave Warp', 'Drop Shadow', 'Motion Tile', 'Curves', 'Displacement Map', 'Mesh Warp', 'Find Edges', 'Camera Lens Blur', 'Turbulent Displace', 'Keylight'],
    includes: ['Arquivo .aep do After Effects 2025', 'Composições, camadas, keyframes e expressões abertos'],
  },
  {
    id: 'loki-x-imu-sayal',
    hotmartUrl: 'https://pay.hotmart.com/G109018661O',
    price: 'R$ 60,00',
    title: 'Loki x Imu — Sayal (refrão)',
    level: 'Avançado',
    client: 'Sayal',
    image: '/posters/LOKI_X_IMU_1.jpg',
    video: HD('LOKI_X_IMU_1'),
    description:
      'Edição do refrão entregue para o Sayal, com Loki e Imu de One Piece. O projeto abre 137 composições e mais de 1.000 camadas, com personagens em rig, atmosfera de névoa e fumaça, brilho e tremida de câmera. Ótimo para estudar como uma cena grande é organizada em pré-composições e controlada por expressões.',
    specs: [
      { label: 'Software', value: AE },
      { label: 'Resolução', value: '1920×1080' },
      { label: 'Taxa de quadros', value: '23,976 fps' },
      { label: 'Duração do vídeo', value: '22 s' },
      { label: 'Composições', value: '137' },
      { label: 'Camadas', value: '1.000+' },
    ],
    techniques: ['Rigging com Duik (IK, bones e controladores)', 'Overshoot e balanço (AutoSway)', 'Expressões (wiggle, loopOut, linear/ease)', 'Atmosfera com névoa e fumaça', 'Câmera lenta e tremida de câmera', 'Organização em pré-composições'],
    plugins: ['Duik (Bassel)', 'Sapphire (GlowDarks, Shake, Vignette, Rays)', 'Deep Glow', 'Magic Bullet Looks', 'Video Copilot Twitch', 'BCC Directional Blur', 'AutoSway', 'Ramp+ (Andrew YY)', 'Mekajiki UnMult'],
    nativeEffects: ['Wave Warp', 'CC Toner', 'Drop Shadow', 'Motion Tile', 'Curves', 'Hue/Saturation', 'Camera Lens Blur', 'Turbulent Displace', 'Displacement Map', 'Fractal Noise', 'Keylight'],
    includes: ['Arquivo .aep do After Effects 2025', 'Composições, camadas, keyframes e expressões abertos'],
  },
  {
    id: 'saitama-kaji',
    hotmartUrl: 'https://pay.hotmart.com/M108964569P',
    price: 'R$ 60,00',
    title: 'Saitama — Kaji Raps (refrão)',
    level: 'Avançado',
    client: 'Kaji Raps',
    image: '/posters/SAITAMA_KAJI_1.jpg',
    video: HD('SAITAMA_KAJI_1'),
    description:
      'Edição do refrão entregue para o Kaji Raps, com o Saitama de One Punch Man. São 269 composições e mais de 1.300 camadas, com galáxia e nebulosa, partículas, rig de personagem e acabamento de cor. Muito bom para estudar fundos espaciais e partículas dentro do After Effects.',
    specs: [
      { label: 'Software', value: AE },
      { label: 'Resolução', value: '1920×1080' },
      { label: 'Taxa de quadros', value: '23,976 fps' },
      { label: 'Duração do vídeo', value: '15 s' },
      { label: 'Composições', value: '269' },
      { label: 'Camadas', value: '1.300+' },
    ],
    techniques: ['Galáxia e nebulosa', 'Partículas (Particular e Particle World)', 'Rigging com Duik (IK e bones)', 'Visual de desenho (Cartoonify e Roughen Edges)', 'Gradientes e correção de cor', 'Tremida de câmera'],
    plugins: ['Trapcode Particular', 'Duik (Bassel)', 'Deep Glow', 'Sapphire (Shake, HalfTone, TVDamage, Vignette)', 'Magic Bullet Looks', 'Ramp+ (Andrew YY)', 'Mekajiki UnMult'],
    nativeEffects: ['CC Toner', 'CC Particle World', 'Cartoonify', '4-Color Gradient', 'Paint', 'Twirl', 'Fractal Noise', 'Vector Blur', 'Linear Wipe', 'Camera Lens Blur', 'Hue/Saturation', 'Keylight'],
    includes: ['Arquivo .aep do After Effects 2025', 'Composições, camadas, keyframes e expressões abertos'],
  },
  {
    id: 'biblomania-davzz',
    hotmartUrl: 'https://pay.hotmart.com/S109018751H',
    price: 'R$ 50,00',
    title: 'Biblomania — Davzz',
    level: 'Intermediário',
    client: 'Davzz',
    image: '/posters/BIBLOMANIA.jpg',
    video: HD('BIBLOMANIA'),
    description:
      'Edição entregue para o Davzz, toda em preto e branco com visual de tinta e retícula. São 150 composições e mais de 800 camadas, com rabiscos, trechos de papel, textos e formas. A mais leve da loja, boa para quem já abre o After Effects e quer estudar estilo e ritmo.',
    specs: [
      { label: 'Software', value: AE },
      { label: 'Resolução', value: '1920×1080' },
      { label: 'Taxa de quadros', value: '23,976 fps' },
      { label: 'Duração do vídeo', value: '11 s' },
      { label: 'Composições', value: '150' },
      { label: 'Camadas', value: '800+' },
    ],
    techniques: ['Preto e branco com Threshold e Posterize', 'Retícula (halftone) e dano de filme', 'Rabiscos e sobreposições de papel', 'Camadas de forma e texto animado', 'Rig simples com Duik', 'Overshoot e balanço'],
    plugins: ['Sapphire (Shake, Diffuse, FilmDamage, HalfTone, WipeFlux)', 'Deep Glow', 'Duik (Bassel)', 'AutoSway', 'Ramp+ (Andrew YY)'],
    nativeEffects: ['Curves', 'Box Blur', 'Fill', 'Invert', 'Tint', 'Wave Warp', 'Motion Tile', 'Linear Color Key', 'Threshold', 'Posterize', 'Black & White', 'Lumetri Color'],
    includes: ['Arquivo .aep do After Effects 2025', 'Composições, camadas, keyframes e expressões abertos'],
  },
];
