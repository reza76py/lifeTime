
export default function Maintenance() {
  return (
    <div className="space-y-6 max-w-xl mx-auto p-6">
      <h2 className="text-xl font-semibold">Life Maintenance</h2>

      <p className="text-sm text-zinc-500">
        These activities protect your future quality of life.
        They use the free time remaining from Category 1.
      </p>

      {/* PRESET ACTIVITIES */}
      <div className="space-y-3">
        <MaintenanceItem label="Exercising" />
        <MaintenanceItem label="Learning / studying" />
        <MaintenanceItem label="Health care" />
        <MaintenanceItem label="Relationship care" />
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

function MaintenanceItem({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between rounded border border-zinc-800 px-4 py-3">
      <span>{label}</span>
      <button className="text-sm text-emerald-500">Add</button>
    </div>
  );
}
