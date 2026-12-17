import { useState } from "react";

const contactInfo = [ { label: "Phone", value: "+977 98XXXXXXXX", icon: "☎" }, { label: "Email", value: "info@bdms.com", icon: "✉" }, { label: "Address", value: "Kathmandu, Nepal", icon: "⌖" }, { label: "Working Hours", value: "Sun – Fri, 9:00 AM – 5:00 PM", icon: "◷" }, ];

const initialForm = { name: "", email: "", subject: "", message: "", };

function validate(values) { const errors = {};

if (!values.name.trim()) errors.name = "Name is required";

if (!/^\S+@\S+.\S+$/.test(values.email)) errors.email = "Enter a valid email";

if (!values.subject.trim()) errors.subject = "Subject is required";

if (values.message.trim().length < 10) errors.message = "Message should be at least 10 characters";

return errors; }

const inputClass = (hasError) =>   `w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 transition-all duration-200 outline-none focus:ring-4 ${
hasError
? "border-red-400 focus:border-red-500 focus:ring-red-100"
: "border-gray-200 hover:border-red-200 focus:border-red-500 focus:ring-red-100"
}`;

function Field({ label, htmlFor, error, children }) { return ( <div className="space-y-2"> <label
htmlFor={htmlFor}
className="block text-sm font-semibold text-gray-700"
> {label} <span className="ml-1 text-red-500">*</span> </label>

  {children}

  {error && (
    <p className="flex items-center gap-1 text-xs font-medium text-red-600">
      <span>!</span> {error}
    </p>
  )}
</div>


); }

function Contact() { const [form, setForm] = useState(initialForm);
   const [errors, setErrors] = useState({}); 
   const [success, setSuccess] = useState(false);

const handleChange = (e) => { const { name, value } = e.target;

setForm((prev) => ({ ...prev, [name]: value }));
setErrors((prev) => ({ ...prev, [name]: undefined }));
setSuccess(false);


};

const handleSubmit = (e) => { e.preventDefault();

const validationErrors = validate(form);
setErrors(validationErrors);

if (Object.keys(validationErrors).length > 0) {
  setSuccess(false);
  return;
}

console.log(form);
setSuccess(true);
setForm(initialForm);


};

return ( <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-white to-orange-50">

  {/* Background decorations */}
  <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-red-100/50 blur-3xl" />
  <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

  <div className="relative z-10">

    {/* Contact Hero */}
    <section className="mx-auto max-w-4xl px-6 pb-14 pt-24 text-center">

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-red-500" />
        <span className="text-sm font-semibold tracking-widest text-red-600">
          WE ARE HERE TO HELP
        </span>
      </div>

      <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
        Let's Start a
        <br />
        <span className="text-red-600">Conversation.</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
        Have questions about blood donation, registration or our
        platform? We'd love to hear from you. Reach out to us
        and let's make a difference together.
      </p>

    </section>

    {/* Contact Content */}
    <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 lg:grid-cols-5 lg:px-12">

      {/* Contact Information */}
      <aside className="space-y-5 lg:col-span-2">

        <div className="mb-7">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-600">
            Get in Touch
          </p>

          <h2 className="text-2xl font-extrabold text-gray-900">
            Contact Information
          </h2>

          <p className="mt-3 leading-7 text-gray-500">
            Find us through any of the following contact details.
            Our team is happy to assist you.
          </p>
        </div>

        {contactInfo.map((item) => (
          <div
            key={item.label}
            className="group flex items-center gap-4 rounded-2xl border border-red-100 bg-white/90 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-100"
          >

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-800 text-xl text-white shadow-md shadow-red-200 transition group-hover:scale-110">
              {item.icon}
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                {item.label}
              </p>

              <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                {item.value}
              </p>
            </div>

          </div>
        ))}

        {/* Emergency Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 to-rose-900 p-7 text-white shadow-xl shadow-red-200">

          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />

          <div className="relative z-10">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl">
              ♥
            </div>

            <h3 className="text-xl font-extrabold">
              Need Blood Urgently?
            </h3>

            <p className="mt-3 text-sm leading-7 text-red-100">
              If you need blood, use our blood request system
              to connect with potential donors.
            </p>

            <p className="mt-5 text-sm font-bold text-white">
              Every Second Matters. Save Lives. ♥
            </p>

          </div>
        </div>

      </aside>

      {/* Contact Form */}
      <div className="overflow-hidden rounded-3xl border border-red-100 bg-white shadow-xl shadow-red-100/50 lg:col-span-3">

        {/* Form Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-red-600 to-rose-900 px-6 py-8 text-white sm:px-10">

          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative z-10">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl">
              ✉
            </div>

            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Send Us a Message
            </h2>

            <p className="mt-3 text-sm leading-6 text-red-100">
              Fill out the form below and let us know how we can help.
            </p>

          </div>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 p-6 sm:p-10"
        >

          <div className="grid gap-5 sm:grid-cols-2">

            <Field label="Full Name" htmlFor="contact-name" error={errors.name}>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                className={inputClass(errors.name)}
              />
            </Field>

            <Field label="Email Address" htmlFor="contact-email" error={errors.email}>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className={inputClass(errors.email)}
              />
            </Field>

          </div>

          <Field label="Subject" htmlFor="contact-subject" error={errors.subject}>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              value={form.subject}
              onChange={handleChange}
              className={inputClass(errors.subject)}
            />
          </Field>

          <Field label="Your Message" htmlFor="contact-message" error={errors.message}>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              placeholder="Write your message here..."
              value={form.message}
              onChange={handleChange}
              className={`${inputClass(errors.message)} resize-none`}
            />
          </Field>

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
                  Message validated successfully!
                </p>

                <p className="mt-1 text-sm text-green-700">
                  Thank you for reaching out. We appreciate your message.
                </p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="border-t border-gray-100 pt-6">

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-800 py-4 font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.99]"
            >
              Send Message
              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              We value your feedback and appreciate you contacting BDMS.
            </p>

          </div>

        </form>
      </div>

    </section>

  </div>
</div>


); }

export default Contact;