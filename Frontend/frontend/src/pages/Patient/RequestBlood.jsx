import { useState } from "react";
import { API_BASE_URL } from "../../lib/api/api";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const URGENCY_LEVELS = ["normal", "urgent", "critical"];

const initialForm = {
  name: "",
  age: "",
  email: "",
  phone: "",
  bloodType: "",
  quantity: "",
  urgency: "",
};

const validators = {
  name: (v) => v.trim().length > 0,
  age: (v) => Number(v) >= 1 && Number(v) <= 120,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  phone: (v) => /^\d{7,15}$/.test(v),
  bloodType: (v) => BLOOD_TYPES.includes(v),
  quantity: (v) => Number(v) >= 1,
  urgency: (v) => URGENCY_LEVELS.includes(v),
};

const errorMessages = {
  name: "Name is required.",
  age: "Enter a valid age (1–120).",
  email: "Enter a valid email.",
  phone: "Enter a valid phone number (7–15 digits).",
  bloodType: "Select a blood type.",
  quantity: "Enter a quantity of at least 1.",
  urgency: "Select an urgency level.",
};

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full rounded-lg border px-3 py-2.5 text-sm transition focus:outline-none focus:ring-4 ${
    hasError
      ? "border-red-600 focus:ring-red-100"
      : "border-gray-300 focus:border-red-600 focus:ring-red-100"
  }`;

export default function BloodRequestForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: "ok" | "err", message }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const newErrors = {};
    for (const key of Object.keys(validators)) {
      if (!validators[key](form[key])) newErrors[key] = errorMessages[key];
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setStatus({ type: "err", message: "You are not logged in. Please log in and try again." });
      return;
    }

    const payload = {
      bloodType: form.bloodType,
      quantity: form.quantity,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      urgency: form.urgency,
      age: Number(form.age),
    };

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/BloodRequest`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        throw new Error("Your session has expired. Please log in again.");
      }
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server responded ${res.status}. ${text || res.statusText}`);
      }

      setStatus({ type: "ok", message: "Blood request submitted successfully." });
      setForm(initialForm);
    } catch (err) {
      setStatus({ type: "err", message: `Could not submit request. ${err.message}` });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-7 shadow-lg">
        <h1 className="text-2xl font-bold text-red-700">Blood Request</h1>
        <p className="mb-6 mt-1 text-sm text-gray-500">
          Submit a request for blood donation.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <Field label="Full name" error={errors.name}>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="your name"
                  className={inputClass(errors.name)}
                />
              </Field>
            </div>
            <Field label="Age" error={errors.age}>
              <input
                name="age"
                type="number"
                min="1"
                max="120"
                value={form.age}
                onChange={handleChange}
                className={inputClass(errors.age)}
              />
            </Field>
          </div>

          <Field label="Email" error={errors.email}>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClass(errors.email)}
            />
          </Field>

          <Field label="Phone" error={errors.phone}>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="98XXXXXXX"
              className={inputClass(errors.phone)}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Blood type" error={errors.bloodType}>
              <select
                name="bloodType"
                value={form.bloodType}
                onChange={handleChange}
                className={inputClass(errors.bloodType)}
              >
                <option value="">Select...</option>
                {BLOOD_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Quantity (units)" error={errors.quantity}>
              <input
                name="quantity"
                type="number"
                min="1"
                value={form.quantity}
                onChange={handleChange}
                className={inputClass(errors.quantity)}
              />
            </Field>
          </div>

          <Field label="Urgency" error={errors.urgency}>
            <select
              name="urgency"
              value={form.urgency}
              onChange={handleChange}
              className={inputClass(errors.urgency)}
            >
              <option value="">Select...</option>
              {URGENCY_LEVELS.map((u) => (
                <option key={u} value={u}>
                  {u.charAt(0).toUpperCase() + u.slice(1)}
                </option>
              ))}
            </select>
          </Field>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {submitting ? "Submitting..." : "Submit Request"}
          </button>

          {status && (
            <div
              className={`rounded-lg p-3 text-sm ${
                status.type === "ok"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {status.message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}