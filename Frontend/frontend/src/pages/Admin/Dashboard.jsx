import { Search } from "lucide-react";
import Card from "../../components/card";
import TotalPatient from "../../components/TotalPatient";
import BloodRequest from "../../components/BloodRequest";

function Dashboard() {
  return (
    <div className="min-h-screen w-full rounded bg-gray-100 p-5 md:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-red-900">Admin Dashboard</h2>

        <div className="relative w-full sm:w-96">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search Here"
            className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-gray-700 shadow-sm outline-none transition-all duration-200 focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        <Card />
        {/* <TotalPatient /> */}
        <BloodRequest/>
      </div>
    </div>
  );
}

export default Dashboard;