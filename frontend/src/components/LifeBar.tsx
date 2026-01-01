// type Segment = {
//   key: string;
//   label: string;
//   value: number;
//   color: string;
// };

// type Props = {
//   sleep: number;
//   work: number;
//   commute: number;
//   routine: number;
//   free: number;
// };

// export default function LifeBar({
//   sleep,
//   work,
//   commute,
//   routine,
//   free,
// }: Props) {
//   const segments: Segment[] = [
//     {
//       key: "sleep",
//       label: "Sleep",
//       value: sleep,
//       color: "bg-zinc-500/60",
//     },
//     {
//       key: "work",
//       label: "Work",
//       value: work,
//       color: "bg-zinc-700",
//     },
//     {
//       key: "commute",
//       label: "Commute",
//       value: commute,
//       color: "bg-amber-700/60",
//     },
//     {
//       key: "routine",
//       label: "Routine",
//       value: routine,
//       color: "bg-zinc-600/50",
//     },
//     {
//       key: "free",
//       label: "Free time",
//       value: free,
//       color: "bg-emerald-500",
//     },
//   ];

//   const total = segments.reduce((sum, s) => sum + s.value, 0);

//   const pct = (v: number) => {
//     if (total <= 0) return "0%";
//     return `${(v / total) * 100}%`;
//   };

//   return (
//     <div className="w-full">
//       {/* Bar */}
//       <div className="w-full h-7 flex rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60">
//         {segments.map((s) => (
//           <div
//             key={s.key}
//             style={{ width: pct(s.value) }}
//             className={`
//               ${s.color}
//               transition-all duration-700 ease-in-out
//             `}
//             title={`${s.label}: ${s.value.toFixed(2)} years`}
//           />
//         ))}
//       </div>

//       {/* Legend (minimal, optional but useful) */}
//       <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
//         {segments.map((s) => (
//           <div key={s.key} className="flex items-center gap-1">
//             <span className={`inline-block w-2 h-2 rounded ${s.color}`} />
//             <span>
//               {s.label}: {s.value.toFixed(1)}y
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }






type Segment = {
  key: string;
  label: string;
  value: number;
  barClass: string;
  textClass: string;
  dotClass: string;
};

type Props = {
  sleep: number;
  work: number;
  commute: number;
  routine: number;
  free: number;
};

export default function LifeBar({ sleep, work, commute, routine, free }: Props) {
  const segments: Segment[] = [
    {
      key: "sleep",
      label: "Sleep",
      value: sleep,
      barClass: "bg-zinc-500/60",
      textClass: "text-zinc-100",
      dotClass: "bg-zinc-400",
    },
    {
      key: "work",
      label: "Work",
      value: work,
      barClass: "bg-zinc-700",
      textClass: "text-zinc-100",
      dotClass: "bg-zinc-600",
    },
    {
      key: "commute",
      label: "Commute",
      value: commute,
      barClass: "bg-amber-700/60",
      textClass: "text-zinc-100",
      dotClass: "bg-amber-600",
    },
    {
      key: "routine",
      label: "Routine",
      value: routine,
      barClass: "bg-zinc-600/50",
      textClass: "text-zinc-100",
      dotClass: "bg-zinc-500",
    },
    {
      key: "free",
      label: "Free",
      value: free,
      barClass: "bg-emerald-500",
      textClass: "text-zinc-900",
      dotClass: "bg-emerald-400",
    },
  ];

  const total = segments.reduce((sum, s) => sum + s.value, 0);

  const pct = (v: number) => {
    if (total <= 0) return 0;
    return (v / total) * 100;
  };

  let cumulative = 0;

  return (
    <div className="w-full space-y-3">
      {/* BAR */}
      <div className="relative w-full h-9 flex rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60">
        {segments.map((s) => {
          const widthPct = pct(s.value);
          const showInside = widthPct >= 10;

          return (
            <div
              key={s.key}
              style={{ width: `${widthPct}%` }}
              className={`
                relative flex items-center justify-center
                ${s.barClass}
                transition-all duration-700 ease-in-out
              `}
            >
              {showInside && (
                <span
                  className={`
                    ${s.textClass}
                    text-xs font-medium
                    whitespace-nowrap
                    select-none
                  `}
                >
                  {s.label}: {s.value.toFixed(1)}y
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* OUTSIDE LABELS (VERTICAL) */}
      <div className="relative w-full h-20">
        {segments.map((s) => {
          const widthPct = pct(s.value);
          const showOutside = widthPct < 10 && widthPct > 0;

          const centerPct = cumulative + widthPct / 2;
          cumulative += widthPct;

          if (!showOutside) return null;

          return (
            <div
              key={s.key}
              style={{
                left: `${centerPct}%`,
                transform: " rotate(90deg)",
                transformOrigin: "top left",
              }}
              className="absolute top-16 flex items-center gap-1"
            >
              <span
                className={`inline-block w-2 h-2 rounded-full ${s.dotClass}`}
              />
              <span
                className={`
                  ${s.textClass}
                  text-xs font-medium
                  whitespace-nowrap
                `}
              >
                {s.label}: {s.value.toFixed(1)}y
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
