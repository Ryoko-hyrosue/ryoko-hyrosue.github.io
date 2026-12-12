'use strict';

// Apply the saved preference before the stylesheet paints the page.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'explore-mode:theme';
  let choice;
  try { choice = localStorage.getItem(key); } catch { /* Storage is optional. */ }
  if (!['light', 'dark'].includes(choice)) choice = null;

  function renderTheme() {
    const dark = choice ? choice === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', button.title);
    button.querySelector('span').textContent = dark ? 'Light' : 'Dark';
  }
  renderTheme();
  system.addEventListener('change', renderTheme);

  document.addEventListener('DOMContentLoaded', () => {
    renderTheme();
    document.querySelector('.theme-toggle').addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      renderTheme();
      try { localStorage.setItem(key, choice); } catch { /* Keep the choice for this visit. */ }
    });

    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('#site-nav');
    function setMenu(open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
    document.addEventListener('click', event => {
      if (!toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    matchMedia('(max-width: 720px)').addEventListener('change', () => setMenu(false));
    const header = document.querySelector('.site-header');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
  });
})();
