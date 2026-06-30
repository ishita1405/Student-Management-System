import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Loader from "../components/Loader.jsx";
import { getStudent, updateStudent } from "../services/studentApi";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    getStudent(id)
      .then((res) => mounted && setForm(res.data))
      .catch((err) => mounted && setError(err.message));
    return () => {
      mounted = false;
    };
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = { ...form, year: Number(form.year), gpa: Number(form.gpa) || 0 };
      await updateStudent(id, payload);
      navigate(`/students/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (error && !form) {
    return <p className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>;
  }

  if (!form) {
    return <Loader label="Loading this record" />;
  }

  return (
    <div className="space-y-6">
      <Link to={`/students/${id}`} className="flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft size={15} /> Back to record
      </Link>

      <div>
        <p className="tab-index-label text-muted">{form.id}</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
          Edit {form.firstName} {form.lastName}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8"
      >
        {error && (
          <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="First name" name="firstName" value={form.firstName} onChange={handleChange} required />
          <Field label="Last name" name="lastName" value={form.lastName} onChange={handleChange} required />
          <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
          <Field label="Phone" name="phone" value={form.phone || ""} onChange={handleChange} />
          <Field label="Course" name="course" value={form.course} onChange={handleChange} required />

          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">Department</span>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
            >
              <option>Engineering</option>
              <option>Science</option>
              <option>Management</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">Year</span>
            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
            >
              {[1, 2, 3, 4].map((y) => (
                <option key={y} value={y}>Year {y}</option>
              ))}
            </select>
          </label>

          <Field label="GPA" name="gpa" type="number" step="0.1" min="0" max="10" value={form.gpa} onChange={handleChange} />

          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">Status</span>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
            >
              <option>Active</option>
              <option>On Leave</option>
              <option>Graduated</option>
            </select>
          </label>

          <Field label="Enrollment date" name="enrollmentDate" type="date" value={form.enrollmentDate} onChange={handleChange} />
          <Field label="Address" name="address" value={form.address || ""} onChange={handleChange} className="sm:col-span-2" />
        </div>

        <div className="flex justify-end gap-3 border-t border-border pt-6">
          <Link
            to={`/students/${id}`}
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-canvas"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-light disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, className = "", ...props }) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1.5 block font-medium text-ink">{label}</span>
      <input
        {...props}
        className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
      />
    </label>
  );
}
