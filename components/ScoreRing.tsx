export function scoreColor(score: number) {
  if (score >= 75) return "#2F7D4F";
  if (score >= 50) return "#CC7A2B";
  return "#C2410C";
}
export function scoreLabel(score: number) {
  if (score >= 75) return "Sehat";
  if (score >= 50) return "Perlu Perbaikan";
  return "Berisiko";
}

export default function ScoreRing({ score, size = 140 }: { score: number; size?: number }) {
  const r = 52, c = 2 * Math.PI * r, color = scoreColor(score);
  return (
    <div className="relative" style={{ width: size, height: size }} role="img" aria-label={`Skor ${score} dari 100`}>
      <svg viewBox="0 0 120 120" width={size} height={size} className="-rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#EEF1F6" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-navy">{score}</span>
        <span className="text-xs text-muted">dari 100</span>
      </div>
    </div>
  );
}
