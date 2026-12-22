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

const transferVideos = [...document.querySelectorAll('#navigation-clips video')];
const transferButton = document.getElementById('navigation-playback');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const bothPlaying = () => transferVideos.every(video => !video.paused);

function playTransfer(video) {
  // Native controls remain available when the browser blocks autoplay.
  video.play().catch(() => {});
}

function updateTransferButton() {
  transferButton.textContent = bothPlaying() ? 'Pause both' : 'Play both';
}

for (const video of transferVideos) {
  video.addEventListener('play', updateTransferButton);
  video.addEventListener('pause', updateTransferButton);
}
transferButton.addEventListener('click', () => {
  if (bothPlaying()) transferVideos.forEach(video => video.pause());
  else transferVideos.forEach(playTransfer);
});
transferButton.hidden = false;

// On return, resume only the videos that the viewer had left playing.
if ('IntersectionObserver' in window) {
  const resumeOnEntry = new Set(transferVideos);
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!motionPreference.matches) resumeOnEntry.forEach(playTransfer);
    } else {
      for (const video of transferVideos) {
        if (video.paused) continue;
        video.pause();
        resumeOnEntry.add(video);
      }
    }
  });
  for (const video of transferVideos) {
    video.addEventListener('play', () => resumeOnEntry.delete(video));
  }
  observer.observe(document.getElementById('navigation-clips'));
}
motionPreference.addEventListener('change', event => {
  if (event.matches) transferVideos.forEach(video => video.pause());
});
