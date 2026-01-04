
// export default function Maintenance() {
//   return (
//     <div className="space-y-6 max-w-xl mx-auto p-6">
//       <h2 className="text-xl font-semibold">Life Maintenance</h2>

//       <p className="text-sm text-zinc-500">
//         These activities protect your future quality of life.
//         They use the free time remaining from Category 1.
//       </p>

//       {/* PRESET ACTIVITIES */}
//       <div className="space-y-3">
//         <MaintenanceItem label="Exercising" />
//         <MaintenanceItem label="Learning / studying" />
//         <MaintenanceItem label="Health care" />
//         <MaintenanceItem label="Relationship care" />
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

// function MaintenanceItem({ label }: { label: string }) {
//   return (
//     <div className="flex items-center justify-between rounded border border-zinc-800 px-4 py-3">
//       <span>{label}</span>
//       <button className="text-sm text-emerald-500">Add</button>
//     </div>
//   );
// }








import { useEffect, useState } from "react";
import LifeBar from "../components/LifeBar";
import { fetchLifeSummary, type LifeSummaryResponse } from "../api/lifeSummary";
import { addCategory2 } from "../api/category2";

type Props = {
  userId: number;
};

const PRESETS = ["Exercising", "Learning / studying", "Health care", "Relationship care"];

export default function Maintenance({ userId }: Props) {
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

      // create activity with hours/week
      await addCategory2(userId, label, value);

      // ✅ better: call a POST that includes hours_per_week (see note below)
      // await addCategory2(userId, label, value)

      await refresh();
      setHours((prev) => ({ ...prev, [label]: 0 }));
    } catch (e: unknown) {
      const errorMessage = e && typeof e === 'object' && 'response' in e && 
        e.response && typeof e.response === 'object' && 'data' in e.response
        ? JSON.stringify(e.response.data)
        : "Add failed";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const adjusted = summary?.adjusted;

  return (
    <div className="space-y-6 max-w-xl mx-auto p-6">
      <h2 className="text-xl font-semibold">Life Maintenance</h2>

      <p className="text-sm text-zinc-500">
        These activities protect your future quality of life. They use the free time remaining from Category 1.
      </p>

      {error && <p className="text-sm text-red-400">{error}</p>}

      {/* SECOND GRAPH */}
      {adjusted && (
        <div className="space-y-2">
          <h3 className="text-sm text-zinc-300">Adjusted life (free time consumed by maintenance)</h3>
          <LifeBar
            sleep={adjusted.sleep_years}
            work={adjusted.work_years}
            commute={adjusted.commute_years}
            routine={adjusted.routine_years}
            free={adjusted.free_years}
          />
          <p className="text-xs text-zinc-500">
            Maintenance used: {summary?.maintenance_years.toFixed(2)} years
          </p>
        </div>
      )}

      {/* PRESET ACTIVITIES with inputs */}
      <div className="space-y-3">
        {PRESETS.map((label) => (
          <MaintenanceItem
            key={label}
            label={label}
            value={hours[label] ?? 0}
            onValueChange={(v) => setHours((prev) => ({ ...prev, [label]: v }))}
            onAdd={() => handleAdd(label)}
            disabled={loading}
          />
        ))}
      </div>

      {/* CUSTOM ADD (placeholder) */}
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
    <div className="flex items-center gap-3 rounded border border-zinc-800 px-4 py-3">
      <div className="flex-1">
        <div className="text-sm">{label}</div>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            min={0}
            value={value}
            onChange={(e) => onValueChange(Number(e.target.value))}
            className="w-28 rounded border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
          />
          <span className="text-xs text-zinc-500">hours/week</span>
        </div>
      </div>

      <button
        onClick={onAdd}
        disabled={disabled}
        className="text-sm text-emerald-500 disabled:opacity-40"
      >
        Add
      </button>
    </div>
  );
}
