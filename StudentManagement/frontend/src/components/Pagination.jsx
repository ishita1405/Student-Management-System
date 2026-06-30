import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, totalPages, onPrev, onNext, onGoTo }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between border-t border-border pt-4">
      <button
        type="button"
        onClick={onPrev}
        disabled={page <= 1}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-canvas disabled:opacity-40"
      >
        <ChevronLeft size={16} /> Previous
      </button>

      <div className="flex items-center gap-1 font-mono text-xs">
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onGoTo(p)}
            className={`h-7 w-7 rounded-md transition ${
              p === page ? "bg-primary text-white" : "text-muted hover:bg-canvas"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={page >= totalPages}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-canvas disabled:opacity-40"
      >
        Next <ChevronRight size={16} />
      </button>
    </div>
  );
}
