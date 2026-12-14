import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ShoppingCart } from 'lucide-react';
import type { Product } from '@/react-app/data/products';
import { site, store } from '@/react-app/data/site';
import { DiscordIcon } from '@/react-app/components/Icons';

interface Props {
  product: Product;
  onClose: () => void;
}

// Janela com os detalhes do projeto + duas formas de comprar (Hotmart ou PV do Discord).
export default function ProductModal({ product: p, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const lenis = (window as any).__lenis__;
    lenis?.stop?.();
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start?.();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const list = (title: string, items?: string[]) =>
    items && items.length > 0 ? (
      <div className="pm-block">
        <h4 className="mono">{title}</h4>
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    ) : null;

  return createPortal(
    <div className="pm" role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="pm-backdrop" onClick={onClose} />
      <div className="pm-card">
        <button ref={closeRef} className="pm-close icon-btn" onClick={onClose} aria-label="Fechar" data-cursor-hover>
          <X size={18} />
        </button>

        <div className="pm-media">
          {p.video ? (
            <video src={p.video} poster={p.image} controls autoPlay muted loop playsInline />
          ) : p.image ? (
            <img src={p.image} alt={p.title} />
          ) : (
            <div className="pm-empty mono">sem imagem</div>
          )}
        </div>

        <div className="pm-body">
          <div className="pm-tags mono">
            {p.level && <span>{p.level}</span>}
            {p.client && <span>Feito para {p.client}</span>}
          </div>
          <h3 className="display">{p.title}</h3>

          <div className="pm-price">
            {p.oldPrice && <s>{p.oldPrice}</s>}
            <strong>{p.price ?? 'Valor em breve'}</strong>
            {p.priceDiscord && <span className="mono pm-price-discord">No Discord: {p.priceDiscord}</span>}
          </div>

          <p className="pm-warning">
            <span aria-hidden="true">!</span> {store.warning}
          </p>

          <p className="pm-desc">{p.description}</p>

          {p.specs && p.specs.length > 0 && (
            <div className="pm-block">
              <h4 className="mono">Ficha técnica</h4>
              <dl className="pm-specs">
                {p.specs.map((s) => (
                  <div key={s.label}>
                    <dt className="mono">{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {list('Técnicas usadas', p.techniques)}
          {list('Plugins necessários', p.plugins)}
          {list('Efeitos nativos', p.nativeEffects)}
          {list('O que está incluso', p.includes)}

          {/* duas formas de comprar — fixas no rodapé da janela */}
          <div className="pm-buy">
            <h4 className="mono">Como comprar{p.price ? ` · ${p.price}` : ''}</h4>

            <div className="pm-buy-row">
              {p.hotmartUrl ? (
                <a href={p.hotmartUrl} target="_blank" rel="noopener noreferrer" className="btn btn-block btn-buy" data-cursor-hover>
                  <ShoppingCart size={20} />
                  <span>
                    Comprar na Hotmart{p.price ? <b> · {p.price}</b> : null}
                  </span>
                </a>
              ) : (
                <span className="btn btn-block btn-buy-off" aria-disabled="true">
                  <ShoppingCart size={18} /> Hotmart — link em breve
                </span>
              )}

              <a
                href={site.social.discord}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-block ${p.hotmartUrl ? 'btn-discord' : 'btn-buy pm-first'}`}
                data-cursor-hover
              >
                <DiscordIcon />
                <span>
                  Comprar no PV do Discord{p.priceDiscord || p.price ? <b> · {p.priceDiscord ?? p.price}</b> : null}
                  <small>sem taxas</small>
                </span>
              </a>
            </div>
            <p className="pm-buy-note">{store.discordNote}</p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
