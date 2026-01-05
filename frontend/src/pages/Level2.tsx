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
  const [customLabel, setCustomLabel] = useState("");
  const [customHours, setCustomHours] = useState<number>(0);
  const [added, setAdded] = useState<Record<string, boolean>>({});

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
      setAdded((prev) => ({ ...prev, [label]: true }));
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

  const handleAddCustom = async () => {
    if (!customLabel.trim()) {
      setError("Enter an activity name.");
      return;
    }

    if (!customHours || customHours <= 0) {
      setError("Enter hours/week > 0.");
      return;
    }

    try {
      setError("");
      setLoading(true);

      await addCategory2(userId, customLabel.trim(), customHours);

      await refresh();

      // reset inputs
      setCustomLabel("");
      setCustomHours(0);
    } catch {
      setError("Failed to add custom activity.");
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
            maintenance={(summary?.category2 ?? []).map((a) => ({
              label: a.label,
              value: a.years,
            }))}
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
            onValueChange={(v) => setHours((prev) => ({ ...prev, [label]: v }))}
            onAdd={() => handleAdd(label)}
            disabled={loading}
          />
        ))}
      </div>

      {/* CUSTOM ADD (unchanged placeholder) */}
      <div className="pt-6 border-t border-zinc-800 space-y-3">
        <label className="text-sm text-zinc-400">
          Custom activity (hours/week)
        </label>

        <input
          type="text"
          value={customLabel}
          onChange={(e) => setCustomLabel(e.target.value)}
          placeholder="e.g. Meditation, Side project, Reading"
          className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
        />

        <div className="flex items-center gap-3">
          <input
            type="number"
            min={0}
            value={customHours}
            onChange={(e) => setCustomHours(Number(e.target.value))}
            className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
          />

          <button
            onClick={handleAddCustom}
            disabled={loading}
            className="shrink-0 rounded bg-emerald-600 px-4 py-2 text-sm font-medium text-black hover:bg-emerald-500 disabled:opacity-40 transition"
          >
            Add
          </button>
        </div>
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
      <label className="text-sm text-zinc-400">{label} (hours/week)</label>

      <div className="flex items-center gap-3">
        <input
          type="number"
          min={0}
          value={value}
          disabled={disabled}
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
