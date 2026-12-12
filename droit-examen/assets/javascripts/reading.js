/* Keep the standard MkDocs search and keyboard shortcuts; add the file drawer. */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('navigation-toggle');
  const sidebar = document.getElementById('file-navigation');
  // Preserve explicit folder choices when navigating between full HTML pages.
  // Without stored state, the template opens only the current note's ancestors.
  const folderStoragePrefix = `reading-folders:${new URL(`${base_url}/`, location.href).pathname}:`;
  sidebar.querySelectorAll('details[data-folder]').forEach((folder) => {
    const key = folderStoragePrefix + folder.dataset.folder;
    try {
      const saved = sessionStorage.getItem(key);
      if (saved !== null) folder.open = saved === 'open';
    } catch {
      // Navigation remains usable when browser storage is unavailable.
    }
    folder.addEventListener('toggle', () => {
      try {
        sessionStorage.setItem(key, folder.open ? 'open' : 'closed');
      } catch {
        // Keep the native disclosure working without persistence.
      }
    });
  });
  const mobile = window.matchMedia('(max-width: 900px)');
  const updateNavigation = () => {
    const expanded = mobile.matches
      ? document.body.classList.contains('navigation-open')
      : !document.body.classList.contains('navigation-collapsed');
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', expanded ? 'Replier la navigation' : 'Afficher la navigation');
    sidebar.inert = !expanded;
  };
  const closeDrawer = () => {
    document.body.classList.remove('navigation-open');
    updateNavigation();
  };
  toggle.addEventListener('click', () => {
    document.body.classList.toggle(mobile.matches ? 'navigation-open' : 'navigation-collapsed');
    updateNavigation();
  });
  mobile.addEventListener('change', updateNavigation);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches && document.body.classList.contains('navigation-open')) {
      closeDrawer();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (mobile.matches && !sidebar.contains(event.target) && !toggle.contains(event.target)) closeDrawer();
  });
  updateNavigation();
  document.querySelectorAll('.markdown-reading table').forEach((table) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', 'Tableau à défilement horizontal');
    table.before(wrapper);
    wrapper.append(table);
  });
});
