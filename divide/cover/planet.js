/* The planet of DIVIDE as data: same tiling and colours as in the game. Used by the page and by the cover render. */
export const R = 10;
export function globe(f) {
  const g = (1 + Math.sqrt(5)) / 2, V = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]];
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const seen = new Map(), p = [], nb = [];
  const add = (x, y, z) => { const l = Math.hypot(x, y, z), a = x / l, b = y / l, c = z / l, k = `${Math.round(a * 1e4)},${Math.round(b * 1e4)},${Math.round(c * 1e4)}`; let i = seen.get(k); if (i === undefined) { seen.set(k, (i = p.length / 3)); p.push(a, b, c); } return i; };
  for (const [a, b, c] of F) { const A = V[a], B = V[b], D = V[c], at = (i, j) => add(...[0, 1, 2].map(k => A[k] + ((B[k] - A[k]) * i) / f + ((D[k] - A[k]) * j) / f)); for (let i = 0; i <= f; i++) for (let j = 0; j <= f - i; j++) { const me = at(i, j), o = i + j < f ? at(i + 1, j) : i > 0 ? at(i - 1, j) : at(i, j - 1); nb[me] ??= o; nb[o] ??= me; } }
  return { p, nb, n: p.length / 3 };
}
const lin = h => [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const C = { l: ["#ff7a12", "#4326f0"], sea: ["#8a2a0a", "#170e70"], hi: ["#ffc894", "#b3a8ff"], snow: ["#fff3e6", "#f1ecff"] };
const L = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.map(lin)]));
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
/** tiles: [x,y,z (unit), tangent x,y,z, height, r,g,b, side]; props: [kind, tile, scale, spin] */
export function layout(f = 20) {
  const { p, nb, n } = globe(f), tiles = [], props = [], size = Math.sqrt((4 * Math.PI * R * R) / n / 2.598);
  const wave = (x, y, z) => Math.sin(x * 3.1 + 1.3) * Math.cos(y * 2.7 - 0.4) + Math.sin(z * 3.7 + y * 2.1) * 0.8 + Math.sin(x * 7.3 - z * 6.1) * 0.35 + Math.cos(y * 8.9 + x * 5) * 0.28;
  for (let i = 0; i < n; i++) {
    const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], s = x > 0 ? 1 : 0, w = wave(x, y, z), sea = w < -0.35, hill = w > 1.0, o = nb[i];
    let t = [p[o * 3] - x, p[o * 3 + 1] - y, p[o * 3 + 2] - z]; const d = t[0] * x + t[1] * y + t[2] * z; t = [t[0] - x * d, t[1] - y * d, t[2] - z * d]; const l = Math.hypot(...t);
    const e = sea ? -0.24 : hill ? 0.22 + (w - 1) * 0.75 + rnd(i, 5) * 0.12 : (w + 0.35) * 0.1 + rnd(i, 6) * 0.05;
    let c = L[sea ? "sea" : "l"][s]; if (hill) c = mix(c, L[w > 1.5 ? "snow" : "hi"][s], 0.8); else c = mix(c, L.hi[s], rnd(i, 7) * (sea ? 0.05 : 0.22));
    tiles.push([x, y, z, t[0] / l, t[1] / l, t[2] / l, e, ...c, s]);
    if (sea || Math.abs(x) < 0.045) continue; const q = rnd(i, 1);
    if (hill) { if (rnd(i, 4) < 0.35) props.push([3, i, size * (1.1 + rnd(i, 8)), rnd(i, 9) * 6]); } else if (q < 0.016) props.push([0, i, size * 2.3, rnd(i, 9) * 6]); else if (q < 0.06) props.push([1, i, size * 1.5, rnd(i, 9) * 6]); else if (q < 0.27) props.push([2, i, size * (1 + rnd(i, 8) * 0.6), rnd(i, 9) * 6]);
  }
  return { tiles, props, size, n };
}
