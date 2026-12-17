import type { Work } from '@/react-app/data/works';

// Converte um trabalho no formato que o modal de prévia espera.
export function toPreview(work: Work) {
  if (work.video) return { title: work.title, video: work.videoHD ?? work.video, isLocalVideo: true };
  if (work.gif) return { title: work.title, video: work.gif, isLocalVideo: false };
  return null;
}

export function canPreview(work: Work) {
  return !!(work.video || work.gif);
}
