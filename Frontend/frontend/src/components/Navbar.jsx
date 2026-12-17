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
          <button onClick={() => scrollToSection("home")}>
            Home
          </button>

          <button onClick={() => scrollToSection("about")}>
            About
          </button>

          <button onClick={() => scrollToSection("contact")}>
            Contact
          </button>

          <button onClick={() => navigate("/donor")}>
            Become a Donor
          </button>
        </div>

      </div>
    </nav>
  );
}

export default NavBar;