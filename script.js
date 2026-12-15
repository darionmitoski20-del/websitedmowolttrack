// Demo only: shows the thank-you message. It does not send the request anywhere yet.
document.getElementById('callback-submit').addEventListener('click', () => {
  document.getElementById('callback-form').hidden = true;
  document.getElementById('callback-thanks').hidden = false;
});
