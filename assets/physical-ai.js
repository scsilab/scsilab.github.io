(() => {
  const section = document.getElementById('vision-based-robot-learning');
  const playback = section.querySelector('#navigation-playback');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;

  function updatePreview(scene) {
    const source = scene.querySelector('picture source');
    source.media = playing && !scene.hidden ? 'all' : 'not all';
  }

  function setPlayback(enabled) {
    playing = enabled;
    section.querySelectorAll('.run-group figure').forEach(updatePreview);
    playback.textContent = playing ? 'Pause previews' : 'Play previews';
  }

  for (const group of section.querySelectorAll('.run-group')) {
    const scenes = Array.from(group.querySelectorAll('figure'));
    const picker = group.querySelector('.run-picker');
    const status = picker.querySelector('span');
    let index = 0;
    function show(step) {
      index = (index + step + scenes.length) % scenes.length;
      scenes.forEach((scene, i) => {
        scene.hidden = i !== index;
        updatePreview(scene);
      });
      status.textContent = (index + 1) + ' / ' + scenes.length;
    }
    for (const button of picker.querySelectorAll('button')) {
      button.addEventListener('click', () => show(Number(button.dataset.step)));
    }
    show(0);
    picker.hidden = false;
  }

  setPlayback(playing);
  playback.hidden = false;
  playback.addEventListener('click', () => setPlayback(!playing));
  motion.addEventListener('change', event => setPlayback(!event.matches));
})();
