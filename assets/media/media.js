/** Runtime picture lookup for lesson cards. Images are bundled and precached. */
let MAP = null;
let loading = null;

export function mediaMap() { return MAP; }

export async function loadMedia() {
  if (MAP) return MAP;
  if (!loading) {
    loading = fetch(new URL('./map.json', import.meta.url)).then(r => {
      if (!r.ok) throw new Error('media map ' + r.status);
      return r.json();
    }).then(data => { MAP = data; return data; }).catch(() => { loading = null; return null; });
  }
  return loading;
}

export function imageFor({ itemId, emoji, pic } = {}) {
  if (!MAP) return null;
  if (itemId && MAP.items[itemId]) return MAP.items[itemId];
  const key = emoji || pic;
  if (key && MAP.emoji[key]) return MAP.emoji[key];
  if (key) {
    const stripped = String(key).replace(/\uFE0F/g, '');
    if (MAP.emoji[stripped]) return MAP.emoji[stripped];
  }
  return null;
}

export function creditFor(rec) {
  if (!MAP || !rec) return null;
  return (MAP.credits || []).find(c => c.id === rec.creditId) || null;
}

/** Picture node: bundled image when known, otherwise the original emoji glyph. */
export function picNode(pic, opts = {}) {
  const rec = imageFor({ itemId: opts.itemId, emoji: pic, pic });
  const wrap = document.createElement(opts.button ? 'span' : 'div');
  wrap.className = 'lpf-pic media-pic' + (opts.small ? ' small' : '') + (opts.scene ? ' scene' : '');
  if (rec?.src) {
    const img = document.createElement('img');
    img.src = rec.src;
    img.alt = opts.alt || '';
    img.decoding = 'async';
    img.loading = opts.eager ? 'eager' : 'lazy';
    wrap.appendChild(img);
    if (opts.credit !== false) {
      const credit = creditFor(rec);
      if (credit) {
        const cap = document.createElement('small');
        cap.className = 'media-credit';
        cap.textContent = credit.source + ' · ' + credit.licence;
        wrap.appendChild(cap);
      }
    }
  } else if (pic) {
    wrap.setAttribute('aria-hidden', 'true');
    wrap.textContent = pic;
  }
  return wrap;
}

if (typeof window !== 'undefined') loadMedia();
