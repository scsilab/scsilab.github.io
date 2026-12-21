for (const section of document.querySelectorAll('[data-topic-previews]')) {
  const playback = section.querySelector('.topic-playback');
  const sources = section.querySelectorAll('picture source');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing;

  function setPlayback(enabled) {
    playing = enabled;
    for (const source of sources) {
      source.media = playing ? 'all' : 'not all';
    }
    playback.textContent = playing ? 'Pause previews' : 'Play previews';
  }

  setPlayback(!motion.matches);
  playback.hidden = false;
  playback.addEventListener('click', () => setPlayback(!playing));
  motion.addEventListener('change', event => setPlayback(!event.matches));
}
