/**
 * The three head tags of a new-look issue: the mode script, the style link
 * and the script link. `inject:shell` adds them (design sections 7.2, 7.5).
 */

export const MODE_MARKER_V7 = 'cw-mode-v7';

/* Mode script — v7, for new-look issues only.
 * The key and the values are the ones of the rest of the site.
 * Nothing stored, or `print`: paper. `terminal`: dark.
 * sessionStorage is read one time, to move an old choice to localStorage. */
export const MODE_SCRIPT_V7 = `<script>/* ${MODE_MARKER_V7} */(function(){try{var m=localStorage.getItem('ctrlwatch_mode');if(m===null){m=sessionStorage.getItem('ctrlwatch_mode');if(m!==null)localStorage.setItem('ctrlwatch_mode',m);}if(m==='terminal')document.documentElement.classList.add('mode-terminal');}catch(e){}})();</script>`;

export const look89CssLink = (hash) => `<link rel="stylesheet" href="/issues/_look89.css?v=${hash}">`;
export const look89JsTag = (hash) => `<script src="/issues/_look89.js?v=${hash}" defer></script>`;

const OLD_TAGS_RE = new RegExp(
  [
    `<script>/\\* ${MODE_MARKER_V7} \\*/[\\s\\S]*?</script>\\n?`,
    '<link rel="stylesheet" href="/issues/_look89\\.css(?:\\?v=[a-z0-9]+)?">\\n?',
    '<script src="/issues/_look89\\.js(?:\\?v=[a-z0-9]+)?" defer></script>\\n?',
  ].join('|'),
  'g',
);

/**
 * `html` with the three head tags just before `</head>`, with these hashes.
 * A second call with the same hashes gives the same string. Returns null
 * when the file has no `</head>`.
 */
export function withLook89Head(html, cssHash, jsHash) {
  const clean = html.replace(OLD_TAGS_RE, '');
  const at = clean.lastIndexOf('</head>');
  if (at === -1) return null;
  const tags = `${MODE_SCRIPT_V7}\n${look89CssLink(cssHash)}\n${look89JsTag(jsHash)}\n`;
  return clean.slice(0, at) + tags + clean.slice(at);
}
