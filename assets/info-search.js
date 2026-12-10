/* InformationHub — landing page search over /search.json (client side, no server).
   Every phrase comes from data-* attributes on the form, so the same file serves
   the Korean (search.json) and English (/en/search.json) editions. */
(function () {
  'use strict';

  var form = document.querySelector('[data-hub-search]');
  if (!form) return;

  var input = form.querySelector('[data-search-input]');
  var clear = form.querySelector('[data-search-clear]');
  var status = form.querySelector('[data-search-status]');
  var results = document.querySelector('[data-search-results]');
  var defaults = Array.prototype.slice.call(document.querySelectorAll('[data-search-default]'));
  var base = window.INFO_HUB_BASE || '/InformationHub/';
  var idleStatus = status ? status.textContent : '';
  var entries = null;
  var loading = null;

  var copy = {
    noMatch: form.getAttribute('data-no-match') || 'No report matches “%s%”.',
    matchOne: form.getAttribute('data-match-one') || '%s% report matches “%s%”',
    matchMany: form.getAttribute('data-match-many') || '%s% reports match “%s%”',
    none: form.getAttribute('data-none') || 'No reports match “%s%”',
  };

  /** "리포트 %s%편" + [3] → "리포트 3편"; placeholders fill in argument order. */
  function fmt(text, values) {
    var index = 0;
    return String(text).replace(/%s%/g, function () {
      var value = values[index];
      index += 1;
      return value == null ? '' : String(value);
    });
  }

  function load() {
    if (entries) return Promise.resolve(entries);
    if (loading) return loading;
    loading = fetch(base + 'search.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('search.json ' + response.status);
        return response.json();
      })
      .then(function (data) {
        entries = (data && data.items) || [];
        return entries;
      })
      .catch(function () {
        entries = [];
        return entries;
      });
    return loading;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function row(item) {
    var kind = escapeHtml(item.kind || 'daily');
    return (
      '<li class="brief-row" data-briefing>' +
        '<a href="' + base + String(item.url).replace(/^\//, '') + '">' +
          '<span class="brief-row-time"><time datetime="' + escapeHtml(item.date) + '">' + escapeHtml(item.dateLabel) + '</time></span>' +
          '<span class="brief-row-body">' +
            '<span class="brief-row-titlerow">' +
              '<span class="brief-row-channel">' + escapeHtml(item.channel) + '</span>' +
              '<span class="kind-badge kind-' + kind + '">' + escapeHtml(item.kindLabel || 'Daily') + '</span>' +
              '<span class="brief-row-title">' + escapeHtml(item.title) + '</span>' +
            '</span>' +
            '<span class="brief-row-summary">' + escapeHtml(item.summary) + '</span>' +
          '</span>' +
          '<span class="brief-row-arrow" aria-hidden="true">↗</span>' +
        '</a>' +
      '</li>'
    );
  }

  function haystack(item) {
    return [item.title, item.summary, item.date, item.dateLabel, item.channel, item.kindLabel]
      .concat(item.tickers || [])
      .concat([item.text || ''])
      .join(' ')
      .toLowerCase();
  }

  function matches(item, tokens) {
    var hay = haystack(item);
    return tokens.every(function (token) { return hay.indexOf(token) !== -1; });
  }

  function render(query) {
    var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    var active = tokens.length > 0;
    if (clear) clear.hidden = !active;
    defaults.forEach(function (node) { node.hidden = active; });
    if (!active) {
      results.hidden = true;
      results.innerHTML = '';
      if (status) status.textContent = idleStatus;
      return;
    }
    load().then(function (items) {
      var found = items.filter(function (item) { return matches(item, tokens); });
      results.hidden = false;
      results.innerHTML = found.length
        ? found.map(row).join('')
        : '<li class="search-empty">' + escapeHtml(fmt(copy.noMatch, [query])) + '</li>';
      if (status) {
        status.textContent = found.length
          ? fmt(found.length === 1 ? copy.matchOne : copy.matchMany, [found.length, query])
          : fmt(copy.none, [query]);
      }
    });
  }

  input.addEventListener('input', function () { render(input.value.trim()); });
  input.addEventListener('search', function () { render(input.value.trim()); });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    render(input.value.trim());
  });
  if (clear) {
    clear.addEventListener('click', function () {
      input.value = '';
      render('');
      input.focus();
    });
  }
  // Open the data only once someone actually searches.
  input.addEventListener('focus', load, { once: true });
})();
