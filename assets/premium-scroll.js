/* Scroll-driven scenes for the Premium page: parallax layers, come-and-go
   tiles, a horizontal strip, the impact sequence and the product drop.
   One rAF-throttled scroll loop; transforms and opacity only. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return; // CSS already shows the static, readable version

  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };

  var layers = [].slice.call(document.querySelectorAll('.px-layer'));
  var cgTiles = [].slice.call(document.querySelectorAll('.cg'));
  var hstrip = document.querySelector('.hstrip');
  var htrack = document.querySelector('.hstrip-track');
  var impact = document.querySelector('.impact');
  var iwords = [].slice.call(document.querySelectorAll('.impact-words span'));
  var iprice = document.querySelector('.impact-price');
  var drop = document.querySelector('.drop');
  var phone = document.querySelector('.phone');

  /* 0 at the top of the element, 1 when its bottom meets the viewport bottom */
  function progress(el) {
    var r = el.getBoundingClientRect();
    var span = r.height - window.innerHeight;
    if (span <= 0) return 0;
    return clamp(-r.top / span, 0, 1);
  }

  function frame() {
    var vh = window.innerHeight;
    var cy = vh / 2;

    // 1: parallax — each layer moves at its own speed
    layers.forEach(function (layer) {
      var box = layer.parentElement.getBoundingClientRect();
      var distanceFromCentre = box.top + box.height / 2 - cy;
      var speed = parseFloat(layer.dataset.speed || 0);
      layer.style.transform = 'translate3d(0,' + (-distanceFromCentre * speed).toFixed(1) + 'px,0)';
    });

    // 2: come and go — fade in on approach, fade out on exit, each at its own rate
    cgTiles.forEach(function (tile) {
      var r = tile.getBoundingClientRect();
      var offset = (r.top + r.height / 2 - cy) / vh;
      var rate = parseFloat(tile.dataset.rate || 1);
      var visible = clamp(1 - Math.abs(offset) / rate, 0, 1);
      tile.style.opacity = visible.toFixed(2);
      tile.style.transform = 'translate3d(0,' + (offset * 46).toFixed(1) + 'px,0) scale(' + (0.93 + visible * 0.07).toFixed(3) + ')';
    });

    // 3: horizontal strip scrubbed by vertical scroll
    if (hstrip && htrack) {
      var hp = progress(hstrip);
      var travel = Math.max(0, htrack.scrollWidth - window.innerWidth + 48);
      htrack.style.transform = 'translate3d(' + (-hp * travel).toFixed(1) + 'px,0,0)';
    }

    // 4: the impact sequence — rise, struggle, explode, price lands
    if (impact) {
      var p = progress(impact);
      iwords.forEach(function (word, i) {
        var rise = 1; // the scene now opens the page, so the words start landed
        var e = easeOut(rise);
        var y = (1 - e) * 170;
        var x = 0;
        var rot = 0;
        var scale = 1;
        var blur = 0;
        var opacity = e;

        if (p > 0.34 && p < 0.6) {
          // struggle: the words fight the scroll, shaking harder the closer they get
          var s = (p - 0.34) / 0.26;
          var amp = 10 * s;
          y += Math.sin(p * 95 + i * 1.7) * amp;
          x += Math.cos(p * 72 + i) * amp * 0.6;
          rot += Math.sin(p * 64 + i) * 2.2 * s;
        }
        if (p >= 0.6) {
          // explode: outward, spinning, gone
          var burst = clamp((p - 0.6) / 0.16, 0, 1);
          var dir = i % 2 ? -1 : 1;
          y -= burst * 260;
          x += dir * burst * 150;
          rot += dir * burst * 48;
          scale += burst * 0.55;
          blur = burst * 6;
          opacity = 1 - burst;
        }

        word.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';
        word.style.opacity = opacity.toFixed(3);
        word.style.filter = blur > 0.05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';
      });

      if (iprice) {
        var landed = clamp((p - 0.74) / 0.2, 0, 1);
        var pe = easeOut(landed);
        iprice.style.opacity = pe.toFixed(3);
        iprice.style.transform = 'scale(' + (1.55 - 0.55 * pe).toFixed(3) + ')';
      }
    }

    // 5: product drops in, lands, then keeps turning as you scroll
    if (drop && phone) {
      var dp = progress(drop);
      var landing = clamp(dp / 0.55, 0, 1);
      var le = easeOut(landing);
      var turn = clamp((dp - 0.55) / 0.45, 0, 1);
      var ty = (1 - le) * -52;
      var rx = (1 - le) * -58;
      var ry = (1 - le) * -38 + turn * 30;
      phone.style.transform = 'translateY(' + ty.toFixed(2) + 'vh) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(' + (0.86 + 0.14 * le).toFixed(3) + ')';
    }

    ticking = false;
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();
