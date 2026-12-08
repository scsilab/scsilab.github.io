// Keep previously shared News URLs working in a downloaded copy and on GitHub Pages.
(() => {
  const query = new URLSearchParams(window.location.search);
  const slug = query.get('url');
  const card = slug && Array.from(document.querySelectorAll('[data-legacy-url]'))
    .find(link => link.dataset.legacyUrl === slug);
  if (card) {
    window.location.replace(card.href);
  } else if (query.get('type')?.toLowerCase() === 'media') {
    window.location.replace(new URL('news-media.html', window.location.href));
  }
})();
