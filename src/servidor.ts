import { createServer } from "node:http";
import type { Server } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 15570;
export function makeServer(): Server {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string): void => {
      res.writeHead(code, { "Content-Type": type + "; charset=utf-8" });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, "text/html", PAGE);
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1557", porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo")
      return send(200, "application/json", JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/audit") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(analyze(JSON.parse(body)))); }
        catch (e) { send(400, "application/json", JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ara1557 on http://127.0.0.1:${PORT}`));
}
