// One shared checklist. GET returns the ticked spots; POST {changes:{key:0|1}} applies changes ("!" + key is a danger mark) and returns the same list.
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";
const KEYS = new Set(JSON.parse(readFileSync(new URL("./_keys.json", import.meta.url), "utf8")));
const sql = neon(process.env.DATABASE_URL);
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://m-luketin.github.io");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET" && req.method !== "POST") return res.status(405).end();
  try {
    if (req.method === "POST") {
      const c = req.body?.changes;
      const list = c && typeof c === "object" ? Object.entries(c) : [];
      if (!list.length || list.length > KEYS.size * 2 || !list.every(([k, v]) => KEYS.has(k[0] === "!" ? k.slice(1) : k) && (v === 0 || v === 1))) return res.status(400).json({ error: "bad changes" });
      await sql`insert into ticks (key, done) select * from unnest(${list.map(e => e[0])}::text[], ${list.map(e => e[1] === 1)}::boolean[])
        on conflict (key) do update set done = excluded.done, changed_at = now()`;
    }
    const rows = await sql`select key from ticks where done`;
    res.status(200).json({ done: rows.map(r => r.key) });
  } catch (e) { console.error(e); res.status(500).json({ error: "storage" }); }
}
