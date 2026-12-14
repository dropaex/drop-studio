import { useCallback, useEffect, useRef, useState } from 'react';

// Fases: idle (fita na tela) -> insert (fita entra) -> load (rebobinando a fita = carregando de verdade) -> off (TV desliga) -> done
type Phase = 'idle' | 'insert' | 'load' | 'off' | 'done';

const T_INSERT = 600; // a fita entra no videocassete
const T_MIN = 3000; // tempo mínimo da tela de loading
const T_MAX = 8000; // limite: não deixa o site preso se algo demorar
const T_OFF = 720; // TV desligando

// arquivos que precisam estar prontos antes de abrir o site
const PRELOAD_IMAGES = ['/logo-drop-vector.svg', '/logo-drop-nav.webp', '/posters/comp1.jpg'];

const pad = (n: number) => String(n).padStart(2, '0');
// contador de fita no formato do DanZ: 0:00:00
const tapeCounter = (seconds: number) => `0:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;

function preloadAssets(): Promise<void> {
  const imgs = PRELOAD_IMAGES.map(
    (src) =>
      new Promise<void>((resolve) => {
        const i = new Image();
        i.onload = i.onerror = () => resolve();
        i.src = src;
      })
  );
  const fonts = (document as any).fonts?.ready ? (document as any).fonts.ready.then(() => undefined) : Promise.resolve();
  return Promise.all([...imgs, fonts]).then(() => undefined);
}

// ---------------------------------------------------------------------------
//  Fita VHS (SVG) — ocupa a tela inteira
// ---------------------------------------------------------------------------
function Cassette({ spinning }: { spinning: boolean }) {
  const spokes = [0, 60, 120, 180, 240, 300];
  const Reel = ({ cx, cy }: { cx: number; cy: number }) => (
    <g className={`c-reel ${spinning ? 'is-spinning' : ''}`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r={46} fill="#2a1d44" />
      <circle cx={cx} cy={cy} r={31} fill="#efeafb" />
      <circle cx={cx} cy={cy} r={21} fill="#0a0812" />
      {spokes.map((a) => (
        <rect
          key={a}
          x={cx - 3}
          y={cy - 21}
          width={6}
          height={11}
          rx={2}
          fill="#efeafb"
          transform={`rotate(${a} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={5} fill="#8b5cf6" />
    </g>
  );

  return (
    <svg className="vhs-svg" viewBox="0 0 940 520" role="img" aria-label="Fita VHS Drop Studio">
      {/* corpo */}
      <rect x="10" y="10" width="920" height="500" rx="36" fill="#211a36" stroke="#5a4890" strokeWidth="6" />
      <rect x="24" y="24" width="892" height="472" rx="28" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="3" />

      {/* parafusos */}
      {[
        [44, 44],
        [896, 44],
        [44, 476],
        [896, 476],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="11" fill="#2a2140" />
          <path d={`M${x - 6} ${y} H${x + 6} M${x} ${y - 6} V${y + 6}`} stroke="#0a0812" strokeWidth="2.5" />
        </g>
      ))}

      {/* etiqueta */}
      <rect x="84" y="58" width="772" height="244" rx="14" fill="#f1eefb" />
      <rect x="84" y="58" width="772" height="36" rx="14" fill="#8b5cf6" />
      <rect x="84" y="80" width="772" height="14" fill="#8b5cf6" />
      <text x="104" y="83" className="c-mono" fontSize="17" fill="#fff" letterSpacing="3">
        VHS · HI-FI STEREO · 24 FPS
      </text>
      <rect x="760" y="58" width="96" height="36" rx="14" fill="#c8ff00" />
      <rect x="760" y="58" width="30" height="36" fill="#c8ff00" />
      <text x="778" y="83" className="c-mono" fontSize="18" fill="#0a0812" fontWeight="700">
        T-120
      </text>

      <image href="/logo-drop-vector.svg" x="104" y="106" width="262" height="180" preserveAspectRatio="xMidYMid meet" />

      <text x="396" y="168" className="c-display" fontSize="66" fill="#15101f" fontWeight="800" letterSpacing="-2">
        DROP STUDIO
      </text>
      <text x="398" y="204" className="c-mono" fontSize="20" fill="#4b3f6b" letterSpacing="1.5">
        ANIMAÇÃO 2D · RIGGING · MOTION
      </text>
      <path d="M398 222 H836" stroke="#15101f" strokeWidth="2" />
      <text x="398" y="256" className="c-mono" fontSize="18" fill="#15101f" letterSpacing="2">
        SIDE A — VOL. 01
      </text>
      <text x="836" y="256" className="c-mono" fontSize="18" fill="#8b5cf6" textAnchor="end" fontWeight="700">
        ▶ PLAY
      </text>

      {/* janela da fita */}
      <rect x="222" y="318" width="496" height="112" rx="56" fill="#0a0812" stroke="#3a2f55" strokeWidth="4" />
      <rect x="346" y="398" width="248" height="6" fill="#3b2a5e" />
      <Reel cx={346} cy={374} />
      <Reel cx={594} cy={374} />

      {/* base */}
      <path d="M128 448 H812 L864 500 H76 Z" fill="#0d0a15" stroke="#2a2140" strokeWidth="3" />
      <circle cx="232" cy="474" r="12" fill="#000" />
      <circle cx="708" cy="474" r="12" fill="#000" />
      <rect x="420" y="462" width="100" height="22" rx="6" fill="#000" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
