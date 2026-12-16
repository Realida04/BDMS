import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import NavBar from "../../components/Navbar";
import Contact from "../../components/contact";
import About from "./About";

const Hero = () => {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />

      {/* Hero Section */}
      <section className="min-h-screen flex justify-center items-center bg-red-50">
        <div className="max-w-3xl mx-auto text-center px-4 ">
          <p className="mb-4 font-semibold uppercase tracking-widest text-red-600">
            Donate Blood, Save Lives
          </p>

          <p className="text-4xl md:text-5xl lg:text-6xl font-bold  text-gray-900">
            Every Drop<span className="text-red-900"> Counts.</span>
          </p>
          <br />
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
            Every Donor
            <span className="text-red-900"> Matters.</span>
          </p>

          <p className="mb-8 text-sm  md:text-xl leading-relaxed text-gray-500 ">
            Together, we can make a difference.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/donor"
              className="w-full sm:w-auto rounded-lg bg-red-600 px-7 py-3 font-semibold text-white hover:bg-red-700 transition duration-300 shadow-md"
            >
              I want to Donate
            </Link>

            <Link
              to="/register"
              className="w-full sm:w-auto rounded-lg border border-red-600 px-7 py-3 font-semibold text-red-600 hover:bg-red-50 transition duration-300"
            >
              I need Blood
            </Link>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
};

export default Hero;
