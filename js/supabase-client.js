// Creates the one Supabase client the site uses, from the keys in js/config.js.
// If the keys are missing, the site still loads and shows a yellow setup banner.
(function () {
  var cfg = window.SUPABASE_CONFIG || {};
  var hasKeys =
    typeof cfg.url === 'string' && typeof cfg.anonKey === 'string' &&
    cfg.url.indexOf('YOUR-') === -1 && cfg.anonKey.indexOf('YOUR-') === -1 &&
    cfg.url.length > 0 && cfg.anonKey.length > 0;
  var libLoaded = !!(window.supabase && window.supabase.createClient);
  var ready = hasKeys && libLoaded;

  var client = ready ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;

  function showSetupBanner() {
    var banner = document.getElementById('setup-banner');
    if (!banner) return;
    if (!libLoaded) {
      banner.textContent = "Couldn't load the Supabase library. Check your internet connection and refresh.";
    }
    banner.hidden = false;
  }

  if (!ready) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showSetupBanner);
    } else {
      showSetupBanner();
    }
  }

  window.Kuppa = {
    ready: ready,
    client: client,

    // Resolves to the current session, or null when logged out or not set up.
    getSession: function () {
      if (!client) return Promise.resolve(null);
      return client.auth.getSession().then(function (res) {
        return (res && res.data && res.data.session) || null;
      }).catch(function () { return null; });
    },

    // The page Supabase sends people to after they click the link in the confirmation email.
    confirmRedirectUrl: function () {
      return new URL('auth.html?mode=login&confirmed=1', window.location.href).href;
    }
  };
})();