//  Componente principal
// ---------------------------------------------------------------------------
export default function VhsIntro() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [ready, setReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const phaseRef = useRef<Phase>('idle');
  phaseRef.current = phase;

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const goOff = useCallback(() => {
    if (phaseRef.current === 'off' || phaseRef.current === 'done') return;
    clearTimers();
    setPhase('off');
    timers.current.push(window.setTimeout(() => setPhase('done'), T_OFF));
  }, []);

  const start = useCallback(() => {
    if (phaseRef.current !== 'idle') return;
    setPhase('insert');
    // começa a carregar de verdade enquanto a fita entra
    const limit = new Promise<void>((r) => window.setTimeout(r, T_MAX));
    Promise.race([preloadAssets(), limit]).then(() => setReady(true));
    timers.current.push(window.setTimeout(() => setPhase('load'), T_INSERT));
  }, []);

  useEffect(() => () => clearTimers(), []);

  // trava a rolagem enquanto a abertura está na tela
  const active = phase !== 'done';
  useEffect(() => {
    if (!active) return;
    const lenis = (window as any).__lenis__;
    lenis?.stop?.();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      lenis?.start?.();
      document.documentElement.style.overflow = '';
    };
  }, [active]);

  useEffect(() => {
    btnRef.current?.focus({ preventScroll: true });
  }, []);

  // relógio da tela de loading
  useEffect(() => {
    if (phase !== 'load') return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      setElapsed(t - t0);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  // termina quando passou o tempo mínimo E tudo carregou
  useEffect(() => {
    if (phase === 'load' && ready && elapsed >= T_MIN) goOff();
  }, [phase, ready, elapsed, goOff]);

  // ruído de TV (canvas pequeno, escalado)
  useEffect(() => {
    if (!active) return;
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    c.width = 200;
    c.height = 112;
    const img = ctx.createImageData(200, 112);
    let raf = 0;
    let last = 0;
    const draw = (t: number) => {
      if (t - last > 55) {
        last = t;
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          d[i] = v * 0.82;
          d[i + 1] = v * 0.78;
          d[i + 2] = v;
          d[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  // Enter/Espaço = play | Esc = pular
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (phaseRef.current === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        start();
      } else if (e.key === 'Escape') {
        goOff();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, start, goOff]);

  if (phase === 'done') return null;

  const date = new Date()
    .toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
    .replace(/\./g, '')
    .toUpperCase();

  const frac = Math.min(1, elapsed / T_MIN);
  const pct = phase === 'off' ? 100 : Math.round(ready ? frac * 100 : Math.min(frac, 0.94) * 100);
  const rewinding = phase === 'load' && frac < 0.78;
  const status =
    phase === 'idle' ? '■ STOP' : phase === 'insert' ? '■ LOAD' : rewinding ? '◀◀ REW' : 'PLAY ▶';
  const counter = tapeCounter(phase === 'load' || phase === 'off' ? Math.floor(Math.min(elapsed, T_MIN) / 100) : 0);
  const showTape = phase === 'idle' || phase === 'insert';

  return (
    <div className={`vhs vhs--${phase}`} role="dialog" aria-modal="true" aria-label="Abertura do site — aperte play para entrar">
      <div className="vhs-bg" aria-hidden="true" />
      <canvas ref={canvasRef} className="vhs-noise" aria-hidden="true" />
      <div className="vhs-track" aria-hidden="true" />

      {/* OSD de videocassete */}
      <div className="vhs-osd mono" aria-hidden="true">
        <div className="vhs-osd-row">
          <span className={`vhs-osd-status ${rewinding ? 'is-blink' : ''}`}>
            {status} <span className="vhs-ch">CH 01 · SP</span>
          </span>
          <span>{counter}</span>
        </div>
        <div className="vhs-osd-row">
          <span>{date}</span>
          <span>DROP STUDIO</span>
        </div>
      </div>

      {/* fita em tela cheia */}
      {showTape && (
        <div className="vhs-tape-wrap">
          <div className="vhs-float">
            <button className="vhs-tape" onClick={start} aria-label="Inserir a fita e dar play" data-cursor-hover tabIndex={-1}>
              <Cassette spinning={phase === 'insert'} />
            </button>
          </div>
        </div>
      )}

      {phase === 'idle' || phase === 'insert' ? (
        <div className="vhs-play">
          <button ref={btnRef} className="vhs-play-btn display" onClick={start} data-cursor-hover>
            <span aria-hidden="true">▶</span> PLAY
          </button>
          <p className="mono vhs-hint">Aperte play para entrar</p>
        </div>
      ) : null}

      {/* tela de loading — como no DanZ: logo, "rebobinando a fita…" e contador */}
      {(phase === 'load' || phase === 'off') && (
        <div className="vhs-stage">
          <img className="vhs-logo" src="/logo-drop-vector.svg" alt="Drop" width={1450} height={1000} />
          <div className="vhs-load" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <p className="mono vhs-load-label">{rewinding || phase === 'off' ? 'Rebobinando a fita…' : 'Iniciando…'}</p>
            <p className="vhs-load-counter display">{counter}</p>
            <div className="vhs-load-bar">
              <span style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      )}

      {phase === 'load' && (
        <button className="vhs-skip mono" onClick={goOff} data-cursor-hover>
          Pular ↗
        </button>
      )}
    </div>
  );
}
