import { useState } from "react";
import { Outlet } from "react-router-dom";
import PatientSidebar from "./PatientSideBar";
import PatientNavBar from "./patientNavBar";

function PatientLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <PatientNavBar
        onMenuClick={() => setSidebarOpen((prev) => !prev)}
      />

      {/* Sidebar */}
      <PatientSidebar open={sidebarOpen} />

      {/* Main Content */}
      <main
        className={`min-h-screen pt-24 p-6 transition-all duration-300 ${
          sidebarOpen ? "ml-56" : "ml-0"
        }`}
      >
        <Outlet />
      </main>

    </div>
  );
}

export default PatientLayout;