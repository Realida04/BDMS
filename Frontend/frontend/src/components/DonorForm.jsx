import { useEffect, useState } from "react";
import { API_BASE_URL } from "../lib/api/api";

const genders = ["Male", "Female", "Other"];
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const initialData = {
  name: "",
  email: "",
  phoneNumber: "",
  age: "",
  gender: "",
  address: "",
  bloodType: "",
};

// Pure function: takes the form values and returns an errors object
function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Full name is required";

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  }

  if (!values.phoneNumber.trim()) {
    errors.phoneNumber = "Phone number is required";
  } else if (!/^\+?[0-9\s]{7,15}$/.test(values.phoneNumber)) {
    errors.phoneNumber = "Enter a valid phone number";
  }

  if (!values.age) {
    errors.age = "Age is required";
  } else if (Number(values.age) <= 18) {
    errors.age = "You must be older than 18";
  }

  if (!values.gender) errors.gender = "Select a gender";
  if (!values.bloodType) errors.bloodType = "Select a blood group";

  if (!values.address.trim()) errors.address = "Address is required";

  return errors;
}

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-gray-200 hover:border-red-200 focus:border-red-500 focus:ring-red-100"
  }`;

// Wrapper that shows the label, the input, and the error message
function Field({ label, htmlFor, error, children }) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-gray-700">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}

function DonorForm() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false); // turns on when the form is valid

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);
    setServerError("");

    const validationErrors = validate(data);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true); // the effect below sends the request
  };

  useEffect(() => {
    if (!submitting) return; // only run after a valid submit

    const saveDonor = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/Donor`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            age: Number(data.age), // backend expects a number
          }),
        });

        const result = await res.json().catch(() => ({}));

        if (!res.ok) {
          console.log("Server says:", result);
          throw new Error(
            result.message || result.title || "Donor registration failed."
          );
        }

        setSuccess(true);
        setData(initialData);
      } catch (err) {
        setServerError(err.message);
      } finally {
        setLoading(false);
        setSubmitting(false); // reset so the effect doesn't run again
      }
    };

    saveDonor();
  }, [submitting, data]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-3xl border border-red-100 bg-white shadow-xl shadow-red-100/50">
        {/* Header */}
        <div className="bg-gradient-to-br from-red-600 to-rose-900 px-6 py-9 text-white sm:px-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Donor Registration</h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-red-100 sm:text-base">
            Your kindness can make a difference. Provide your details below and
            become part of our lifesaving community.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-7 p-6 sm:p-10">
          {/* Personal Information */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">Personal Information</h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="name" error={errors.name}>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={data.name}
                  onChange={handleChange}
                  className={inputClass(errors.name)}
                />
              </Field>

              <Field label="Phone Number" htmlFor="phoneNumber" error={errors.phoneNumber}>
                <input
                  id="phoneNumber"
                  type="tel"
                  name="phoneNumber"
                  placeholder="+977 98XXXXXXXX"
                  value={data.phoneNumber}
                  onChange={handleChange}
                  className={inputClass(errors.phoneNumber)}
                />
              </Field>

              <Field label="Email Address" htmlFor="email" error={errors.email}>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={data.email}
                  onChange={handleChange}
                  className={inputClass(errors.email)}
                />
              </Field>

              <Field label="Age" htmlFor="age" error={errors.age}>
                <input
                  id="age"
                  type="number"
                  name="age"
                  min="19"
                  placeholder="Enter your age"
                  value={data.age}
                  onChange={handleChange}
                  className={inputClass(errors.age)}
                />
              </Field>

              <Field label="Gender" htmlFor="gender" error={errors.gender}>
                <select
                  id="gender"
                  name="gender"
                  value={data.gender}
                  onChange={handleChange}
                  className={inputClass(errors.gender)}
                >
                  <option value="">Select your gender</option>
                  {genders.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          {/* Donation Information */}
          <div className="border-t border-gray-100 pt-7">
            <h3 className="mb-5 font-bold text-gray-900">Donation Information</h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Blood Group" htmlFor="bloodType" error={errors.bloodType}>
                <select
                  id="bloodType"
                  name="bloodType"
                  value={data.bloodType}
                  onChange={handleChange}
                  className={inputClass(errors.bloodType)}
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Current Address" htmlFor="address" error={errors.address}>
                <input
                  id="address"
                  type="text"
                  name="address"
                  placeholder="Enter your current address"
                  value={data.address}
                  onChange={handleChange}
                  className={inputClass(errors.address)}
                />
              </Field>
            </div>
          </div>

          {/* Success */}
          {success && (
            <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-800">Donor registered successfully!</p>
              <p className="mt-1 text-sm text-green-700">
                Thank you for your willingness to become a blood donor.
              </p>
            </div>
          )}

          {/* Server error + submit */}
          <div className="border-t border-gray-100 pt-6">
            {serverError && (
              <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-800 py-4 font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl disabled:opacity-60"
            >
              {loading ? "Registering..." : "Register as a Donor →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DonorForm;