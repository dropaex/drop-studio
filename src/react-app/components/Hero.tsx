import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { scrollToId } from '@/react-app/lib/scroll';

function formatTimecode(totalFrames: number) {
  const f = totalFrames % 24;
  const s = Math.floor(totalFrames / 24) % 60;
  const m = Math.floor(totalFrames / 24 / 60) % 60;
  const p = (v: number) => String(v).padStart(2, '0');
  return `${p(m)}:${p(s)}:${p(f)}`;
}

export default function Hero() {
  const tcRef = useRef<HTMLSpanElement>(null);

  // relógio de 24 fps atualizado direto no DOM (sem re-render)
  useEffect(() => {
    let frames = 0;
    const id = setInterval(() => {
      frames += 1;
      if (tcRef.current) tcRef.current.textContent = formatTimecode(frames);
    }, 1000 / 24);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="inicio" className="hero">
      <video className="hero-bg" src="/videos/comp1.mp4" poster="/posters/comp1.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <i className="corner tl hero-corner" />
      <i className="corner tr hero-corner" />
      <i className="corner bl hero-corner" />
      <i className="corner br hero-corner" />

      <div className="container-x hero-wrap">
        <div className="hero-top mono">
          <span>
            <i className="rec-dot" /> REC / 24 FPS
          </span>
          <span ref={tcRef}>00:00:00</span>
        </div>

        <div className="hero-center">
          <h1 className="hero-logo-wrap">
            <span className="hero-logo-float">
              <img className="hero-logo-big" src="/logo-drop-vector.svg" alt="Drop Studio — animação 2D, rigging e motion design" width={1450} height={1000} />
            </span>
            <span className="tag tag-1 mono" aria-hidden="true">RIG 2D</span>
            <span className="tag tag-2 mono" aria-hidden="true">MOTION</span>
            <span className="tag tag-3 mono" aria-hidden="true">作画</span>
          </h1>

          <p className="hero-lead">
            Animação 2D, rigging e motion design profissional para artistas e criadores da cena geek.
          </p>
          <div className="hero-ctas">
            <Link to="/indice" className="btn btn-primary" data-cursor-hover>
              Todas edições disponíveis
            </Link>
            <Link to="/contatos" className="btn btn-ghost" data-cursor-hover>
              Solicitar orçamento ✦
            </Link>
          </div>
        </div>

        <div className="hero-bottom mono">
          <span>PORTFÓLIO / VOL. 01</span>
          <button className="scroll-hint" onClick={() => scrollToId('selecionados')} data-cursor-hover>
            Role para mudar a cena ↓
          </button>
          <span>DROP STUDIO</span>
        </div>
      </div>
    </section>
  );
}
