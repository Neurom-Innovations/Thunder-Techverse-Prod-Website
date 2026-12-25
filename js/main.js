const menuButton = document.querySelector('.menu-button');
const menu = document.getElementById(menuButton.getAttribute('aria-controls'));
const mobile = window.matchMedia('(width < 48em)');

function setOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
}

function syncLayout() {
  const focusInMenu = menu.contains(document.activeElement);
  const focusOnButton = document.activeElement === menuButton;
  menuButton.hidden = !mobile.matches;
  setOpen(false);
  if (mobile.matches && focusInMenu) menuButton.focus();
  if (!mobile.matches && focusOnButton) menu.querySelector('a').focus();
}

menuButton.addEventListener('click', () => {
  setOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    menuButton.focus();
  }
});

menu.addEventListener('click', event => {
  if (event.target.closest('a')) setOpen(false);
});

function dismissOutside(event) {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) setOpen(false);
}

document.addEventListener('focusin', dismissOutside);
document.addEventListener('click', dismissOutside);
mobile.addEventListener('change', syncLayout);
syncLayout();
