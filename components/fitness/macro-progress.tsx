import { GOALS } from "@/lib/fitness/plan";

export function MacroBar({
  label,
  current,
  goal,
  color,
}: {
  label: string;
  current: number;
  goal: number;
  color: string;
}) {
  const pct = Math.min((current / goal) * 100, 100);
  const over = current > goal;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] font-extrabold">
        <span className="uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
        <span style={{ color: over ? "#EF4444" : color }}>
          {current}g <span className="font-normal text-[#444]">/ {goal}g</span>
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-[#1A1A1A]">
        <div
          className="h-full rounded transition-all"
          style={{
            width: `${pct}%`,
            background: over ? "linear-gradient(90deg, #EF4444, #FF6666)" : `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: over ? "0 0 8px #EF444466" : `0 0 8px ${color}44`,
          }}
        />
      </div>
    </div>
  );
}

export function KcalRing({ current, goal = GOALS.kcal }: { current: number; goal?: number }) {
  const pct = Math.min(current / goal, 1);
  const over = current > goal;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dash = pct * circumference;
  const color = over ? "#EF4444" : current / goal > 0.85 ? "#22C55E" : current / goal > 0.5 ? "#F59E0B" : "#0066FF";

  return (
    <div className="flex shrink-0 flex-col items-center">
      <svg width="100" height="100" viewBox="0 0 100 100" aria-label={`${current} calories of ${goal}`}>
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#1A1A1A" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeDasharray={`${dash} ${circumference}`}
          strokeLinecap="round"
          strokeWidth="8"
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="46" textAnchor="middle" fill={color} fontSize="14" fontWeight="900">
          {current}
        </text>
        <text x="50" y="60" textAnchor="middle" fill="#444" fontSize="9">
          / {goal}
        </text>
      </svg>
      <span className="text-[9px] uppercase tracking-[0.16em] text-[#555]">Kcal</span>
    </div>
  );
}
