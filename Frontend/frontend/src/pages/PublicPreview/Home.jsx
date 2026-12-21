import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Contact from "../../components/contact";
import Footer from "../../components/Footer";
import About from "./About";
import Hero from "./Hero";
import NavBar from "../../components/Navbar";
import PatientCampaigns from "./campaigns";

function Home() {
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-orange-50">
<NavBar/>
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-20">
        <About />
      </section>

      {/* <section id="campaign" className="scroll-mt-20">
        <PatientCampaigns/>
      </section> */}

      <Footer />
    </div>
  );
}

export default Home;