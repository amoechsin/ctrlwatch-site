// The head tags of a new-look issue, the mode table of design section 7.2,
// and the tab rules of public/issues/_look89.js, run in a small fake browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { MODE_SCRIPT_V7, withLook89Head } from '../scripts/lib/look89-shell.mjs';
import { isLook89 } from '../scripts/lib/look89.mjs';
import { issues } from '../src/data/issues.js';

const PAGE_JS = readFileSync('public/issues/_look89.js', 'utf8');
const MODE_JS = MODE_SCRIPT_V7.replace(/^<script>/, '').replace(/<\/script>$/, '');
const IDS = ['press-start', 'now-loading', 'high-scores', 'retro-ads'];

test('each new-look issue links the style file and the script as they are now', () => {
  // The link holds a hash of the file. After a change to the file, `npm run inject:shell` writes the new hash.
  const pages = issues.filter((i) => i.published && isLook89(i));
  assert.ok(pages.length >= 1, 'a new-look issue is published');
  for (const issue of pages) {
    const html = readFileSync(`public/issues/${issue.slug}/index.html`, 'utf8');
    for (const name of ['_look89.css', '_look89.js']) {
      const hash = createHash('md5').update(readFileSync(`public/issues/${name}`)).digest('hex').slice(0, 8);
      assert.ok(html.includes(`/issues/${name}?v=${hash}`), `#${issue.slug}: ${name} changed. Run \`npm run inject:shell\`.`);
    }
  }
});

test('the three head tags go just before </head>, one time', () => {
  const html = '<html data-look="89"><head><title>x</title>\n</head><body></body></html>';
  const out = withLook89Head(html, 'aaaaaaaa', 'bbbbbbbb');
  assert.equal(out.split('cw-mode-v7').length - 1, 1);
  assert.ok(out.includes('<link rel="stylesheet" href="/issues/_look89.css?v=aaaaaaaa">\n<script src="/issues/_look89.js?v=bbbbbbbb" defer></script>\n</head>'));
  assert.equal(withLook89Head(out, 'aaaaaaaa', 'bbbbbbbb'), out, 'a second run changes nothing');
});

test('a new hash replaces the old tags', () => {
  const html = '<html data-look="89"><head>\n</head><body></body></html>';
  const out = withLook89Head(withLook89Head(html, 'aaaaaaaa', 'bbbbbbbb'), 'cccccccc', 'bbbbbbbb');
  assert.ok(out.includes('_look89.css?v=cccccccc'));
  assert.ok(!out.includes('aaaaaaaa'));
  assert.equal(out.split('_look89.js?v=').length - 1, 1);
});

test('a file with no </head> gives null', () => {
  assert.equal(withLook89Head('<html></html>', 'a', 'b'), null);
});

// ---- a small fake browser ----
function element({ id = '', classes = [], attrs = {}, section = null, text = '', rect = null } = {}) {
  const cls = new Set(classes);
  const handlers = {};
  const props = {};
  return {
    id, attrs: { ...attrs }, scrolls: 0, handlers, textContent: text,
    style: { props, setProperty: (n, v) => { props[n] = String(v); } },
    getBoundingClientRect: () => rect ?? { left: 0, width: 0 },
    classList: {
      add: (c) => cls.add(c), remove: (c) => cls.delete(c), contains: (c) => cls.has(c),
      toggle: (c, on = !cls.has(c)) => { if (on) cls.add(c); else cls.delete(c); return on; },
    },
    has: (c) => cls.has(c),
    getAttribute(n) { return this.attrs[n] ?? null; },
    setAttribute(n, v) { this.attrs[n] = String(v); },
    addEventListener(type, fn) { (handlers[type] ??= []).push(fn); },
    fire(type, event = {}) { for (const fn of handlers[type] ?? []) fn(event); },
    closest: () => section,
    scrollIntoView() { this.scrolls++; },
    focus() { this.focused = true; },
  };
}

function load({ hash = '', stored = null, sessionStored = null, phone = false } = {}) {
  const store = (first) => {
    const map = new Map(first === null ? [] : [['ctrlwatch_mode', first]]);
    return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), map };
  };
  const root = element();
  const secs = IDS.map((id) => element({ id, classes: ['sec'] }));
  // On a phone the tab bar is 350px wide and its four tabs are 1,200px: it scrolls sideways.
  const tabs = IDS.map((id, i) => element({ attrs: { 'aria-controls': id, href: `#${id}` }, rect: { left: 26 + i * 300, width: 280 } }));
  const bar = Object.assign(element({ rect: { left: 26, width: 350 } }), phone
    ? { scrollWidth: 1200, clientWidth: 350, scrollLeft: 0 }
    : { scrollWidth: 1200, clientWidth: 1200, scrollLeft: 0 });
  const heads = [element({ text: 'The Shed Came First' }), element({ text: '\n  Fabrication\n' })];
  const card = element({ id: 'card-1', section: secs[2] }); // a part inside High Scores
  const buttons = ['print', 'terminal'].map((m) => element({ attrs: { 'data-mode': m } }));
  const win = Object.assign(element(), { scrolledTo: null, scrollTo(x, y) { this.scrolledTo = [x, y]; } });
  // The page fonts load after the script runs. `fontsLoaded()` is the moment they are ready.
  const waiting = [];
  const document = {
    documentElement: root, activeElement: null, fonts: { ready: { then: (fn) => { waiting.push(fn); } } },
    querySelectorAll: (sel) => ({ '.sec': secs, '.tabs .t': tabs, '.modes button': buttons, '.headline, .tc-name': heads })[sel] ?? [],
    querySelector: (sel) => (sel === '.tabs' ? bar : null),
    getElementById: (id) => [...secs, card].find((e) => e.id === id) ?? null,
  };
  const ctx = {
    document, window: win, location: { hash },
    localStorage: store(stored), sessionStorage: store(sessionStored),
  };
  vm.runInNewContext(MODE_JS, ctx);
  vm.runInNewContext(PAGE_JS, ctx);
  const on = () => secs.filter((s) => s.has('on')).map((s) => s.id);
  const fontsLoaded = () => waiting.forEach((fn) => fn());
  return { ...ctx, root, secs, tabs, bar, card, buttons, win, heads, on, fontsLoaded };
}

