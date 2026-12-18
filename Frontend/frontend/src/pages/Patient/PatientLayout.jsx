import { useState } from "react";
import PatientNavBar from "./patientNavBar";
import PatientSidebar from "./PatientSideBar";


function PatientLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      <PatientNavBar onMenuClick={() => setSidebarOpen((prev) => !prev)} />
      <PatientSidebar open={sidebarOpen} />

      <main
        className={`p-8 pt-24 transition-all duration-300 ${
          sidebarOpen ? "ml-56" : "ml-0"
        }`}
      >
        {children}
      </main>
    </div>
  );
}

export default PatientLayout;