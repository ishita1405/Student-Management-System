import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, FileText, ClipboardCheck, GraduationCap, ArrowRight } from "lucide-react";

const steps = [
  { icon: FileText, title: "Submit your application", text: "Fill in your details and choose a program below." },
  { icon: ClipboardCheck, title: "Document verification", text: "Our admissions office reviews your transcripts within 5 working days." },
  { icon: GraduationCap, title: "Offer & enrollment", text: "Accept your offer and complete enrollment through the student portal." },
];

const programs = [
  "B.Tech Computer Science", "B.Tech Electronics", "B.Tech Mechanical",
  "B.Sc Physics", "B.Sc Chemistry", "M.Sc Mathematics", "BBA", "MBA",
];

export default function Admissions() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", program: programs[0], message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // No backend endpoint for admissions leads yet — this simply
    // confirms receipt in the UI. Wire to an API route when ready.
    setSubmitted(true);
  }

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="tab-index-label text-muted">ADMISSIONS</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Applications for the new session are open
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Applications close 10 July 2026. Already have an offer letter? Head straight to
            the{" "}
            <Link to="/register" className="font-medium text-primary hover:underline">
              student portal
            </Link>{" "}
            to enroll.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <Icon size={18} className="text-primary" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="tab-index-label text-muted">ELIGIBILITY</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink">What you'll need</h2>
            <ul className="mt-5 space-y-3 text-sm text-ink/80">
              {[
                "Completed Class 12 (or equivalent) with minimum 55% aggregate",
                "Valid entrance score where applicable to the program",
                "Transcripts and a government-issued ID for verification",
                "A short statement of purpose (under 300 words)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-border bg-canvas p-6 shadow-card">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 size={32} className="text-success" />
                <p className="mt-3 font-display text-lg font-semibold text-ink">
                  Application received
                </p>
                <p className="mt-1 text-sm text-muted">
                  Our admissions office will reach out at {form.email} within 5 working days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-lg font-semibold text-ink">Start your application</h2>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Full name</span>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Email</span>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Phone</span>
                  <input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Program</span>
                  <select
                    name="program"
                    value={form.program}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary"
                  >
                    {programs.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Message (optional)</span>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition hover:bg-primary-light"
                >
                  Submit application <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
