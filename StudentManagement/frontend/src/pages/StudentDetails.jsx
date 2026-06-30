import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin, Pencil, Trash2 } from "lucide-react";
import Loader from "../components/Loader.jsx";
import ConfirmDelete from "../components/ConfirmDelete.jsx";
import { getStudent, deleteStudent } from "../services/studentApi";

const statusStyles = {
  Active: "bg-success/10 text-success",
  "On Leave": "bg-accent/10 text-accent-dark",
  Graduated: "bg-primary/10 text-primary",
};

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    getStudent(id)
      .then((res) => mounted && setStudent(res.data))
      .catch((err) => mounted && setError(err.message));
    return () => {
      mounted = false;
    };
  }, [id]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteStudent(id);
      navigate("/students");
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  }

  if (error) {
    return <p className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>;
  }

  if (!student) {
    return <Loader label="Opening this record" />;
  }

  const initials = `${student.firstName[0]}${student.lastName[0]}`.toUpperCase();

  return (
    <div className="space-y-6">
      <Link to="/students" className="flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft size={15} /> Back to students
      </Link>

      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
        <div className="id-stripe flex flex-col gap-4 bg-primary p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              className="flex h-16 w-16 items-center justify-center rounded-full font-display text-xl font-semibold text-white ring-4 ring-white/20"
              style={{ backgroundColor: student.avatarColor }}
            >
              {initials}
            </span>
            <div>
              <p className="font-mono text-xs text-white/70">{student.id}</p>
              <h1 className="font-display text-2xl font-semibold">
                {student.firstName} {student.lastName}
              </h1>
              <p className="text-sm text-white/80">{student.course}</p>
            </div>
          </div>
          <span
            className={`self-start rounded-full px-3 py-1 text-xs font-medium sm:self-center ${statusStyles[student.status] || "bg-white/10 text-white"}`}
          >
            {student.status}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
          <div>
            <p className="tab-index-label mb-3 text-muted">CONTACT</p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5 text-ink/80">
                <Mail size={15} className="text-muted" /> {student.email}
              </li>
              <li className="flex items-center gap-2.5 text-ink/80">
                <Phone size={15} className="text-muted" /> {student.phone || "—"}
              </li>
              <li className="flex items-center gap-2.5 text-ink/80">
                <MapPin size={15} className="text-muted" /> {student.address || "—"}
              </li>
            </ul>
          </div>

          <div>
            <p className="tab-index-label mb-3 text-muted">ACADEMIC RECORD</p>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Department</dt>
                <dd className="font-medium text-ink">{student.department}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Year</dt>
                <dd className="font-medium text-ink">Year {student.year}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">GPA</dt>
                <dd className="font-mono font-medium text-ink">{student.gpa?.toFixed(1)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Enrolled</dt>
                <dd className="font-medium text-ink">{student.enrollmentDate}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-border p-6">
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-danger/30 px-4 py-2 text-sm font-medium text-danger transition hover:bg-danger/10"
          >
            <Trash2 size={15} /> Remove
          </button>
          <Link
            to={`/students/${student.id}/edit`}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-light"
          >
            <Pencil size={15} /> Edit record
          </Link>
        </div>
      </div>

      <ConfirmDelete
        open={confirmOpen}
        studentName={`${student.firstName} ${student.lastName}`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
