const playbackButton = document.getElementById('platform-playback');
const previewSources = document.querySelectorAll('#platform-clips picture source');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setPlayback(playing) {
  for (const source of previewSources) {
    source.media = playing ? 'all' : 'not all';
  }
  playbackButton.textContent = playing ? 'Pause previews' : 'Play previews';
}

setPlayback(!reducedMotion.matches);
playbackButton.hidden = false;
playbackButton.addEventListener('click', () => setPlayback(previewSources[0].media !== 'all'));
reducedMotion.addEventListener('change', event => setPlayback(!event.matches));
