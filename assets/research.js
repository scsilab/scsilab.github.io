// Links from the original lab site use ?url= to select a research area.
(() => {
  if (location.hash) return;
  const slug = new URLSearchParams(location.search).get('url');
  if (!slug) return;
  const area = Array.from(document.querySelectorAll('[data-research-slug]'))
    .find(section => section.dataset.researchSlug === slug);
  if (area) location.replace(area.href);
})();
