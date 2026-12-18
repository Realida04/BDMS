import { useEffect } from "react";
import { API_BASE_URL } from "../lib/api/api";
import { useState } from "react";

const bloodGroup = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function getStatus (units){
    if(units === 0 ){
        return {label: "Out of Stock", text:"text-gray-500", dot:"bg-gray-400" };

    }

    if(units > 5){
        return {label: "Low Stock",text:"text-amber-600", dot:"bg-amber-500"}
    }
    else{
        return {label:"Available", text:"text-emerald-500", dot:"bg-emerald-300"}
    }
}

const status = getStatus()
function AvailableBloodCard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bloodStock, setBloodStock] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/BloodStock`);
        if (!response.ok) {
          throw new Error("Failed to fetch blood Stock");
        }

        const result = await response.json();
        setBloodStock(Array.isArray(result) ? result : []);
        console.log(result);
      } catch (err) {
        console.log("Error Fetching data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const handleClick = () => {
    console.log("the button is clicked");
  };
  return (
    
<div className="min-h-screen w-full bg-red-50 p-6 md:p-10">

  {/* Page Header */}
  <div className="mb-8">
    <h1 className="text-3xl font-bold text-gray-800">
      Available Blood Stock
    </h1>
    <p className="mt-2 text-gray-500">
      Check available blood groups and request blood when needed.
    </p>
  </div>

  {/* Blood Stock Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

    {bloodStock.map((item, index) => (
      <div
        key={index}
        className="bg-white rounded-2xl shadow-md border border-red-100
        p-6 hover:shadow-xl hover:-translate-y-1
        transition-all duration-300"
      >

        {/* Blood Group and Status */}
        <div className="flex justify-between items-center mb-6">

          <h2 className="text-4xl font-extrabold text-red-600">
            {item.bloodGroup}
          </h2>

          <span className={`flex items-center gap-2 text-xs font-semibold
            px-3 py-2 rounded-full ${status.text}`}>
            <span className={`h-2 w-2 rounded-full ${status.dot}`} />
            {status.label}
          </span>

        </div>

        {/* Quantity */}
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-1">
            Available Units
          </p>

          <p className="text-3xl font-bold text-gray-800">
            {item.quantity}
          </p>
        </div>

        <button
          className="w-full bg-red-600 hover:bg-red-700
          text-white font-semibold py-3 rounded-lg
          transition duration-300 shadow-sm"
          onClick={() => handleClick(item)}
        >
          Request Blood
        </button>

      </div>
    ))}

  </div>
</div>

  );
}
export default AvailableBloodCard;
