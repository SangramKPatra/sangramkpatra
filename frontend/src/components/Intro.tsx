import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { content, initials } from "../content/schema";
import SafeImage from "./SafeImage";
import { Button } from "./Button";

export default function Intro() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reduceMotion || !portraitRef.current) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = portraitRef.current!.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / 30;
      const deltaY = (e.clientY - centerY) / 30;
      
      portraitRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (portraitRef.current) {
        portraitRef.current.style.transform = "";
      }
    };
  }, [reduceMotion]);

  const scrollToContact = () => {
    const element = document.querySelector("#contact-me");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      const nameInput = element.querySelector("input[name='name']") as HTMLInputElement;
      nameInput?.focus();
    }
  };

  return (
    <section id="intro" className="relative min-h-screen flex items-center pt-[var(--header-height)]" aria-labelledby="intro-heading">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)] py-[var(--space-4xl)]">
        <div className="grid lg:grid-cols-2 gap-[var(--space-4xl)] items-center">
          {/* Text content */}
          <div className="lg:order-1">
            {/* Status chip */}
            {content.profile.status && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-[var(--radius-tag)] bg-ink-800 border border-line text-paper-dim text-sm mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-warm animate-pulse" aria-hidden="true" />
                <span>{content.profile.status}</span>
              </motion.div>
            )}

            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4"
            >
              <p className="text-paper-dim text-base font-body">Hi! ✌</p>
              <p className="text-paper-dim text-base font-body">my name is</p>
            </motion.div>

            {/* Name */}
            <motion.h1
              id="intro-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display font-bold text-paper tracking-tight mb-4"
              style={{ fontSize: "clamp(3rem, 9vw, 6rem)", lineHeight: 1.0, letterSpacing: "-0.03em" }}
            >
              {content.profile.name}
            </motion.h1>

            {/* Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-6 min-h-[2.5rem]"
            >
              <span className="font-display font-semibold text-paper text-xl" style={{ fontSize: "clamp(1.25rem, 2.6vw, 1.75rem)" }}>
                {content.profile.role}
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-paper-dim max-w-[62ch] mb-8 font-body leading-relaxed"
            >
              {content.profile.bio}
            </motion.p>

            {/* Get in touch button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button size="lg" onClick={scrollToContact}>
                Get in touch
              </Button>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative lg:order-2"
          >
            <div
              ref={portraitRef}
              className="relative aspect-[4/5] max-w-[400px] mx-auto"
              style={{
                animation: reduceMotion ? "none" : "float 6s ease-in-out infinite",
              }}
            >
              {/* Warm glow */}
              <div
                className="absolute inset-0 rounded-full bg-warm/35 blur-[60px] -z-10"
                style={{
                  width: "70%",
                  height: "70%",
                  top: "15%",
                  left: "15%",
                  animation: reduceMotion ? "none" : "glowPulse 4s ease-in-out infinite",
                }}
                aria-hidden="true"
              />

              <SafeImage
                src={`/images/${content.profile.avatar}`}
                alt={`Portrait of ${content.profile.name}`}
                className="w-full h-full object-cover"
                width={500}
                height={625}
                loading="eager"
              />

              {/* Fallback avatar if image fails */}
              <div className="absolute inset-0 flex items-center justify-center bg-ink-800 rounded-[var(--radius-card)]">
                <span className="font-display font-bold text-6xl text-signal">{initials}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
