// TerraQuest website: language switch and the Windows download link. No cookies, no tracking.
(function () {
  'use strict';

  // The installer is attached to the latest GitHub Release under this fixed name, so the link never changes.
  var INSTALLER = 'TerraQuest-Windows-Setup.exe';
  var root = document.documentElement;

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem('tq-site-lang', lang); } catch (e) { /* storage may be blocked */ }
  }

  var saved = null;
  try { saved = localStorage.getItem('tq-site-lang'); } catch (e) { /* ignore */ }
  var browser = (navigator.language || 'ro').toLowerCase();
  setLang(saved === 'ro' || saved === 'en' ? saved : browser.indexOf('ro') === 0 ? 'ro' : 'en');

  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  // On GitHub Pages the address is <owner>.github.io/<repo>/, which names the repository holding the release.
  var host = location.hostname;
  var m = /^([a-z0-9-]+)\.github\.io$/i.exec(host);
  var links = [document.getElementById('download'), document.getElementById('download-2')];
  if (m) {
    var owner = m[1];
    var first = location.pathname.split('/').filter(Boolean)[0];
    var repo = first && first.indexOf('.') < 0 ? first : host;
    var url = 'https://github.com/' + owner + '/' + repo + '/releases/latest/download/' + INSTALLER;
    links.forEach(function (a) { if (a) a.href = url; });
  } else {
    // Local preview: no release yet, so the button only scrolls to the Windows section and explains.
    var missing = document.getElementById('dl-missing');
    if (missing) missing.hidden = false;
  }
})();
