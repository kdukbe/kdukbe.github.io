// Enhance deep links with native modal focus, escape and keyboard navigation.
if (typeof HTMLDialogElement !== 'undefined') {
  const dialogs = new Map();
  for (const link of document.querySelectorAll('.project a')) {
    const section = document.querySelector(link.hash);
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-labelledby', section.getAttribute('aria-labelledby'));
    link.setAttribute('aria-haspopup', 'dialog');
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close project');
    close.textContent = '×';
    close.addEventListener('click', () => dialog.close());
    section.querySelector('.return').remove();
    document.body.append(dialog);
    dialog.append(close, section);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    dialogs.set(link.hash, dialog);
  }
  const showLinkedProject = () => {
    for (const [hash, dialog] of dialogs) {
      if (hash === location.hash) dialog.showModal();
      else if (dialog.open) dialog.close();
    }
  };
  window.addEventListener('hashchange', showLinkedProject);
  showLinkedProject();
}
