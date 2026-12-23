const cssTheme = new URLSearchParams(window.location.search).get('css');

function preserveThemeLinks() {
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;

    const url = new URL(href, document.baseURI);
    if (url.origin !== window.location.origin) return;

    if (/\.(?:bin|css|gif|ico|jpeg|jpg|js|json|png|svg|webp|xml)$/i.test(url.pathname)) return;

    if (!url.pathname.endsWith('/') && !/\.html?$/i.test(url.pathname)) return;

    url.searchParams.set('css', cssTheme);
    link.href = `${url.pathname}${url.search}${url.hash}`;
  });
}

if (cssTheme === 'terminal') {
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'font';
  preload.type = 'font/ttf';
  preload.crossOrigin = 'anonymous';
  preload.href = new URL('../assets/fonts/VT323/VT323-Regular.ttf', document.currentScript.src).href;
  document.head.append(preload);

  document.documentElement.classList.add('theme-terminal');

}

if (cssTheme === 'terminal' || cssTheme === 'winter') {
  if (cssTheme === 'winter') document.documentElement.classList.add('theme-winter');

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', preserveThemeLinks, { once: true });
  } else {
    preserveThemeLinks();
  }
}
