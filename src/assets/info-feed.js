/* InformationHub — the category chips that sit under the home report list.
   Every row is already in the page, so the chips just show and hide rows by
   channel or kind; the counts beside each chip come from the build. */
(function () {
  'use strict';

  var nav = document.querySelector('[data-feed-cats]');
  var list = document.querySelector('[data-feed-list]');
  if (!nav || !list) return;

  var rows = Array.prototype.slice.call(list.querySelectorAll('[data-briefing]'));
  var chips = Array.prototype.slice.call(nav.querySelectorAll('[data-filter]'));
  var empty = document.querySelector('[data-feed-empty]');

  function show(filter) {
    var parts = String(filter || 'all').split(':');
    var type = parts[0];
    var value = parts[1];
    var visible = 0;

    rows.forEach(function (row) {
      var keep =
        type === 'all' ||
        (type === 'channel' && row.getAttribute('data-channel') === value) ||
        (type === 'kind' && row.getAttribute('data-kind') === value);
      row.hidden = !keep;
      if (keep) visible += 1;
    });

    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === filter ? 'true' : 'false');
    });

    if (empty) empty.hidden = visible > 0;
  }

  nav.addEventListener('click', function (event) {
    var chip = event.target.closest('[data-filter]');
    if (!chip) return;
    show(chip.getAttribute('data-filter'));
  });
})();
