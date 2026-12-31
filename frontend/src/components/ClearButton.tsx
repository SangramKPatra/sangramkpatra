interface ClearButtonProps {
  fieldName: string;
  onClear: () => void;
  hasValue: boolean;
}

export default function ClearButton({ fieldName, onClear, hasValue }: ClearButtonProps) {
  if (!hasValue) return null;

  return (
    <button
      type="button"
      onClick={onClear}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-paper-dim hover:text-signal p-1 rounded transition-colors"
      aria-label={`Clear ${fieldName}`}
    >
      ✕
    </button>
  );
}
