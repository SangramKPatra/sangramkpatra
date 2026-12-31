import { useState } from "react";
import { FieldPath, FieldValues, UseFormRegister } from "react-hook-form";

interface ConsentCheckboxProps<TFieldValues extends FieldValues = FieldValues> {
  register: UseFormRegister<TFieldValues>["register"];
  name: FieldPath<TFieldValues>;
  error?: string;
  privacyUrl: string;
  cookieUrl: string;
}

export default function ConsentCheckbox<TFieldValues extends FieldValues = FieldValues>({
  register,
  name,
  error,
  privacyUrl,
  cookieUrl,
}: ConsentCheckboxProps<TFieldValues>) {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="flex items-start gap-3">
      <input
        {...register(name as any)}
        className={`w-4 h-4 rounded bg-ink-900 border border-line checked:bg-signal checked:border-signal focus:ring-2 focus:ring-signal/25 transition-colors mt-0.5`}
        type="checkbox"
        required
        onChange={(e) => setIsChecked(e.target.checked)}
        checked={isChecked}
      />
      <div className="text-sm leading-relaxed">
        <p className="text-paper-dim">
          I agree to the use of cookies and the processing of my entered data as described in the{" "}
          <a href={cookieUrl} className="text-signal hover:underline transition-colors">
            Cookie Policy
          </a>{" "}
          and{" "}
          <a href={privacyUrl} className="text-signal hover:underline transition-colors">
            Privacy Policy
          </a>.
        </p>
        {error && <p className="text-xs text-danger mt-1">{error}</p>}
      </div>
    </div>
  );
}
