import { useState, useRef, useEffect } from "react";
import { useFormContext, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactMessage, ContactFormConfig } from "../content/schema";
import Field from "./Field";
import CharCounter from "./CharCounter";
import ClearButton from "./ClearButton";
import ConsentCheckbox from "./ConsentCheckbox";
import { Button } from "./Button";

interface ContactFormProps {
  config: ContactFormConfig;
}

export default function ContactForm({ config }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const methods = useForm<ContactMessage>({
    resolver: zodResolver(ContactMessage),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      consent: true,
      token: "",
      website: "",
    },
  });

  const { register, handleSubmit, formState, watch } = methods;
  const { errors, isSubmitting } = formState;

  const registerField = (name: FieldPath<ContactMessage>) => register(name);
  const registerConsent = (name: FieldPath<ContactMessage>) => register(name);

  // Track Turnstile token
  const token = watch("token");

  // When submitting, initialize Turnstile if needed
  useEffect(() => {
    if (isSubmitting) {
      // Initialize Turnstile (if loaded globally)
      if ((window as any).turnstile) {
        (window as any).turnstile.render("turnstile-widget", {
          sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
          callback: (tk: string) => {
            methods.setValue("token", tk);
            handleSubmit(onSubmit)();
          },
        });
      }
    }
  }, [isSubmitting]);

  const onSubmit = async (data: ContactMessage) => {
    setStatus("sending");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        setStatus("success");
        methods.reset();
      } else {
        setStatus("error");
        setErrorMessage(result.error || "The message wasn't sent. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("The message wasn't sent. Check your connection and try again.");
    } finally {
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-ink-900 border border-line rounded-[var(--radius-card)] p-8 text-center max-w-md mx-auto">
        <div className="w-12 h-12 rounded-full bg-warm text-ink-900 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-paper mb-3">{config.successMessage}</h3>
        <Button size="md" onClick={() => {
          setStatus("idle");
          methods.reset();
          if (formRef.current) formRef.current.scrollIntoView({ behavior: "smooth" });
        }}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field
          register={methods.register}
          name="name"
          label="Name"
          type="text"
          error={errors.name?.message}
          placeholder="Your name"
          maxLength={config.limits.name}
          required
        />
        <Field
          register={methods.register}
          name="email"
          label="Email"
          type="email"
          error={errors.email?.message}
          placeholder="you@example.com"
          maxLength={config.limits.email}
          required
        />
      </div>

      <Field
        register={methods.register}
        name="subject"
        label="Subject"
        type="text"
        error={errors.subject?.message}
        placeholder="What&apos;s this about?"
        maxLength={config.limits.subject}
        required
      />

      <Field
        register={methods.register}
        name="message"
        label="Message"
        type="textarea"
        rows={5}
        error={errors.message?.message}
        placeholder="Write your message here"
        maxLength={config.limits.message}
        required
      />
      <div className="flex justify-end">
        <CharCounter value={watch("message")} limit={config.limits.message} />
      </div>

      <ConsentCheckbox
        register={methods.register}
        name="consent"
        error={errors.consent?.message}
        privacyUrl="/privacy-policy"
        cookieUrl="/cookie-policy"
      />

      <div className="relative">
        {/* Turnstile widget container */}
        <div id="turnstile-widget" className="flex justify-center mb-4" />

        <div className="text-xs text-paper-dim text-center">
          This site is protected by Cloudflare Turnstile and subject to their privacy policy.
        </div>
      </div>

      {status === "error" && (
        <div className="bg-danger/10 border border-danger/30 text-danger rounded-lg p-3 text-sm">
          {errorMessage}
        </div>
      )}

      <Button
        type="submit"
        loading={isSubmitting}
        disabled={isSubmitting}
        size="md"
        className="w-full md:w-auto"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
