(() => {
  const section = document.getElementById('vision-based-robot-learning');
  const videos = Array.from(section.querySelectorAll('video'));

  for (const video of videos) {
    const cover = video.nextElementSibling;
    cover.addEventListener('click', () => {
      cover.hidden = true;
      video.controls = true;
      video.play().catch(() => {
        if (video.paused) {
          video.controls = false;
          cover.hidden = false;
        }
      });
      video.focus({ preventScroll: true });
    });

    video.addEventListener('play', () => {
      cover.hidden = true;
      video.controls = true;
      videos.forEach(other => {
        if (other !== video) other.pause();
      });
    });
    video.controls = false;
    cover.hidden = false;
  }

  for (const group of section.querySelectorAll('.run-group')) {
    const scenes = Array.from(group.querySelectorAll('figure'));
    const picker = group.querySelector('.run-picker');
    const status = picker.querySelector('span');
    let index = 0;
    function show(step) {
      index = (index + step + scenes.length) % scenes.length;
      scenes.forEach((scene, i) => {
        if (i !== index) scene.querySelector('video').pause();
        scene.hidden = i !== index;
      });
      status.textContent = (index + 1) + ' / ' + scenes.length;
    }
    for (const button of picker.querySelectorAll('button')) {
      button.addEventListener('click', () => show(Number(button.dataset.step)));
    }
    show(0);
    picker.hidden = false;
  }
})();
