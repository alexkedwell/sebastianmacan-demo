/* Visit counter for sebastianmacan.com (Dec 5 2026). This script sets no cookie and keeps nothing in the browser.
   Our own server gives visitors in the United States one cookie (a random id, nothing else) so a returning visitor is
   recognised; visitors from every other country get none.
   Tells our own server: which page, where the visitor came from, screen size, and how long the page was on screen.
   Only runs on the real site. To leave your own device out of the count open any page once with ?nocount=1
   (?nocount=0 counts it again); that one switch is the only thing ever saved, and only on a device where you ask for it. */
(function () {
  try {
    var h = location.hostname;
    if (h !== 'sebastianmacan.com' && h !== 'www.sebastianmacan.com') return;
    var q = new URLSearchParams(location.search);
    try {
      if (q.get('nocount') === '1') localStorage.setItem('sm_nocount', '1');
      if (q.get('nocount') === '0') localStorage.removeItem('sm_nocount');
      if (localStorage.getItem('sm_nocount') === '1') return;
    } catch (e) {}
    if (navigator.webdriver) return;
    var URL_ = 'https://forms.sebastianmacan.com/v';
    var id = (Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 20);
    var ref = '';
    try { if (document.referrer) { var rh = new URL(document.referrer).hostname.replace(/^www\./, ''); if (rh !== 'sebastianmacan.com') ref = rh; } } catch (e) {}
    var src = q.get('utm_source') || q.get('ref') || q.get('src') || '';
    function send(o) {
      var body = JSON.stringify(o);
      try { if (navigator.sendBeacon && navigator.sendBeacon(URL_, new Blob([body], { type: 'text/plain' }))) return; } catch (e) {}
      try { fetch(URL_, { method: 'POST', body: body, keepalive: true, mode: 'no-cors', credentials: 'include' }); } catch (e) {}
    }
    send({ t: 'v', id: id, p: location.pathname, r: ref, s: src, w: window.innerWidth || 0 });
    /* cart.js calls this when a paid checkout completes: counts "bought", with no order number, email or amount */
    window.smCount = function (kind) { send({ t: 'e', id: id, k: String(kind || ''), s: src }); };
    var shown = 0, since = document.visibilityState === 'visible' ? Date.now() : 0;
    function pause() { if (since) { shown += Date.now() - since; since = 0; send({ t: 'd', id: id, secs: Math.round(shown / 1000) }); } }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { if (!since) since = Date.now(); } else pause(); });
    window.addEventListener('pagehide', pause);
    /* some browsers drop the last message when a page is left, so the time is also reported while the page is open */
    [5, 15, 30, 60, 120, 300, 600].forEach(function (s) { setTimeout(function () { if (since) send({ t: 'd', id: id, secs: Math.round((shown + Date.now() - since) / 1000) }); }, s * 1000); });
  } catch (e) {}
})();
