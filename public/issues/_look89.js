/* CTRL+WATCH new look: the tabs and the mode buttons of an issue with
   data-look="89". Loaded with `defer`. With no script the page shows all the
   sections one after the other. */
(function () {
  var root = document.documentElement;
  var secs = Array.prototype.slice.call(document.querySelectorAll('.sec'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs .t'));
  var bar = document.querySelector('.tabs');

  // The style file sets the size of a headline, and of the name above an
  // interview, from --len: the letters of its longest word. A headline of
  // many words gets smaller letters too, from --words: the count of its words.
  Array.prototype.forEach.call(document.querySelectorAll('.headline, .tc-name'), function (h) {
    var len = 1;
    var words = h.textContent.trim().split(/\s+/);
    words.forEach(function (word) { if (word.length > len) len = word.length; });
    h.style.setProperty('--len', len);
    h.style.setProperty('--words', words.length);
  });

  // On a phone the tab bar scrolls sideways. This brings a tab to the middle of the bar.
  function reveal(tab) {
    if (!(bar.scrollWidth > bar.clientWidth)) return;
    var b = bar.getBoundingClientRect();
    var t = tab.getBoundingClientRect();
    bar.scrollLeft += t.left - b.left - (b.width - t.width) / 2;
  }

  var active = null;
  function show(id) {
    secs.forEach(function (s) { s.classList.toggle('on', s.id === id); });
    tabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      if (on) { active = t; reveal(t); }
    });
  }

  // Show the section that the address names. The hash can also name a part
  // inside a section. With no hash, or a hash that names nothing: the first
  // section, no scroll, and nothing is written to the address.
  // `first` is true when the page opens. Then a section stays at the top of the
  // page, with the masthead in view. After a click the tab bar comes into view.
  function route(first) {
    var id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    var target = id ? document.getElementById(id) : null;
    var sec = null;
    if (target) sec = target.classList.contains('sec') ? target : target.closest('.sec');
    if (!sec) { show(secs[0].id); return; }
    show(sec.id);
    if (target !== sec) target.scrollIntoView();
    else if (first === true) window.scrollTo(0, 0);
    else bar.scrollIntoView();
  }

  if (secs.length && bar) {
    root.classList.add('tabs-on');
    route(true);
    // The page font is wider than the font that shows first. When it is loaded the tabs are in their place.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (active) reveal(active); });
    // A click on a tab is a plain link to "#id". The browser writes the hash
    // and the history entry; this shows the section. Back and forward come
    // here too.
    window.addEventListener('hashchange', route);
    bar.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i === -1) return;
      var n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      if (n === null) return;
      e.preventDefault();
      tabs[n].focus();
      location.hash = tabs[n].getAttribute('href');
    });
  }

  // PAPER and TERMINAL. The values are the ones of the rest of the site.
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.modes button'));
  function paint() {
    var mode = root.classList.contains('mode-terminal') ? 'terminal' : 'print';
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mode') === mode ? 'true' : 'false');
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var mode = b.getAttribute('data-mode');
      root.classList.toggle('mode-terminal', mode === 'terminal');
      try {
        sessionStorage.setItem('ctrlwatch_mode', mode);
        localStorage.setItem('ctrlwatch_mode', mode);
      } catch (e) {}
      paint();
    });
  });
  paint();
})();
