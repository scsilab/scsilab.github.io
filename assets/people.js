(() => {
  const dialog = document.querySelector('#person-dialog');
  const closeButton = dialog.querySelector('.person-close');
  const photo = dialog.querySelector('#profile-photo');
  const name = dialog.querySelector('#profile-name');
  const body = dialog.querySelector('#profile-body');
  let trigger;
  document.querySelectorAll('.person-card').forEach(card => {
    card.addEventListener('click', () => {
      const content = document.getElementById(card.dataset.profile);
      if (!content) return;
      trigger = card;
      const avatar = card.querySelector('.person-photo').cloneNode(true);
      if (avatar.tagName === 'IMG') avatar.loading = 'eager';
      photo.replaceChildren(avatar);
      name.textContent = card.closest('li').querySelector('.person-name').textContent;
      body.replaceChildren(content.content.cloneNode(true));
      dialog.showModal();
      dialog.scrollTop = 0;
      closeButton.focus({preventScroll:true});
    });
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => { if (trigger) trigger.focus({preventScroll:true}); });
})();
