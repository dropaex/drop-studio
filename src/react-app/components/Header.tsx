import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Sun, Moon } from 'lucide-react';
import { navItems, site } from '@/react-app/data/site';

export default function Header() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains('light'));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle('light', next);
    try {
      localStorage.setItem('drop-studio-theme', next ? 'light' : 'dark');
    } catch {
      /* tema só não persiste */
    }
  };

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/' && !hash;
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1);
    return pathname === to;
  };

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container-x header-inner">
          <Link to="/" className="brand" aria-label={`${site.name} — início`} data-cursor-hover>
            <img src="/logo-drop-nav.webp" alt="" className="brand-logo" width={61} height={42} />
            <span className="brand-star">✦</span>
          </Link>

          <nav className="nav-desktop" aria-label="Principal">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={`nav-link mono ${isActive(item.to) ? 'is-active' : ''}`}
                data-cursor-hover
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/contatos" className="index-pill mono" data-cursor-hover>
              Orçamento <span aria-hidden="true">✦</span>
            </Link>
            <button
              onClick={toggleTheme}
              className="icon-btn"
              data-cursor-hover
              aria-label={isLight ? 'Ativar tema escuro' : 'Ativar tema claro'}
            >
              {isLight ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button
              className="menu-btn mono"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              data-cursor-hover
            >
              Menu <span aria-hidden="true">{open ? '−' : '＋'}</span>
            </button>
          </div>
        </div>
      </header>

      <div id="menu-mobile" className={`menu-mobile ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="menu-mobile-inner" aria-label="Menu mobile">
          {navItems.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              className={`menu-mobile-link display ${isActive(item.to) ? 'is-active' : ''}`}
              style={{ transitionDelay: open ? `${0.05 + i * 0.05}s` : '0s' }}
              tabIndex={open ? 0 : -1}
            >
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {item.label}
            </Link>
          ))}
          <Link to="/contatos" className="menu-mobile-index mono" tabIndex={open ? 0 : -1}>
            Solicitar orçamento ✦
          </Link>
        </nav>
      </div>
    </>
  );
}
