import { useEffect, useRef } from 'react';

// Cursor estilo "Aranhaverso": seta clássica do Windows com impressão desalinhada
// (roxo/verde), glitches aleatórios e fatias deslocadas. Pegada Spotify: botão de play
// verde ao passar em algo clicável e barrinhas de equalizador ao clicar.
const ARROW = 'M1 1 V18.5 L5.4 14.6 L8.6 21.8 L11.2 20.7 L8.1 13.7 H14 Z';

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ghostA = useRef<SVGSVGElement>(null);
  const ghostB = useRef<SVGSVGElement>(null);
  const sliceA = useRef<SVGSVGElement>(null);
  const sliceB = useRef<SVGSVGElement>(null);
  const eqHost = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const root = rootRef.current;
    const gA = ghostA.current;
    const gB = ghostB.current;
    const sA = sliceA.current;
    const sB = sliceB.current;
    if (!root || !gA || !gB || !sA || !sB) return;

    let x = -100;
    let y = -100;
    let px = x;
    let py = y;
    let shown = false;
    let hover = false;
    let nextGlitch = performance.now() + 1500;
    let glitchUntil = 0;
    let lastStep = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        px = x;
        py = y;
        root.style.opacity = '1';
      }
      const t = e.target as Element | null;
      const typing = !!t?.closest?.('input, textarea, select, [contenteditable="true"]');
      root.classList.toggle('is-hidden', typing);
      const hov = !!t?.closest?.('a, button, [role="button"], [data-cursor-hover], summary, label, input[type="submit"]');
      if (hov !== hover) {
        hover = hov;
        root.classList.toggle('is-hover', hov);
      }
    };

    const onDown = (e: MouseEvent) => {
      root.classList.add('is-down');
      // barrinhas de equalizador (Spotify)
      const host = eqHost.current;
      if (!host) return;
      const eq = document.createElement('div');
      eq.className = 'sc-eq';
      eq.style.left = `${e.clientX}px`;
      eq.style.top = `${e.clientY}px`;
      for (let i = 0; i < 4; i++) {
        const b = document.createElement('span');
        b.style.animationDelay = `${i * 60}ms`;
        b.style.height = `${12 + ((i * 7) % 11)}px`;
        eq.appendChild(b);
      }
      host.appendChild(eq);
      window.setTimeout(() => eq.remove(), 750);
    };
    const onUp = () => root.classList.remove('is-down');
    const onLeave = () => {
      root.style.opacity = '0';
      shown = false;
    };

    const loop = (now: number) => {
      const vx = x - px;
      const vy = y - py;
      px = x;
      py = y;
      root.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      // desalinhamento de cores proporcional à velocidade (+ um mínimo parado)
      const k = 1.4;
      const ax = clamp(-vx * k, -16, 16) - 2;
      const ay = clamp(-vy * k, -16, 16) + 2;
      const bx = clamp(vx * k, -16, 16) + 2;
      const by = clamp(vy * k, -16, 16) - 2;
      gA.style.transform = `translate(${ax}px, ${ay}px)`;
      gB.style.transform = `translate(${bx}px, ${by}px)`;

      {
        if (now > nextGlitch) {
          glitchUntil = now + rand(140, 280);
          nextGlitch = now + rand(1800, 5200);
        }
        if (now < glitchUntil) {
          // glitch "em dois" (a cada ~45 ms), como animação de quadro-a-quadro
          if (now - lastStep > 45) {
            lastStep = now;
            const a1 = rand(0, 60);
            const a2 = a1 + rand(8, 30);
            sA.style.opacity = '1';
            sA.style.clipPath = `inset(${a1}% 0 ${100 - a2}% 0)`;
            sA.style.transform = `translate(${rand(-9, 9)}px, ${rand(-2, 2)}px)`;
            const b1 = rand(30, 90);
            const b2 = Math.min(100, b1 + rand(6, 20));
            sB.style.opacity = '1';
            sB.style.clipPath = `inset(${b1}% 0 ${100 - b2}% 0)`;
            sB.style.transform = `translate(${rand(-9, 9)}px, ${rand(-2, 2)}px)`;
            gA.style.transform = `translate(${rand(-9, 9)}px, ${rand(-4, 4)}px)`;
            gB.style.transform = `translate(${rand(-9, 9)}px, ${rand(-4, 4)}px)`;
          }
        } else {
          sA.style.opacity = '0';
          sB.style.opacity = '0';
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const Arrow = ({ cls, fill, stroke, refEl }: { cls: string; fill: string; stroke?: string; refEl?: React.Ref<SVGSVGElement> }) => (
    <svg ref={refEl} className={`sc-arrow ${cls}`} viewBox="0 0 16 23" aria-hidden="true">
      <path d={ARROW} fill={fill} stroke={stroke ?? 'none'} strokeWidth={stroke ? 1.2 : 0} strokeLinejoin="round" />
    </svg>
  );

  return (
    <>
      <div ref={rootRef} className="sc" aria-hidden="true">
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <defs>
            <pattern id="sc-dots" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
              <circle cx="1.6" cy="1.6" r="1.05" fill="#c8ff00" />
            </pattern>
          </defs>
        </svg>
        <Arrow cls="sc-ghost-a" fill="#8b5cf6" refEl={ghostA} />
        <Arrow cls="sc-ghost-b" fill="url(#sc-dots)" stroke="#c8ff00" refEl={ghostB} />
        <Arrow cls="sc-slice sc-slice-a" fill="#ffffff" stroke="#8b5cf6" refEl={sliceA} />
        <Arrow cls="sc-slice sc-slice-b" fill="#c8ff00" stroke="#0a0812" refEl={sliceB} />
        <Arrow cls="sc-main" fill="#ffffff" stroke="#0a0812" />
        <span className="sc-badge">
          <svg viewBox="0 0 10 10" aria-hidden="true">
            <path d="M3 1.6 L8.2 5 L3 8.4 Z" fill="#0a0812" />
          </svg>
        </span>
      </div>
      <div ref={eqHost} className="sc-eq-host" aria-hidden="true" />
    </>
  );
}
