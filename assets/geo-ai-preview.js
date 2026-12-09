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

(() => {
  const carousel = document.querySelector('#geofm .geofm-carousel');
  if (!carousel) return;

  const gallery = carousel.querySelector('.geofm-slides');
  const slides = [...gallery.querySelectorAll('.geofm-slide')];
  const controls = carousel.querySelector('.geofm-controls');
  const dots = [...controls.querySelectorAll('.geofm-dots button')];
  const playback = controls.querySelector('[data-geofm-playback]');
  const status = carousel.querySelector('.geofm-status');
  const viewer = document.getElementById('diagram-viewer');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let autoplay = !reducedMotion.matches;
  let hovering = false;
  let inView = false;
  let timer;

  function showSlide(index, announce = false) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;

    slides[current].classList.remove('is-current');
    slides[current].inert = true;
    dots[current].removeAttribute('aria-current');
    current = next;
    slides[current].classList.add('is-current');
    slides[current].inert = false;
    dots[current].setAttribute('aria-current', 'true');
    if (announce) {
      const captions = slides[current].querySelectorAll('figcaption');
      status.textContent = Array.from(captions, caption => caption.textContent.trim()).join(' and ');
    }
  }

  function canRotate() {
    return autoplay && inView && !hovering && !document.hidden && !viewer.open
      && !carousel.querySelector(':focus-visible');
  }

  function schedule() {
    clearTimeout(timer);
    if (!canRotate()) return;
    timer = setTimeout(() => {
      if (!canRotate()) return;
      showSlide(current + 1);
      schedule();
    }, 4000);
  }

  function setPlayback(playing) {
    autoplay = playing;
    playback.textContent = playing ? 'Pause' : 'Play';
    playback.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    schedule();
  }

  function goTo(index) {
    showSlide(index, true);
    schedule();
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index)));
  controls.querySelectorAll('[data-geofm-step]').forEach(button => {
    button.addEventListener('click', () => goTo(current + Number(button.dataset.geofmStep)));
  });
  playback.addEventListener('click', () => setPlayback(!autoplay));

  gallery.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    schedule();
  });
  gallery.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    schedule();
  });
  carousel.addEventListener('focusin', schedule);
  carousel.addEventListener('focusout', () => requestAnimationFrame(schedule));
  document.addEventListener('visibilitychange', schedule);
  new MutationObserver(schedule).observe(viewer, { attributeFilter: ['open'] });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(gallery);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setPlayback(false);
  });

  controls.hidden = false;
  setPlayback(autoplay);
})();
