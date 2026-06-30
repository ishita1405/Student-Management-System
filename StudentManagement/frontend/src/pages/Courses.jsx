import { useState } from "react";
import { Link } from "react-router-dom";
import { Cpu, FlaskConical, Briefcase, Clock, Users, ArrowRight } from "lucide-react";

const ALL = [
  {
    dept: "Engineering",
    icon: Cpu,
    tone: "bg-primary/10 text-primary",
    programs: [
      { name: "B.Tech Computer Science", duration: "4 years", seats: 120 },
      { name: "B.Tech Electronics", duration: "4 years", seats: 90 },
      { name: "B.Tech Mechanical", duration: "4 years", seats: 90 },
    ],
  },
  {
    dept: "Science",
    icon: FlaskConical,
    tone: "bg-success/10 text-success",
    programs: [
      { name: "B.Sc Physics", duration: "3 years", seats: 60 },
      { name: "B.Sc Chemistry", duration: "3 years", seats: 60 },
      { name: "M.Sc Mathematics", duration: "2 years", seats: 40 },
    ],
  },
  {
    dept: "Management",
    icon: Briefcase,
    tone: "bg-accent/10 text-accent-dark",
    programs: [
      { name: "BBA", duration: "3 years", seats: 100 },
      { name: "MBA", duration: "2 years", seats: 60 },
    ],
  },
];

const DEPARTMENTS = ["All", "Engineering", "Science", "Management"];

export default function Courses() {
  const [active, setActive] = useState("All");

  const visible = active === "All" ? ALL : ALL.filter((g) => g.dept === active);

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="tab-index-label text-muted">PROGRAMS</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Courses & programs
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            24 programs across three schools, each combining classroom theory with lab
            work, projects, and at least one industry internship.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {DEPARTMENTS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setActive(d)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === d ? "bg-primary text-white" : "border border-border text-ink/70 hover:bg-canvas"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="space-y-10">
          {visible.map(({ dept, icon: Icon, tone, programs }) => (
            <div key={dept}>
              <div className="mb-4 flex items-center gap-3">
                <span className={`inline-flex rounded-lg p-2 ${tone}`}>
                  <Icon size={18} />
                </span>
                <h2 className="font-display text-xl font-semibold text-ink">{dept}</h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {programs.map((p) => (
                  <div
                    key={p.name}
                    className="card-fold rounded-card border border-border bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <h3 className="font-display text-base font-semibold text-ink">{p.name}</h3>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} /> {p.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={13} /> {p.seats} seats
                      </span>
                    </div>
                    <Link
                      to="/admissions"
                      className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary"
                    >
                      Apply <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
