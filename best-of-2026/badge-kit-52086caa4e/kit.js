/* Badge kit: builds the embed code from the chosen category and size. */
(function () {
  var root = document.querySelector('[data-kit]');
  if (!root) return;
  var SITE = 'https://contentstrategylibrary.com';
  var cat = root.querySelector('[data-kit-cat]');
  var size = root.querySelector('[data-kit-size]');
  var code = root.querySelector('[data-kit-code]');
  var preview = root.querySelector('[data-kit-preview]');
  var copied = root.querySelector('[data-kit-copied]');
  // Matches the row ids on /best-of-2026/.
  var slug = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var cats = [].concat(window.AWARD_CATEGORIES || [], window.AWARD_INFLUENCERS || []);

  var none = document.createElement('option');
  none.value = '';
  none.textContent = 'Choose your category';
  cat.appendChild(none);
  cats.forEach(function (c) {
    var o = document.createElement('option');
    o.value = slug(c.name);
    o.textContent = c.name;
    cat.appendChild(o);
  });

  function build() {
    var n = Number(size.value);
    var img = SITE + '/images/badges/best-of-2026-badge-';
    var href = SITE + '/best-of-2026/' + (cat.value ? '#' + cat.value : '');
    var label = 'Best of 2026, Content Strategy Library';
    var html = '<a href="' + href + '" title="' + label + '">' +
      '<img src="' + img + n + '.png" srcset="' + img + (n * 2) + '.png 2x" width="' + n + '" height="' + n + '" alt="' + label + '">' +
      '</a>';
    code.value = html;
    preview.innerHTML = '';
    var pi = document.createElement('img');
    pi.src = '/images/badges/best-of-2026-badge-' + n + '.png';
    pi.srcset = '/images/badges/best-of-2026-badge-' + (n * 2) + '.png 2x';
    pi.width = n; pi.height = n; pi.alt = label;
    preview.appendChild(pi);
    copied.textContent = '';
  }

  cat.addEventListener('change', build);
  size.addEventListener('change', build);
  root.querySelector('[data-kit-copy]').addEventListener('click', function () {
    code.select();
    var done = function () { copied.textContent = 'Copied.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(code.value).then(done, function () { document.execCommand('copy'); done(); });
    else { document.execCommand('copy'); done(); }
  });
  build();
})();
