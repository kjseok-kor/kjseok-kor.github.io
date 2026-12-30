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

  /* Owner opt-out: open /#toggle-stats to stop (or resume) counting your own visits in this browser.
     It sets the same localStorage flag GoatCounter's count.js checks (skipgc), and shows the result on the page. */
  function showToast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('toast-hide'); }, 6000);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 6600);
  }

  function handleToggle() {
    if (location.hash !== '#toggle-stats') return false;
    try {
      var wasOff = localStorage.getItem('skipgc') === 't';
      if (wasOff) localStorage.removeItem('skipgc');
      else localStorage.setItem('skipgc', 't');
      showToast(wasOff
        ? 'Visit counting is ON again in this browser.'
        : 'Visit counting is OFF in this browser. Open this link again to turn it back on.');
    } catch (e) {
      showToast('This browser blocks site storage, so the setting could not be changed.');
    }
    history.replaceState(null, '', location.pathname + location.search);
    return true;
  }

  window.addEventListener('hashchange', function () {
    if (location.hash === '#toggle-goatcounter') { location.reload(); return; }
    handleToggle();
    apply();
  });
  window.addEventListener('popstate', apply);
  handleToggle();
  apply();
})();
