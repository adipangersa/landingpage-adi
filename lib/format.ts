export const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");
export function rupiahSingkat(n: number) {
  const a = Math.abs(n), s = n < 0 ? "-" : "";
  if (a >= 1e9) return `${s}Rp ${(a / 1e9).toFixed(1).replace(".", ",")} M`;
  if (a >= 1e6) return `${s}Rp ${(a / 1e6).toFixed(1).replace(".", ",")} jt`;
  return s + rupiah(a);
}
export const angka = (v: string) => Number(v.replace(/\D/g, "")) || 0;
export const ribuan = (v: string) => { const n = angka(v); return n ? n.toLocaleString("id-ID") : ""; };
export function normalisasiWa(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("0")) d = "62" + d.slice(1);
  else if (d.startsWith("8")) d = "62" + d;
  return /^62\d{8,13}$/.test(d) ? d : null;
}
