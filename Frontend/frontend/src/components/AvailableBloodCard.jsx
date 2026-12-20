import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../lib/api/api";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function getStatus(units) {
  if (units === 0) {
    return { label: "Out of Stock", text: "text-gray-500", dot: "bg-gray-400" };
  }
  if (units <= 5) {
    return { label: "Low Stock", text: "text-amber-600", dot: "bg-amber-500" };
  }
  return { label: "Available", text: "text-emerald-600", dot: "bg-emerald-500" };
}

function AvailableBloodCard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bloodStock, setBloodStock] = useState([]);
const navigate = useNavigate()
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/BloodStock`);
        if (!response.ok) {
          throw new Error("Failed to fetch blood stock");
        }

        const result = await response.json();
        setBloodStock(Array.isArray(result) ? result : []);
      } catch (err) {
        console.log("Error fetching data", err);
        setError("Could not load blood stock. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="p-10 text-gray-500">Loading...</p>;
  if (error) return <p className="p-10 text-red-600">{error}</p>;

  // Add up the quantities for each blood group
  const totals = {};
  for (const item of bloodStock) {
    const key = String(item.bloodGroup ?? "").trim().toUpperCase();
    totals[key] = (totals[key] ?? 0) + Number(item.quantity ?? 0);
  }

  // Always show all eight groups, using 0 for any group with no stock
  const stockCards = BLOOD_GROUPS.map((group) => ({
    group,
    units: totals[group] ?? 0,
  }));

  const handleClick = (group, units) => {
  navigate("/patient/RequestBlood", {
    state: { bloodGroup: group, availableUnits: units },
  });
};

  return (
    <div >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Available Blood Stock</h1>
        <p className="mt-2 text-gray-500">
          Check available blood groups and request blood when needed.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stockCards.map(({ group, units }) => {
          const status = getStatus(units);

          return (
            <div
              key={group}
              className="rounded-2xl border border-red-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-4xl font-extrabold text-red-600">{group}</h2>

                <span
                  className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${status.text}`}
                >
                  <span className={`h-2 w-2 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
              </div>

              <div className="mb-6">
                <p className="mb-1 text-sm text-gray-500">Available Units</p>
                <p className="text-3xl font-bold text-gray-800">{units}</p>
              </div>

              <button
                onClick={()=>handleClick(group, units)}
                className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white shadow-sm transition duration-300 hover:bg-red-700"
              >
                Request Blood
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AvailableBloodCard;