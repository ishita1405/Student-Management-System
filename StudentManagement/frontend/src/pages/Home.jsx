
import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Cpu,
  FlaskConical,
  Briefcase,
  Quote,
} from "lucide-react";

const stats = [
  { label: "Students enrolled", value: "2,400+", icon: Users },
  { label: "Faculty members", value: "180+", icon: GraduationCap },
  { label: "Programs offered", value: "24", icon: BookOpen },
  { label: "Years of academics", value: "38", icon: Award },
];

const programs = [
  {
    title: "Engineering",
    icon: Cpu,
    desc: "Computer Science, Electronics and Mechanical streams with strong industry tie-ups.",
    tone: "bg-primary/10 text-primary",
  },
  {
    title: "Science",
    icon: FlaskConical,
    desc: "Physics, Chemistry and Mathematics, taught with a research-first approach.",
    tone: "bg-success/10 text-success",
  },
  {
    title: "Management",
    icon: Briefcase,
    desc: "A BBA built around case studies, internships and live industry projects.",
    tone: "bg-accent/10 text-accent-dark",
  },
];

const notices = [
  { date: "28 Jun 2026", title: "Semester registration deadline extended to 10 July" },
  { date: "22 Jun 2026", title: "Annual sports meet — trials begin next Monday" },
  { date: "15 Jun 2026", title: "Guest lecture: Careers in Applied AI, Auditorium Hall B" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="id-stripe relative overflow-hidden bg-primary text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="tab-index-label text-white/60">ESTD. 1988 · NAGPUR, MAHARASHTRA</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              A campus built for students who like to ask why.
            </h1>
            <p className="mt-4 max-w-lg text-white/75">
              Stratford College offers undergraduate and postgraduate programs across
              Engineering, Science and Management — taught by faculty who still publish,
              still build, and still teach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/admissions"
                className="flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-ink transition hover:bg-accent-light"
              >
                Apply for Admission <ArrowRight size={16} />
              </Link>
              <Link
                to="/courses"
                className="rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Explore programs
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-card border border-white/15 bg-white/5 p-5 backdrop-blur-sm"
              >
                <Icon size={18} className="text-accent" />
                <p className="mt-3 font-display text-2xl font-semibold">{value}</p>
                <p className="mt-1 text-xs text-white/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notices ticker */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span className="tab-index-label shrink-0 rounded-full bg-accent/10 px-3 py-1 text-accent-dark">
            NOTICES
          </span>
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-6">
            {notices.map((n) => (
              <p key={n.title} className="text-sm text-ink/75">
                <span className="font-mono text-xs text-muted">{n.date}</span> — {n.title}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="tab-index-label text-muted">PROGRAMS</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Three schools, one campus
            </h2>
          </div>
          <Link to="/courses" className="flex items-center gap-1.5 text-sm font-medium text-primary">
            View all programs <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {programs.map(({ title, icon: Icon, desc, tone }) => (
            <div
              key={title}
              className="card-fold rounded-card border border-border bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className={`inline-flex rounded-lg p-2.5 ${tone}`}>
                <Icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / testimonial */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Quote size={28} className="mx-auto text-accent" />
          <p className="mt-4 font-display text-xl font-medium text-ink sm:text-2xl">
            "What stayed with me wasn't the syllabus — it was professors who expected us to
            actually understand the material, not just pass the exam."
          </p>
          <p className="mt-4 text-sm text-muted">Final-year student, B.Tech Computer Science</p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="id-stripe flex flex-col items-start gap-6 rounded-card bg-primary p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Admissions for the new session are open.
            </h2>
            <p className="mt-2 max-w-xl text-white/75">
              Applications close 10 July. Start your application in under ten minutes.
            </p>
          </div>
          <Link
            to="/admissions"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-ink transition hover:bg-accent-light"
          >
            Start application <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
