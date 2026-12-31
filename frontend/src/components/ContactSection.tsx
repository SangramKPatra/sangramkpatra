import ContactForm from "./ContactForm";
import { content } from "../content/schema";
import { Button } from "./Button";

interface DirectContactButtonProps {
  label: string;
  url: string;
  icon: React.ReactNode;
}

function DirectContactButton({ label, url, icon }: DirectContactButtonProps) {
  return (
    <a
      href={url}
      className="inline-flex items-center gap-3 px-5 py-2 rounded-[var(--radius-button)] bg-ink-800 border border-line text-paper hover:bg-signal hover:text-ink-900 hover:border-signal transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
        {icon}
      </svg>
      <span className="font-body font-medium text-sm">{label}</span>
    </a>
  );
}

export default function ContactSection() {
  const invitation = content.contactForm.invitation;
  const contact = content.profile.contact;

  return (
    <section id="contact-me" className="py-[var(--space-4xl)] bg-ink-800" aria-labelledby="contact-heading">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <div className="lg:grid lg:grid-cols-2 lg:gap-[var(--space-3xl)]">
          {/* Left column: invitation + direct contact */}
          <div className="mb-[var(--space-xl)] lg:mb-0">
            <h2 id="contact-heading" className="font-display font-bold uppercase tracking-wider text-paper mb-[var(--space-xl)] text-[28px]">
              CONTACT ME
            </h2>
            <p className="text-paper-dim leading-relaxed mb-[var(--space-xl)] max-w-[45ch]">
              {invitation}
            </p>
            <div className="flex flex-col gap-4">
              {contact.email && (
                <DirectContactButton
                  label="Email"
                  url={`mailto:${contact.email}`}
                  icon={
                    <path d="M21.751 14.207l1.849 2.626a1 1 0 01-.158 1.457l-6.115 4.3c-.674.474-1.584.474-2.257 0l-6.114-4.3a1 1 0 01-.158-1.457l1.849-2.626M5 5l6 4M5 5l6-4M19 5l-6 4M19 5l-6-4M19 15l6 4M19 15l6-4" />
                  }
                />
              )}
              {contact.whatsapp && (
                <DirectContactButton
                  label="WhatsApp"
                  url={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                  icon={
                    <path d="M17 1c-3.9 0-7 3.1-7 7s3.1 7 7 7c1.8 0 3.4-0.7 4.6-1.8l2.7 2.7c0.3 0.3 0.8 0.3 1.1 0l1-1c0.3-0.3 0.3-0.8 0-1.1l-2.7-2.7c-1.1-1.2-1.8-2.7-1.8-4.6zm5 5c0-0.5-0.1-1-0.3-1.4l-3-2c-0.4-0.4-1-0.4-1.4-0.3-0.4 0.1-0.9 0.3-1.3 0.7l-4 3c-0.2 0.2-0.3 0.5-0.3 0.8l-0.1 1c0 0.5 0.2 0.9 0.5 1.2l1 2c0.4 0.3 0.8 0.4 1.2 0.4l1 0.1c0.3 0 0.6-0.1 0.8-0.3l3-4c0.4-0.4 0.5-0.9 0.3-1.4z" />
                  }
                />
              )}
            </div>
          </div>

          {/* Right column: form */}
          <ContactForm config={content.contactForm} />
        </div>
      </div>
    </section>
  );
}
