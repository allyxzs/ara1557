import type { Summary } from "./core.ts";
const xml = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const trunc = (s: string, n: number): string => [...s].slice(0, n).join("");
export function chartSVG(s: Summary): string {
  const h = 90 + s.rows.length * 44;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}">\n<rect width="900" height="${h}" fill="#0a0e14"/>\n<text x="36" y="48" font-family="sans-serif" font-size="26" font-weight="bold" fill="#f2f6fa">ARA 1557 — NGO Compliance Notebook</text>\n`;
  s.rows.forEach((r, i) => {
    const y = 84 + i * 44;
    const w = Math.max(0, Math.min(100, r.bar)) * 3.8;
    out += `<text x="36" y="${y + 18}" font-family="sans-serif" font-size="16" fill="#dbe7f0">${xml(trunc(r.title, 30))}</text>\n`;
    out += `<rect x="330" y="${y}" width="380" height="20" rx="10" fill="#ffffff22"/>\n`;
    out += `<rect x="330" y="${y}" width="${w.toFixed(0)}" height="20" rx="10" fill="#34d399"/>\n`;
    out += `<text x="725" y="${y + 18}" font-family="sans-serif" font-size="15" fill="#a8b6c4">${xml(trunc(r.detail, 24))}</text>\n`;
  });
  return out + "</svg>\n";
}
