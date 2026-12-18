export interface Row { title: string; detail: string; status: string; bar: number }
export interface Summary { score: number; headline: string; kpi_values: string[]; rows: Row[]; warnings: string[] }
export interface Item { name: string; area: string; status: string; due_in_days: number }
export const EXAMPLE: { items: Item[] } = {"items": [{"name": "Annual accounts filed", "area": "finance", "status": "done", "due_in_days": -40}, {"name": "Board minutes signed", "area": "governance", "status": "done", "due_in_days": -12}, {"name": "Donor report published", "area": "transparency", "status": "doing", "due_in_days": 6}, {"name": "Safeguarding policy review", "area": "policies", "status": "todo", "due_in_days": -3}, {"name": "Tax exemption renewal", "area": "finance", "status": "doing", "due_in_days": 21}, {"name": "Volunteer agreements updated", "area": "people", "status": "todo", "due_in_days": 12}, {"name": "Data protection register", "area": "policies", "status": "done", "due_in_days": -60}, {"name": "Assembly notice sent", "area": "governance", "status": "todo", "due_in_days": 30}]};
const clampScore = (x: number): number => Math.max(0, Math.min(100, Math.round(x)));
export function analyze(input: { items?: Item[] }): Summary {
  const items = input?.items;
  if (!Array.isArray(items) || items.length === 0) throw new Error("items array required");
  for (const it of items) {
    if (!it.name || !["done", "doing", "todo"].includes(it.status) || typeof it.due_in_days !== "number")
      throw new Error("each item needs name, status done|doing|todo and due_in_days");
  }
  const sorted = [...items].sort((a, b) => a.due_in_days - b.due_in_days);
  const done = items.filter((i) => i.status === "done").length;
  const overdue = items.filter((i) => i.status !== "done" && i.due_in_days < 0);
  const dueSoon = items.filter((i) => i.status !== "done" && i.due_in_days >= 0 && i.due_in_days <= 14).length;
  const areas = new Set(items.map((i) => i.area || "general")).size;
  const warnings = overdue.map((i) => `${i.name} overdue by ${-i.due_in_days} day(s)`);
  const rows: Row[] = sorted.map((i) => ({
    title: i.name,
    detail: i.status === "done" ? `${i.area || "general"} · done`
      : `${i.area || "general"} · ${i.status} · ${i.due_in_days < 0 ? `${-i.due_in_days}d overdue` : `due in ${i.due_in_days}d`}`,
    status: i.status === "done" ? "ok" : i.due_in_days < 0 ? "bad" : i.due_in_days <= 14 ? "warn" : "ok",
    bar: i.status === "done" ? 100 : i.status === "doing" ? 55 : 15,
  }));
  const pct = (done / items.length) * 100;
  return {
    score: clampScore(pct - overdue.length * 5),
    headline: `${done}/${items.length}`,
    kpi_values: [`${done}/${items.length}`, String(overdue.length), String(dueSoon), String(areas)],
    rows, warnings,
  };
}
export const demo = (): Summary => analyze(EXAMPLE);
