import { useId, type InputHTMLAttributes } from "react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function TextField({ id, label, className = "", ...props }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={inputId}>
        {label}
      </label>
      <input {...props} className={`ds-input ${className}`.trim()} id={inputId} />
    </div>
  );
}
