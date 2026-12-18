import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo } from "./core.ts";
import type { Summary } from "./core.ts";
import { chartSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 && ["pt", "es"].includes(args[langIdx + 1]) ? args[langIdx + 1] : "en";
function printSummary(s: Summary): void {
  const titles: Record<string, string> = { en: "NGO Compliance Notebook", pt: "Caderno de Conformidade de ONG", es: "Cuaderno de Cumplimiento de ONG" };
  console.log(`ARA 1557 — ${titles[lang]} (demo, 2026-12-18)`);
  for (const r of s.rows) console.log(`- ${r.title.padEnd(28)} ${r.detail}`);
  console.log(`score ${s.score}/100 · ${s.headline} · ${s.kpi_values.join(" · ")}`);
  for (const w of s.warnings) console.log(`⚠ ${w}`);
}
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1557 1.0.0");
  else if (cmd === "demo") printSummary(demo());
  else if (cmd === "audit") {
    if (!args[1]) { console.error("usage: ara1557 audit exemplo/compliance.json"); process.exit(2); }
    printSummary(analyze(JSON.parse(readFileSync(args[1], "utf-8"))));
  } else if (cmd === "grafico") {
    const out = args[1] ?? "assets/grafico.svg";
    writeFileSync(out, chartSVG(demo()));
    console.log("wrote", out);
  } else if (cmd === "serve") serve();
  else { console.error("commands: demo | audit <file.json> | grafico [out.svg] | serve | --version  [--lang en|pt|es]"); process.exit(2); }
} catch (e) { console.error(String(e)); process.exit(1); }
