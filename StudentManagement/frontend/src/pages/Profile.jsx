import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { updateProfileRequest } from "../services/authApi";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);
    try {
      const res = await updateProfileRequest(form);
      setUser(res.user);
      setMessage("Profile updated.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const initials = user?.name
    ? user.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()
    : "—";

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <p className="tab-index-label text-muted">ACCOUNT</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">Profile</h1>
      </div>

      <div className="flex items-center gap-4 rounded-card border border-border bg-surface p-6 shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-white">
          {initials}
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-ink">{user?.name}</p>
          <p className="text-sm capitalize text-muted">{user?.role} account</p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-card border border-border bg-surface p-6 shadow-card"
      >
        {message && (
          <p className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">{message}</p>
        )}
        {error && (
          <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>
        )}

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Full name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-light disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </form>
    </div>
  );
}
