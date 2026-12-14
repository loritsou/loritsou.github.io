// The site always uses the light theme (white background).
// Pages built around a client's brand colours opt out with data-theme-lock.
(function () {
  const root = document.documentElement;
  root.setAttribute('data-theme', root.getAttribute('data-theme-lock') || 'light');
})();
