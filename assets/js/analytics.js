/* Google Analytics 4 for MERROR.
   Paste your Measurement ID below (it looks like G-ABC123XYZ). Leave it empty to turn tracking off. */
window.MERROR_GA_ID = 'G-0HKJPXQK9E';

(function () {
  var id = window.MERROR_GA_ID;
  window.track = function () {};                 // no-op until GA is configured
  // Only count real visitors on the live site, never local or preview tests.
  var LIVE_HOSTS = ['merror.netlify.app'];       // add your custom domain here later, e.g. 'merror.in'
  if (LIVE_HOSTS.indexOf(location.hostname) === -1) return;
  if (!id || id.indexOf('G-') !== 0) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);
  // Custom events for the interactive features (show up under Reports > Engagement > Events)
  window.track = function (name, params) { gtag('event', name, params || {}); };
})();
