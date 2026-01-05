// import { useEffect, useState } from "react";
// import Cat2Bar from "../graphs/Cat2Bar";
// import { fetchLifeSummary, type LifeSummaryResponse } from "../api/lifeSummary";
// import { addCategory2 } from "../api/category2";

// type Props = {
//   userId: number;
// };

// const PRESETS = [
//   "Exercising",
//   "Learning / studying",
//   "Health care",
//   "Relationship care",
// ];

// export default function Level2({ userId }: Props) {
//   const [summary, setSummary] = useState<LifeSummaryResponse | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [hours, setHours] = useState<Record<string, number>>(() =>
//     Object.fromEntries(PRESETS.map((p) => [p, 0]))
//   );
//   const [error, setError] = useState("");

//   const refresh = async () => {
//     const s = await fetchLifeSummary(userId);
//     setSummary(s);
//   };

//   useEffect(() => {
//     if (!userId) return;
//     refresh().catch((e) => {
//       setError(e instanceof Error ? e.message : "Failed to load summary");
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [userId]);

//   const handleAdd = async (label: string) => {
//     const value = Number(hours[label] ?? 0);
//     if (!value || value <= 0) {
//       setError("Enter hours/week > 0 before adding.");
//       return;
//     }

//     try {
//       setError("");
//       setLoading(true);

//       // create activity with hours/week
//       await addCategory2(userId, label, value);

//       // ✅ better: call a POST that includes hours_per_week (see note below)
//       // await addCategory2(userId, label, value)

//       await refresh();
//       setHours((prev) => ({ ...prev, [label]: 0 }));
//     } catch (e: unknown) {
//       const errorMessage =
//         e &&
//         typeof e === "object" &&
//         "response" in e &&
//         e.response &&
//         typeof e.response === "object" &&
//         "data" in e.response
//           ? JSON.stringify(e.response.data)
//           : "Add failed";
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const adjusted = summary?.adjusted;

//   return (
//     <div className="space-y-8 max-w-xl mx-auto">
//       <h2 className="text-xl font-semibold">Life Level2</h2>

//       {error && <p className="text-sm text-red-400">{error}</p>}

//       {/* SECOND GRAPH */}
//       {adjusted && (
//         <div className="space-y-2 pt-4">
//           <Cat2Bar
//             sleep={adjusted.sleep_years}
//             work={adjusted.work_years}
//             commute={adjusted.commute_years}
//             routine={adjusted.routine_years}
//             free={adjusted.free_years}
//           />
//           <p className="text-xs text-zinc-500">
//             Free time after maintenance: {summary?.maintenance_years.toFixed(2)}{" "}
//             years used
//           </p>
//         </div>
//       )}

//       {/* PRESET ACTIVITIES with inputs */}
//       <div className="space-y-3">
//         {PRESETS.map((label) => (
//           <MaintenanceItem
//             key={label}
//             label={label}
//             value={hours[label] ?? 0}
//             onValueChange={(v) => setHours((prev) => ({ ...prev, [label]: v }))}
//             onAdd={() => handleAdd(label)}
//             disabled={loading}
//           />
//         ))}
//       </div>

//       {/* CUSTOM ADD (placeholder) */}
//       <div className="pt-6 border-t border-zinc-800">
//         <input
//           type="text"
//           placeholder="Describe an activity to add…"
//           className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
//         />
//         <button
//           disabled
//           className="mt-2 w-full rounded bg-zinc-700 px-4 py-2 text-sm text-zinc-400 cursor-not-allowed"
//         >
//           Add (AI coming soon)
//         </button>
//       </div>
//     </div>
//   );
// }

// function MaintenanceItem({
//   label,
//   value,
//   onValueChange,
//   onAdd,
//   disabled,
// }: {
//   label: string;
//   value: number;
//   onValueChange: (v: number) => void;
//   onAdd: () => void;
//   disabled?: boolean;
// }) {
//   return (
//     <div className="flex items-center gap-3 rounded border border-zinc-800 px-4 py-3">
//       <div className="flex-1">
//         <div className="text-sm">{label}</div>
//         <div className="mt-2 flex items-center gap-2">
//           <input
//             type="number"
//             min={0}
//             value={value}
//             onChange={(e) => onValueChange(Number(e.target.value))}
//             className="w-28 rounded border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
//           />
//           <span className="text-xs text-zinc-500">hours/week</span>
//         </div>
//       </div>

