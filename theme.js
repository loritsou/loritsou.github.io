// Dark mode: follows the system setting until the visitor picks one with the toggle.
(function () {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}

  const apply = theme => root.setAttribute('data-theme', theme);

  // Pages built around a client's brand colours opt out with data-theme-lock.
  const lock = root.getAttribute('data-theme-lock');
  if (lock) { apply(lock); return; }

  apply(saved || (media.matches ? 'dark' : 'light'));

  media.addEventListener('change', e => { if (!saved) apply(e.matches ? 'dark' : 'light'); });

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-label', 'Toggle dark mode');
    btn.innerHTML =
      '<svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
      '<svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    btn.addEventListener('click', () => {
      saved = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(saved);
      try { localStorage.setItem('theme', saved); } catch (e) {}
    });
    document.body.appendChild(btn);
  });
})();
