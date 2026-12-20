import { useEffect, useState } from "react";
import { Users, Droplet, HeartHandshake, Clock } from "lucide-react";
import { API_BASE_URL } from "../lib/api/api";

const themes = {
  red: {
    wrap: "bg-red-50",
    icon: "text-red-600",
    value: "text-red-900",
    label: "text-red-700",
  },
  orange: {
    wrap: "bg-orange-50",
    icon: "text-orange-600",
    value: "text-orange-900",
    label: "text-orange-700",
  },
  green: {
    wrap: "bg-green-50",
    icon: "text-green-700",
    value: "text-green-900",
    label: "text-green-700",
  },
  blue: {
    wrap: "bg-blue-50",
    icon: "text-blue-600",
    value: "text-blue-900",
    label: "text-blue-700",
  },
};

function Card() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/summary/summary`);

        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const result = await response.json();
        setSummary(result);
      } catch (err) {
        console.error("Error fetching summary:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      label: "Total Donors",
      value: summary.totalDonors,
      icon: Users,
      theme: themes.red,
    },
    {
      label: "Blood Requests",
      value: summary.totalBloodRequest,
      icon: Droplet,
      theme: themes.orange,
    },
    {
      label: "Total Blood Received",
      value: summary.totalBloodReceived,
      icon: HeartHandshake,
      theme: themes.green,
    },
    {
      label: "Total patients",
      value: summary.totalPatient,
      icon: Clock,
      theme: themes.blue,
    },
  ];

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Dashboard Overview</h2>
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          Admin
        </span>
      </div>

      <p className="mt-1 text-sm text-gray-500">
        Welcome back! Here's what's happening today.
      </p>

      {loading && (
        <p className="py-10 text-center text-gray-500">Loading...</p>
      )}

      {!loading && error && (
        <p className="py-10 text-center text-red-600">{error}</p>
      )}

      {!loading && !error && (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex flex-col gap-2 rounded-xl p-4 transition-shadow duration-200 hover:shadow-md ${item.theme.wrap}`}
              >
                <Icon className={`h-5 w-5 ${item.theme.icon}`} />
                <p className={`text-3xl font-bold ${item.theme.value}`}>
                  {item.value ?? 0}
                </p>
                <p className={`text-sm ${item.theme.label}`}>{item.label}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Card;