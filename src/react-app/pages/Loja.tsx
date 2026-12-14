import { useState } from 'react';
import { Link } from 'react-router';
import Reveal from '@/react-app/components/Reveal';
import ProductModal from '@/react-app/components/ProductModal';
import { BehanceIcon, DiscordIcon, XIcon } from '@/react-app/components/Icons';
import { products, type Product } from '@/react-app/data/products';
import { site, store } from '@/react-app/data/site';

type View = 'grid' | 'row' | 'compact';
const views: { id: View; label: string; icon: string }[] = [
  { id: 'grid', label: 'Grade', icon: '▦' },
  { id: 'row', label: 'Fileira', icon: '▤' },
  { id: 'compact', label: 'Compacto', icon: '⠿' },
];

export default function Loja() {
  const [view, setView] = useState<View>('grid');
  const [open, setOpen] = useState<Product | null>(null);
  const n = products.length;

  return (
    <>
      {store.banner && (
        <div className="store-banner mono" role="note">
          {store.banner}
        </div>
      )}

      <section className="page store">
        <div className="container-x">
          <Reveal className="page-head">
            <p className="mono kicker">
              <i className="kicker-line" /> {store.name.toUpperCase()}
            </p>
            <h1 className="display page-title">{store.title}</h1>
            <p className="section-sub">{store.intro}</p>
            {n > 0 && (
              <div className="hero-ctas store-cta">
                <button className="btn btn-primary" onClick={() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' })} data-cursor-hover>
                  Ver projetos ↓
                </button>
              </div>
            )}
          </Reveal>

          {/* Como funciona */}
          <div className="store-steps">
            {store.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="step-card">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>

          {/* Produtos */}
          <div id="projetos" className="store-list-head">
            <div>
              <h2 className="display section-title">Projetos disponíveis</h2>
              {n > 0 && (
                <p className="mono store-count">
                  {n} {n === 1 ? 'projeto disponível' : 'projetos disponíveis'}
                </p>
              )}
            </div>
            {n > 0 && (
              <div className="view-toggle" role="group" aria-label="Modo de visualização">
                {views.map((v) => (
                  <button
                    key={v.id}
                    className={`mono ${view === v.id ? 'is-active' : ''}`}
                    onClick={() => setView(v.id)}
                    aria-pressed={view === v.id}
                    data-cursor-hover
                  >
                    <span aria-hidden="true">{v.icon}</span> {v.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {n === 0 ? (
            <Reveal className="store-empty">
              <p className="display">Os primeiros projetos chegam em breve.</p>
              <p>Quer saber quando abrir? Me chama em qualquer uma das redes abaixo.</p>
            </Reveal>
          ) : (
            <div className={`product-grid is-${view}`}>
              {products.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i, 5) * 0.06} className={p.highlight ? 'product-cell--highlight' : ''}>
                  <article
                    className={`product ${p.highlight ? 'product--highlight' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.title}${p.price ? ' — ' + p.price : ''}. Abrir detalhes`}
                    onClick={() => setOpen(p)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpen(p);
                      }
                    }}
                    data-cursor-hover
                  >
                    <div className="product-media">
                      {p.image ? <img src={p.image} alt="" loading="lazy" /> : p.video ? <video src={p.video} muted playsInline preload="metadata" /> : <div className="tape-empty mono">sem imagem</div>}
                      {p.highlight && <span className="product-star mono">★ Destaque</span>}
                      {p.level && <span className="product-level mono">{p.level}</span>}
                    </div>
                    <div className="product-info">
                      <h3>{p.title}</h3>
                      <p className="product-desc">{p.description}</p>
                      <p className="product-price">
                        {p.oldPrice && <s>{p.oldPrice}</s>}
                        <strong className={p.price ? '' : 'is-soon'}>{p.price ?? 'Valor em breve'}</strong>
                        <span className="product-buy">Comprar ✦</span>
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Dúvidas */}
          <Reveal className="store-doubt">
            <p>{store.doubt}</p>
            <div className="store-socials">
              <a href={site.social.discord} target="_blank" rel="noopener noreferrer" className="link-row" data-cursor-hover>
                <span className="link-icon"><DiscordIcon /></span>
                <span className="link-text"><strong>Discord</strong><small>{site.social.discordHandle}</small></span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </a>
              <a href={site.social.x} target="_blank" rel="noopener noreferrer" className="link-row" data-cursor-hover>
                <span className="link-icon"><XIcon /></span>
                <span className="link-text"><strong>X (Twitter)</strong><small>{site.social.xHandle}</small></span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </a>
              <a href={site.social.behanceProfile} target="_blank" rel="noopener noreferrer" className="link-row" data-cursor-hover>
                <span className="link-icon"><BehanceIcon /></span>
                <span className="link-text"><strong>Behance</strong><small>@drop_aex</small></span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="store-note mono">{store.note}</p>
            <Link to="/contatos" className="store-contacts mono" data-cursor-hover>
              Todos os contatos →
            </Link>
          </Reveal>
        </div>
      </section>

      {open && <ProductModal product={open} onClose={() => setOpen(null)} />}
    </>
  );
}
