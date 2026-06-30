import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

const statusStyles = {
  Active: "bg-success/10 text-success",
  "On Leave": "bg-accent/10 text-accent-dark",
  Graduated: "bg-primary/10 text-primary",
};

export default function StudentCard({ student }) {
  const initials = `${student.firstName[0]}${student.lastName[0]}`.toUpperCase();

  return (
    <Link
      to={`/students/${student.id}`}
      className="card-fold block rounded-card border border-border bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
    >
      <div className="flex items-start gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
          style={{ backgroundColor: student.avatarColor }}
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold text-ink">
            {student.firstName} {student.lastName}
          </p>
          <p className="truncate text-xs text-muted">{student.course}</p>
        </div>
        <span
          className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
            statusStyles[student.status] || "bg-canvas text-muted"
          }`}
        >
          {student.status}
        </span>
      </div>

      <dl className="mt-4 space-y-1.5 text-xs text-muted">
        <div className="flex items-center gap-2">
          <Mail size={13} />
          <dd className="truncate">{student.email}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={13} />
          <dd>{student.phone || "—"}</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
        <span className="tab-index-label text-muted">{student.id}</span>
        <span className="font-mono font-medium text-ink">GPA {student.gpa?.toFixed(1)}</span>
      </div>
    </Link>
  );
}
