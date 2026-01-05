// import { useEffect, useState, useCallback } from "react";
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
//   const [error, setError] = useState("");

//   const [hours, setHours] = useState<Record<string, number>>(() =>
//     Object.fromEntries(PRESETS.map((p) => [p, 0]))
//   );

//   const [added, setAdded] = useState<Record<string, boolean>>({});
//   const [editing, setEditing] = useState<Record<string, boolean>>({});

//   const [customLabel, setCustomLabel] = useState("");
//   const [customHours, setCustomHours] = useState(0);

//   const refresh = useCallback(async () => {
//     const s = await fetchLifeSummary(userId);
//     setSummary(s);
//   }, [userId]);

//   useEffect(() => {
//     if (!userId) return;
//     refresh().catch(() => setError("Failed to load summary"));
//   }, [userId, refresh]);

//   /* ---------- PRESET ACTIONS ---------- */

//   const handleAdd = async (label: string) => {
//     const value = hours[label];
//     if (!value || value <= 0) {
//       setError("Enter hours/week > 0");
//       return;
//     }

//     try {
//       setLoading(true);
//       await addCategory2(userId, label, value);
//       await refresh();

//       setAdded((p) => ({ ...p, [label]: true }));
//       setEditing((p) => ({ ...p, [label]: false }));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const startEdit = (label: string) => {
//     setEditing((p) => ({ ...p, [label]: true }));
//   };

//   const saveEdit = async (label: string) => {
//     const value = hours[label];
//     if (!value || value <= 0) {
//       setError("Enter hours/week > 0");
//       return;
//     }

//     try {
//       setLoading(true);
//       await addCategory2(userId, label, value);
//       await refresh();

//       setEditing((p) => ({ ...p, [label]: false }));
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------- CUSTOM ACTIVITY ---------- */

//   const handleAddCustom = async () => {
//     if (!customLabel.trim() || customHours <= 0) {
//       setError("Enter label and hours");
//       return;
//     }

//     try {
//       setLoading(true);
//       await addCategory2(userId, customLabel.trim(), customHours);
//       await refresh();

//       setCustomLabel("");
//       setCustomHours(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const adjusted = summary?.adjusted;

//   return (
//     <div className="space-y-8 max-w-xl mx-auto">
//       <h2 className="text-xl font-semibold">Life Level2</h2>

//       {error && <p className="text-sm text-red-400">{error}</p>}

//       {adjusted && (
//         <div className="space-y-2 pt-4">
//           <Cat2Bar
//             sleep={adjusted.sleep_years}
//             work={adjusted.work_years}
//             commute={adjusted.commute_years}
//             routine={adjusted.routine_years}
//             free={adjusted.free_years}
//             maintenance={(summary?.category2 ?? []).map((a) => ({
//               label: a.label,
//               value: a.years,
//             }))}
//           />
//           <p className="text-xs text-zinc-500">
//             Maintenance used: {summary?.maintenance_years.toFixed(2)}y
//           </p>
//         </div>
//       )}

//       {/* PRESETS */}
//       <div className="space-y-4">
//         {PRESETS.map((label) => {
//           const frozen = added[label] && !editing[label];

//           return (
//             <MaintenanceItem
//               key={label}
//               label={label}
//               value={hours[label]}
//               frozen={frozen}
//               editing={editing[label] ?? false}
//               loading={loading}
//               onChange={(v) => setHours((p) => ({ ...p, [label]: v }))}
//               onAdd={() => handleAdd(label)}
//               onEdit={() => startEdit(label)}
//               onSave={() => saveEdit(label)}
//             />
//           );
//         })}
//       </div>

//       {/* CUSTOM */}
//       <div className="pt-6 border-t border-zinc-800 space-y-3">
//         <label className="text-sm text-zinc-400">Custom activity</label>

//         <input
//           value={customLabel}
//           onChange={(e) => setCustomLabel(e.target.value)}
//           placeholder="e.g. Meditation"
//           className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
//         />

//         <div className="flex gap-3">
//           <input
//             type="number"
//             value={customHours}
//             onChange={(e) => setCustomHours(Number(e.target.value))}
//             className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
//           />
//           <button
//             onClick={handleAddCustom}
//             disabled={loading}
//             className="rounded bg-emerald-600 px-4 py-2 text-black"
//           >
//             Add
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// /* ---------- ITEM ---------- */

// function MaintenanceItem({
//   label,
//   value,
//   frozen,
//   editing,
//   loading,
//   onChange,
//   onAdd,
//   onEdit,
//   onSave,
// }: {
//   label: string;
//   value: number;
//   frozen: boolean;
//   editing: boolean;
//   loading: boolean;
//   onChange: (v: number) => void;
//   onAdd: () => void;
//   onEdit: () => void;
//   onSave: () => void;
// }) {
//   return (
//     <div className="space-y-1">
//       <label className="text-sm text-zinc-400">{label} (hours/week)</label>

//       <div className="flex gap-3">
//         <input
//           type="number"
//           value={value}
//           disabled={frozen}
//           onChange={(e) => onChange(Number(e.target.value))}
//           className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-60"
//         />

//         {!frozen ? (
//           <button
//             onClick={onAdd}
//             disabled={loading}
//             className="rounded bg-emerald-600 px-4 py-2 text-black"
//           >
//             Add
//           </button>
//         ) : editing ? (
//           <button
//             onClick={onSave}
//             disabled={loading}
//             className="rounded bg-emerald-600 px-4 py-2 text-black"
//           >
//             Save
//           </button>
//         ) : (
//           <button
//             onClick={onEdit}
//             className="rounded border border-zinc-600 px-4 py-2 text-zinc-300"
//           >
//             Edit
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }














