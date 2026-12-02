/* White / black theme switcher. Default = black. Choice is remembered. */
(function () {
  var KEY = 'site-theme', root = document.documentElement;

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var darkCss = document.getElementById('light-dark-css');
    if (darkCss) darkCss.disabled = (theme === 'light');
    var buttons = document.querySelectorAll('.theme-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-theme') === theme));
    }
  }

  apply(saved() === 'light' ? 'light' : 'dark');   // runs before first paint

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme'));
    var wrap = document.querySelector('.theme-switch');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button') : null;
      if (!btn) return;
      var theme = btn.getAttribute('data-theme');
      root.classList.add('theme-anim');
      apply(theme); store(theme);
      setTimeout(function () { root.classList.remove('theme-anim'); }, 450);
    });
  });
})();
