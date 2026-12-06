/* Badge kit: builds the embed code for the chosen size. Every badge links to
   the general Best of 2026 page, so honorees can't point it somewhere wrong. */
(function () {
  var root = document.querySelector('[data-kit]');
  if (!root) return;
  var SITE = 'https://contentstrategylibrary.com';
  var size = root.querySelector('[data-kit-size]');
  var code = root.querySelector('[data-kit-code]');
  var preview = root.querySelector('[data-kit-preview]');
  var copied = root.querySelector('[data-kit-copied]');

  function build() {
    var n = Number(size.value);
    var img = SITE + '/images/badges/best-of-2026-badge-';
    var label = 'Best of 2026, Content Strategy Library';
    code.value = '<a href="' + SITE + '/best-of-2026/" title="' + label + '">' +
      '<img src="' + img + n + '.png" srcset="' + img + (n * 2) + '.png 2x" width="' + n + '" height="' + n + '" alt="' + label + '">' +
      '</a>';
    preview.innerHTML = '';
    var pi = document.createElement('img');
    pi.src = '/images/badges/best-of-2026-badge-' + n + '.png';
    pi.srcset = '/images/badges/best-of-2026-badge-' + (n * 2) + '.png 2x';
    pi.width = n; pi.height = n; pi.alt = label;
    preview.appendChild(pi);
    copied.textContent = '';
  }

  size.addEventListener('change', build);
  root.querySelector('[data-kit-copy]').addEventListener('click', function () {
    code.select();
    var done = function () { copied.textContent = 'Copied.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(code.value).then(done, function () { document.execCommand('copy'); done(); });
    else { document.execCommand('copy'); done(); }
  });
  build();
})();
