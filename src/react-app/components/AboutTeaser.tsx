import { Link } from 'react-router';
import Reveal from '@/react-app/components/Reveal';
import { site, skills } from '@/react-app/data/site';

export default function AboutTeaser() {
  return (
    <section id="sobre" className="about-teaser">
      <div className="container-x about-grid">
        <Reveal className="about-visual">
          <div className="avatar-frame">
            <img src={site.avatar} alt={`${site.owner} — animador 2D e motion designer`} />
            <i className="corner tl" />
            <i className="corner br" />
          </div>
          <div className="years-badge">
            <strong className="display">{site.years}</strong>
            <span className="mono">Anos</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal>
            <p className="mono kicker">
              <i className="kicker-line" /> 02 / Sobre
            </p>
            <h2 className="display section-title">Sobre o {site.owner}.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="about-text">
              Sou animador 2D e motion designer especializado em rigging profissional. Com{' '}
              <strong>{site.years} anos</strong> de experiência, combino técnica avançada com visão
              artística para criar animações que comunicam de verdade e geram resultado para os seus projetos.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="process">
              {skills.slice(0, 3).map((s, i) => (
                <li key={s.label}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{s.label}</strong>
                  <em aria-hidden="true">↗</em>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24} className="about-ctas">
            <Link to="/sobre" className="btn btn-primary" data-cursor-hover>
              Conhecer mais
            </Link>
            <Link to="/contatos" className="btn btn-ghost" data-cursor-hover>
              Fale comigo
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
