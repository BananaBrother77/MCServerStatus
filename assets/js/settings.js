const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeModalBtn = document.getElementById('closeModalBtn');

if (settingsBtn && settingsModal) {
  settingsBtn.addEventListener('click', () => {
    settingsModal.classList.add('show');
  });
}

if (closeModalBtn && settingsModal) {
  closeModalBtn.addEventListener('click', closeSettingsModal);
}

function closeSettingsModal() {
  settingsModal?.classList.remove('show');
}

export function isTypingTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

document.addEventListener('keydown', (e) => {
  if (!settingsModal || isTypingTarget(e.target)) return;

  switch (e.key) {
    case 's':
      if (e.metaKey || e.ctrlKey || e.altKey) break;
      if (!settingsModal.classList.contains('show')) {
        settingsModal.classList.add('show');
      }
      break;

    case 'Escape':
      if (settingsModal.classList.contains('show')) {
        closeSettingsModal();
      }
      break;
  }
});
