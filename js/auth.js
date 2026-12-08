// Login and Register, both on auth.html.
// Register  -> Supabase sends a confirmation email -> the person clicks it -> they log in.
// Login     -> only works after the email is confirmed -> members.html.
(function () {
  var params = new URLSearchParams(window.location.search);
  var mode = params.get('mode') === 'register' ? 'register' : 'login';

  var el = function (id) { return document.getElementById(id); };
  var form = el('auth-form'), msg = el('msg'), submit = el('submit');
  var nameField = el('name-field'), pwHint = el('pw-hint'), password = el('password');

  function show(text, kind) {
    msg.textContent = text;
    msg.className = 'msg show ' + (kind || 'info');
  }
  function clearMsg() { msg.className = 'msg'; msg.textContent = ''; }

  function setMode(next) {
    mode = next;
    var reg = mode === 'register';
    el('tab-login').classList.toggle('active', !reg);
    el('tab-register').classList.toggle('active', reg);
    el('tab-login').setAttribute('aria-selected', String(!reg));
    el('tab-register').setAttribute('aria-selected', String(reg));
    el('auth-title').textContent = reg ? 'Join Kuppa' : 'Welcome back';
    el('auth-sub').textContent = reg
      ? "Make a free account. We'll email you a link to confirm it."
      : 'Log in to open the coffee guide.';
    nameField.hidden = !reg;
    pwHint.hidden = !reg;
    password.autocomplete = reg ? 'new-password' : 'current-password';
    submit.textContent = reg ? 'Create account' : 'Login';
    history.replaceState(null, '', 'auth.html?mode=' + mode);
    clearMsg();
  }

  el('tab-login').addEventListener('click', function () { setMode('login'); });
  el('tab-register').addEventListener('click', function () { setMode('register'); });
  setMode(mode);

  function busy(on) {
    submit.disabled = on;
    submit.textContent = on ? 'One moment…' : (mode === 'register' ? 'Create account' : 'Login');
  }

  function goToGuide() { window.location.href = 'members.html'; }
  function onNetworkError() { busy(false); show("Couldn't reach Supabase. Check your connection and try again.", "err"); }

  // Coming back from the confirmation email: Supabase puts the session in the URL,
  // and supabase-js picks it up on its own.
  if (Kuppa.client) {
    Kuppa.client.auth.onAuthStateChange(function (event, session) {
      if (event === 'SIGNED_IN' && session && params.get('confirmed')) {
        show("Email confirmed! You're in. Taking you to the guide…", 'ok');
        setTimeout(goToGuide, 1400);
      }
    });
  }
  Kuppa.getSession().then(function (session) {
    if (session) { goToGuide(); return; }
    if (params.get('confirmed')) {
      show('Email confirmed. Log in to open the guide.', 'ok');
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearMsg();

    if (!Kuppa.ready) {
      show("Supabase isn't connected yet, so accounts can't be created. Add your keys in js/config.js.", 'err');
      return;
    }

    var email = el('email').value.trim();
    var pw = password.value;
    var name = el('name').value.trim();

    if (!/^\S+@\S+\.\S+$/.test(email)) { show('Please enter a valid email address.', 'err'); return; }
    if (pw.length < 6) { show('Your password needs at least 6 characters.', 'err'); return; }

    busy(true);

    if (mode === 'register') {
      Kuppa.client.auth.signUp({
        email: email,
        password: pw,
        options: {
          data: name ? { full_name: name } : {},
          emailRedirectTo: Kuppa.confirmRedirectUrl()
        }
      }).then(function (res) {
        busy(false);
        if (res.error) { show(res.error.message, 'err'); return; }
        var user = res.data && res.data.user;
        // Supabase returns a user with no identities when the email is already registered.
        if (user && Array.isArray(user.identities) && user.identities.length === 0) {
          show('That email already has an account. Try logging in instead.', 'err');
          return;
        }
        // If email confirmation is turned off in Supabase, a session comes back right away.
        if (res.data && res.data.session) { goToGuide(); return; }
        form.reset();
        show('Almost there! Check ' + email + ' for a confirmation link. After you confirm, come back and log in.', 'ok');
      }).catch(onNetworkError);
    } else {
      Kuppa.client.auth.signInWithPassword({ email: email, password: pw }).then(function (res) {
        busy(false);
        if (res.error) {
          var m = res.error.message || 'Login failed.';
          if (/confirm/i.test(m)) m = "Your email isn't confirmed yet. Open the link we emailed you, then log in.";
          else if (/invalid/i.test(m)) m = "That email and password don't match. Try again.";
          show(m, 'err');
          return;
        }
        goToGuide();
      }).catch(onNetworkError);
    }
  });
})();
