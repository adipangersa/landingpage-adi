import { NextResponse } from "next/server";
import { hitung, validasi } from "@/lib/skor";
import { analisisAi } from "@/lib/ai";
import { cekLimit } from "@/lib/ratelimit";
import { JENIS_USAHA, KANAL, MASALAH, type Input } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX = 1e12;
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.min(Math.max(v, 0), MAX) : NaN);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Data tidak valid." }, { status: 400 }); }

  const i: Input = {
    jenis: JENIS_USAHA.some((x) => x[0] === b.jenis) ? (b.jenis as string) : "",
    tahap: b.tahap === "rencana" ? "rencana" : b.tahap === "berjalan" ? "berjalan" : ("" as never),
    modal: num(b.modal), omzet: num(b.omzet), harga: num(b.harga), hpp: num(b.hpp), sewa: num(b.sewa), gaji: num(b.gaji),
    kanal: Array.isArray(b.kanal) ? [...new Set(b.kanal.filter((k): k is string => KANAL.some((x) => x[0] === k)))] : [],
    masalah: MASALAH.some((x) => x[0] === b.masalah) ? (b.masalah as string) : "",
  };
  const err = validasi(i);
  if (err) return NextResponse.json({ error: err }, { status: 400 });

  const hasil = hitung(i);
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
  const boleh = await cekLimit(ip);
  const ai = boleh ? await analisisAi(i, hasil) : null;

  if (ai) {
    return NextResponse.json({ ...hasil, temuan: ai.temuan, ringkasan: ai.ringkasan, ajakan: ai.ajakan, sumber: "ai" });
  }
  return NextResponse.json({ ...hasil, sumber: "kode", batas: !boleh });
}
