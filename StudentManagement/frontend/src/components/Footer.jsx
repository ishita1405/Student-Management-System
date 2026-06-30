export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-5">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Registrar — Student Management System.</p>
        <p className="font-mono">Records held locally · No data leaves this server.</p>
      </div>
    </footer>
  );
}
