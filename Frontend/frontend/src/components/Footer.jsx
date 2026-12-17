function Footer() { return ( <footer className="bg-gradient-to-r from-gray-950 via-rose-950 to-gray-950 px-6 py-8 text-white">

  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

    {/* Brand */}
    <div className="text-center sm:text-left">
      <h3 className="text-lg font-extrabold tracking-wide">
        BDMS<span className="text-red-500">.</span>
      </h3>

      <p className="mt-1 text-sm text-gray-400">
        Made with ♥ by Realida.
      </p>
    </div>

    {/* Copyright */}
    <div className="text-center">
      <p className="text-sm text-gray-400">
        © {new Date().getFullYear()} Blood Donor Management System.
      </p>

      <p className="mt-1 text-xs text-gray-500">
        Every Drop Counts. Every Donor Matters.
      </p>
    </div>

  </div>

  {/* Bottom Border */}
  <div className="mx-auto mt-6 max-w-7xl border-t border-white/10 pt-5 text-center">
    <p className="text-xs text-gray-500">
      Together, we can save lives. ♥
    </p>
  </div>

</footer>


); }

export default Footer;