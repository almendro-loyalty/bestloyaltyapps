// Loyalty card maker: one-sided card (name, punches, reward) drawn as SVG for preview, download and print.
export const COLORS = [
  { hex: '#9D7086', name: 'Mauve', ink: '#FFFFFF' },
  { hex: '#BF9440', name: 'Brass', ink: '#2A2326' },
  { hex: '#2A2326', name: 'Ink', ink: '#FFFFFF' },
  { hex: '#A9825A', name: 'Oak', ink: '#FFFFFF' },
];
export const PUNCHES = [6, 8, 10, 12];
// Worked example (a made-up shop).
export const EXAMPLE = { name: 'Juniper Boutique', punches: 8, reward: '15% off your next piece', color: '#9D7086' };
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
export function grid(n: number) { const cols = n <= 6 ? 3 : n / 2; return { cols, rows: Math.ceil(n / cols) }; }
export function cardSvg(o: { name: string; punches: number; reward: string; color: string }) {
  const W = 700, H = 440;
  const c = COLORS.find((x) => x.hex === o.color) || COLORS[0];
  const n = PUNCHES.includes(o.punches) ? o.punches : 8;
  const name = (o.name.trim() || 'Your shop').slice(0, 40);
  const reward = (o.reward.trim() || 'Your reward').slice(0, 48);
  const { cols, rows } = grid(n);
  const d = Math.min(78, (W - 120 - (cols - 1) * 18) / cols), gw = cols * d + (cols - 1) * 18, x0 = (W - gw) / 2, y0 = 120;
  const fs = name.length > 22 ? 30 : 40;
  let dots = '';
  for (let i = 0; i < n; i++) {
    const cx = x0 + (i % cols) * (d + 18) + d / 2, cy = y0 + Math.floor(i / cols) * (d + 18) + d / 2;
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(d / 2 - 3).toFixed(1)}" fill="none" stroke="${c.ink}" stroke-width="3"${i === n - 1 ? ' stroke-dasharray="8 6"' : ''}/>`;
  }
  const by = y0 + rows * (d + 18) + 14;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(`Loyalty card for ${name}: ${n} punches, then ${reward}`)}">`
    + `<rect width="${W}" height="${H}" rx="28" fill="${c.hex}"/>`
    + `<text x="${W / 2}" y="78" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${fs}" fill="${c.ink}">${esc(name)}</text>`
    + dots
    + `<text x="${W / 2}" y="${Math.min(by + 22, H - 52)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="${c.ink}">After ${n} visits:</text>`
    + `<text x="${W / 2}" y="${Math.min(by + 56, H - 20)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="26" fill="${c.ink}">${esc(reward)}</text>`
    + `</svg>`;
}
