// Login and Register, both on auth.html.
// Register -> Supabase emails a confirmation code -> the person types it here
//          -> they're confirmed and logged in -> members.html.
// Login    -> only works once the email is confirmed -> members.html.
//             If it isn't confirmed yet, we send a fresh code and ask for it.
(function () {
  var params = new URLSearchParams(window.location.search);
  var mode = params.get('mode') === 'register' ? 'register' : 'login';
  var pendingEmail = '';
  var resendTimer = null;

  var el = function (id) { return document.getElementById(id); };
  var form = el('auth-form'), msg = el('msg'), submit = el('submit');
  var nameField = el('name-field'), pwHint = el('pw-hint'), password = el('password');
  var verifyForm = el('verify-form'), verifyMsg = el('verify-msg'), verifySubmit = el('verify-submit');
  var codeInput = el('code'), resendBtn = el('resend');
  var tabs = document.querySelector('.switch');

  function show(text, kind, box) {
    box = box || msg;
    box.textContent = text;
    box.className = 'msg show ' + (kind || 'info');
  }
  function clearMsg(box) { box = box || msg; box.className = 'msg'; box.textContent = ''; }

  function setMode(next) {
    mode = next;
    var reg = mode === 'register';
    el('tab-login').classList.toggle('active', !reg);
    el('tab-register').classList.toggle('active', reg);
    el('tab-login').setAttribute('aria-selected', String(!reg));
    el('tab-register').setAttribute('aria-selected', String(reg));
    el('auth-title').textContent = reg ? 'Join Kuppa' : 'Welcome back';
    el('auth-sub').textContent = reg
      ? "Make a free account. We'll email you a code to confirm it."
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

  function busy(button, on, label) {
    button.disabled = on;
    button.textContent = on ? 'One moment…' : label;
  }
  function submitLabel() { return mode === 'register' ? 'Create account' : 'Login'; }

  function goToGuide() { window.location.href = 'members.html'; }
  function networkError(box, button, label) {
    return function () {
      busy(button, false, label);
      show("Couldn't reach Supabase. Check your connection and try again.", 'err', box);
    };
  }

  // Already logged in? Skip straight to the guide.
  Kuppa.getSession().then(function (session) { if (session) goToGuide(); });

  // ---------- step 2: enter the emailed code ----------

  function startResendCooldown(seconds) {
    clearInterval(resendTimer);
    var left = seconds;
    resendBtn.disabled = true;
    resendBtn.textContent = 'Resend code in ' + left + 's';
    resendTimer = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        clearInterval(resendTimer);
        resendBtn.disabled = false;
        resendBtn.textContent = 'Resend code';
      } else {
        resendBtn.textContent = 'Resend code in ' + left + 's';
      }
    }, 1000);
  }

  function showVerifyStep(email, note) {
    pendingEmail = email;
    form.hidden = true;
    tabs.hidden = true;
    verifyForm.hidden = false;
    el('verify-email').textContent = email;
    el('auth-title').textContent = 'Check your email';
    el('auth-sub').textContent = 'Type the code we sent you to confirm your account.';
    show(note || 'We emailed you a confirmation code.', 'ok', verifyMsg);
    codeInput.value = '';
    codeInput.focus();
    startResendCooldown(60);
  }

  function backToForm() {
    clearInterval(resendTimer);
    verifyForm.hidden = true;
    form.hidden = false;
    tabs.hidden = false;
    setMode(mode);
  }

  function sendCode(email) {
    return Kuppa.client.auth.resend({ type: 'signup', email: email });
  }

  // Keep only digits as they type.
  codeInput.addEventListener('input', function () {
    codeInput.value = codeInput.value.replace(/\D/g, '');
  });

  verifyForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearMsg(verifyMsg);
    var token = codeInput.value.trim();
    if (!/^\d{6,10}$/.test(token)) { show('Enter the code from your email.', 'err', verifyMsg); return; }

    var label = 'Confirm and continue';
    busy(verifySubmit, true, label);
    // 'email' is the current type for emailed codes; older projects may still need 'signup'.
    Kuppa.client.auth.verifyOtp({ email: pendingEmail, token: token, type: 'email' })
      .then(function (res) {
        if (!res.error) return res;
        return Kuppa.client.auth.verifyOtp({ email: pendingEmail, token: token, type: 'signup' });
      })
      .then(function (res) {
        busy(verifySubmit, false, label);
        if (res.error) {
          var m = res.error.message || '';
          show(/expired|invalid/i.test(m)
            ? 'That code is wrong or has expired. Check it, or send a new one.'
            : m || "Couldn't confirm that code.", 'err', verifyMsg);
          return;
        }
        show("Email confirmed! You're in. Taking you to the guide…", 'ok', verifyMsg);
        setTimeout(goToGuide, 1000);
      })
      .catch(networkError(verifyMsg, verifySubmit, label));
  });

  resendBtn.addEventListener('click', function () {
    clearMsg(verifyMsg);
    resendBtn.disabled = true;
    sendCode(pendingEmail).then(function (res) {
      if (res.error) {
        resendBtn.disabled = false;
        show(res.error.message, 'err', verifyMsg);
        return;
      }
      show('A new code is on its way to ' + pendingEmail + '.', 'ok', verifyMsg);
      startResendCooldown(60);
    }).catch(function () {
      resendBtn.disabled = false;
      show("Couldn't reach Supabase. Check your connection and try again.", 'err', verifyMsg);
    });
  });

  el('change-email').addEventListener('click', backToForm);

  // ---------- step 1: login or register ----------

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

    var label = submitLabel();
    busy(submit, true, label);

    if (mode === 'register') {
      Kuppa.client.auth.signUp({
        email: email,
        password: pw,
        options: { data: name ? { full_name: name } : {} }
      }).then(function (res) {
        busy(submit, false, label);
        if (res.error) { show(res.error.message, 'err'); return; }
        var user = res.data && res.data.user;
        // Supabase returns a user with no identities when the email is already registered.
        if (user && Array.isArray(user.identities) && user.identities.length === 0) {
          show('That email already has an account. Try logging in instead.', 'err');
          return;
        }
        // If email confirmation is turned off in Supabase, a session comes back right away.
        if (res.data && res.data.session) { goToGuide(); return; }
        password.value = '';
        showVerifyStep(email);
      }).catch(networkError(msg, submit, label));
    } else {
      Kuppa.client.auth.signInWithPassword({ email: email, password: pw }).then(function (res) {
        if (res.error) {
          var m = res.error.message || 'Login failed.';
          if (/confirm/i.test(m)) {
            // Registered but never typed the code: send a fresh one and ask for it.
            return sendCode(email).then(function () {
              busy(submit, false, label);
              password.value = '';
              showVerifyStep(email, "Your email isn't confirmed yet, so we sent you a new code.");
            });
          }
          busy(submit, false, label);
          if (/invalid/i.test(m)) m = "That email and password don't match. Try again.";
          show(m, 'err');
          return;
        }
        goToGuide();
      }).catch(networkError(msg, submit, label));
    }
  });
})();
