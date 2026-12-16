import type { ChangeEvent } from "react";

type InputProps = {
  label: string;
  value: string;
  type: string;
  placeholder?: string;
  name: string;
  error: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export default function Input({
  label,
  name,
  error,
  type,
  value,
  placeholder,
  onChange,
}: InputProps) {
   const isEmailValid = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email
    )
   }
  const inputId = `field-${name}`;

  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className="font-medium text-gray-700">
        {label}
      </label>

      <input
        id={inputId}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {error && (
        <p id={`${inputId}-error`} className="text-sm text-red-500">
          {error}
        </p>
      )}
        {/* Live Email Validation */}
      {type === "email" && value && !error && (
        <p
          className={`text-sm ${
            isEmailValid(value)
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {isEmailValid(value)
            ? "✓ Valid Email"
            : "✗ Invalid Email"}
        </p>
      )}
    </div>
  );
}