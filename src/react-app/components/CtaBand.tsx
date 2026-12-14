import { Link } from 'react-router';
import Reveal from '@/react-app/components/Reveal';

export default function CtaBand() {
  return (
    <section className="cta">
      <div className="container-x">
        <Reveal className="cta-inner">
          <p className="mono kicker center">O PRÓXIMO PLANO / DROP STUDIO</p>
          <h2 className="display cta-title">
            Vamos dropar o
            <br />
            próximo projeto?
          </h2>
          <Link to="/contatos" className="btn btn-primary btn-lg" data-cursor-hover>
            Falar comigo ✦
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
