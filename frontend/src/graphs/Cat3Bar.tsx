type Segment = {
  label: string;
  value: number;
};

type Props = {
  sleep: number;
  work: number;
  commute: number;
  routine: number;
  free: number;
  leakage: Segment[];
};

export default function Cat3Bar({
  sleep,
  work,
  commute,
  routine,
  free,
  leakage,
}: Props) {
  const base = [
    { label: "Sleep", value: sleep },
    { label: "Work", value: work },
    { label: "Commute", value: commute },
    { label: "Routine", value: routine },
  ];

  const all = [...base, ...leakage, { label: "Remaining", value: free }];

  const total = all.reduce((s, a) => s + a.value, 0);

  return (
    <div className="w-full">
      <div className="flex h-6 overflow-hidden rounded bg-zinc-800">
        {all.map((a) => (
          <div
            key={a.label}
            title={`${a.label}: ${a.value.toFixed(2)} years`}
            style={{ width: `${(a.value / total) * 100}%` }}
            className={
              leakage.find((l) => l.label === a.label)
                ? "bg-red-700"
                : a.label === "Remaining"
                ? "bg-zinc-600"
                : "bg-zinc-400"
            }
          />
        ))}
      </div>
    </div>
  );
}