import { useEffect, useState, useCallback, useMemo } from "react";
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
  const [error, setError] = useState("");

  const [hours, setHours] = useState<Record<string, number>>(() =>
    Object.fromEntries(PRESETS.map((p) => [p, 0]))
  );

  const [added, setAdded] = useState<Record<string, boolean>>({});
  const [editing, setEditing] = useState<Record<string, boolean>>({});

  const [customLabel, setCustomLabel] = useState("");
  const [customHours, setCustomHours] = useState(0);

  const refresh = useCallback(async () => {
    const s = await fetchLifeSummary(userId);
    setSummary(s);
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    refresh().catch(() => setError("Failed to load summary"));
  }, [userId, refresh]);

  /* ---------- ADD / EDIT ---------- */

  const handleAdd = async (label: string) => {
    const value = hours[label];
    if (!value || value <= 0) {
      setError("Enter hours/week > 0");
      return;
    }

    try {
      setLoading(true);
      await addCategory2(userId, label, value);
      await refresh();

      setAdded((p) => ({ ...p, [label]: true }));
      setEditing((p) => ({ ...p, [label]: false }));
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (label: string) => {
    setEditing((p) => ({ ...p, [label]: true }));
  };

  const saveEdit = async (label: string) => {
    const value = hours[label];
    if (!value || value <= 0) {
      setError("Enter hours/week > 0");
      return;
    }

    try {
      setLoading(true);
      await addCategory2(userId, label, value);
      await refresh();

      setEditing((p) => ({ ...p, [label]: false }));
    } finally {
      setLoading(false);
    }
  };

  /* ---------- CUSTOM ---------- */

  const handleAddCustom = async () => {
    if (!customLabel.trim() || customHours <= 0) {
      setError("Enter label and hours");
      return;
    }

    try {
      setLoading(true);
      await addCategory2(userId, customLabel.trim(), customHours);
      await refresh();

      setCustomLabel("");
      setCustomHours(0);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- 🔥 LIVE PREVIEW MAINTENANCE ---------- */

  const previewMaintenance = useMemo(() => {
    if (!summary) return [];

    return (summary.category2 ?? []).map((a) => {
      if (editing[a.label]) {
        const editedHours = hours[a.label] ?? 0;

        const editedYears =
          (editedHours * 52 * summary.level1.remaining_years) /
          (24 * 365);

        return {
          label: a.label,
          value: editedYears,
        };
      }

      return {
        label: a.label,
        value: a.years,
      };
    });
  }, [summary, hours, editing]);

  const adjusted = summary?.adjusted;

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold">Life Level2</h2>

      {error && <p className="text-sm text-red-400">{error}</p>}

      {adjusted && (
        <div className="space-y-2 pt-4">
          <Cat2Bar
            sleep={adjusted.sleep_years}
            work={adjusted.work_years}
            commute={adjusted.commute_years}
            routine={adjusted.routine_years}
            free={adjusted.free_years}
            maintenance={previewMaintenance}
          />
          <p className="text-xs text-zinc-500">
            Maintenance used: {summary?.maintenance_years.toFixed(2)}y
          </p>
        </div>
      )}

      {/* PRESETS */}
      <div className="space-y-4">
        {PRESETS.map((label) => {
          const frozen = added[label] && !editing[label];

          return (
            <MaintenanceItem
              key={label}
              label={label}
              value={hours[label]}
              frozen={frozen}
              editing={editing[label] ?? false}
              loading={loading}
              onChange={(v) => setHours((p) => ({ ...p, [label]: v }))}
              onAdd={() => handleAdd(label)}
              onEdit={() => startEdit(label)}
              onSave={() => saveEdit(label)}
            />
          );
        })}
      </div>

      {/* CUSTOM */}
      <div className="pt-6 border-t border-zinc-800 space-y-3">
        <label className="text-sm text-zinc-400">Custom activity</label>

        <input
          value={customLabel}
          onChange={(e) => setCustomLabel(e.target.value)}
          placeholder="e.g. Meditation"
          className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
        />

        <div className="flex gap-3">
          <input
            type="number"
            value={customHours}
            onChange={(e) => setCustomHours(Number(e.target.value))}
            className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
          />
          <button
            onClick={handleAddCustom}
            disabled={loading}
            className="rounded bg-emerald-600 px-4 py-2 text-black"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- ITEM ---------- */

function MaintenanceItem({
  label,
  value,
  frozen,
  editing,
  loading,
  onChange,
  onAdd,
  onEdit,
  onSave,
}: {
  label: string;
  value: number;
  frozen: boolean;
  editing: boolean;
  loading: boolean;
  onChange: (v: number) => void;
  onAdd: () => void;
  onEdit: () => void;
  onSave: () => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-zinc-400">{label} (hours/week)</label>

      <div className="flex gap-3">
        <input
          type="number"
          value={value}
          disabled={frozen}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-60"
        />

        {!frozen ? (
          <button
            onClick={onAdd}
            disabled={loading}
            className="rounded bg-emerald-600 px-4 py-2 text-black"
          >
            Add
          </button>
        ) : editing ? (
          <button
            onClick={onSave}
            disabled={loading}
            className="rounded bg-emerald-600 px-4 py-2 text-black"
          >
            Save
          </button>
        ) : (
          <button
            onClick={onEdit}
            className="rounded border border-zinc-600 px-4 py-2 text-zinc-300"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}
