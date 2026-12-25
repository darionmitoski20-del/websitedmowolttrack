// Callback form: emails the request (Supabase function "callback") and only then says thank you.
(function () {
  var API = 'https://yifstssweklevbuvzdnc.supabase.co/functions/v1/callback';
  var $ = function (id) { return document.getElementById(id); };
  var btn = $('callback-submit'), err = $('cb-error'), label = btn.textContent;
  function fail(text, field) { err.textContent = text; err.hidden = false; if (field) $(field).focus(); }

  btn.addEventListener('click', function () {
    err.hidden = true;
    var name = $('cb-name').value.trim(), phone = $('cb-phone').value.trim();
    if (!name) return fail('Please enter your name.', 'cb-name');
    if (phone.replace(/\D/g, '').length < 10) return fail('Please enter a phone number with area code.', 'cb-phone');
    btn.disabled = true; btn.textContent = 'Sending...';
    fetch(API, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, phone: phone, time: $('cb-time').value.trim(), need: $('cb-need').value.trim(), company: document.title.split(' | ')[0], _honey: $('cb-company2').value })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(r.status === 400 || r.status === 429 ? d.error : ''); });
    }).then(function () {
      $('callback-form').hidden = true; $('callback-thanks').hidden = false;
    }).catch(function (e) {
      btn.disabled = false; btn.textContent = label;
      fail(e.message && !/fetch|network|load/i.test(e.message) ? e.message : 'We could not send your request. Please call us instead.');
    });
  });
})();
