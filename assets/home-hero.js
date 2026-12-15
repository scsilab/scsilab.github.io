(() => {
  const hero = document.querySelector('.hero');
  const panels = [...hero.querySelectorAll('.hero-figure')];
  const slides = panels.map(panel => [...panel.querySelectorAll('a')]);
  const playback = hero.querySelector('.hero-pause');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 6000;
  let current = 0;
  let playing;
  let inView = false;
  let hovering = false;
  let touchStart = null;
  let timer;

  // Both sides share one timer and advance together, including after a swipe.
  function schedule() {
    clearTimeout(timer);
    if (playing && inView && !document.hidden && !hovering && !touchStart) {
      timer = setTimeout(() => advance(1), interval);
    }
  }

  function setPlayback(enabled) {
    playing = enabled;
    playback.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
    schedule();
  }

  function advance(direction) {
    const count = slides[0].length;
    const next = (current + direction + count) % count;
    const timing = { duration: 630, easing: 'cubic-bezier(.5,0,.18,1)' };
    for (const links of slides) {
      const outgoing = links[current];
      const incoming = links[next];
      outgoing.inert = true;
      incoming.hidden = false;
      incoming.inert = false;
      if (reducedMotion.matches || !incoming.animate) {
        outgoing.hidden = true;
        continue;
      }

      // A second swipe may arrive before the first transition has finished.
      for (const link of links) {
        link.getAnimations().forEach(animation => animation.cancel());
      }
      const exit = outgoing.animate({ transform: ['none', `translateX(${-100 * direction}%)`] }, timing);
      incoming.animate({ transform: [`translateX(${100 * direction}%)`, 'none'] }, timing);
      exit.onfinish = () => {
        if (outgoing.inert) outgoing.hidden = true;
      };
    }
    current = next;
    schedule();
  }

  playback.addEventListener('click', () => setPlayback(!playing));
  hero.addEventListener('focusin', event => {
    if (event.target.matches('a:focus-visible')) setPlayback(false);
  });
  hero.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const panel = event.target.closest('.hero-figure');
    advance(event.key === 'ArrowLeft' ? -1 : 1);
    panel?.querySelector('a:not([inert])').focus({ preventScroll: true });
  });

  for (const panel of panels) {
    let swiped = false;
    panel.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hovering = true;
      schedule();
    });
    panel.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      hovering = false;
      schedule();
    });
    panel.addEventListener('pointerdown', event => {
      swiped = false;
      if (!event.isPrimary || event.pointerType !== 'touch') return;
      touchStart = { x: event.clientX, y: event.clientY };
      schedule();
    });
    panel.addEventListener('pointercancel', () => {
      touchStart = null;
      schedule();
    });
    panel.addEventListener('pointerup', event => {
      if (!event.isPrimary || !touchStart) return;
      const dx = event.clientX - touchStart.x;
      const dy = event.clientY - touchStart.y;
      touchStart = null;
      swiped = Math.abs(dx) > 36 && Math.abs(dx) > 1.4 * Math.abs(dy);
      if (swiped) advance(dx < 0 ? 1 : -1);
      else schedule();
    });
    panel.addEventListener('click', event => {
      if (swiped && event.detail) event.preventDefault();
    });
  }

  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setPlayback(false);
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .15;
    schedule();
  }, { threshold: .15 }).observe(hero);
  setPlayback(!reducedMotion.matches);
  playback.hidden = false;
})();
