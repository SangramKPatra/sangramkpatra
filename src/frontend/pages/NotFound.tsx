import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink-900 flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-display font-bold text-paper text-6xl mb-4">404</h1>
      <p className="text-paper-dim text-xl mb-8">Page not found.</p>
      <Link
        to="/"
        className="inline-flex items-center px-5 py-2.5 rounded-[var(--radius-button)] bg-signal text-ink-900 font-medium hover:bg-signal/90 transition-colors"
      >
        Go home
      </Link>
    </main>
  );
}
