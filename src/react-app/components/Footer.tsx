import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import { navItems, site } from '@/react-app/data/site';
import { scrollToTop } from '@/react-app/lib/scroll';
import { BehanceIcon, DiscordIcon, XIcon } from '@/react-app/components/Icons';


export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-x">
        <div className="footer-big display" aria-hidden="true">
          <span>DROP</span>
          <span className="outline">STUDIO</span>
          <i className="footer-jp">ドロップ</i>
        </div>

        <div className="footer-grid">
          <div>
            <p className="mono footer-label">Navegação</p>
            <ul className="footer-links">
              {navItems.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} data-cursor-hover>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono footer-label">Redes</p>
            <div className="footer-social">
              <a href={site.social.behanceProfile} target="_blank" rel="noopener noreferrer" aria-label="Behance" data-cursor-hover>
                <BehanceIcon />
              </a>
              <a href={site.social.x} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" data-cursor-hover>
                <XIcon />
              </a>
              <a href={site.social.discord} target="_blank" rel="noopener noreferrer" aria-label="Discord" data-cursor-hover>
                <DiscordIcon />
              </a>
            </div>
            <p className="footer-handle mono">Discord: {site.social.discordHandle}</p>
          </div>

          <div className="footer-cta">
            <p className="mono footer-label">Próximo projeto?</p>
            <Link to="/contatos" className="btn btn-primary" data-cursor-hover>
              Solicitar orçamento ✦
            </Link>
            <button className="rewind mono" onClick={() => scrollToTop()} data-cursor-hover>
              ◀◀ Voltar ao frame 01
            </button>
          </div>
        </div>

        <div className="footer-bottom mono">
          <span>© {new Date().getFullYear()} Drop Studio — Todos os direitos reservados.</span>
          <span className="footer-made">
            Feito com <Heart size={13} fill="currentColor" aria-hidden="true" /> e muita ARTE por {site.owner}
          </span>
        </div>
      </div>
    </footer>
  );
}
