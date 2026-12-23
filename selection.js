(() => {
  // Share a tab's choices between translations, but keep unrelated forms separate.
  const slug = location.pathname.split('/').pop().replace(/(?:-ru)?\.html$/, '');
  const page = ['', 'index', 'ru', 'kz'].includes(slug) ? 'home' : slug;
  const prefix = 'ainek.selection.v1.' + page + '.';
  window.AinekSelection = {
    get(key) {
      try { return JSON.parse(sessionStorage.getItem(prefix + key)); }
      catch { return null; }
    },
    set(key, value) {
      try { sessionStorage.setItem(prefix + key, JSON.stringify(value)); }
      catch { /* A blocked or full store must not prevent navigation or quotes. */ }
    }
  };
})();
