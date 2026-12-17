const founders = [ { role: "Founder", name: "Realida" }, { role: "Co-founder", name: "Subina Gurung" }, ];

const values = [ { icon: "♥", title: "Our Mission", text: "Make sure no one waits too long for blood. We aim to connect donors with people who need lifesaving support.", }, { icon: "✦", title: "Our Promise", text: "Donor information is private and used only for matching and contact. We value trust, safety and transparency.", }, { icon: "♧", title: "Our Community", text: "Every donor, whether first-time or regular, is part of a caring community working together to save lives.", }, ];

function About() { return ( <div className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-orange-50">

  {/* Background decorations */}
  <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-red-100/50 blur-3xl" />
  <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

  <div className="relative z-10">

    {/* About Introduction */}
    <section className="mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-red-500" />
        <span className="text-sm font-semibold tracking-widest text-red-600">
          GET TO KNOW US
        </span>
      </div>

      <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
        Every Life Has a Story.
        <br />
        <span className="text-red-600">We Help Save It.</span>
      </h1>

      <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
        The Blood Donor Management System is a platform that brings
        blood banks, hospitals and volunteer donors together. We make
        it easier to find matching donors, manage donation records and
        respond to urgent blood requests.
      </p>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-gray-500">
        Our goal is simple: make blood donation simpler, faster and
        more reliable for everyone.
      </p>

    </section>

    {/* Mission and Values */}
    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-12">

      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-600">
          What Drives Us
        </p>

        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Our Mission & Values
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-500">
          Built on compassion, trust and the belief that every
          donation can make a difference.
        </p>
      </div>

      <div className="grid gap-7 md:grid-cols-3">

        {values.map((item, index) => (
          <div
            key={item.title}
            className="group rounded-3xl border border-red-100 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-red-200 hover:shadow-xl hover:shadow-red-100"
          >

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-800 text-2xl text-white shadow-lg shadow-red-200 transition group-hover:scale-110">
              {item.icon}
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-red-500">
              0{index + 1}
            </p>

            <h3 className="text-xl font-bold text-gray-900">
              {item.title}
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              {item.text}
            </p>

          </div>
        ))}

      </div>
    </section>

    {/* Who We Are */}
    <section className="mx-auto max-w-6xl px-6 pb-24 lg:px-12">

      <div className="overflow-hidden rounded-[2rem] border border-red-100 bg-white/90 shadow-xl shadow-red-100/50">

        <div className="grid md:grid-cols-2">

          {/* Left Content */}
          <div className="bg-gradient-to-br from-red-600 to-rose-900 p-8 text-white sm:p-12">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
              ♥
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-100">
              The People Behind It
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Who We Are
            </h2>

            <p className="mt-6 leading-8 text-red-100">
              We believe that saving lives starts with connecting
              people. Our team is dedicated to building a platform
              where donors and people in need can find each other
              more easily.
            </p>

            <p className="mt-5 leading-8 text-red-100">
              Together, we want to create a community where kindness
              becomes action and every donor has the opportunity
              to make a difference.
            </p>

          </div>

          {/* Right Content */}
          <div className="p-8 sm:p-12">

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-600">
              Meet Our Team
            </p>

            <h3 className="text-2xl font-extrabold text-gray-900">
              The Founders
            </h3>

            <div className="mt-8 space-y-5">

              {founders.map((person) => (
                <div
                  key={person.role}
                  className="flex items-center gap-5 rounded-2xl border border-red-100 bg-gradient-to-r from-rose-50 to-orange-50 p-5 transition hover:shadow-md"
                >

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-800 text-xl font-bold text-white shadow-md">
                    {person.name.charAt(0)}
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                      {person.role}
                    </p>

                    <p className="mt-1 text-lg font-bold text-gray-900">
                      {person.name}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            <div className="mt-8 rounded-2xl bg-red-50 p-5">
              <p className="font-semibold leading-7 text-red-800">
                "Together, we can turn a simple act of kindness
                into a reason for someone to live."
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>

  </div>
</div>


); }

export default About;