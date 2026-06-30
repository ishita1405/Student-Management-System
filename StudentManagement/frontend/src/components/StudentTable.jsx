import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

const statusStyles = {
  Active: "bg-success/10 text-success",
  "On Leave": "bg-accent/10 text-accent-dark",
  Graduated: "bg-primary/10 text-primary",
};

export default function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-border bg-surface py-16 text-center">
        <p className="font-display text-lg font-medium text-ink">No records match this view</p>
        <p className="mt-1 text-sm text-muted">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-card border border-border bg-surface shadow-card">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-canvas/60 text-xs text-muted">
            <th className="tab-index-label px-4 py-3 font-medium">ID</th>
            <th className="px-4 py-3 font-medium">Student</th>
            <th className="px-4 py-3 font-medium">Course</th>
            <th className="px-4 py-3 font-medium">Year</th>
            <th className="px-4 py-3 font-medium">GPA</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-b border-border last:border-0 hover:bg-canvas/40">
              <td className="px-4 py-3 font-mono text-xs text-muted">{s.id}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: s.avatarColor }}
                  >
                    {s.firstName[0]}
                    {s.lastName[0]}
                  </span>
                  <div>
                    <p className="font-medium text-ink">
                      {s.firstName} {s.lastName}
                    </p>
                    <p className="text-xs text-muted">{s.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-ink/80">{s.course}</td>
              <td className="px-4 py-3 text-ink/80">Year {s.year}</td>
              <td className="px-4 py-3 font-mono text-ink/80">{s.gpa?.toFixed(1)}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    statusStyles[s.status] || "bg-canvas text-muted"
                  }`}
                >
                  {s.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <Link
                    to={`/students/${s.id}`}
                    className="rounded-md p-1.5 text-muted transition hover:bg-canvas hover:text-primary"
                    aria-label={`View ${s.firstName} ${s.lastName}`}
                  >
                    <Eye size={15} />
                  </Link>
                  <Link
                    to={`/students/${s.id}/edit`}
                    className="rounded-md p-1.5 text-muted transition hover:bg-canvas hover:text-primary"
                    aria-label={`Edit ${s.firstName} ${s.lastName}`}
                  >
                    <Pencil size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDelete(s)}
                    className="rounded-md p-1.5 text-muted transition hover:bg-danger/10 hover:text-danger"
                    aria-label={`Remove ${s.firstName} ${s.lastName}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
