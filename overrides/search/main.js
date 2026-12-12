/* Custom toolbar UI; keep MkDocs' worker and French Lunr index. */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.toolbar-search');
  if (!root) return;
  const toggle = document.getElementById('search-toggle');
  const field = document.getElementById('search-field');
  const input = document.getElementById('mkdocs-search-query');
  const dropdown = root.querySelector('.search-dropdown');
  const results = document.getElementById('mkdocs-search-results');
  const status = document.getElementById('search-status');
  let worker, ready = false, failed = false, pending = null, timer, active = -1;
  let minimum = 3;
  const query = () => input.value.trim().replace(/[^\p{L}\p{N}\s]/gu, ' ').trim();
  const setActive = (index) => {
    const options = [...results.children];
    active = index;
    options.forEach((option, i) => option.setAttribute('aria-selected', String(i === active)));
    if (options[active]) {
      input.setAttribute('aria-activedescendant', options[active].id);
      options[active].scrollIntoView({block: 'nearest'});
    } else input.removeAttribute('aria-activedescendant');
  };
  const message = (text) => {
    results.replaceChildren();
    setActive(-1);
    status.textContent = text;
    dropdown.hidden = !root.classList.contains('is-open');
    input.setAttribute('aria-expanded', String(!dropdown.hidden));
  };
  const failure = () => {
    failed = true;
    pending = null;
    message('La recherche est indisponible. Recharge la page pour réessayer.');
  };
  const render = (items) => {
    message(items.length ? `${items.length} résultat${items.length > 1 ? 's' : ''}${items.length > 12 ? ' · 12 premiers affichés' : ''}` : 'Aucun résultat trouvé.');
    items.slice(0, 12).forEach((item, index) => {
      const option = document.createElement('li');
      option.id = `search-result-${index}`;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      const link = document.createElement('a');
      link.href = new URL(item.location, new URL(`${base_url}/`, location.href)).href;
      link.tabIndex = -1;
      const title = document.createElement('strong');
      title.textContent = item.title;
      const summary = document.createElement('span');
      summary.textContent = item.summary;
      link.append(title, summary);
      option.append(link);
      option.addEventListener('pointermove', () => setActive(index));
      results.append(option);
    });
  };
  const search = () => {
    clearTimeout(timer);
    const value = query();
    if (failed) return failure();
    if (value.length < minimum) return message(`Saisis au moins ${minimum} caractères.`);
    if (!ready) return message('Chargement de la recherche…');
    if (pending !== null) return;
    message('Recherche…');
    pending = value;
    worker.postMessage({query: value});
  };
  const initialize = () => {
    if (worker || failed) return;
    try {
      worker = new Worker(new URL(`${base_url}/search/worker.js`, location.href));
      worker.onerror = failure;
      worker.onmessage = ({data}) => {
        if (data.config) minimum = data.config.min_search_length || 3;
        if (data.allowSearch) {
          ready = true;
          if (root.classList.contains('is-open')) search();
        }
        if (data.results) {
          const sent = pending;
          pending = null;
          if (!root.classList.contains('is-open')) return;
          if (sent !== query()) search();
          else render(data.results);
        }
      };
      worker.postMessage({init: true});
    } catch { failure(); }
  };
  const close = (restoreFocus = false) => {
    clearTimeout(timer);
    root.classList.remove('is-open');
    root.closest('header').classList.remove('search-open');
    toggle.setAttribute('aria-expanded', 'false');
    field.inert = true;
    dropdown.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    setActive(-1);
    if (restoreFocus) toggle.focus();
  };
  const open = () => {
    root.classList.add('is-open');
    root.closest('header').classList.add('search-open');
    toggle.setAttribute('aria-expanded', 'true');
    field.inert = false;
    requestAnimationFrame(() => {
      if (root.classList.contains('is-open')) input.focus();
    });
    initialize();
    search();
  };
  toggle.addEventListener('click', () => root.classList.contains('is-open') ? close(true) : open());
  document.getElementById('search-close').addEventListener('click', () => close(true));
  input.addEventListener('input', () => {
    // Remove old options immediately so Enter cannot open a stale match.
    message(query().length < minimum ? `Saisis au moins ${minimum} caractères.` : 'Recherche…');
    clearTimeout(timer);
    timer = setTimeout(search, 120);
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const count = results.children.length;
      if (count) setActive(event.key === 'ArrowDown' ? (active + 1) % count : (active <= 0 ? count - 1 : active - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const option = results.children[active < 0 ? 0 : active];
      if (option) option.querySelector('a').click();
    }
  });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }
  });
  document.addEventListener('click', (event) => {
    if (!root.contains(event.target)) close();
  });
  root.addEventListener('focusout', () => {
    requestAnimationFrame(() => { if (!root.contains(document.activeElement)) close(); });
  });
  results.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  const term = new URLSearchParams(location.search).get('q');
  if (term) { input.value = term; open(); }
});
