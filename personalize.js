/* Personalized demo: open index.html?n=Company%20Name&c=City&p=2015551234
   n = company name, c = town, p = phone (digits). Without parameters the page stays Jersey Spark Electric. */
(function () {
  var q = new URLSearchParams(location.search);
  var name = (q.get('n') || '').trim().slice(0, 60);
  if (!name) return;
  var city = (q.get('c') || '').trim().slice(0, 40);
  var digits = (q.get('p') || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '').slice(0, 10);
  var phone = digits.length === 10 ? '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6) : '';
  var year = String(new Date().getFullYear());
  var home = city.toLowerCase();

  var swaps = [
    [/Jersey Spark Electric/g, name],
    [/NJ Lic\. #\[YOUR LICENSE NUMBER\]/g, 'NJ licensed'],
    [/ NJ Electrical Contractor Lic\. #\[YOUR LICENSE NUMBER\]\./g, ''],
    [/© \[YEAR\]/g, '© ' + year],
    [/Founded in \[YEAR\]/g, 'Serving North Jersey'],
    [/\[\+ your towns\]/g, '+ nearby towns']
  ];
  if (phone) swaps.push([/\(973\) 555-0142/g, phone]);
  if (city) {
    swaps.push([/Based in Wallington, NJ/g, 'Based in ' + city + ', NJ']);
    if (home !== 'wallington') {
      swaps.push([/This is our home base\. Our trucks start here every morning\./g, 'Our trucks are in Wallington every week.']);
      swaps.push([/About \d+ miles?( north| south)? (from our base|of us)\. /g, '']);
      swaps.push([/Just across the river from us\. /g, '']);
    }
  }

  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function (t) {
    var v = t.nodeValue, o = v;
    swaps.forEach(function (s) { v = v.replace(s[0], s[1]); });
    if (v !== o) t.nodeValue = v;
  });
  document.title = name + ' | Electrician' + (city ? ' in ' + city + ', NJ' : ' in North Jersey');
  if (digits.length === 10) document.querySelectorAll('a[href="tel:9735550142"]').forEach(function (a) { a.setAttribute('href', 'tel:' + digits); });

  /* Demo ribbon */
  var bar = document.createElement('div');
  bar.setAttribute('role', 'note');
  bar.style.cssText = 'position:sticky;top:0;z-index:50;background:#F5A623;color:#0b1627;font:600 14px/1.4 Inter,system-ui,sans-serif;padding:10px 16px;text-align:center';
  var b = document.createElement('b');
  b.textContent = 'Website demo for ' + name;
  bar.appendChild(b);
  bar.appendChild(document.createTextNode(' — sample design, not your live site. Comes with VoltTrack for crew hours & job sites: '));
  var app = document.createElement('a');
  app.href = 'https://darionmitoski20-del.github.io/volttrack/?company=' + encodeURIComponent(name);
  app.target = '_blank';
  app.rel = 'noopener';
  app.textContent = 'try the app as ' + name + ' →';
  app.style.cssText = 'color:#0b1627;text-decoration:underline;font-weight:800';
  bar.appendChild(app);
  document.body.insertBefore(bar, document.body.firstChild);
})();
