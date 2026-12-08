// Yes, I Can Fix That — shared site script
// Runs on every page. Gallery filters and photo viewer only activate on the Our Work page.
(function () {
  // Footer year stays current automatically
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

(function(){
  if(!document.getElementById("gallery")) return;
  var btns=document.querySelectorAll('.filter'), jobs=document.querySelectorAll('.job');
  btns.forEach(function(b){ b.addEventListener('click',function(){
    var f=b.dataset.filter;
    btns.forEach(function(x){x.setAttribute('aria-pressed', x===b?'true':'false');});
    jobs.forEach(function(j){ j.hidden = !(f==='all' || j.dataset.cat===f); });
  }); });
  var dlg=document.getElementById('viewer'), vi=document.getElementById('viewer-img'), vc=document.getElementById('viewer-cap');
  document.querySelectorAll('.job-open').forEach(function(o){ o.addEventListener('click',function(){
    vi.src=o.dataset.src; var cap=o.closest('figure').querySelector('figcaption');
    vc.textContent=cap.lastChild.textContent; vi.alt=o.querySelector('img').alt;
    if(dlg.showModal) dlg.showModal();
  }); });
  dlg.addEventListener('click',function(e){ if(e.target===dlg) dlg.close(); });
})();

// Proud sponsor line, added to the footer on every page
(function () {
  var wrap = document.querySelector('footer .wrap');
  if (!wrap || wrap.querySelector('.proud-sponsor')) return;
  var s = document.createElement('span');
  s.className = 'proud-sponsor';
  s.innerHTML = 'Proud sponsor of <a href="https://ogdenvalleyevent.com/" target="_blank" rel="noopener">Ogden Valley Info &amp; Events</a> &middot; Proud sponsor of <a href="https://www.facebook.com/groups/soulfulwib" target="_blank" rel="noopener">Soulful Women</a>';
  wrap.appendChild(s);
})();

// Homeowner Resources menu + phone Menu button (added Dec 2026)
(function () {
  var nav = document.getElementById('main-nav');
  if (!nav) return;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'menu-toggle';
  btn.setAttribute('aria-controls', 'main-nav'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '&#9776; Menu';
  nav.parentNode.insertBefore(btn, nav);
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.nav-drop[open]').forEach(function (d) {
      if (!d.contains(e.target) && window.innerWidth > 820) d.removeAttribute('open');
    });
  });
})();


// Metricool website stats (Yes I Can Fix That UT brand). Added Dec. 7, 2026.
// Skips private sign-in, office, admin and member-portal pages.
(function () {
  var p = location.pathname.toLowerCase();
  if (/(admin|office|portal|my-home|myhome|seth|dashboard|login|signin|account)/.test(p)) return;
  if (location.hash.indexOf('access_token') !== -1) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://tracker.metricool.com/resources/be.js';
  s.onload = function () { if (window.beTracker) window.beTracker.t({ hash: 'be2106d9666316b14e9b93986166938c' }); };
  document.head.appendChild(s);
})();
