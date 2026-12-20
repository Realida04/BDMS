import { useEffect, useState } from "react";
import { API_BASE_URL } from "../../lib/api/api";

const TABLE_HEAD = ["SN", "Full Name", "Email", "Phone Number", "Blood Group"];

const TH_CLASS = "px-4 py-3 font-semibold whitespace-nowrap";
const TD_CLASS = "px-4 py-3 text-gray-700 whitespace-nowrap";

function ReceivedList() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [receivedList, setReceivedList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/patient`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error("Error fetching patients");
        }

        setReceivedList(result);
      } catch (err) {
        setError("Error fetching patients. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen w-full rounded bg-gray-100 p-5 md:p-10">
      <h1 className="text-2xl font-bold text-gray-800">Blood Request by Patient</h1>
      <p className="mt-2 text-gray-500">All the blood requests are here.</p>

      <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-gray-800">
          Requests List
          {!loading && !error && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({receivedList.length})
            </span>
          )}
        </h2>

        {loading && (
          <p className="py-10 text-center text-gray-500">Loading...</p>
        )}

        {!loading && error && (
          <p className="py-10 text-center text-red-600">{error}</p>
        )}

        {!loading && !error && receivedList.length === 0 && (
          <p className="py-10 text-center text-gray-500">No requests found.</p>
        )}

        {!loading && !error && receivedList.length > 0 && (
          <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-red-50 text-xs uppercase tracking-wide text-red-900">
                <tr>
                  {TABLE_HEAD.map((head) => (
                    <th key={head} className={TH_CLASS}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {receivedList.map((patient, index) => (
                  <tr
                    key={patient.id ?? index}
                    className="transition-colors duration-150 hover:bg-red-50/50"
                  >
                    <td className={TD_CLASS}>{index + 1}</td>
                    <td className={`${TD_CLASS} font-medium text-gray-800`}>
                      {patient.name}
                    </td>
                    <td className={TD_CLASS}>{patient.email}</td>
                    <td className={TD_CLASS}>{patient.phoneNumber}</td>
                    <td className={TD_CLASS}>{patient.bloodType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReceivedList;