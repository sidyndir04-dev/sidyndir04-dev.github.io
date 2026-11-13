document.querySelectorAll('.copy').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var el = document.getElementById(btn.dataset.target);
    var back = function () { setTimeout(function () { btn.textContent = 'Copier'; }, 1600); };
    var done = function () { btn.textContent = 'Copié'; back(); };
    var select = function () {
      var r = document.createRange(); r.selectNodeContents(el);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = 'Sélectionné'; back();
    };
    try { navigator.clipboard.writeText(el.textContent.trim()).then(done, select); }
    catch (e) { select(); }
  });
});
