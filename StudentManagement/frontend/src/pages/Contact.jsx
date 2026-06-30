import { useState } from "react";
import { MapPin, Mail, Phone, Clock, CheckCircle2, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // No backend endpoint for contact messages yet — confirms in the UI only.
    setSent(true);
  }

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="tab-index-label text-muted">CONTACT</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Get in touch
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Questions about admissions, academics, or campus visits — the registrar's office
            usually replies within one working day.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-card border border-border bg-surface p-5 shadow-card">
            <span className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
              <MapPin size={18} />
            </span>
            <p className="mt-3 text-sm font-medium text-ink">Campus address</p>
            <p className="mt-1 text-sm text-muted">
              Stratford College, Civil Lines, Nagpur, Maharashtra 440001, India
            </p>
          </div>

          <div className="rounded-card border border-border bg-surface p-5 shadow-card">
            <span className="inline-flex rounded-lg bg-success/10 p-2.5 text-success">
              <Phone size={18} />
            </span>
            <p className="mt-3 text-sm font-medium text-ink">Phone</p>
            <p className="mt-1 text-sm text-muted">+91 712 555 0142</p>
          </div>

          <div className="rounded-card border border-border bg-surface p-5 shadow-card">
            <span className="inline-flex rounded-lg bg-accent/10 p-2.5 text-accent-dark">
              <Mail size={18} />
            </span>
            <p className="mt-3 text-sm font-medium text-ink">Email</p>
            <p className="mt-1 text-sm text-muted">registrar@stratfordcollege.edu</p>
          </div>

          <div className="rounded-card border border-border bg-surface p-5 shadow-card">
            <span className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
              <Clock size={18} />
            </span>
            <p className="mt-3 text-sm font-medium text-ink">Office hours</p>
            <p className="mt-1 text-sm text-muted">Mon–Sat, 9:00 AM – 5:00 PM IST</p>
          </div>
        </div>

        <div className="rounded-card border border-border bg-surface p-6 shadow-card lg:col-span-3">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 size={32} className="text-success" />
              <p className="mt-3 font-display text-lg font-semibold text-ink">Message sent</p>
              <p className="mt-1 text-sm text-muted">
                We'll get back to you at {form.email} shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-ink">Send a message</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Name</span>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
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
                    className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>
              </div>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-ink">Subject</span>
                <input
                  required
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-ink">Message</span>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-light"
              >
                Send message <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
