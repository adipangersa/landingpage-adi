// Batas 3 analisis AI per IP per hari. Pakai Upstash Redis bila tersedia; jika tidak, memori sementara.
export const BATAS_HARIAN = 3;
const mem = new Map<string, { n: number; exp: number }>();

export async function cekLimit(ip: string): Promise<boolean> {
  const hari = new Date().toISOString().slice(0, 10);
  const key = `cek:${hari}:${ip}`;
  const url = process.env.UPSTASH_REDIS_REST_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      const r = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, 86400, "NX"]]),
      });
      const d = await r.json();
      return Number(d?.[0]?.result) <= BATAS_HARIAN;
    } catch { /* jatuh ke memori */ }
  }
  const now = Date.now();
  const e = mem.get(key);
  if (!e || e.exp < now) { mem.set(key, { n: 1, exp: now + 86400000 }); return true; }
  e.n += 1;
  return e.n <= BATAS_HARIAN;
}
