interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  speed?: number; // segundos por volta
  className?: string;
}

// Faixa de texto infinita (estilo "ticker")
export default function Marquee({ items, reverse = false, speed = 36, className = '' }: MarqueeProps) {
  const row = (key: string) => (
    <div className="marquee-row" aria-hidden={key === 'b'} key={key}>
      {items.map((t, i) => (
        <span className="marquee-item" key={`${key}-${i}`}>
          {t}
          <span className="marquee-star">★</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''} ${className}`} style={{ ['--marquee-speed' as any]: `${speed}s` }}>
      <div className="marquee-track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
