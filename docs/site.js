const preview = document.querySelector('.screen');
const modes = document.querySelectorAll('[data-mode]');
for (const choice of modes) {
  choice.onclick = () => {
    for (const mode of modes) mode.setAttribute('aria-pressed', String(choice === mode));
    preview.src = 'assets/' + choice.dataset.mode + '.webp';
    preview.alt = 'Folio in ' + (choice.dataset.mode === 'day' ? 'light' : 'dark') + ' mode showing the Japan short film board';
  };
}
