import { NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/donors", label: "Donors" },
  // { to: "/admin/receivedList", label: "Blood Request" },
    { to: "/admin/bloodRequestManagement", label: "Blood Request Management" },
   { to: "/admin/receiverManagement", label: "Receiver Management" },
   { to: "/admin/receiverManagement", label: "Receiver Management" },
   { to: "/admin/bloodCampaign", label: "Blood campaign" },
   { to: "/admin/reports", label: "Reports" },

     
  
];

function AdminSidebar({ open }) {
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
      className={`fixed left-0 top-16 flex h-[calc(100vh-4rem)] w-56 flex-col border-r border-gray-200 bg-white p-4 transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <nav className="flex-1 space-y-1">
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
        onClick={handleLogout}
        className="rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
      >
       settings
      </button>
    </aside>
  );
}

export default AdminSidebar;