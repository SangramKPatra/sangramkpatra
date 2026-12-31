interface TimelineCardProps {
  entry: {
    year: string;
    startDate: string;
    endDate: string;
    role: string;
    company: string;
    type: "job" | "project" | "highlight";
    description: string;
    tags: string[];
  };
}

export default function TimelineCard({ entry }: TimelineCardProps) {
  const markers = {
    job: {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <rect width="13" height="13" x="5.5" y="5.5" rx="2" ry="2" />
        </svg>
      ),
      color: "bg-signal",
    },
    project: {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="6" />
        </svg>
      ),
      color: "bg-paper-dim",
    },
    highlight: {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22l-6.18-4.73L7 19.27 4.91 12.73 9.09 8.26 12 2z" />
        </svg>
      ),
      color: "bg-warm",
    },
  };

  const marker = markers[entry.type];

  return (
    <article className="relative flex flex-col gap-2">
      {/* Period */}
      <div className="text-paper font-display font-medium text-lg">
        {entry.startDate} {entry.endDate ? `to ${entry.endDate}` : "Present"}
      </div>

      {/* Role */}
      <div className="font-display font-bold text-paper text-lg">{entry.role}</div>

      {/* Company */}
      <div className="flex items-baseline gap-2">
        <span className="text-signal font-semibold">{entry.company}</span>
      </div>

      {/* Description */}
      <p className="text-paper-dim leading-relaxed max-w-[62ch]">{entry.description}</p>

      {/* Tags */}
      {entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span key={tag} className={`px-3 py-1 rounded-[var(--radius-tag)] text-xs font-body text-paper border border-line bg-ink-900`}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Type marker */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${marker.color} flex-shrink-0`}>
        {marker.icon}
      </div>
    </article>
  );
}
