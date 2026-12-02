/* HEARTH™ — Link in bio behavior. The content lives in links-data.js. */
(function () {
  var D = window.HEARTH_LINKS || {};

  /* ---- Trailer: click-to-play YouTube embed (loads nothing from YouTube until tapped except the poster) ---- */
  function youtubeId(url) {
    var m = String(url || '').trim().match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  var id = youtubeId(D.trailer);
  var slot = document.querySelector('[data-trailer]');
  var card = document.querySelector('[data-trailer-fallback]');
  if (id && slot) {
    var btn = slot.querySelector('button');
    var img = slot.querySelector('img');
    img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.title = 'Time Lock trailer';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      slot.querySelector('.frame').replaceChildren(f);
    });
    slot.hidden = false;
    if (card) card.hidden = true;
  }

  /* ---- This week's opportunities ---- */
  var box = document.querySelector('[data-opps]');
  if (!box) return;
  var list = box.querySelector('.opps-list');
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function parse(d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  var live = (D.opportunities || []).filter(function (o) {
    if (!o || !o.title || !/^https?:\/\//i.test(o.url || '')) return false;
    var d = parse(o.deadline); return !d || d >= today;
  }).sort(function (a, b) {
    var da = parse(a.deadline), db = parse(b.deadline);
    return (da ? da.getTime() : Infinity) - (db ? db.getTime() : Infinity);
  });
  var label = box.querySelector('[data-opps-issue]');
  if (label && D.issue) label.textContent = D.issue;
  if (!live.length) { box.classList.add('empty'); box.hidden = false; return; }
  live.forEach(function (o) {
    var a = document.createElement('a');
    a.className = 'opp'; a.href = o.url; a.target = '_blank'; a.rel = 'noopener';
    var t = document.createElement('span'); t.className = 'opp-t'; t.textContent = o.title;
    a.appendChild(t);
    if (o.detail) { var p = document.createElement('span'); p.className = 'opp-d'; p.textContent = o.detail; a.appendChild(p); }
    var d = parse(o.deadline);
    var k = document.createElement('span'); k.className = 'opp-k';
    k.textContent = d ? 'Closes ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + (d.getFullYear() !== today.getFullYear() ? ', ' + d.getFullYear() : '') + ' →' : 'Rolling →';
    a.appendChild(k);
    list.appendChild(a);
  });
  box.hidden = false;
})();
