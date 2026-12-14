import { useMemo, useState } from 'react';
import Reveal from '@/react-app/components/Reveal';
import Tape from '@/react-app/components/Tape';
import VideoPreviewModal from '@/react-app/components/VideoPreviewModal';
import { works, categoryLabels, type Work, type WorkCategory } from '@/react-app/data/works';
import { toPreview } from '@/react-app/lib/preview';

type Filter = 'all' | WorkCategory;

export default function Indice() {
  const [filter, setFilter] = useState<Filter>('all');
  const [preview, setPreview] = useState<{ work: Work; x: number; y: number } | null>(null);

  const filters = useMemo(() => {
    const cats = Array.from(new Set(works.map((w) => w.category)));
    return [
      { id: 'all' as Filter, label: 'Todos', count: works.length },
      ...cats.map((c) => ({
        id: c as Filter,
        label: categoryLabels[c],
        count: works.filter((w) => w.category === c).length,
      })),
    ];
  }, []);

  const list = filter === 'all' ? works : works.filter((w) => w.category === filter);
  const previewData = preview ? toPreview(preview.work) : null;

  return (
    <section className="page indice">
      <div className="container-x">
        <Reveal className="page-head">
          <p className="mono kicker">
            <i className="kicker-line" /> TODAS EDIÇÕES DISPONÍVEIS [{String(works.length).padStart(2, '0')}]
          </p>
          <h1 className="display page-title">
            Cada trabalho
            <br />é uma fita.
          </h1>
          <p className="section-sub">
            Passe o mouse (ou toque) para dar play e clique para abrir a prévia. Mais projetos no Behance.
          </p>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Filtrar trabalhos">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`filter mono ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => setFilter(f.id)}
              data-cursor-hover
            >
              {f.label} <sup>{String(f.count).padStart(2, '0')}</sup>
            </button>
          ))}
        </div>

        <div className="tape-grid" key={filter}>
          {list.map((w, i) => (
            <Reveal key={w.id} delay={Math.min(i, 5) * 0.06} className={w.highlight ? 'tape-cell--highlight' : ''}>
              <Tape work={w} index={works.indexOf(w)} onOpen={(work, x, y) => setPreview({ work, x, y })} />
            </Reveal>
          ))}
        </div>
      </div>

      {preview && previewData && (
        <VideoPreviewModal project={previewData} origin={{ x: preview.x, y: preview.y }} onClose={() => setPreview(null)} />
      )}
    </section>
  );
}
