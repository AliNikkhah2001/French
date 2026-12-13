/**
 * WCAG contrast scanner for Playwright pages. Walks every visible text element, resolves its effective
 * background (compositing ancestors' background colours/opacity, worst case over gradient stops),
 * and reports elements below AA: 4.5:1 for normal text, 3:1 for large text (>=24px, or >=18.66px bold).
 */
export const AA_NORMAL = 4.5;
export const AA_LARGE = 3;

/** Runs inside the page. Returns { checked, fails:[{sel,text,fg,bg,ratio,need}] } */
export function pageScan(args) {
  const { rootSel, normal, large } = args;
  const root = document.querySelector(rootSel) || document.body;
  const parse = (str) => {
    if (!str || str === 'transparent') return [0, 0, 0, 0];
    let m = str.match(/^rgba?\(([^)]+)\)$/);
    if (m) { const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
    m = str.match(/^color\(srgb ([^)]+)\)$/);
    if (m) { const p = m[1].split(/[\s\/]+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p.length > 3 ? p[3] : 1]; }
    m = str.match(/^lab\(|^oklab\(|^oklch\(|^lch\(|^color\(/);
    if (m) { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d', { willReadFrequently: true }); x.clearRect(0, 0, 1, 1); x.fillStyle = str; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; }
    return [0, 0, 0, 0];
  };
  const over = (top, bottom, extra = 1) => { const a = top[3] * extra; return [top[0] * a + bottom[0] * (1 - a), top[1] * a + bottom[1] * (1 - a), top[2] * a + bottom[2] * (1 - a), 1]; };
  const lum = (c) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const l1 = lum(a); const l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const chain = (el) => { const out = []; for (let n = el; n && n.nodeType === 1; n = n.parentElement) out.unshift(n); return out; };
  const gradientColors = (img) => (img.match(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g) || []).map(parse);
  const canvasBase = parse(getComputedStyle(document.documentElement).backgroundColor)[3] ? parse(getComputedStyle(document.documentElement).backgroundColor) : [255, 255, 255, 1];
  // Candidate backgrounds (a gradient yields one per stop): composite from the root down.
  const backgrounds = (el) => {
    let layers = [over(canvasBase, [255, 255, 255, 1])];
    let opacity = 1;
    for (const n of chain(el)) {
      const cs = getComputedStyle(n);
      const o = parseFloat(cs.opacity); if (!Number.isNaN(o)) opacity *= o;
      const next = [];
      const bg = parse(cs.backgroundColor);
      const grads = cs.backgroundImage && cs.backgroundImage !== 'none' && /gradient/.test(cs.backgroundImage) ? gradientColors(cs.backgroundImage) : [];
      layers.forEach(l => {
        let base = bg[3] > 0 ? over(bg, l, 1) : l;
        if (grads.length) grads.forEach(g => next.push(over(g, base, 1))); else next.push(base);
      });
      layers = next.length > 16 ? next.slice(0, 16) : next;
    }
    return { layers, opacity };
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden' || n.hidden || cs.opacity === '0') return false;
    }
    return true;
  };
  const describe = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; const c = (el.className && el.className.baseVal === undefined ? String(el.className) : '').trim().split(/\s+/).filter(Boolean).slice(0, 3); if (c.length) s += '.' + c.join('.'); return s; };
  const fails = []; let checked = 0;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const t = walker.currentNode;
    const txt = t.nodeValue.replace(/\s+/g, ' ').trim();
    if (!txt || !/[\p{L}\p{N}]/u.test(txt)) continue;
    const el = t.parentElement;
    if (!el || seen.has(el) || /^(SCRIPT|STYLE|NOSCRIPT|OPTION)$/.test(el.tagName)) continue;
    if (!visible(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    const { layers, opacity } = backgrounds(el);
    const fgRaw = parse(cs.color);
    const px = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
    const isLarge = px >= 24 || (px >= 18.66 && bold);
    const need = isLarge ? large : normal;
    let worst = Infinity; let worstBg = null; let worstFg = null;
    layers.forEach(l => { const fg = over(fgRaw, l, opacity); const r = ratio(fg, l); if (r < worst) { worst = r; worstBg = l; worstFg = fg; } });
    checked += 1;
    if (worst + 0.005 < need) {
      const disabled = el.closest('button:disabled, [aria-disabled="true"], input:disabled') ? true : false;
      fails.push({ sel: describe(el) + (el.parentElement ? ' < ' + describe(el.parentElement) : '') + (el.parentElement?.parentElement ? ' < ' + describe(el.parentElement.parentElement) : '') + (el.parentElement?.parentElement?.parentElement ? ' < ' + describe(el.parentElement.parentElement.parentElement) : ''), text: txt.slice(0, 40), fg: worstFg.map(Math.round).join(','), bg: worstBg.map(Math.round).join(','), ratio: Math.round(worst * 100) / 100, need, disabled });
    }
  }
  return { checked, fails };
}

export async function contrastScan(page, rootSel = 'body', opts = {}) {
  return page.evaluate(pageScan, { rootSel, normal: opts.normal ?? AA_NORMAL, large: opts.large ?? AA_LARGE });
}