//       <button
//         onClick={onAdd}
//         disabled={disabled}
//         className="text-sm text-emerald-500 disabled:opacity-40"
//       >
//         Add
//       </button>
//     </div>
//   );
// }









import { useEffect, useState } from "react";
import Cat2Bar from "../graphs/Cat2Bar";
import { fetchLifeSummary, type LifeSummaryResponse } from "../api/lifeSummary";
import { addCategory2 } from "../api/category2";

type Props = {
  userId: number;
};

const PRESETS = [
  "Exercising",
  "Learning / studying",
  "Health care",
  "Relationship care",
];

export default function Level2({ userId }: Props) {
  const [summary, setSummary] = useState<LifeSummaryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [hours, setHours] = useState<Record<string, number>>(() =>
    Object.fromEntries(PRESETS.map((p) => [p, 0]))
  );
  const [error, setError] = useState("");

  const refresh = async () => {
    const s = await fetchLifeSummary(userId);
    setSummary(s);
  };

  useEffect(() => {
    if (!userId) return;
    refresh().catch((e) => {
      setError(e instanceof Error ? e.message : "Failed to load summary");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const handleAdd = async (label: string) => {
    const value = Number(hours[label] ?? 0);
    if (!value || value <= 0) {
      setError("Enter hours/week > 0 before adding.");
      return;
    }

    try {
      setError("");
      setLoading(true);

      await addCategory2(userId, label, value);

      await refresh();
      setHours((prev) => ({ ...prev, [label]: 0 }));
    } catch (e: unknown) {
      const errorMessage =
        e &&
        typeof e === "object" &&
        "response" in e &&
        e.response &&
        typeof e.response === "object" &&
        "data" in e.response
          ? JSON.stringify(e.response.data)
          : "Add failed";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const adjusted = summary?.adjusted;

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold">Life Level2</h2>

      {error && <p className="text-sm text-red-400">{error}</p>}

      {/* ✅ CATEGORY 2 GRAPH (same placement as Level1) */}
      {adjusted && (
        <div className="space-y-2 pt-4">
          <Cat2Bar
            sleep={adjusted.sleep_years}
            work={adjusted.work_years}
            commute={adjusted.commute_years}
            routine={adjusted.routine_years}
            free={adjusted.free_years}
          />
          <p className="text-xs text-zinc-500">
            Category 2 life allocation (maintenance used:{" "}
            {summary?.maintenance_years.toFixed(2)}y)
          </p>
        </div>
      )}

      {/* ✅ PRESET INPUTS — SAME STYLE AS LEVEL1 */}
      <div className="space-y-4">
        {PRESETS.map((label) => (
          <MaintenanceItem
            key={label}
            label={label}
            value={hours[label] ?? 0}
            onValueChange={(v) =>
              setHours((prev) => ({ ...prev, [label]: v }))
            }
            onAdd={() => handleAdd(label)}
            disabled={loading}
          />
        ))}
      </div>

      {/* CUSTOM ADD (unchanged placeholder) */}
      <div className="pt-6 border-t border-zinc-800">
        <input
          type="text"
          placeholder="Describe an activity to add…"
          className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
        />
        <button
          disabled
          className="mt-2 w-full rounded bg-zinc-700 px-4 py-2 text-sm text-zinc-400 cursor-not-allowed"
        >
          Add (AI coming soon)
        </button>
      </div>
    </div>
  );
}

/* ✅ SAME INPUT LANGUAGE AS LEVEL1 */
function MaintenanceItem({
  label,
  value,
  onValueChange,
  onAdd,
  disabled,
}: {
  label: string;
  value: number;
  onValueChange: (v: number) => void;
  onAdd: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-zinc-400">
        {label} (hours/week)
      </label>

      <div className="flex items-center gap-3">
        <input
          type="number"
          min={0}
          value={value}
          onChange={(e) => onValueChange(Number(e.target.value))}
          className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
        />

        <button
          onClick={onAdd}
          disabled={disabled}
          className="shrink-0 rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-500 disabled:opacity-40 transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}
