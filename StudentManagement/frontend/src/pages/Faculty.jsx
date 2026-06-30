import { useState } from "react";
import { Mail } from "lucide-react";

const FACULTY = [
  { name: "Dr. Meera Iyer", dept: "Engineering", role: "Head of Computer Science", email: "m.iyer@stratfordcollege.edu", color: "#243B6B" },
  { name: "Prof. Arvind Rao", dept: "Engineering", role: "Associate Professor, Electronics", email: "a.rao@stratfordcollege.edu", color: "#34508F" },
  { name: "Dr. Neha Kulkarni", dept: "Science", role: "Head of Physics", email: "n.kulkarni@stratfordcollege.edu", color: "#1F8A70" },
  { name: "Prof. Sandeep Joshi", dept: "Science", role: "Associate Professor, Chemistry", email: "s.joshi@stratfordcollege.edu", color: "#1F8A70" },
  { name: "Dr. Farah Sheikh", dept: "Management", role: "Head of Management Studies", email: "f.sheikh@stratfordcollege.edu", color: "#D98E04" },
  { name: "Prof. Karthik Menon", dept: "Management", role: "Assistant Professor, Finance", email: "k.menon@stratfordcollege.edu", color: "#D98E04" },
  { name: "Dr. Reema Das", dept: "Engineering", role: "Associate Professor, Mechanical", email: "r.das@stratfordcollege.edu", color: "#243B6B" },
  { name: "Prof. Vivaan Shah", dept: "Science", role: "Assistant Professor, Mathematics", email: "v.shah@stratfordcollege.edu", color: "#1F8A70" },
];

const DEPARTMENTS = ["All", "Engineering", "Science", "Management"];

export default function Faculty() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? FACULTY : FACULTY.filter((f) => f.dept === active);

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="tab-index-label text-muted">FACULTY</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Meet the faculty
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            180+ full-time faculty across three schools — most still active in research and
            industry consulting alongside teaching.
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((f) => {
            const initials = f.name
              .replace(/^(Dr\.|Prof\.)\s*/, "")
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();
            return (
              <div
                key={f.name}
                className="card-fold rounded-card border border-border bg-surface p-5 text-center shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full font-display text-base font-semibold text-white"
                  style={{ backgroundColor: f.color }}
                >
                  {initials}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-ink">{f.name}</h3>
                <p className="mt-0.5 text-xs text-muted">{f.role}</p>
                <p className="mt-1 inline-block rounded-full bg-canvas px-2.5 py-0.5 text-[11px] text-ink/60">
                  {f.dept}
                </p>
                <a
                  href={`mailto:${f.email}`}
                  className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-primary"
                >
                  <Mail size={13} /> Email
                </a>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
