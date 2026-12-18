import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";
test("health, demo, post and page", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as { agente: string; porta: number };
    assert.equal(health.agente, "ara1557");
    assert.equal(health.porta, 15570);
    const demo = await (await fetch(base + "/api/demo")).json() as { headline: string };
    assert.equal(demo.headline, "3/8");
    const post = await fetch(base + "/api/audit", { method: "POST", body: JSON.stringify({ items: [{ name: "x", area: "a", status: "done", due_in_days: 3 }] }) });
    assert.equal(post.status, 200);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("data-lang"));
  } finally { server.close(); }
});
