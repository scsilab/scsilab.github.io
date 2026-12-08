(() => {
  // YouTube's embedded player needs an HTTP referrer. Local files use the watch links.
  if (!['http:', 'https:'].includes(location.protocol)) return;

  document.querySelectorAll('a.lecture-poster').forEach(poster => {
    const videoId = new URL(poster.href).searchParams.get('v');
    const title = poster.closest('.lecture-card').querySelector('h3 span').textContent;
    const play = document.createElement('button');
    play.type = 'button';
    play.className = poster.className;
    play.setAttribute('aria-label', poster.getAttribute('aria-label'));
    play.append(...poster.childNodes);
    poster.replaceWith(play);

    play.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.title = title;
      frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1';
      play.replaceWith(frame);
      frame.focus();
    }, { once: true });
  });
})();
