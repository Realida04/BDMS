import { useEffect, useMemo, useState } from "react"
import { API_BASE_URL } from "../../lib/api/api"

const STATUSES = ["Pending", "Approved", "Rejected", "Completed"]

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-800",
  Approved: "bg-blue-100 text-blue-800",
  Rejected: "bg-red-100 text-red-800",
  Completed: "bg-green-100 text-green-800",
}

const urgencyStyles = {
  normal: "bg-green-100 text-green-800",
  urgent: "bg-yellow-100 text-yellow-800",
  critical: "bg-red-100 text-red-800",
}

const badge = (classes, text) => (
  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${classes}`}>
    {text ?? "-"}
  </span>
)

function BloodRequestManagement() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [busyId, setBusyId] = useState(null)
  const [selected, setSelected] = useState(null)

  const loadRequests = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/BloodRequest`)
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setRequests(await res.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRequests()
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return requests.filter((r) => {
      const matchesStatus = statusFilter === "All" || r.requestStatus === statusFilter
      const matchesSearch =
        !q ||
        [r.name, r.email, r.phone, r.bloodType]
          .some((v) => String(v ?? "").toLowerCase().includes(q))
      return matchesStatus && matchesSearch
    })
  }, [requests, search, statusFilter])

  const counts = useMemo(() => {
    const result = { total: requests.length }
    STATUSES.forEach((s) => {
      result[s] = requests.filter((r) => r.requestStatus === s).length
    })
    return result
  }, [requests])

  const updateStatus = async (request, newStatus) => {
    setBusyId(request.bloodRequestId)
    setActionError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/BloodRequest/${request.bloodRequestId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...request, requestStatus: newStatus }),
      })
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setRequests((prev) =>
        prev.map((r) =>
          r.bloodRequestId === request.bloodRequestId ? { ...r, requestStatus: newStatus } : r
        )
      )
      setSelected((s) => (s && s.bloodRequestId === request.bloodRequestId ? { ...s, requestStatus: newStatus } : s))
    } catch (err) {
      setActionError(`Could not update status. ${err.message}`)
    } finally {
      setBusyId(null)
    }
  }

  const deleteRequest = async (request) => {
    if (!window.confirm(`Delete the request from ${request.name ?? "this donor"}? This cannot be undone.`)) return
    setBusyId(request.bloodRequestId)
    setActionError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/BloodRequest/${request.bloodRequestId}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setRequests((prev) => prev.filter((r) => r.bloodRequestId !== request.bloodRequestId))
      setSelected(null)
    } catch (err) {
      setActionError(`Could not delete request. ${err.message}`)
    } finally {
      setBusyId(null)
    }
  }

  const statCards = [
    { label: "Total", value: counts.total },
    { label: "Pending", value: counts.Pending },
    { label: "Approved", value: counts.Approved },
    { label: "Completed", value: counts.Completed },
  ]

  return (
    <div className="min-h-screen w-full bg-gray-100 p-5 md:p-10">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-red-700">Blood Request Management</h3>
          <p className="mt-1 text-sm text-gray-500">Review, approve, and manage all blood requests.</p>
        </div>
        <button
          onClick={loadRequests}
          className="self-start rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Refresh
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{card.value ?? 0}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center">
          <input
            type="text"
            placeholder="Search by name, email, phone, or blood type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-4 focus:ring-red-100 md:max-w-sm"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-4 focus:ring-red-100"
          >
            <option value="All">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className="text-sm text-gray-500 md:ml-auto">
            Showing {filtered.length} of {requests.length}
          </span>
        </div>

        {actionError && (
          <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-800">{actionError}</div>
        )}

        {loading && <p className="py-10 text-center text-gray-500">Loading...</p>}

        {!loading && error && (
          <p className="py-10 text-center text-red-600">Could not load requests. {error}</p>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="py-10 text-center text-gray-500">No requests match your filters.</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {["ID", "Name", "Blood Type", "Qty", "Urgency", "Status", "Date", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((r) => (
                  <tr key={r.bloodRequestId} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{r.bloodRequestId}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{r.name ?? "-"}</td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-red-50 px-2 py-0.5 font-semibold text-red-700">
                        {r.bloodType}
                      </span>
                    </td>
                    <td className="px-4 py-3">{r.quantity}</td>
                    <td className="px-4 py-3">{badge(urgencyStyles[r.urgency] || "bg-gray-100 text-gray-700", r.urgency)}</td>
                    <td className="px-4 py-3">{badge(statusStyles[r.requestStatus] || "bg-gray-100 text-gray-700", r.requestStatus)}</td>
                    <td className="px-4 py-3">{r.requestDate ? String(r.requestDate).slice(0, 10) : "-"}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setSelected(r)}
                          className="rounded-md border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
                        >
                          View
                        </button>
                        <select
                          value={r.requestStatus ?? ""}
                          disabled={busyId === r.bloodRequestId}
                          onChange={(e) => updateStatus(r, e.target.value)}
                          className="rounded-md border border-gray-300 px-2 py-1 text-xs disabled:opacity-50"
                        >
                          <option value="" disabled>Set status</option>
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => deleteRequest(r)}
                          disabled={busyId === r.bloodRequestId}
                          className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-lg font-semibold text-gray-900">Request #{selected.bloodRequestId}</h4>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <dl className="grid grid-cols-2 gap-4 text-sm">
              {[
                ["Name", selected.name],
                ["Email", selected.email],
                ["Phone", selected.phone],
                ["Age", selected.age],
                ["Blood Type", selected.bloodType],
                ["Quantity", selected.quantity],
                ["Urgency", selected.urgency],
                ["Status", selected.requestStatus],
                ["Date", selected.requestDate ? String(selected.requestDate).slice(0, 10) : null],
                ["Hospital ID", selected.hospitalId],
                ["Patient ID", selected.patientId],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-gray-50 p-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</dt>
                  <dd className="mt-1 font-medium text-gray-900">{value ?? "-"}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                onClick={() => updateStatus(selected, "Approved")}
                disabled={busyId === selected.bloodRequestId}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                Approve
              </button>
              <button
                onClick={() => updateStatus(selected, "Rejected")}
                disabled={busyId === selected.bloodRequestId}
                className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600 disabled:opacity-50"
              >
                Reject
              </button>
              <button
                onClick={() => updateStatus(selected, "Completed")}
                disabled={busyId === selected.bloodRequestId}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
              >
                Mark Completed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BloodRequestManagement