export default function Loader({ label = "Loading", size = "md" }) {
  const dimensions = size === "sm" ? "h-4 w-4 border-2" : "h-8 w-8 border-[3px]";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-muted">
      <span
        className={`${dimensions} animate-spin rounded-full border-border border-t-primary`}
        aria-hidden="true"
      />
      <span className="font-mono text-xs uppercase tracking-wider">{label}…</span>
    </div>
  );
}
