import { useState, useRef, useEffect } from "react";
import { FieldPath, FieldValues, UseFormRegister } from "react-hook-form";

interface FieldProps<TFieldValues extends FieldValues = FieldValues> {
  label: string;
  type: "text" | "email" | "textarea";
  rows?: number;
  error?: string;
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
  register: UseFormRegister<TFieldValues>["register"];
  name: FieldPath<TFieldValues>;
}

export default function Field<TFieldValues extends FieldValues = FieldValues>({
  label,
  type,
  rows = 4,
  error,
  placeholder,
  maxLength,
  required,
  register,
  name,
}: FieldProps<TFieldValues>) {
  const [hasValue, setHasValue] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const updateHasValue = () => setHasValue(input.value.length > 0);
    updateHasValue();
    input.addEventListener("input", updateHasValue);
    return () => input.removeEventListener("input", updateHasValue);
  }, []);

  const errorId = `${name}-error`;
  const commonFieldProps = register(name as any);
  const isTextarea = type === "textarea";

  return (
    <div className="relative group">
      <label
        htmlFor={name as string}
        className={`absolute left-3 top-2 ${isTextarea ? "top-3" : ""} text-xs font-body uppercase tracking-wider transition-all origin-[0] ${
          hasValue || error
            ? "-translate-y-6 scale-75 text-signal"
            : "text-paper-dim"
        } pointer-events-none`}
      >
        {label}
      </label>

      {isTextarea ? (
        <textarea
          ref={inputRef as any}
          id={name as string}
          rows={rows}
          {...(commonFieldProps as any)}
          placeholder={placeholder}
          maxLength={maxLength}
          required={required}
          className={`w-full min-h-[120px] px-4 py-3 rounded-[var(--radius-field)] bg-ink-900 border border-line transition-colors focus:border-signal focus:ring-2 focus:ring-signal/25 focus:outline-none ${
            error ? "border-danger" : ""
          } ${hasValue || error ? "pl-4" : ""}`}
        />
      ) : (
        <input
          ref={inputRef as any}
          id={name as string}
          type={type}
          {...commonFieldProps}
          placeholder={placeholder}
          maxLength={maxLength}
          required={required}
          className={`w-full px-4 py-2.5 rounded-[var(--radius-field)] bg-ink-900 border border-line transition-colors focus:border-signal focus:ring-2 focus:ring-signal/25 focus:outline-none ${
            error ? "border-danger" : ""
          } ${hasValue || error ? "pl-4" : ""}`}
        />
      )}

      {hasValue && !error && (
        <button
          type="button"
          className="absolute right-3 top-2 -translate-y-1/2 text-paper-dim hover:text-signal hover:bg-ink-900 p-1 rounded transition-colors"
          onClick={(e) => {
            e.preventDefault();
            const input = inputRef.current;
            if (input) {
              input.value = "";
              input.dispatchEvent(new Event("input", { bubbles: true }));
              setHasValue(false);
              input.focus();
            }
          }}
          aria-label={`Clear ${label}`}
        >
          ✕
        </button>
      )}

      {error && (
        <p id={errorId} className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
