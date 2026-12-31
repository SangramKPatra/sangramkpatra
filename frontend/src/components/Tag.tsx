interface TagProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "skill" | "project";
}

export default function Tag({ children, className = "", variant = "default" }: TagProps) {
  const variants = {
    default: "bg-ink-900 border border-line text-paper-dim",
    skill: "bg-ink-800 border border-line text-paper",
    project: "bg-ink-900 border border-line text-paper-dim",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-[var(--radius-tag)] text-xs font-body font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
