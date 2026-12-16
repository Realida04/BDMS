import { useState } from "react";
import NavBar from "./Navbar";


const contactInfo = [
  { label: "Phone", value: "+977 98XXXXXXXX", icon: "📞" },
  { label: "Email", value: "info@bdms.com", icon: "✉️" },
  { label: "Address", value: "Kathmandu, Nepal", icon: "📍" },
  { label: "Working Hours", value: "Sun – Fri, 9:00 AM – 5:00 PM", icon: "🕒" },
];

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email";
  if (!values.subject.trim()) errors.subject = "Subject is required";
  if (values.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters";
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

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    // Connect this to your backend or an email service.
    console.log(form);
    setSuccess(true);
    setForm(initialForm);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-rose-50">
      <NavBar/>

      {/* Header */}
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-12 text-center">
        <p className="mx-auto mb-4 inline-block rounded-full bg-red-50 px-5 py-2 text-sm font-semibold text-red-600">
          Get in touch
        </p>
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Contact Us</h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-gray-600">
          Have a question about donating, registering, or partnering with BDMS?
          Send us a message and our team will get back to you.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 pb-20 md:grid-cols-5">
        {/* Contact details */}
        <aside className="space-y-4 md:col-span-2">
          {contactInfo.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-xl">
                {item.icon}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
                  {item.label}
                </p>
                <p className="mt-1 font-medium text-gray-900">{item.value}</p>
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-gradient-to-br from-rose-700 to-pink-900 p-5 text-white">
            <p className="font-semibold">Need blood urgently?</p>
            <p className="mt-1 text-sm text-pink-100">
              Call the emergency number above or submit a blood request from your
              dashboard.
            </p>
          </div>
        </aside>

        {/* Contact form */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 md:col-span-3">
          <form onSubmit={handleSubmit} noValidate className="space-y-5 p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass(errors.name)}
                />
              </Field>

              <Field label="Email" htmlFor="email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass(errors.email)}
                />
              </Field>
            </div>

            <Field label="Subject" htmlFor="subject" error={errors.subject}>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="How can we help?"
                value={form.subject}
                onChange={handleChange}
                className={inputClass(errors.subject)}
              />
            </Field>

            <Field label="Message" htmlFor="message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                className={`${inputClass(errors.message)} resize-none`}
              />
            </Field>

            {success && (
              <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                Thanks for reaching out! We'll reply to you soon.
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-3 font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-700 active:scale-[0.99]"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;