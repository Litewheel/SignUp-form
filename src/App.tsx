import { useState, type ChangeEvent, type FormEvent } from "react";

import Input from "./Components/formInput";

type Form = {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  country: string;
  password: string;
  confirmPassword: string;
  gender: string;
  terms: boolean;
};

type FormErrors = Record<keyof Form, string>;

const emptyForm: Form = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  country: "",
  password: "",
  confirmPassword: "",
  gender: "",
  terms: false,
};

const emptyErrors: FormErrors = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  country: "",
  password: "",
  confirmPassword: "",
  gender: "",
  terms: "",
};

function calculateAge(dateOfBirth: string): number {
  const birthDate = new Date(`${dateOfBirth}T00:00:00`);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  if (
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

export default function App() {
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>(emptyErrors);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = event.target;
    const fieldName = name as keyof Form;
    const nextValue =
      type === "checkbox"
        ? (event.target as HTMLInputElement).checked
        : value;

    setForm((previous) => ({
      ...previous,
      [fieldName]: nextValue,
    }));
    setErrors((previous) => ({ ...previous, [fieldName]: "" }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = { ...emptyErrors };

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required";
    }
    if (!form.dateOfBirth) {
      nextErrors.dateOfBirth = "Date of birth is required";
    } else if (calculateAge(form.dateOfBirth) < 18) {
      nextErrors.dateOfBirth = "You must be at least 18 years old";
    }
    if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }
    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match";
    }
    if (!form.gender) {
      nextErrors.gender = "Please select a gender";
    }
    if (!form.country) {
      nextErrors.country = "Please select a country";
    }
    if (!form.terms) {
      nextErrors.terms = "You must accept the terms";
    }

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    alert("Signup Successful");
    setForm(emptyForm);
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
            Create account
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Sign up</h1>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Full name"
            name="fullName"
            type="text"
            value={form.fullName}
            placeholder="Jane Doe"
            error={errors.fullName}
            onChange={handleChange}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            placeholder="jane@example.com"
            error={errors.email}
            onChange={handleChange}
          />
          <Input
            label="Phone number"
            name="phone"
            type="tel"
            value={form.phone}
            placeholder="+1 555 123 4567"
            error={errors.phone}
            onChange={handleChange}
          />
          <Input
            label="Date of birth"
            name="dateOfBirth"
            type="date"
            value={form.dateOfBirth}
            error={errors.dateOfBirth}
            onChange={handleChange}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={form.password}
            placeholder="At least 6 characters"
            error={errors.password}
            onChange={handleChange}
          />
          <Input
            label="Confirm password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            placeholder="Repeat your password"
            error={errors.confirmPassword}
            onChange={handleChange}
          />

          <div className="space-y-1">
            <label htmlFor="country" className="font-medium text-gray-700">
              Country
            </label>
            <select
              id="country"
              name="country"
              value={form.country}
              onChange={handleChange}
              className="w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a country</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="Nigeria">Nigeria</option>
              <option value="Other">Other</option>
            </select>
            {errors.country && (
              <p className="text-sm text-red-500">{errors.country}</p>
            )}
          </div>

          <fieldset className="space-y-1">
            <legend className="font-medium text-gray-700">Gender</legend>
            <div className="flex h-[50px] items-center gap-5">
              {["Male", "Female", "Others"].map((gender) => (
                <label key={gender} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={form.gender === gender}
                    onChange={handleChange}
                  />
                  {gender}
                </label>
              ))}
            </div>
            {errors.gender && (
              <p className="text-sm text-red-500">{errors.gender}</p>
            )}
          </fieldset>
        </div>

        <div className="mt-6 space-y-1">
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="mt-0.5"
            />
            I accept the terms and conditions
          </label>
          {errors.terms && (
            <p className="text-sm text-red-500">{errors.terms}</p>
          )}
        </div>

        <button
          type="submit"
          className="mt-7 w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition-colors hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Create account
        </button>
      </form>
    </main>
  );
}
