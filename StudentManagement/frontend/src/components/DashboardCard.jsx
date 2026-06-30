export default function DashboardCard({ label, value, hint, icon: Icon, tone = "primary" }) {
  const toneStyles = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    accent: "bg-accent/10 text-accent-dark",
    danger: "bg-danger/10 text-danger",
  };

  return (
    <div className="rounded-card border border-border bg-surface p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="tab-index-label text-muted">{label.toUpperCase()}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-ink">{value}</p>
          {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
        </div>
        {Icon && (
          <span className={`rounded-lg p-2.5 ${toneStyles[tone]}`}>
            <Icon size={18} />
          </span>
        )}
      </div>
    </div>
  );
}
