/* Premium page motion. Progressive enhancement only: without this file the
   page still reads and works, it just doesn't animate. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reading progress bar */
  var bar = document.querySelector('.prem-progress');
  var header = document.querySelector('.site-header');

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('is-stuck', h.scrollTop > 24);
    if (stickyBar) stickyBar.classList.toggle('show', h.scrollTop > 520);
    queueStats();
  }

  /* Reveal on scroll */
  var revealables = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* Number count-up (the hero stats are scroll-linked instead) */
  var counters = [].slice.call(document.querySelectorAll('[data-count]')).filter(function (el) {
    return !el.closest('.prem-stats');
  });
  function fmt(n) {
    return n >= 1000 ? n.toLocaleString('en-AU') : String(n);
  }
  function runCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced) { el.textContent = prefix + fmt(target) + suffix; return; }
    var start = performance.now();
    var dur = 1100;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCount(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(runCount);
  }

  /* Hero stats: count up to the real numbers once the stats come into view, so
     they never rest on a partial figure. Scrolling them off screen resets them
     so the count can replay. */
  var statBlock = document.querySelector('.prem-stats');
  var statNums = statBlock ? [].slice.call(statBlock.querySelectorAll('[data-count]')) : [];
  var statState = 0; /* 0 = waiting, 1 = counting, 2 = done */

  function setStats(p) {
    statNums.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var val = String(Math.round(target * p));
      if (el.textContent !== val) el.textContent = val;
      var unit = el.parentNode.querySelector('[data-unit]');
      if (unit) {
        var word = Number(val) === 1 ? unit.getAttribute('data-singular') : unit.getAttribute('data-unit');
        if (unit.textContent !== word) unit.textContent = word;
      }
    });
  }

  function statRun() {
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / 800, 1);
      setStats(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(tick);
      else statState = 2;
    }
    requestAnimationFrame(tick);
  }

  function queueStats() {
    if (!statBlock) return;
    var vh = window.innerHeight;
    var top = statBlock.getBoundingClientRect().top;
    if (top > vh) {
      if (statState !== 0) { setStats(0); statState = 0; }
      return;
    }
    if (statState !== 0 || top > vh * 0.85) return;
    if (reduced) { setStats(1); statState = 2; return; }
    statState = 1;
    statRun();
  }

  /* Pointer spotlight */
  document.querySelectorAll('.spot').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* 3D tilt */
  if (!reduced) {
    document.querySelectorAll('.tilt').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(700px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* Magnetic buttons */
  if (!reduced) {
    document.querySelectorAll('.mag').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        el.style.transform = 'translate(' + (x * 8) + 'px,' + (y * 6) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  var stickyBar = document.querySelector('.prem-bar');
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
