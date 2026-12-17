import { Link } from 'react-router';
import Reveal from '@/react-app/components/Reveal';
import Marquee from '@/react-app/components/Marquee';
import CtaBand from '@/react-app/components/CtaBand';
import SkillsShowcase from '@/react-app/components/SkillsShowcase';
import { site } from '@/react-app/data/site';
import { works } from '@/react-app/data/works';

export default function Sobre() {
  return (
    <>
      <section className="page about-page">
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
                <i className="kicker-line" /> SOBRE
              </p>
              <h1 className="display page-title">Olá, eu sou o {site.owner}.</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-text">
                Sou animador 2D e motion designer especializado em rigging profissional. Com{' '}
                <strong>{site.years} anos</strong> de experiência, combino técnica avançada com visão
                artística para criar animações que comunicam de verdade e geram resultado para os seus projetos.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="stats">
                <div>
                  <strong className="display">{site.years}</strong>
                  <span className="mono">anos de experiência</span>
                </div>
                <div>
                  <strong className="display">{String(works.length).padStart(2, '0')}</strong>
                  <span className="mono">trabalhos no índice</span>
                </div>
                <div>
                  <strong className="display">24</strong>
                  <span className="mono">frames por segundo</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.24} className="about-ctas">
              <Link to="/contatos" className="btn btn-primary" data-cursor-hover>
                Solicitar orçamento ✦
              </Link>
              <Link to="/indice" className="btn btn-ghost" data-cursor-hover>
                Ver o Índice
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={['RIGGING 2D', 'ANIMAÇÃO', 'MOTION GRAPHICS', 'CÂMERA E SHAKE', 'COMPOSIÇÃO FINAL']} speed={48} />

      <section className="skills">
        <div className="container-x">
          <Reveal>
            <p className="mono kicker">
              <i className="kicker-line" /> O QUE EU FAÇO
            </p>
            <h2 className="display section-title">Do rig ao render final.</h2>
            <p className="section-sub stages-hint">
              <span className="hint-desktop">Passe o mouse em cada etapa para ver como ela acontece no After Effects.</span>
              <span className="hint-mobile">Toque em cada etapa para ver como ela acontece no After Effects.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SkillsShowcase />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
