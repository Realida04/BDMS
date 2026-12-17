import { useState } from "react";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]; const genders = ["Male", "Female", "Other"];

const initialData = { name: "", email: "", phoneNumber: "", bloodType: "", address: "", gender: "", age: "", };

function validate(values) { const errors = {};

if (!values.name.trim()) errors.name = "Full name is required";

if (!/^\S+@\S+.\S$/.test(values.email)) errors.email = "Enter a valid email";

if (!/^\+?[0-9\s]{7,15}$/.test(values.phoneNumber)) errors.phoneNumber = "Enter a valid phone number";

if (!values.age || Number(values.age) <= 18) errors.age = "You must be older than 18";

if (!values.gender) errors.gender = "Select a gender";

if (!values.bloodType) errors.bloodType = "Select a blood group";

if (!values.address.trim()) errors.address = "Address is required";

return errors; }

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 transition-all duration-200 outline-none focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-gray-200 hover:border-red-200 focus:border-red-500 focus:ring-red-100"
  }`;
function Field({ label, htmlFor, error, children, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-semibold text-gray-700"
      >
        {label}
        <span className="ml-1 text-red-500">*</span>
      </label>

      {children}

      {error && (
        <p className="flex items-center gap-1 text-xs font-medium text-red-600">
          <span>!</span> {error}
        </p>
      )}
    </div>
  );
}
function DonorForm() { const [data, setData] = useState(initialData); const [errors, setErrors] = useState({}); const [success, setSuccess] = useState(false);

const handleChange = (e) => { const { name, value } = e.target;

setData((prev) => ({ ...prev, [name]: value }));
setErrors((prev) => ({ ...prev, [name]: undefined }));
setSuccess(false);


};

const handleSubmit = (e) => { e.preventDefault();

const validationErrors = validate(data);
setErrors(validationErrors);

if (Object.keys(validationErrors).length > 0) {
  setSuccess(false);
  return;
}

console.log(data);
setSuccess(true);
setData(initialData);


};

return ( <div className="mx-auto max-w-3xl">

  <div className="overflow-hidden rounded-3xl border border-red-100 bg-white shadow-xl shadow-red-100/50">

    {/* Form Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-red-600 to-rose-900 px-6 py-9 text-white sm:px-10">

      <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-white/10" />

      <div className="relative z-10">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
          ♥
        </div>

        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Donor Registration
        </h2>

        <p className="mt-3 max-w-lg text-sm leading-7 text-red-100 sm:text-base">
          Your kindness can make a difference. Provide your details
          below and become part of our lifesaving community.
        </p>

        <div className="mt-6 flex items-center gap-2 text-xs font-medium text-red-100">
          <span className="text-lg">✦</span>
          All fields marked with * are required.
        </div>

      </div>
    </div>

    {/* Form Body */}
    <form onSubmit={handleSubmit} noValidate className="space-y-7 p-6 sm:p-10">

      {/* Personal Information */}
      <div>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-lg text-red-600">
            ♙
          </div>

          <div>
            <h3 className="font-bold text-gray-900">
              Personal Information
            </h3>
            <p className="text-xs text-gray-400">
              Tell us a little about yourself.
            </p>
          </div>
        </div>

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

          <Field
            label="Phone Number"
            htmlFor="phoneNumber"
            error={errors.phoneNumber}
          >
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

            <p className="text-xs text-gray-400">
              Must be older than 18.
            </p>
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

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-lg text-red-600">
            ♥
          </div>

          <div>
            <h3 className="font-bold text-gray-900">
              Donation Information
            </h3>
            <p className="text-xs text-gray-400">
              Help us identify your blood group.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          <Field
            label="Blood Group"
            htmlFor="bloodType"
            error={errors.bloodType}
          >
            <select
              id="bloodType"
              name="bloodType"
              value={data.bloodType}
              onChange={handleChange}
              className={inputClass(errors.bloodType)}
            >
              <option value="">Select blood group</option>
              {bloodTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Current Address"
            htmlFor="address"
            error={errors.address}
          >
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

      {/* Success Message */}
      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
            ✓
          </span>

          <div>
            <p className="font-bold text-green-800">
              Registration details validated!
            </p>
            <p className="mt-1 text-sm text-green-700">
              Thank you for your willingness to become a blood donor.
            </p>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <div className="border-t border-gray-100 pt-6">

        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-800 py-4 font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-200 active:scale-[0.99]"
        >
          Register as a Donor
          <span className="text-lg transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>

        <p className="mt-4 text-center text-xs leading-6 text-gray-400">
          Your information will be used for donor registration
          and matching purposes.
        </p>

      </div>

    </form>
  </div>
</div>


); }

export default DonorForm;