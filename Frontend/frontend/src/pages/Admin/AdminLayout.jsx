import AdminSidebar from "./AdminSidebar";
import AdminNavBar from "./AdminNavBar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavBar
        onMenuClick={() => setSidebarOpen((prev) => !prev)}
      />

      <AdminSidebar open={sidebarOpen} />

      <main
        className={`p-8 pt-24 transition-all duration-300 ${
          sidebarOpen ? "ml-56" : "ml-0"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;