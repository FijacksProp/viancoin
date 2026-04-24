interface Slice {
  label: string;
  value: number;
  color: string;
}

interface Props {
  data: Slice[];
  size?: number;
}

export const DonutChart = ({ data, size = 260 }: Props) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  const radius = size / 2 - 18;
  const circ = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth={20} opacity={0.4} />
        {data.map((d, i) => {
          const len = (d.value / total) * circ;
          const dash = `${len} ${circ - len}`;
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={20}
              strokeDasharray={dash}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Business mix</span>
        <span className="mt-1 font-display text-2xl font-bold text-gradient-gold">Diversified</span>
        <span className="mt-1 text-xs text-muted-foreground">VIAN GROUP</span>
      </div>
    </div>
  );
};
