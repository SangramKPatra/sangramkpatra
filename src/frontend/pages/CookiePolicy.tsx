import { Link } from "react-router-dom";

export default function CookiePolicy() {
  return (
    <main className="min-h-screen bg-ink-900 py-[var(--space-4xl)]">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <div className="max-w-[680px] mx-auto">
          <h1 className="font-display font-bold text-paper mb-8 text-4xl">Cookie Policy</h1>
          <div className="text-paper-dim leading-relaxed space-y-4">
            <p className="text-xl text-paper">TODO: Cookie Policy content</p>
            <p>
              List any cookies set by spam protection or analytics. If you use none,
              say so.
            </p>
            <p>
              <Link to="/" className="text-signal hover:underline">← Back to home</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
