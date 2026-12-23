const SVG_NS = 'http://www.w3.org/2000/svg';
const SYMBOLS = [
  'M2 12H8 M8 8H24V16H8Z M24 12H30',
  'M2 12H13 M13 5V19 M19 5V19 M19 12H30',
  'M2 12H10 M10 6L21 12L10 18Z M21 6V18 M21 12H30',
  'M2 12H8 M8 4V20 M8 9L23 3 M8 15L23 21 M18 20L23 21L21 16',
];

export function initWinter() {
  if (!document.documentElement.classList.contains('theme-winter')) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let overlay = null;

  function updateMotion() {
    if (motion.matches) {
      overlay?.remove();
      overlay = null;
      return;
    }
    if (overlay) return;

    overlay = document.createElement('div');
    overlay.className = 'winter-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.classList.toggle('is-paused', document.hidden);
    for (let index = 0; index < 12; index += 1) {
      const svg = document.createElementNS(SVG_NS, 'svg');
      const path = document.createElementNS(SVG_NS, 'path');
      svg.classList.add('winter-symbol');
      svg.setAttribute('viewBox', '0 0 32 24');
      path.setAttribute('d', SYMBOLS[index % SYMBOLS.length]);
      path.setAttribute('transform', `rotate(${Math.floor(Math.random() * 360)} 16 12)`);
      svg.append(path);
      overlay.append(svg);
    }
    document.body.append(overlay);
  }

  motion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', () => {
    overlay?.classList.toggle('is-paused', document.hidden);
  });
  updateMotion();
}
