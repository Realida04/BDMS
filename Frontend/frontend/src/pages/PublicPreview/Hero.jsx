import { Link } from "react-router-dom";

const Hero = () => { return ( <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-white to-orange-50 flex items-center">

  {/* Background decorations */}
  <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-red-100/60 blur-3xl" />
  <div className="absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-rose-100/60 blur-3xl" />

  <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-28 lg:grid-cols-2 lg:px-12">

    {/* Left Content */}
    <div className="text-center lg:text-left">

      <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-5 py-2 shadow-sm">
        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
        <span className="text-sm font-semibold tracking-wide text-red-600">
          BE SOMEONE'S REASON TO LIVE
        </span>
      </div>

      <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
        A Little
        <span className="text-red-600"> Blood.</span>
        <br />
        A Lot of
        <span className="text-red-600"> Hope.</span>
      </h1>

      <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg lg:mx-0">
        Your one donation can make a lifetime of difference.
        Join our community of heroes and help connect blood donors
        with those who need it most.
      </p>

      {/* Buttons */}
      <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

        <Link
          to="/donor"
          className="group flex items-center justify-center gap-3 rounded-xl bg-red-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl"
        >
          Donate Blood
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>

        <Link
          to="/register"
          className="flex items-center justify-center gap-3 rounded-xl border-2 border-red-200 bg-white px-8 py-4 font-bold text-red-600 transition duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-red-50"
        >
          Request Blood
          <span>♡</span>
        </Link>

      </div>

      {/* Trust message */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm text-gray-500 lg:justify-start">
        <div className="flex items-center gap-2">
          <span className="text-red-500">✓</span>
          Every Donation Matters
        </div>
        <div className="flex items-center gap-2">
          <span className="text-red-500">✓</span>
          Be a Lifesaver
        </div>
      </div>
    </div>

    {/* Right Visual */}
    <div className="relative mx-auto w-full max-w-lg">

      {/* Decorative circles */}
      <div className="absolute inset-5 rounded-full border border-red-200" />
      <div className="absolute inset-12 rounded-full border border-red-100" />

      <div className="relative flex aspect-square items-center justify-center">

        {/* Main card */}
        <div className="relative z-10 flex h-72 w-72 flex-col items-center justify-center rounded-[3rem] bg-gradient-to-br from-red-500 to-rose-800 shadow-2xl shadow-red-300 sm:h-96 sm:w-96">

          <div className="mb-4 text-8xl text-white drop-shadow-lg sm:text-9xl">
            ♥
          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Give Blood
          </h2>

          <p className="mt-3 text-sm font-medium tracking-widest text-red-100">
            GIVE LIFE
          </p>

          <div className="mt-6 rounded-full bg-white/20 px-6 py-2 backdrop-blur-sm">
            <span className="text-sm font-semibold text-white">
              Every Drop Counts
            </span>
          </div>

        </div>

        {/* Floating Card 1 */}
        <div className="absolute -left-2 top-12 z-20 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-2xl text-red-600">
              ♥
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">
                Be a Hero
              </p>
              <p className="text-xs text-gray-500">
                Save a life today
              </p>
            </div>
          </div>
        </div>

        {/* Floating Card 2 */}
        <div className="absolute -bottom-2 right-0 z-20 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-2xl">
              ✚
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">
                Together We Care
              </p>
              <p className="text-xs text-gray-500">
                Every donor matters
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</section>


); };

export default Hero;