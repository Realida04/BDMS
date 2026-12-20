import { useEffect, useMemo, useState } from "react"
import { API_BASE_URL } from "../../lib/api/api"
import { authHeaders } from "../../lib/api/auth"

const ENDPOINT = `${API_BASE_URL}/Patient`

const columns = [
  { key: "patientId", label: "ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phoneNumber", label: "Phone" },
//   { key: "Age", label: "Age" },
  { key: "bloodType", label: "Blood Group" },
]

const detailFields = [
  { key: "patientId", label: "Patient ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "Age", label: "Age" },
  { key: "bloodType", label: "Blood Group" },
  { key: "address", label: "Address" },
]

const getId = (p) => p.patientId ?? p.PatientId

function ReceiverManagement() {
  const [receivers, setReceivers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [search, setSearch] = useState("")
  const [busyId, setBusyId] = useState(null)
  const [selected, setSelected] = useState(null)

  const loadReceivers = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(ENDPOINT, { headers: authHeaders() })
      if (res.status === 401) throw new Error("Your session has expired. Please log in again.")
      if (res.status === 403) throw new Error("You do not have permission to view receivers.")
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setReceivers(await res.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReceivers()
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return receivers
    return receivers.filter((p) =>
      [p.name, p.email, p.phone, p.bloodType].some((v) =>
        String(v ?? "").toLowerCase().includes(q)
      )
    )
  }, [receivers, search])

  const deleteReceiver = async (receiver) => {
    const id = getId(receiver)
    if (!window.confirm(`Delete receiver ${receiver.name ?? id}? This cannot be undone.`)) return

    setBusyId(id)
    setActionError(null)
    try {
      const res = await fetch(`${ENDPOINT}/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      })
      if (res.status === 401) throw new Error("Your session has expired. Please log in again.")
      if (res.status === 403) throw new Error("You do not have permission to delete receivers.")
      if (!res.ok) throw new Error(`Server responded ${res.status}`)

      setReceivers((prev) => prev.filter((p) => getId(p) !== id))
      setSelected(null)
    } catch (err) {
      setActionError(`Could not delete receiver. ${err.message}`)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gray-100 p-5 md:p-10">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-red-700">Receiver Management</h3>
          <p className="mt-1 text-sm text-gray-500">View and manage all registered receivers.</p>
        </div>
        <button
          onClick={loadReceivers}
          className="self-start rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Refresh
        </button>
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
          <span className="text-sm text-gray-500 md:ml-auto">
            Showing {filtered.length} of {receivers.length}
          </span>
        </div>

        {actionError && (
          <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-800">{actionError}</div>
        )}

        {loading && <p className="py-10 text-center text-gray-500">Loading...</p>}

        {!loading && error && (
          <p className="py-10 text-center text-red-600">Could not load receivers. {error}</p>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="py-10 text-center text-gray-500">No receivers found.</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {[...columns.map((c) => c.label), "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((p) => {
                  const id = getId(p)
                  return (
                    <tr key={id} className="hover:bg-gray-50">
                      {columns.map(({ key }) => (
                        <td key={key} className="px-4 py-3">
                          {key === "bloodType" && p[key] ? (
                            <span className="rounded bg-red-50 px-2 py-0.5 font-semibold text-red-700">
                              {p[key]}
                            </span>
                          ) : (
                            p[key] ?? "-"
                          )}
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelected(p)}
                            className="rounded-md border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
                          >
                            View
                          </button>
                          <button
                            onClick={() => deleteReceiver(p)}
                            disabled={busyId === id}
                            className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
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
              <h4 className="text-lg font-semibold text-gray-900">
                {selected.name ?? "Receiver"}
              </h4>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-4 text-sm">
              {detailFields.map(({ key, label }) => (
                <div key={key} className="rounded-lg bg-gray-50 p-3">
                  <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</dt>
                  <dd className="mt-1 font-medium text-gray-900">{selected[key] ?? "-"}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => deleteReceiver(selected)}
                disabled={busyId === getId(selected)}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                Delete Receiver
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ReceiverManagement