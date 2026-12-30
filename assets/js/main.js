/* Hash-based views: #about, #publications, #news, #cv. No hash = cover. */
(function () {
  var VIEWS = ['about', 'publications', 'news', 'cv'];
  var root = document.documentElement;

  function currentView() {
    var v = (location.hash || '').replace('#', '');
    return VIEWS.indexOf(v) >= 0 ? v : 'cover';
  }

  var firstApply = true;

  /* Count each view switch as its own page in GoatCounter (the first load is counted by count.js itself). */
  function track() {
    if (firstApply) { firstApply = false; return; }
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: location.pathname + location.hash });
    }
  }

  function apply() {
    var v = currentView();
    root.setAttribute('data-view', v);
    var links = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-nav') === v) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
    document.title = v === 'cover'
      ? document.querySelector('.name').textContent.trim()
      : document.querySelector('.name').textContent.trim() + ' · ' + v.charAt(0).toUpperCase() + v.slice(1);
    window.scrollTo(0, 0);
    track();   /* after the title is updated, so each view is recorded with its own title */
  }

  /* "#" (the name link) should return to the cover without leaving a bare "#" in the URL. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#"]');
    if (!a) return;
    e.preventDefault();
    history.pushState(null, '', location.pathname + location.search);
    apply();
  });

  /* GoatCounter reads #toggle-goatcounter only on a full page load, so reload when it is typed into an open tab. */
  window.addEventListener('hashchange', function () {
    if (location.hash === '#toggle-goatcounter') { location.reload(); return; }
    apply();
  });
  window.addEventListener('popstate', apply);
  apply();
})();
