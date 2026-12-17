// Rolagem suave usando o Lenis (se existir) ou o scroll nativo.
export function scrollToId(id: string, offset = -80) {
  const el = document.getElementById(id);
  if (!el) return false;
  const lenis = (window as any).__lenis__;
  if (lenis) {
    lenis.scrollTo(el, {
      offset,
      duration: 2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    const y = el.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  return true;
}

export function scrollToTop(immediate = false) {
  const lenis = (window as any).__lenis__;
  if (lenis) lenis.scrollTo(0, { immediate, duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}

export function scrollToY(y: number, immediate = false) {
  const lenis = (window as any).__lenis__;
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.4 });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}
