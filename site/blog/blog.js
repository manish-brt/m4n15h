// Copy buttons for code blocks. No dependencies, works under a strict CSP.
(function () {
  if (!navigator.clipboard) return;
  document.querySelectorAll('.code').forEach(function (box) {
    var pre = box.querySelector('pre');
    if (!pre) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy this code');
    btn.addEventListener('click', function () {
      // Copy only commands: skip comment lines and sample output.
      var text = Array.prototype.map.call(pre.childNodes, function (n) {
        return n.nodeType === 1 && (n.classList.contains('c') || n.classList.contains('o')) ? '' : n.textContent;
      }).join('').replace(/\n{2,}/g, '\n').trim();
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = 'Copied';
        btn.classList.add('is-done');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 1600);
      });
    });
    box.appendChild(btn);
  });
})();

// Highlight the current section in the contents rail.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var heads = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (!links.length) return;
  var current = -1, ticking = false;
  function update() {
    ticking = false;
    var line = window.innerHeight * 0.3, idx = -1;
    for (var i = 0; i < heads.length; i++) { if (heads[i] && heads[i].getBoundingClientRect().top <= line) idx = i; }
    if (idx === current) return;
    if (current > -1) links[current].classList.remove('is-active');
    if (idx > -1) links[idx].classList.add('is-active');
    current = idx;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
