import { useEffect, useState } from "react"
import { API_BASE_URL } from "../../lib/api/api"

const tableHead = ["SN", "Blood Group", "Quantity", "Urgency", "Status", "Date"]

const urgencyStyles = {
  normal: "bg-green-100 text-green-800",
  urgent: "bg-yellow-100 text-yellow-800",
  critical: "bg-red-100 text-red-800",
}

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-800",
  Approved: "bg-blue-100 text-blue-800",
  Rejected: "bg-red-100 text-red-800",
  Completed: "bg-green-100 text-green-800",
}

function MyRequest() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [myRequest, setMyRequest] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const token = localStorage.getItem("token")
        if (!token) throw new Error("You are not logged in.")

        const response = await fetch(`${API_BASE_URL}/BloodRequest/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.")
        }
        if (!response.ok) {
          const text = await response.text()
          throw new Error(`Server responded ${response.status}. ${text}`)
        }

        setMyRequest(await response.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const formatDate = (d) => (d ? String(d).slice(0, 10) : "-")

  return (
    <div className="min-h-screen w-full rounded bg-gray-200 p-5 md:p-10">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-red-700">
          My Requests
          {!loading && !error && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({myRequest.length})
            </span>
          )}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          All blood requests you have submitted.
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        {loading && (
          <p className="py-10 text-center text-gray-500">Loading...</p>
        )}

        {!loading && error && (
          <p className="py-10 text-center text-red-600">{error}</p>
        )}

        {!loading && !error && myRequest.length === 0 && (
          <p className="py-10 text-center text-gray-500">No requests found.</p>
        )}

        {!loading && !error && myRequest.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {tableHead.map((item) => (
                    <th
                      key={item}
                      className="px-4 py-3 text-left font-semibold text-gray-600"
                    >
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myRequest.map((item, index) => (
                  <tr
                    key={item.bloodRequestId ?? index}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-red-50 px-2 py-0.5 font-semibold text-red-700">
                        {item.bloodType}
                      </span>
                    </td>
                    <td className="px-4 py-3">{item.quantity}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                          urgencyStyles[item.urgency] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.urgency}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          statusStyles[item.requestStatus] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.requestStatus ?? "-"}
                      </span>
                    </td>
                    <td className="px-4 py-3">{formatDate(item.requestDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyRequest