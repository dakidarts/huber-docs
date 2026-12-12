/* HUBer documentation interactions: theme, nav, lightbox, search, copy. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'huber-docs-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (error) { saved = null; }
  applyTheme(saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('[data-theme-toggle]');
    if (toggle) {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (error) { /* private mode */ }
    }
    var navToggle = event.target.closest('[data-nav-toggle]');
    if (navToggle) {
      document.getElementById('docsNav').classList.toggle('open');
      document.querySelector('.nav-scrim').classList.toggle('show');
    }
    if (event.target.closest('[data-nav-close]')) {
      var nav = document.getElementById('docsNav');
      if (nav) { nav.classList.remove('open'); }
      var scrim = document.querySelector('.nav-scrim');
      if (scrim) { scrim.classList.remove('show'); }
    }
    var searchOpen = event.target.closest('[data-search-open]');
    if (searchOpen) {
      event.preventDefault();
      openSearch();
    }
    if (event.target.closest('[data-search-close]')) { closeSearch(); }
    var zoom = event.target.closest('[data-lightbox]');
    if (zoom) {
      event.preventDefault();
      openLightbox(zoom.getAttribute('href'), zoom.getAttribute('data-caption') || '');
    }
    if (event.target.closest('[data-lightbox-close]')) { closeLightbox(); }
    var copy = event.target.closest('[data-copy]');
    if (copy) {
      var value = copy.getAttribute('data-copy');
      if (navigator.clipboard) { navigator.clipboard.writeText(value).then(function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1400); }); }
    }
  });

  /* Lightbox */
  var lightbox = document.getElementById('lightbox');
  function openLightbox(src, caption) {
    if (!lightbox) { return; }
    lightbox.querySelector('img').src = src;
    lightbox.querySelector('.lightbox-caption').textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) { return; }
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  /* Search */
  var searchModal = document.getElementById('search-modal');
  var searchInput = searchModal ? searchModal.querySelector('input') : null;
  var searchResults = searchModal ? searchModal.querySelector('.search-results') : null;
  var index = [];
  try { index = JSON.parse((document.getElementById('search-index') || {}).textContent || '[]'); } catch (error) { index = []; }
  function openSearch() {
    if (!searchModal) { return; }
    searchModal.hidden = false;
    setTimeout(function () { searchInput && searchInput.focus(); }, 30);
  }
  function closeSearch() {
    if (!searchModal) { return; }
    searchModal.hidden = true;
    if (searchInput) { searchInput.value = ''; }
  }
  function renderResults(query) {
    if (!searchResults) { return; }
    var needle = query.trim().toLowerCase();
    var rows = index.filter(function (row) {
      return !needle || (row.title + ' ' + row.section + ' ' + (row.keywords || '')).toLowerCase().indexOf(needle) >= 0;
    }).slice(0, 12);
    searchResults.innerHTML = rows.map(function (row) {
      return '<a href="' + row.url + '">' + row.section + '<span>' + row.title + '</span></a>';
    }).join('') || '<div style="padding:14px;color:var(--muted);font-size:13px">No matches.</div>';
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(searchInput.value); });
    renderResults('');
  }

  document.addEventListener('keydown', function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
    if (event.key === 'Escape') { closeSearch(); closeLightbox(); }
  });

  /* Add copy buttons to code blocks */
  document.querySelectorAll('pre').forEach(function (block) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'pill';
    button.style.cssText = 'position:absolute;right:8px;top:8px;cursor:pointer;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff';
    button.textContent = 'Copy';
    button.setAttribute('data-copy', block.innerText);
    block.style.position = 'relative';
    block.appendChild(button);
  });
})();
