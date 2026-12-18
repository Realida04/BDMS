import DonorForm from "../../components/DonorForm";
import NavBar from "../../components/Navbar";

function Donor() { return ( <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-white to-orange-50">
  <NavBar/>

  {/* Background decorations */}
  <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-red-100/50 blur-3xl" />
  <div className="absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

  <div className="relative z-10">

    {/* Donor Hero Section */}
    <section className="px-6 pb-12 pt-28 text-center">

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2 shadow-sm">
        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
        <span className="text-sm font-semibold tracking-widest text-red-600">
          BECOME A LIFESAVER
        </span>
      </div>

      <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
        Your Blood Can
        <br />
        <span className="text-red-600">Save a Life.</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
        Every donation brings hope to someone in need. Join our
        community of heroes and take the first step towards
        making a difference.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-gray-500">
        <span className="flex items-center gap-2">
          <span className="text-red-500">♥</span>
          Help Save Lives
        </span>

        <span className="flex items-center gap-2">
          <span className="text-red-500">✓</span>
          Be a Volunteer
        </span>

        <span className="flex items-center gap-2">
          <span className="text-red-500">✦</span>
          Make a Difference
        </span>
      </div>

    </section>

    {/* Donor Form Section */}
    <section className="mx-auto max-w-5xl px-5 pb-24">

      <div className="overflow-hidden rounded-3xl border border-red-100 bg-white/90 shadow-xl shadow-red-100/50 backdrop-blur-sm">

        {/* Form Header */}
        {/* <div className="bg-gradient-to-r from-red-600 to-rose-900 px-6 py-8 text-center text-white sm:px-10">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
            ♥
          </div>

          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Become a Blood Donor
          </h2>

          <p className="mt-3 text-sm leading-6 text-red-100 sm:text-base">
            Fill in your information below to join our
            lifesaving donor community.
          </p>

        </div> */}

        {/* Existing Donor Form */}
        <div className="p-5 sm:p-8 md:p-10">
          <DonorForm />
        </div>

      </div>

      {/* Bottom Message */}
      <div className="mt-8 text-center">
        <p className="text-sm font-medium text-gray-500">
          A small act of kindness can make a lifetime of difference.
        </p>
        <p className="mt-2 text-lg font-bold text-red-600">
          Give Blood. Give Hope. Save Lives. ♥
        </p>
      </div>

    </section>

  </div>
</div>


); }

export default Donor;