for (const [stored, dark] of [[null, false], ['print', false], ['terminal', true]]) {
  test(`mode: stored ${stored === null ? 'nothing' : `"${stored}"`} shows ${dark ? 'dark' : 'paper'}`, () => {
    const page = load({ stored });
    assert.equal(page.root.has('mode-terminal'), dark);
    assert.equal(page.buttons[0].attrs['aria-pressed'], dark ? 'false' : 'true');
    assert.equal(page.buttons[1].attrs['aria-pressed'], dark ? 'true' : 'false');
  });
}

test('mode: an old choice in sessionStorage moves to localStorage', () => {
  const page = load({ sessionStored: 'terminal' });
  assert.equal(page.root.has('mode-terminal'), true);
  assert.equal(page.localStorage.getItem('ctrlwatch_mode'), 'terminal');
});

test('mode: a click on TERMINAL, then on PAPER, sets the class and writes both stores', () => {
  const page = load();
  page.buttons[1].fire('click');
  assert.equal(page.root.has('mode-terminal'), true);
  assert.equal(page.localStorage.getItem('ctrlwatch_mode'), 'terminal');
  assert.equal(page.sessionStorage.getItem('ctrlwatch_mode'), 'terminal');
  assert.equal(page.buttons[1].attrs['aria-pressed'], 'true');
  page.buttons[0].fire('click');
  assert.equal(page.root.has('mode-terminal'), false);
  assert.equal(page.localStorage.getItem('ctrlwatch_mode'), 'print');
});

test('tabs: a plain address shows Press Start, writes no hash and does not scroll', () => {
  const page = load();
  assert.deepEqual(page.on(), ['press-start']);
  assert.equal(page.location.hash, '');
  assert.equal(page.bar.scrolls, 0);
  assert.equal(page.win.scrolledTo, null);
  assert.equal(page.root.has('tabs-on'), true);
  assert.equal(page.tabs[0].attrs['aria-selected'], 'true');
  assert.equal(page.tabs[1].attrs['aria-selected'], 'false');
});

test('tabs: a deep link shows its section and leaves the page at the top', () => {
  // The masthead and the tabs are in the first view (point 3 of the 1989 checklist).
  const page = load({ hash: '#high-scores' });
  assert.deepEqual(page.on(), ['high-scores']);
  assert.equal(page.location.hash, '#high-scores');
  assert.deepEqual(page.win.scrolledTo, [0, 0]);
  assert.equal(page.bar.scrolls, 0);
  assert.equal(page.tabs[2].has('on'), true);
});

test('tabs: on a phone the tab bar scrolls sideways to the active tab', () => {
  const page = load({ hash: '#high-scores', phone: true });
  // The tab starts 600px from the start of the bar and is 280px wide: it goes to the middle of the 350px.
  assert.equal(page.bar.scrollLeft, 600 - (350 - 280) / 2);
  assert.equal(load({ hash: '#high-scores' }).bar.scrollLeft, 0, 'a bar that shows all its tabs does not scroll');
});

test('tabs: the tab bar goes to the active tab again when the fonts are loaded', () => {
  // The page font is wider than the font that shows first: each tab moves when it loads.
  const page = load({ hash: '#high-scores', phone: true });
  page.bar.scrollLeft = 0;
  page.fontsLoaded();
  assert.equal(page.bar.scrollLeft, 600 - (350 - 280) / 2);
});

test('headlines and interview names: each one gets the length of its longest word', () => {
  const page = load();
  assert.deepEqual(page.heads.map((h) => h.style.props['--len']), ['5', '11']);
});

test('tabs: a hash that names a part inside a section shows that section and scrolls to the part', () => {
  const page = load({ hash: '#card-1' });
  assert.deepEqual(page.on(), ['high-scores']);
  assert.equal(page.card.scrolls, 1);
  assert.equal(page.bar.scrolls, 0);
});

test('tabs: a hash that names nothing shows Press Start', () => {
  const page = load({ hash: '#nothing-here' });
  assert.deepEqual(page.on(), ['press-start']);
  assert.equal(page.bar.scrolls, 0);
});

test('tabs: a click (hashchange), then back to the plain address', () => {
  const page = load();
  page.location.hash = '#retro-ads';
  page.win.fire('hashchange', { type: 'hashchange' });
  assert.deepEqual(page.on(), ['retro-ads']);
  assert.equal(page.bar.scrolls, 1, 'a click on a tab brings the tab bar into view');
  assert.equal(page.win.scrolledTo, null);
  page.location.hash = '';
  page.win.fire('hashchange');
  assert.deepEqual(page.on(), ['press-start']);
});

test('tabs: the arrow keys move to the next tab and wrap around', () => {
  const page = load();
  let stopped = 0;
  const key = (k) => page.bar.fire('keydown', { key: k, preventDefault: () => { stopped++; } });
  page.document.activeElement = page.tabs[3];
  key('ArrowRight');
  assert.equal(page.location.hash, '#press-start');
  page.document.activeElement = page.tabs[0];
  key('ArrowLeft');
  assert.equal(page.location.hash, '#retro-ads');
  key('End');
  assert.equal(page.location.hash, '#retro-ads');
  key('a');
  assert.equal(stopped, 3);
});
