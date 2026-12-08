(() => {
  const video = document.getElementById('city-preview');
  const button = document.getElementById('platform-playback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function syncButton() {
    button.textContent = video.paused ? 'Play previews' : 'Pause previews';
  }

  function setPlayback(playing) {
    if (playing) {
      video.play().catch(syncButton);
    } else {
      video.pause();
    }
  }

  video.addEventListener('play', syncButton);
  video.addEventListener('pause', syncButton);
  button.addEventListener('click', () => setPlayback(video.paused));
  reducedMotion.addEventListener('change', event => setPlayback(!event.matches));
  video.controls = false;
  button.hidden = false;
  setPlayback(!reducedMotion.matches);
})();

(() => {
  const viewer = document.getElementById('diagram-viewer');
  if (typeof viewer.showModal !== 'function') return;

  const title = viewer.querySelector('#diagram-title');
  const viewport = viewer.querySelector('.diagram-viewport');
  const surface = viewer.querySelector('.diagram-dismiss');
  const triggers = new Map();
  let opener;
  let closingViaHistory = false;

  function showDiagram(button) {
    opener = button;
    const image = button.querySelector('img').cloneNode();
    image.loading = 'eager';
    surface.replaceChildren(image);
    title.textContent = button.closest('figure').querySelector('figcaption').textContent.trim();
    viewer.setAttribute('aria-description', image.alt);
    if (!viewer.open) viewer.showModal();
    viewport.scrollTo(0, 0);
  }

  document.querySelectorAll('a.diagram').forEach(link => {
    const key = link.getAttribute('href');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.setAttribute('aria-label', link.getAttribute('aria-label'));
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', viewer.id);
    button.append(...link.childNodes);
    link.replaceWith(button);
    triggers.set(key, button);
    button.addEventListener('click', () => {
      history.pushState({ ...history.state, geoAiDiagram: key }, '');
      showDiagram(button);
    });
  });

  function dismiss() {
    if (closingViaHistory) return;
    if (triggers.has(history.state?.geoAiDiagram)) {
      closingViaHistory = true;
      history.back();
    } else {
      viewer.close();
    }
  }

  viewer.querySelector('.diagram-close').addEventListener('click', dismiss);
  surface.addEventListener('click', dismiss);
  viewer.addEventListener('click', event => {
    if (event.target === viewer) dismiss();
  });
  viewer.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  viewer.addEventListener('close', () => {
    if (!viewer.open) opener?.focus({ preventScroll: true });
  });

  function restoreDiagram() {
    closingViaHistory = false;
    const button = triggers.get(history.state?.geoAiDiagram);
    if (button) showDiagram(button);
    else if (viewer.open) viewer.close();
  }
  window.addEventListener('popstate', restoreDiagram);
  restoreDiagram();
})();
