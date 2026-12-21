import { useNavigate, useLocation, Link } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="flex justify-between items-center px-8 py-4">
<button onClick={() => scrollToSection("home")}>
 <h1 className="text-xl font-bold text-red-600">
          Blood Donor System
        </h1>
</button>
       

        <div className="flex gap-8">
          <button onClick={() => scrollToSection("home")} className="font-bold hover:text-gray-500">
            Home
          </button>

          <button onClick={() => scrollToSection("about")} className="font-bold hover:text-gray-500">
            About
          </button>

          {/* <button onClick={() => scrollToSection("PatientCampaigns")} className="font-bold hover:text-gray-500">
          Campaigns
          </button> */}

          <button onClick={() => navigate("/donor")} className="font-bold hover:text-gray-500">
            Become a Donor
          </button>

          <button onClick={()=>navigate("/login")}className="font-bold hover:text-gray-500">
            Login
          </button>
          <button onClick={()=>navigate("/register")} 
            className="flex items-center justify-center gap-3 rounded-xl border-2 border-red-200 bg-white px-4 py-2 font-bold text-red-600 transition duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-red-50">
            Sign up
          </button>
        </div>

      </div>
    </nav>
  );
}

export default NavBar;