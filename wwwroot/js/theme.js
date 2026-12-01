const cssTheme = new URLSearchParams(window.location.search).get('css');

function preserveTerminalLinks() {
  if (cssTheme !== 'terminal') return;

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;

    const url = new URL(href, document.baseURI);
    if (url.origin !== window.location.origin) return;

    if (/\.(?:bin|css|gif|ico|jpeg|jpg|js|json|png|svg|webp|xml)$/i.test(url.pathname)) return;

    if (!url.pathname.endsWith('/') && !/\.html?$/i.test(url.pathname)) return;

    url.searchParams.set('css', 'terminal');
    link.href = `${url.pathname}${url.search}${url.hash}`;
  });
}

if (cssTheme === 'terminal') {
  document.documentElement.classList.add('theme-terminal');

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', preserveTerminalLinks, { once: true });
  } else {
    preserveTerminalLinks();
  }
}
