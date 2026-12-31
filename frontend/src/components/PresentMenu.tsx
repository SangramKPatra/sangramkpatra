interface PresentMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onStartSlideshow: () => void;
  onDownloadPPTX: () => void;
  onDownloadPDF: () => void;
  onShareLink: () => void;
}

export default function PresentMenu({
  isOpen,
  onClose,
  onStartSlideshow,
  onDownloadPPTX,
  onDownloadPDF,
  onShareLink,
}: PresentMenuProps) {
  if (!isOpen) return null;

  const options = [
    { label: "Start slideshow", shortcut: "P", action: onStartSlideshow },
    { label: "Download PowerPoint (.pptx)", action: onDownloadPPTX },
    { label: "Download PDF handout", action: onDownloadPDF },
    { label: "Copy share link", action: onShareLink },
  ];

  return (
    <div
      className="fixed inset-0 z-50"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="absolute top-4 right-4 p-4 bg-ink-800 border border-line rounded-[var(--radius-card)] shadow-[var(--shadow-panel)]">
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-ink-900 border border-line flex items-center justify-center hover:bg-signal hover:text-ink-900 transition-colors"
          aria-label="Close Present menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <nav className="mt-4 flex flex-col gap-2">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => {
                onClose();
                option.action();
              }}
              className="flex items-center gap-4 w-full text-left px-4 py-3 rounded-lg text-paper hover:bg-ink-900 hover:text-signal transition-colors"
              aria-label={option.label}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {option.label === "Start slideshow" && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                )}
                {option.label === "Download PowerPoint (.pptx)" && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                )}
                {option.label === "Download PDF handout" && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                )}
                {option.label === "Copy share link" && (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.483.114-.958.316-1.408m8 .692c-1.13-1.131-1.13-2.959 0-4.091s2.959-1.13 4.091 0 1.13 2.96 0 4.092-2.959 1.131-4.091 0m0 5.82c-1.131-1.131-2.959-1.13-4.092 0s-1.131 2.96 0 4.092 2.959 1.13 4.092 0 1.13-2.96 0-4.092" />
                )}
              </svg>
              <span className="font-body font-medium">{option.label}</span>
              {option.shortcut && (
                <span className="ml-auto text-xs text-paper-dim bg-ink-900/50 px-2 py-1 rounded">
                  {option.shortcut}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
