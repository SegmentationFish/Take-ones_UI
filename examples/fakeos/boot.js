document.addEventListener('DOMContentLoaded', () => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  state.theme = prefersDark ? 'dark' : 'light';
  document.documentElement.dataset.theme = state.theme;
  $('.wall-art').innerHTML = state.theme === 'dark' ? WALLPAPER_DARK : WALLPAPER;
  buildMenubar();
  buildDock();
  bindGlobalKeys();
  startClock();
  seedWindows();
  updateOverview();
  document.body.classList.add('is-ready');
});
