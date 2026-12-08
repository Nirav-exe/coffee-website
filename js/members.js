// The members' guide. Anyone without a confirmed, logged-in Supabase session
// is sent to the login page before any content is loaded.
(function () {
  var el = function (id) { return document.getElementById(id); };

  var loggingOut = false;
  function toLogin() {
    if (loggingOut) return;
    window.location.replace('auth.html?mode=login');
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function meter(n) {
    var out = '<span class="meter" title="Strength ' + n + ' of 5" aria-label="Strength ' + n + ' of 5">';
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return out + '</span>';
  }

  function card(item, kind, label) {
    var facts = Object.keys(item.facts || {}).map(function (k) {
      return '<dt>' + esc(k) + '</dt><dd>' + esc(item.facts[k]) + '</dd>';
    }).join('');
    var strengthLabel = kind === 'machines' ? 'Brew strength' : 'Strength';
    return (
      '<article class="card ' + kind + '">' +
        '<div class="art"><img src="' + esc(item.img) + '" alt="Illustration of ' + esc(item.name) + '" loading="lazy"></div>' +
        '<div class="body">' +
          '<span class="tag">' + label + '</span>' +
          '<h3>' + esc(item.name) + '</h3>' +
          '<p><strong>' + esc(item.tagline) + '</strong></p>' +
          '<p>' + esc(item.about) + '</p>' +
          '<dl><dt>' + strengthLabel + '</dt><dd>' + meter(item.strength) + '</dd>' + facts + '</dl>' +
          (item.pick ? '<div class="pick"><b>Our pick:</b> ' + esc(item.pick) + '</div>' : '') +
        '</div>' +
      '</article>'
    );
  }

  function render() {
    var d = window.KUPPA_DATA;
    el('grid-coffees').innerHTML = d.coffees.map(function (x) { return card(x, 'coffees', 'Coffee'); }).join('');
    el('grid-beans').innerHTML = d.beans.map(function (x) { return card(x, 'beans', 'Bean'); }).join('');
    el('grid-machines').innerHTML = d.machines.map(function (x) { return card(x, 'machines', 'Machine'); }).join('');
    el('loading').hidden = true;
    el('guide').hidden = false;
    el('member-nav').hidden = false;
  }

  // Load the content only after the session check passes.
  function loadContent() {
    var s = document.createElement('script');
    s.src = 'js/data.js';
    s.onload = render;
    s.onerror = function () { el('loading').textContent = "Couldn't load the guide. Please refresh."; };
    document.body.appendChild(s);
  }

  // Highlight the tab for the section in view.
  function watchTabs() {
    var tabs = document.querySelectorAll('.tabs a');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tabs.forEach(function (t) { t.classList.toggle('active', t.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['coffees', 'beans', 'machines'].forEach(function (id) { io.observe(el(id)); });
  }

  Kuppa.getSession().then(function (session) {
    if (!session) { toLogin(); return; }
    var meta = session.user.user_metadata || {};
    var who = meta.full_name || session.user.email || 'friend';
    el('hello').textContent = 'Hi, ' + who.split(' ')[0].split('@')[0] + ' 👋';
    loadContent();
    watchTabs();
  });

  if (Kuppa.client) {
    // If the person logs out in another tab, leave this page too.
    Kuppa.client.auth.onAuthStateChange(function (event) {
      if (event === 'SIGNED_OUT') toLogin();
    });
  }

  el('logout').addEventListener('click', function () {
    loggingOut = true;
    if (!Kuppa.client) { window.location.replace('index.html'); return; }
    Kuppa.client.auth.signOut().finally(function () { window.location.replace('index.html'); });
  });
})();
