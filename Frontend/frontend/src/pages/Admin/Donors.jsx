import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../../lib/api/api";

const TABLE_HEAD = [
  "SN",
  "Full Name",
  "Blood Group",
  "Email",
  "Phone Number",
  "Gender",
  "Age",
  "Address",
];

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200";

const TH_CLASS = "px-4 py-3 font-semibold whitespace-nowrap";
const TD_CLASS = "px-4 py-3 text-gray-700 whitespace-nowrap";

function Donors() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [donors, setDonors] = useState([]);

  const [search, setSearch] = useState("");
  const [bloodFilter, setBloodFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/Donor`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error("Error fetching data");
        }

        setDonors(result);
      } catch (err) {
        setError("Error fetching data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Build filter options from the data itself
  const bloodGroups = useMemo(
    () => [...new Set(donors.map((d) => d.BloodType).filter(Boolean))].sort(),
    [donors]
  );

  const genders = useMemo(
    () => [...new Set(donors.map((d) => d.gender).filter(Boolean))].sort(),
    [donors]
  );

  const filteredDonors = useMemo(() => {
    const term = search.trim().toLowerCase();

    return donors.filter((donor) => {
      const matchesSearch =
        !term ||
        [donor.name, donor.email, donor.phoneNumber, donor.address].some((value) =>
          String(value ?? "").toLowerCase().includes(term)
        );

      const matchesBlood =
        bloodFilter === "All" || donor.BloodType === bloodFilter;

      const matchesGender =
        genderFilter === "All" || donor.gender === genderFilter;

      return matchesSearch && matchesBlood && matchesGender;
    });
  }, [donors, search, bloodFilter, genderFilter]);

  const hasActiveFilters =
    search.trim() !== "" || bloodFilter !== "All" || genderFilter !== "All";

  const resetFilters = () => {
    setSearch("");
    setBloodFilter("All");
    setGenderFilter("All");
  };

  return (
    <div className="min-h-screen w-full rounded bg-gray-100 p-5 md:p-10">
      <h1 className="text-2xl font-bold text-gray-800">Donor Management</h1>
      <p className="mt-2 text-gray-500">
        All the Registered Donors are here.
      </p>

      <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="font-semibold text-gray-800">
            Donors List
            {!loading && !error && (
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({filteredDonors.length} of {donors.length})
              </span>
            )}
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row md:w-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, address..."
              className={`${INPUT_CLASS} sm:w-72`}
            />

            <select
              value={bloodFilter}
              onChange={(e) => setBloodFilter(e.target.value)}
              className={`${INPUT_CLASS} sm:w-40`}
            >
              <option value="All">All Blood Groups</option>
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className={`${INPUT_CLASS} sm:w-36`}
            >
              <option value="All">All Genders</option>
              {genders.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {loading && (
          <p className="py-10 text-center text-gray-500">Loading...</p>
        )}

        {!loading && error && (
          <p className="py-10 text-center text-red-600">{error}</p>
        )}

        {!loading && !error && donors.length === 0 && (
          <p className="py-10 text-center text-gray-500">No donors found.</p>
        )}

        {!loading && !error && donors.length > 0 && filteredDonors.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No donors match your search or filters.
          </p>
        )}

        {!loading && !error && filteredDonors.length > 0 && (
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
                {filteredDonors.map((donor, index) => (
                  <tr
                    key={donor.id ?? index}
                    className="transition-colors duration-150 hover:bg-red-50/50"
                  >
                    <td className={TD_CLASS}>{index + 1}</td>
                    <td className={`${TD_CLASS} font-medium text-gray-800`}>
                      {donor.name}
                    </td>
                    <td className={TD_CLASS}>{donor.bloodType}</td>
                    <td className={TD_CLASS}>{donor.email}</td>
                    <td className={TD_CLASS}>{donor.phoneNumber}</td>
                    <td className={TD_CLASS}>{donor.gender}</td>
                    <td className={TD_CLASS}>{donor.age}</td>
                    <td className={`${TD_CLASS} whitespace-normal`}>
                      {donor.address}
                    </td>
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

export default Donors;