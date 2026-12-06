(function () {
  var script = document.currentScript;
  var input = document.getElementById('search-q');
  var list = document.getElementById('search-results');
  var status = document.getElementById('search-status');
  var posts = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function mark(text, terms) {
    var out = esc(text);
    terms.forEach(function (t) {
      var re = new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      out = out.replace(re, '<mark>$1</mark>');
    });
    return out;
  }
  function snippet(post, terms) {
    var body = post.content, low = body.toLowerCase(), at = -1;
    for (var i = 0; i < terms.length && at < 0; i++) at = low.indexOf(terms[i]);
    if (at < 0) return post.description;
    var from = Math.max(0, at - 40);
    return (from > 0 ? '…' : '') + body.slice(from, from + 140) + '…';
  }
  function score(post, terms) {
    var total = 0;
    var title = post.title.toLowerCase();
    var meta = (post.description + ' ' + post.series + ' ' + post.categories.join(' ') + ' ' + post.tags.join(' ')).toLowerCase();
    var body = post.content.toLowerCase();
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], s = 0;
      if (title.indexOf(t) > -1) s += 10;
      if (meta.indexOf(t) > -1) s += 5;
      if (body.indexOf(t) > -1) s += 1;
      if (!s) return 0;
      total += s;
    }
    return total;
  }
  function render() {
    var q = input.value.trim();
    var url = new URL(location.href);
    if (q) url.searchParams.set('q', q); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    list.innerHTML = '';
    if (!q) { status.textContent = '제목, 본문, 태그에서 찾아 드려요.'; return; }
    if (!posts) { status.textContent = '검색 준비 중…'; return; }
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = posts.map(function (p) { return { p: p, s: score(p, terms) }; })
      .filter(function (h) { return h.s > 0; })
      .sort(function (a, b) { return b.s - a.s; });
    status.textContent = hits.length ? '“' + q + '” 검색 결과 ' + hits.length + '개' : '“' + q + '”에 맞는 글이 없어요. 다른 단어로 찾아보세요.';
    list.innerHTML = hits.map(function (h) {
      var p = h.p;
      var chips = (p.series ? '<span class="chip chip-accent">' + esc(p.series) + '</span>' : '') +
        p.categories.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('');
      return '<li><article class="article-row search-row"><div class="article-text">' +
        (chips ? '<p class="chips">' + chips + '</p>' : '') +
        '<h3 class="clamp-2"><a href="' + esc(p.url) + '">' + mark(p.title, terms) + '</a></h3>' +
        '<p class="clamp-2">' + mark(snippet(p, terms), terms) + '</p>' +
        '<time>' + esc(p.date) + '</time></div></article></li>';
    }).join('');
  }

  input.value = new URLSearchParams(location.search).get('q') || '';
  var t = null;
  input.addEventListener('input', function () { clearTimeout(t); t = setTimeout(render, 150); });
  document.querySelector('.search-page-form').addEventListener('submit', function (e) { e.preventDefault(); render(); });
  fetch(script.dataset.index).then(function (r) { return r.json(); }).then(function (data) {
    posts = data; render();
  }).catch(function () { status.textContent = '검색 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'; });
  render();
})();
