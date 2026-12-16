import NavBar from "../../components/Navbar";

const founders = [
  { role: "Founder", name: "Realida" },
  { role: "Co-founder", name: "Subina Gurung" },
];

const values = [
  {
    title: "Our Mission",
    text: "Make sure no one waits too long for blood.",
    highlight: true,
  },
  {
    title: "Our Promise",
    text: "Donor information is private and used only for matching and contact.",
  },
  {
    title: "Our Community",
    text: "Every donor, whether first-time or regular, is part of the lifesaving effort.",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-rose-50">
      <NavBar />

      {/* Intro */}
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-12 text-center">
        <p className="mx-auto mb-4 inline-block rounded-full bg-red-50 px-5 py-2  font-semibold  text-red-400">
          About us
        </p>
        <h2 className="text-3xl font-bold text-gray-900 ">Blood Donor Management System</h2> 
        <p className="mt-5 leading-relaxed text-gray-600">
          The Blood Donor Management System is a central platform that helps blood
          banks, hospitals and volunteer donors work together. It records every
          donor's blood group, eligibility and donation history, and alerts matching
          donors when stock runs low or an urgent request is made.
        </p>
        <p className="mt-4 leading-relaxed text-gray-600">
          Our goal is to make blood donation simpler, faster, and more reliable for
          everyone involved.
        </p>
      </section>

      {/* Mission and Values */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 md:text-3xl">
          Our Mission and Goals
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.title}
              className= "bg-gradient-to-br from-rose-700 to-pink-900 text-white rounded-lg px-6 py-5 "
              
            >
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p
                className="mt-3 leading-relaxed 
                  text-pink-100" 
          
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-100 md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">Who We Are</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {founders.map((person) => (
              <div
                key={person.role}
                className="flex items-center gap-4 rounded-2xl bg-orange-50 p-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-lg font-bold text-white">
                  {person.name.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
                    {person.role}
                  </p>
                  <p className="font-semibold text-gray-900">{person.name}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 leading-relaxed text-gray-600">
            The Blood Donor Management System is built to connect donors with people
            in need of blood, so that more lives can be saved.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;