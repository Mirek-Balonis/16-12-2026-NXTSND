// NXTSND Website · gemeinsame Hilfen für Stories, Workshops und Visuals.
// Enthält: Kopfzeile mit Navigation, Fußzeile, Sprache EN/DE, Hell/Dunkel und kleine Hilfsfunktionen.
// Jede Seite ruft NXT.start('stories') usw. auf und baut danach ihren eigenen Inhalt.

(function () {
  var LANG_KEY = 'nxtsnd_lang_v1';      // gleicher Schlüssel wie im Original
  var THEME_KEY = 'nxtsnd_theme_v3';    // gleicher Schlüssel wie im Original ("blocks" = dunkel, "paper" = hell)

  // Seiten in der Navigation. Neue Module hier eintragen.
  var PAGES = [
    { id: 'start', href: 'index.html', label: 'START' },
    { id: 'stories', href: 'stories.html', label: 'STORIES' },
    { id: 'nextdb', href: 'nextdb.html', label: 'NXTDB' },
    { id: 'studio', href: '../Studio.html', label: 'STUDIO' },
    { id: 'workshops', href: 'workshops.html', label: 'WORKSHOPS' },
    { id: 'visuals', href: 'visuals.html', label: 'VISUALS' }
  ];

  function read(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* Speicher voll oder gesperrt */ }
  }
  function readText(key) {
    try { return localStorage.getItem(key) || ''; } catch (e) { return ''; }
  }
  function writeText(key, value) {
    try { if (value) localStorage.setItem(key, value); else localStorage.removeItem(key); } catch (e) {}
  }

  var lang = readText(LANG_KEY) === 'de' ? 'de' : 'en';
  var theme = readText(THEME_KEY) === 'paper' ? 'paper' : 'blocks';
  var renderPage = function () {};

  // tr('English', 'Deutsch') gibt den Text in der aktuellen Sprache zurück.
  function tr(en, de) { return lang === 'de' ? de : en; }

  // el('div', 'klasse', 'Text', eltern) baut ein HTML-Element.
  function el(tag, cls, text, parent) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null && text !== '') node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  }
  function button(cls, text, onClick, parent) {
    var b = el('button', cls, text, parent);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }
  function link(cls, text, href, parent) {
    var a = el('a', cls, text, parent);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  }
  // Bild mit Ersatzfläche, falls die Datei (noch) fehlt.
  function image(src, alt, cls, parent) {
    var img = el('img', cls, null, parent);
    img.alt = alt || '';
    img.loading = 'lazy';
    img.onerror = function () {
      var box = el('div', (cls || '') + ' img-missing', alt || tr('Image missing', 'Bild fehlt'));
      img.replaceWith(box);
    };
    img.src = src;
    return img;
  }
  function param(name) {
    try { return new URLSearchParams(location.search).get(name) || ''; } catch (e) { return ''; }
  }

  function applyTheme() {
    document.body.classList.toggle('light', theme === 'paper');
    document.body.classList.toggle('dark', theme !== 'paper');
  }

  function buildTopbar(current) {
    var bar = el('header', 'topbar');
    var logo = link('logo mono', 'NXTSND', 'index.html', bar);
    logo.setAttribute('aria-label', 'NXTSND Start');
    var nav = el('nav', 'topnav', null, bar);
    nav.setAttribute('aria-label', 'NXTSND');
    PAGES.forEach(function (p) {
      var a = link('', p.label, p.href, nav);
      if (p.id === current) a.setAttribute('aria-current', 'page');
    });
    var tools = el('div', 'tools', null, bar);
    var en = button('btn small', 'EN', function () { setLang('en'); }, tools);
    var de = button('btn small', 'DE', function () { setLang('de'); }, tools);
    var th = button('btn small', '◐', function () {
      theme = theme === 'paper' ? 'blocks' : 'paper';
      writeText(THEME_KEY, theme);
      applyTheme();
    }, tools);
    th.title = 'Hell / Dunkel';
    th.setAttribute('aria-label', 'Hell / Dunkel');
    function mark() {
      en.classList.toggle('on', lang === 'en');
      de.classList.toggle('on', lang === 'de');
      en.setAttribute('aria-pressed', lang === 'en');
      de.setAttribute('aria-pressed', lang === 'de');
    }
    mark();
    bar._mark = mark;
    document.body.insertBefore(bar, document.body.firstChild);
    return bar;
  }

  // Fußzeile: auf jeder Website-Seite gleich (Claude – KI-Partner, 18.12.2026, Issue #25).
  // Kontakt kommt dazu, sobald Mirek entschieden hat, wie er erreichbar sein möchte.
  var REPO_URL = 'https://github.com/Mirek-Balonis/16-12-2026-NXTSND';
  var footer;
  function buildFooter() {
    var foot = el('footer', 'sitefoot');
    var brand = el('div', 'foot-brand', null, foot);
    link('logo mono', 'NXTSND', 'index.html', brand);
    el('span', '', tr('Network for music technology.', 'Netzwerk für Musiktechnologie.'), brand);
    var nav = el('nav', 'foot-nav', null, foot);
    nav.setAttribute('aria-label', tr('Footer', 'Fußzeile'));
    PAGES.forEach(function (p) { link('', p.label, p.href, nav); });
    var meta = el('div', 'foot-meta', null, foot);
    link('', tr('Source code on GitHub', 'Quellcode auf GitHub'), REPO_URL, meta);
    el('span', '', '© 2026 NXTSND', meta);
    if (footer) footer.replaceWith(foot); else document.body.appendChild(foot);
    footer = foot;
  }

  var topbar;
  function setLang(next) {
    lang = next;
    writeText(LANG_KEY, lang);
    document.documentElement.lang = lang;
    if (topbar) topbar._mark();
    buildFooter();
    renderPage();
  }

  window.NXT = {
    tr: tr,
    el: el,
    button: button,
    link: link,
    image: image,
    param: param,
    read: read,
    write: write,
    readText: readText,
    writeText: writeText,
    lang: function () { return lang; },
    // start('stories', render): Kopfzeile bauen und render() bei jedem Sprachwechsel neu aufrufen.
    start: function (current, render) {
      applyTheme();
      document.documentElement.lang = lang;
      topbar = buildTopbar(current);
      renderPage = render;
      render();
      buildFooter();
    }
  };
})();
