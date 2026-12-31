const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}

menu.hidden = false;
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});

// The citation is always selectable, even if clipboard access is unavailable.
if (navigator.clipboard?.writeText) {
  document.querySelectorAll('.citation').forEach(details => {
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = 'Copy BibTeX';
    copy.setAttribute('aria-live', 'polite');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(details.querySelector('pre').textContent);
        copy.textContent = 'Copied';
      } catch {
        copy.textContent = 'Select and copy the citation above';
      }
      setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2200);
    });
    details.append(copy);
  });
}
