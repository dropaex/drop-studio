import { useEffect, useRef, useState } from 'react';
import { skills } from '@/react-app/data/site';
import { useMediaQuery } from '@/react-app/lib/hooks';

// Etapas do processo: ao passar o mouse, o painel se alonga e o vídeo da etapa toca.
// No celular os painéis ficam empilhados e o toque abre o vídeo.
export default function SkillsShowcase() {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [active, setActive] = useState<number | null>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  // no celular sempre há uma etapa aberta
  useEffect(() => {
    if (!isDesktop && active === null) setActive(0);
  }, [isDesktop, active]);

  // só o vídeo ativo toca
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active]);

  return (
    <div className="stages" onMouseLeave={() => isDesktop && setActive(null)}>
      {skills.map((s, i) => {
        const isActive = active === i;
        const dim = active !== null && !isActive;
        return (
          <article
            key={s.label}
            className={`stage ${isActive ? 'is-active' : ''} ${dim ? 'is-dim' : ''}`}
            tabIndex={0}
            role="button"
            aria-expanded={isActive}
            aria-label={`${s.label} — ver vídeo da etapa`}
            data-cursor-hover
            onMouseEnter={() => isDesktop && setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
          >
            <div className="stage-media">
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={s.video}
                muted
                loop
                playsInline
                preload={isDesktop ? 'metadata' : 'none'}
              />
              <img className="stage-poster" src={s.poster} alt="" loading="lazy" />
              <i className="stage-shade" />
            </div>

            <span className="stage-num mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="stage-play mono" aria-hidden="true">
              <i className="rec-dot" /> {isActive ? 'AO VIVO' : 'PLAY'}
            </span>

            <div className="stage-body">
              <h3 className="stage-title">{s.label}</h3>
              <p className="stage-text">{s.text}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
