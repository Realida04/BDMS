import { useEffect, useState } from "react";
import { API_BASE_URL } from "../lib/api/api";

const tableHead = ["SN", "Full Name", "Phone Number", "Blood Group"];

function TotalPatient() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/Patient`);

        if (!response.ok) {
          throw new Error("Error fetching patients");
        }

        const result = await response.json();
        setPatients(result);
      } catch (err) {
        console.error("Error fetching patients:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900">Total Patients</h1>
        {!loading && !error && (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            {patients.length} {patients.length === 1 ? "patient" : "patients"}
          </span>
        )}
      </div>

      {loading && (
        <p className="py-10 text-center text-gray-500">Loading...</p>
      )}

      {!loading && error && (
        <p className="py-10 text-center text-red-600">{error}</p>
      )}

      {!loading && !error && patients.length === 0 && (
        <p className="py-10 text-center text-gray-500">No patients found.</p>
      )}

      {!loading && !error && patients.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-red-50 text-xs uppercase tracking-wide text-red-900">
              <tr>
                {tableHead.map((head) => (
                  <th key={head} className="px-4 py-3 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {patients.map((item, index) => (
                <tr
                  key={item.id ?? index}
                  className="transition-colors duration-150 hover:bg-red-50/50"
                >
                  <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {item.name}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{item.phoneNumber}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
                      {item.bloodType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TotalPatient;