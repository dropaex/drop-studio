import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { featuredWorks, categoryLabels, type Work } from '@/react-app/data/works';
import { useMediaQuery } from '@/react-app/lib/hooks';
import { scrollToY } from '@/react-app/lib/scroll';
import { canPreview, toPreview } from '@/react-app/lib/preview';
import VideoPreviewModal from '@/react-app/components/VideoPreviewModal';

// Vitrine: a rolagem troca a "cena" (trabalho) em destaque.
export default function SelectedWorks() {
  const items = featuredWorks;
  const n = items.length;
  const isDesktop = useMediaQuery('(min-width: 960px)');
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<{ work: Work; x: number; y: number } | null>(null);

  // índice ativo conforme o progresso da rolagem dentro da seção
  useEffect(() => {
    if (!isDesktop || n === 0) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(0.9999, Math.max(0, -rect.top / total));
      setActive(Math.floor(progress * n));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isDesktop, n]);

  // só o vídeo ativo toca
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (isDesktop && i === active) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, isDesktop]);

  const jumpTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset;
    const total = el.offsetHeight - window.innerHeight;
    scrollToY(top + (i / n) * total + 6);
  };

  const open = (work: Work, x: number, y: number) => {
    if (canPreview(work)) setPreview({ work, x, y });
    else if (work.link) window.open(work.link, '_blank', 'noopener,noreferrer');
  };

  if (n === 0) return null;

  return (
    <section
      id="selecionados"
      ref={sectionRef}
      className="sel"
      style={{ ['--n' as any]: n }}
      aria-label="Trabalhos selecionados"
    >
      <div className="sel-sticky">
        <div className="container-x sel-layout">
          <div className="sel-side">
            <p className="mono kicker">
              <i className="kicker-line" /> 01 / Trabalhos
            </p>
            <h2 className="display sel-title">
              Trabalhos
              <br />
              selecionados.
            </h2>
            <p className="sel-sub">Role para trocar de cena.</p>

            <ol className="sel-list">
              {items.map((w, i) => (
                <li key={w.id}>
                  <button
                    className={`sel-item ${i === active ? 'is-active' : ''}`}
                    onClick={() => jumpTo(i)}
                    data-cursor-hover
                    aria-current={i === active}
                  >
                    <span className="mono sel-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="sel-name">{w.title}</span>
                    <span className="mono sel-cat">{categoryLabels[w.category]}</span>
                  </button>
                </li>
              ))}
            </ol>

            <Link to="/indice" className="btn btn-ghost sel-all" data-cursor-hover>
              Todas edições disponíveis ↗
            </Link>
          </div>

          <div className="sel-stage">
            <div className="sel-counter mono">
              {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </div>

            {items.map((w, i) => {
              const isActive = i === active;
              const playable = canPreview(w);
              return (
                <article key={w.id} className={`sel-card ${isActive ? 'is-active' : ''}`} aria-hidden={isDesktop && !isActive}>
                  <div
                    className="sel-media"
                    onClick={(e) => open(w, e.clientX, e.clientY)}
                    data-cursor-hover
                    role="button"
                    tabIndex={isDesktop && !isActive ? -1 : 0}
                    aria-label={`Abrir prévia de ${w.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const r = e.currentTarget.getBoundingClientRect();
                        open(w, r.left + r.width / 2, r.top + r.height / 2);
                      }
                    }}
                  >
                    {w.video ? (
                      <video
                        ref={(el) => {
                          videoRefs.current[i] = el;
                        }}
                        src={w.video}
                        poster={w.poster}
                        muted
                        loop
                        playsInline
                        preload={isDesktop ? 'metadata' : 'none'}
                      />
                    ) : (
                      <img src={w.gif || w.poster} alt={w.title} loading="lazy" />
                    )}
                    <span className="sel-badge mono">
                      <i className="rec-dot" /> {playable ? 'Prévia' : 'Link'}
                    </span>
                    <span className="sel-play mono">{playable ? '▶ Ver prévia' : 'Abrir ↗'}</span>
                    <i className="corner tl" />
                    <i className="corner tr" />
                    <i className="corner bl" />
                    <i className="corner br" />
                  </div>

                  <div className="sel-meta">
                    <p className="mono sel-role">
                      <span className="chip-star">★</span> {w.highlight ? 'DESTAQUE · ' : ''}{w.role}
                    </p>
                    <h3 className="display">
                      <span className="mono sel-idx">{String(i + 1).padStart(2, '0')}</span> {w.title}
                    </h3>
                    <div className="sel-client">
                      {w.clientPhoto && <img src={w.clientPhoto} alt="" width={34} height={34} />}
                      <span>{w.client ?? 'Drop Studio'}</span>
                    </div>
                    <p className="sel-desc">{w.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {preview && toPreview(preview.work) && (
        <VideoPreviewModal
          project={toPreview(preview.work)!}
          origin={{ x: preview.x, y: preview.y }}
          onClose={() => setPreview(null)}
        />
      )}
    </section>
  );
}
