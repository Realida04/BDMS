import { useState } from "react";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const genders = ["Male", "Female", "Other"];

const initialData = {
  name: "",
  email: "",
  phoneNumber: "",
  bloodType: "",
  address: "",
  gender: "",
  age: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Full name is required";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email";
  if (!/^\+?[0-9\s]{7,15}$/.test(values.phoneNumber))
    errors.phoneNumber = "Enter a valid phone number";
  if (!values.age || Number(values.age) <= 18)
    errors.age = "You must be older than 18";
  if (!values.gender) errors.gender = "Select a gender";
  if (!values.bloodType) errors.bloodType = "Select a blood group";
  if (!values.address.trim()) errors.address = "Address is required";
  return errors;
}

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 shadow-sm transition focus:outline-none focus:ring-4 ${
    hasError
      ? "border-red-400 focus:ring-red-100"
      : "border-gray-300 focus:border-red-500 focus:ring-red-100"
  }`;

function Field({ label, htmlFor, error, children, className = "" }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

function DonorForm() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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

  return (
    <div >
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-100">
        <div className="bg-gradient-to-r from-red-600 to-rose-500 px-8 py-6 text-white">
          <p className="text-2xl font-bold">Your small Help can save a life.</p>
          <p className="mt-1 text-sm text-red-100">
             Fill in your details to get started.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6 p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full Name" htmlFor="name" error={errors.name}>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your full name"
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

            <Field label="Email" htmlFor="email" error={errors.email}>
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
                placeholder="Your age"
                value={data.age}
                onChange={handleChange}
                className={inputClass(errors.age)}
              />
              <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                Must be older than 18
              </span>
            </Field>

            <Field label="Gender" htmlFor="gender" error={errors.gender}>
              <select
                id="gender"
                name="gender"
                value={data.gender}
                onChange={handleChange}
                className={inputClass(errors.gender)}
              >
                <option value="">Select gender</option>
                {genders.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Blood Group" htmlFor="bloodType" error={errors.bloodType}>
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

            <Field label="Address" htmlFor="address" error={errors.address} className="md:col-span-2">
              <input
                id="address"
                type="text"
                name="address"
                placeholder="Your current address"
                value={data.address}
                onChange={handleChange}
                className={inputClass(errors.address)}
              />
            </Field>
          </div>

          {success && (
            <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Thank you for registering as a donor!
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-red-600 py-3 font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-700 active:scale-[0.99]"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default DonorForm;