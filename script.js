(function () {
  var log = document.getElementById('log');
  var fill = document.getElementById('fill');
  var btn = document.getElementById('run');
  var lines = [
    ['$ git push origin main', ''],
    ['Enumerating objects: 128, done.', ''],
    ['▶ GitHub Actions: build-apk', 'sun'],
    ['  setup JDK 17', ''],
    ['  gradle assembleRelease', ''],
    ['  signing APK', ''],
    ['BUILD SUCCESSFUL in 2m 14s', 'ok'],
    ['app-release.apk ready ✓', 'ok']
  ];
  var running = false;

  function run() {
    if (running) return;
    running = true;
    btn.disabled = true;
    log.textContent = '';
    fill.style.width = '0';
    var i = 0;
    (function next() {
      if (i >= lines.length) { running = false; btn.disabled = false; btn.textContent = 'Run again'; return; }
      var s = document.createElement('div');
      if (lines[i][1]) s.className = lines[i][1];
      s.textContent = lines[i][0];
      log.appendChild(s);
      fill.style.width = Math.round(((i + 1) / lines.length) * 100) + '%';
      i++;
      setTimeout(next, 520);
    })();
  }
  btn.addEventListener('click', run);
  setTimeout(run, 700);

  document.querySelectorAll('.row').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
