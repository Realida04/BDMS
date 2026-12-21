
import { NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/patient", label: "Dashboard", end: true },
  {to:"/patient/RequestBlood", label:"Request Blood"},
  {to:"/patient/MyRequest" , label:"My Request"},
  // {to:"/patient/patientcampaign", label:"Campaigns"},
  {to:"/patient/MyProfile", label:"My Profile"},
  
];

function PatientSidebar({ open }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <aside
      className={`fixed left-0 top-16 z-40 flex h-[calc(100vh-4rem)] w-56 flex-col border-r border-gray-300 rounded bg-white p-4 transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-red-600 text-white"
                  : "text-gray-700 hover:bg-red-50"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => navigate("/patient/settings")}
        className="mb-2 rounded-lg px-4 py-3 text-left text-sm font-semibold text-gray-700 hover:bg-gray-100"
      >
        Settings
      </button>

      <button
        onClick={handleLogout}
        className="rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
      >
        Logout
      </button>
    </aside>
  );
}

export default PatientSidebar;
