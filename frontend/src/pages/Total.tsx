import { useEffect, useState } from "react";
import { fetchLifeSummary, type LifeSummaryResponse } from "../api/lifeSummary";

type Props = {
  userId: number;
};

export default function Total({ userId }: Props) {
  const [summary, setSummary] = useState<LifeSummaryResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;
    fetchLifeSummary(userId)
      .then(setSummary)
      .catch(() => setError("Failed to load total summary"));
  }, [userId]);

  if (error) return <p className="text-red-400">{error}</p>;
  if (!summary) return null;

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold">Life — Total Overview</h2>

      {/* LEVEL 1 */}
      <Section title="Level 1 — Survival">
        <Item label="Sleep" value={summary.level1.sleep_years} />
        <Item label="Work" value={summary.level1.work_years} />
        <Item label="Commute" value={summary.level1.commute_years} />
        <Item label="Routine" value={summary.level1.routine_years} />
        <Item label="Free (initial)" value={summary.level1.free_years} />
      </Section>

      {/* LEVEL 2 */}
      <Section title="Level 2 — Maintenance">
        {summary.category2.map((a) => (
          <Item key={a.label} label={a.label} value={a.years} />
        ))}
        <Item label="Total maintenance" value={summary.maintenance_years} />
      </Section>

      {/* LEVEL 3 */}
      <Section title="Level 3 — Leakage">
        {summary.category3.map((a) => (
          <Item key={a.label} label={a.label} value={a.years} />
        ))}
        <Item label="Total leakage" value={summary.leakage_years} />
      </Section>

      {/* FINAL */}
      <Section title="Final">
        <Item label="Remaining free life" value={summary.adjusted.free_years} />
      </Section>
    </div>
  );
}

/* ---------- Helpers ---------- */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm text-zinc-400">{title}</h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-sm text-zinc-200">
      <span>{label}</span>
      <span>{value.toFixed(2)}y</span>
    </div>
  );
}
