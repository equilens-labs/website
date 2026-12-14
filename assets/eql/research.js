(function () {
  var btn = document.getElementById('copy-bibtex-btn');
  var code = document.getElementById('bibtex-code');
  var status = document.getElementById('copy-bibtex-status');
  if (!btn || !code) return;

  btn.addEventListener('click', function () {
    var text = code.textContent || '';
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      if (status) status.textContent = 'Select the BibTeX block above to copy.';
      return;
    }
    navigator.clipboard.writeText(text).then(function () {
      if (status) status.textContent = 'BibTeX copied to clipboard.';
      btn.textContent = 'Copied';
      window.setTimeout(function () {
        btn.textContent = 'Copy BibTeX';
      }, 2200);
    }).catch(function () {
      if (status) status.textContent = 'Copy unavailable; select the BibTeX block above.';
    });
  });
})();
