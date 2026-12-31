import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-ink-900 py-[var(--space-4xl)]">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <div className="max-w-[680px] mx-auto">
          <h1 className="font-display font-bold text-paper mb-8 text-4xl">Privacy Policy</h1>
          <div className="text-paper-dim leading-relaxed space-y-4">
            <p className="text-xl text-paper">TODO: Privacy Policy content</p>
            <p>
              Explain what the contact form collects (name, email, subject, message),
              why, where it is processed (email provider, spam-protection provider,
              hosting provider), how long it is kept, and how to request deletion.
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
