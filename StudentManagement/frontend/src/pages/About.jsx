import { Target, Eye, Landmark, Award } from "lucide-react";

const milestones = [
  { year: "1988", text: "Stratford College founded with two departments — Physics and Mathematics." },
  { year: "1997", text: "Engineering school established, starting with Computer Science." },
  { year: "2009", text: "Management school launched alongside the new central library." },
  { year: "2018", text: "Crossed 2,000 enrolled students across all programs." },
  { year: "2026", text: "Registrar systems digitized end-to-end for students and staff." },
];

const values = [
  {
    icon: Target,
    title: "Mission",
    text: "To give every student rigorous instruction, hands-on practice, and the room to ask hard questions.",
  },
  {
    icon: Eye,
    title: "Vision",
    text: "A college where academic seriousness and a genuinely good campus life aren't a trade-off.",
  },
];

export default function About() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="tab-index-label text-muted">ABOUT US</p>
          <h1 className="mt-1 max-w-2xl font-display text-3xl font-semibold text-ink sm:text-4xl">
            Thirty-eight years of teaching people to think carefully.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Stratford College is a residential, non-profit institution affiliated with the
            State Board of Higher Education, offering undergraduate and postgraduate degrees
            across Engineering, Science and Management.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <span className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
                <Icon size={20} />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h2>
              <p className="mt-1.5 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-card border border-border bg-surface p-6 shadow-card">
            <span className="inline-flex rounded-lg bg-success/10 p-2.5 text-success">
              <Landmark size={20} />
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold text-ink">Accreditation</h2>
            <p className="mt-1.5 text-sm text-muted">
              Affiliated with the State Board of Higher Education and accredited by the
              National Assessment Council with an 'A' grade.
            </p>
          </div>
          <div className="rounded-card border border-border bg-surface p-6 shadow-card">
            <span className="inline-flex rounded-lg bg-accent/10 p-2.5 text-accent-dark">
              <Award size={20} />
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold text-ink">Recognition</h2>
            <p className="mt-1.5 text-sm text-muted">
              Ranked among the top 50 regional colleges for placement outcomes in Engineering
              and Management, three years running.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="tab-index-label text-muted">TIMELINE</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Our history</h2>

          <ol className="mt-8 space-y-6 border-l border-border pl-6">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute -left-[31px] flex h-3 w-3 -translate-y-0.5 rounded-full bg-primary ring-4 ring-primary/15" />
                <p className="font-mono text-xs text-muted">{m.year}</p>
                <p className="mt-1 text-sm text-ink/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
