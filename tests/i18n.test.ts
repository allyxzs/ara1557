import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
const KEYS = ["title", "subtitle", "hero", "indicators", "k1", "k2", "k3", "k4", "list", "try", "tryhint", "analyze", "score", "limits", "ok", "err", "local"];
test("page trilingual dictionaries have same keys", () => {
  for (const key of KEYS) {
    const count = PAGE.split(`"${key}":`).length - 1;
    assert.equal(count, 3, `key ${key} in en/pt/es`);
  }
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', 'localStorage.getItem("ara1557-lang")'])
    assert.ok(PAGE.includes(frag), frag);
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf-8");
    for (const frag of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"])
      assert.ok(txt.includes(frag), `${f} missing ${frag}`);
  }
});
