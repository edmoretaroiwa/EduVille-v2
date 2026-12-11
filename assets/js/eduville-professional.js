/* EduVille theme and progressive enhancement */
(function () {
  const root = document.documentElement;
  const key = 'eduville-theme';
  function getTheme() {
    try {
      const saved = localStorage.getItem(key);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.innerHTML = theme === 'dark'
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';
      if (window.lucide) window.lucide.createIcons();
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#101b18' : '#f7f8f4';
  }
  applyTheme(getTheme());

  document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('.site-nav');
    if (nav && !nav.querySelector('.theme-toggle')) {
      const button = document.createElement('button');
      button.className = 'theme-toggle';
      button.type = 'button';
      button.addEventListener('click', function () {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(key, next); } catch (_) {}
      });
      nav.appendChild(button);
      applyTheme(root.dataset.theme || getTheme());
    }
    const year = document.getElementById('current-year');
    if (year) year.textContent = new Date().getFullYear();
    if (window.lucide) window.lucide.createIcons();

    // Existing app.js fills this container from Supabase. Add a graceful fallback if unavailable.
    const videos = document.getElementById('latest-videos');
    if (videos) {
      window.setTimeout(function () {
        if (videos.querySelector('.video-placeholder')) return;
        if (!videos.children.length || videos.textContent.trim() === '') {
          videos.innerHTML = '<div class="video-placeholder"><span class="placeholder-icon">▶</span><b>Video lessons are temporarily unavailable</b><small>Please visit the videos page to browse available content.</small></div>';
        }
      }, 7000);
    }
  });
})();
