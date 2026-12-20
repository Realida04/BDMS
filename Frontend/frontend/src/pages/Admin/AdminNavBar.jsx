import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../lib/api/api";
import NotificationBell from "./NotificationBell";

function AdminNavBar({ onMenuClick }) {
  const userName = localStorage.getItem("userName") || "Admin";
const navigate = useNavigate()
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good morning";
    if (hours < 18) return "Good afternoon";
    return "Good evening";
  };

  const handleLogout =() =>{
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    localStorage.removeItem("email");
    navigate("/login");
  }

  return (
    <header className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between bg-white px-6 shadow-md">
      <div className="flex justify-between items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Toggle menu"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-red-50"
        >
          <span className="h-0.5 w-5 bg-gray-700" />
          <span className="h-0.5 w-5 bg-gray-700" />
          <span className="h-0.5 w-5 bg-gray-700" />
        </button>
         <p className="font-bold  text-gray-700 hover:cursor-pointer ">
        {getGreeting()}, {userName}
      </p>
      </div>
      <div className="flex justify-around items-center gap-4">
<NotificationBell/>
     <button className="flex items-center justify-center gap-3 rounded-xl border-2 border-red-200 bg-white px-4 py-1 font-bold text-red-600 transition duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-red-50"
     onClick={handleLogout}>
      Logout
     </button>
     </div>
    </header>
  );
}

export default AdminNavBar;