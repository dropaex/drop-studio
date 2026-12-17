import { Link } from 'react-router';
import Reveal from '@/react-app/components/Reveal';
import { site } from '@/react-app/data/site';
import { BehanceIcon, DiscordIcon, XIcon } from '@/react-app/components/Icons';

const links = [
  {
    label: 'Behance',
    text: 'Portfólio completo e estudos de caso',
    href: site.social.behanceProfile,
    icon: <BehanceIcon />,
    external: true,
  },
  {
    label: 'X (Twitter)',
    text: site.social.xHandle,
    href: site.social.x,
    icon: <XIcon />,
    external: true,
  },
  {
    label: 'Discord',
    text: site.social.discordHandle,
    href: site.social.discord,
    icon: <DiscordIcon />,
    external: true,
  },
];

export default function Contatos() {
  return (
    <section className="page links-page">
      <div className="container-x links-wrap">
        <Reveal className="page-head center">
          <img src="/logo-drop.webp" alt="Drop Studio" className="links-logo" width={360} height={248} />
          <p className="mono kicker center">CONTATOS</p>
          <h1 className="display page-title">Vamos conversar.</h1>
          <p className="section-sub">Orçamentos, dúvidas ou parcerias: me chama em qualquer uma das redes abaixo.</p>
        </Reveal>

        <div className="links-list">
          {links.map((l, i) => (
            <Reveal key={l.label} delay={i * 0.07}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-row" data-cursor-hover>
                <span className="link-icon">{l.icon}</span>
                <span className="link-text">
                  <strong>{l.label}</strong>
                  <small>{l.text}</small>
                </span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <Link to="/loja" className="link-row is-primary" data-cursor-hover>
              <span className="link-icon">✦</span>
              <span className="link-text">
                <strong>Drop Market</strong>
                <small>Projetos para estudo à venda</small>
              </span>
              <span className="link-arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <Reveal delay={0.3}>
            <Link to="/indice" className="link-row" data-cursor-hover>
              <span className="link-icon">▶</span>
              <span className="link-text">
                <strong>Todas edições disponíveis</strong>
                <small>Cada trabalho é uma fita</small>
              </span>
              <span className="link-arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
