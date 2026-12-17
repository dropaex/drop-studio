import { useRef, type KeyboardEvent } from 'react';
import { categoryLabels, type Work } from '@/react-app/data/works';
import { canPreview } from '@/react-app/lib/preview';

interface TapeProps {
  work: Work;
  index: number;
  onOpen: (work: Work, x: number, y: number) => void;
}

// Cada trabalho vira uma "fita" (cartão de fita VHS).
export default function Tape({ work, index, onOpen }: TapeProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewable = canPreview(work);
  const cover = work.poster || work.gif;

  const activate = (x: number, y: number) => {
    if (previewable) onOpen(work, x, y);
    else if (work.link) window.open(work.link, '_blank', 'noopener,noreferrer');
  };

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const r = e.currentTarget.getBoundingClientRect();
      activate(r.left + r.width / 2, r.top + r.height / 2);
    }
  };

  return (
    <article
      className={`tape ${work.highlight ? 'tape--highlight' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`${work.title} — ${previewable ? 'abrir prévia' : 'abrir link'}`}
      data-cursor-hover
      onClick={(e) => activate(e.clientX, e.clientY)}
      onKeyDown={onKey}
      onMouseEnter={() => videoRef.current?.play().catch(() => {})}
      onMouseLeave={() => {
        const v = videoRef.current;
        if (v) {
          v.pause();
          v.currentTime = 0;
        }
      }}
    >
      <div className="tape-top mono">
        <span>{work.highlight ? '★ DESTAQUE' : `FITA ${String(index + 1).padStart(2, '0')}`}</span>
        <span>
          {categoryLabels[work.category]}
          {work.year ? ` · ${work.year}` : ''}
        </span>
      </div>

      <div className="tape-window">
        {work.video ? (
          <video
            ref={videoRef}
            src={work.video}
            poster={work.poster}
            muted
            loop
            playsInline
            preload="none"
          />
        ) : cover ? (
          <img src={cover} alt={work.title} loading="lazy" />
        ) : (
          <div className="tape-empty mono">sem capa</div>
        )}
        <span className="tape-action mono">{previewable ? '▶ Ver prévia' : 'Abrir ↗'}</span>
        <i className="tape-scan" aria-hidden="true" />
      </div>

      <div className="tape-reels" aria-hidden="true">
        <i className="reel" />
        <span className="tape-line" />
        <i className="reel" />
      </div>

      <div className="tape-info">
        <h3>{work.title}</h3>
        <p>
          {work.client ? <>{work.client} · </> : null}
          {work.role}
        </p>
      </div>
    </article>
  );
}
