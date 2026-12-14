import Reveal from '@/react-app/components/Reveal';
import { site } from '@/react-app/data/site';

export default function BehanceBand() {
  return (
    <section className="behance">
      <div className="container-x">
        <Reveal className="behance-card">
          <img src="/posters/mmv-thumb.jpg" alt="" className="behance-bg" loading="lazy" />
          <div className="behance-shade" />
          <div className="behance-content">
            <p className="mono kicker">
              <i className="kicker-line" /> 03 / Estudos de caso
            </p>
            <h2 className="display section-title">Projetos MMV & mais no Behance.</h2>
            <p className="section-sub">
              Veja os projetos completos e estudos de caso do portfólio.
            </p>
            <div className="hero-ctas">
              <a href={site.social.behanceMmv} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-cursor-hover>
                Ver projetos MMV ↗
              </a>
              <a href={site.social.behanceProfile} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-cursor-hover>
                Perfil @drop_aex
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
