// pages/Admin/Reports.jsx
import { useEffect, useState } from "react"
import { API_BASE_URL } from "../../lib/api/api"

const DAY_OPTIONS = [7, 14, 30, 90]

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-800",
  Approved: "bg-blue-100 text-blue-800",
  Rejected: "bg-red-100 text-red-800",
  Completed: "bg-green-100 text-green-800",
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value ?? 0}</p>
    </div>
  )
}

function BreakdownList({ title, data = {} }) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1])
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h5 className="mb-3 text-sm font-semibold text-gray-900">{title}</h5>
      {entries.length === 0 ? (
        <p className="text-sm text-gray-500">No data.</p>
      ) : (
        <ul className="space-y-2">
          {entries.map(([key, count]) => (
            <li key={key} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{key}</span>
              <span className="font-semibold text-gray-900">{count}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ReportSummary({ days }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/Reports/summary?days=${days}`)
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setData(await res.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [days])

  if (loading) return <p className="py-10 text-center text-gray-500">Generating report...</p>
  if (error) return <p className="py-10 text-center text-red-600">Could not load report. {error}</p>
  if (!data) return null

  const { stats, summary } = data

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Requests" value={stats.total} />
        <StatCard label="Units requested" value={stats.totalUnits} />
        <StatCard label="Pending" value={stats.byStatus?.Pending} />
        <StatCard label="Completed" value={stats.byStatus?.Completed} />
      </div>

      <div className="rounded-xl border border-red-100 bg-red-50/50 p-5">
        <div className="mb-2 flex items-center justify-between">
          <h5 className="text-sm font-semibold text-gray-900">AI summary</h5>
          <button
            onClick={load}
            className="text-xs font-medium text-red-600 hover:text-red-700"
          >
            Regenerate
          </button>
        </div>
        <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">{summary}</p>
        <p className="mt-3 text-xs text-gray-400">
          Generated from the statistics above. Check the numbers before acting on them.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <BreakdownList title="By status" data={stats.byStatus} />
        <BreakdownList title="By urgency" data={stats.byUrgency} />
        <BreakdownList title="By blood type" data={stats.byBloodType} />
      </div>
    </div>
  )
}

function DuplicateDetection({ days }) {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE_URL}/Reports/duplicates?days=${days}`)
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      const data = await res.json()
      setMatches(data.matches ?? [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [days])

  const fmtDate = (d) => (d ? String(d).slice(0, 10) : "-")

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h4 className="text-base font-semibold text-gray-900">Possible duplicates</h4>
          <p className="mt-1 text-sm text-gray-500">
            Same blood type, same email or phone, submitted within {days} days.
          </p>
        </div>
        <button
          onClick={load}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Refresh
        </button>
      </div>

      {loading && <p className="py-6 text-center text-gray-500">Checking...</p>}
      {!loading && error && <p className="py-6 text-center text-red-600">Could not check duplicates. {error}</p>}
      {!loading && !error && matches.length === 0 && (
        <p className="py-6 text-center text-gray-500">No possible duplicates found.</p>
      )}

      {!loading && !error && matches.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                {["Request", "Name", "Blood Type", "Date", "Status", "Matched by", "Days apart"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {matches.map((m, idx) => (
                <>
                  <tr key={`${idx}-a`} className="bg-white">
                    <td className="px-4 py-3 font-medium text-gray-900">#{m.first.bloodRequestId}</td>
                    <td className="px-4 py-3">{m.first.name ?? "-"}</td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-red-50 px-2 py-0.5 font-semibold text-red-700">
                        {m.first.bloodType}
                      </span>
                    </td>
                    <td className="px-4 py-3">{fmtDate(m.first.requestDate)}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[m.first.requestStatus] || "bg-gray-100 text-gray-700"}`}>
                        {m.first.requestStatus ?? "-"}
                      </span>
                    </td>
                    <td className="px-4 py-3 capitalize" rowSpan={2}>{m.matchedBy}</td>
                    <td className="px-4 py-3" rowSpan={2}>{m.daysApart}</td>
                  </tr>
                  <tr key={`${idx}-b`} className="bg-gray-50/60">
                    <td className="px-4 py-3 font-medium text-gray-900">#{m.second.bloodRequestId}</td>
                    <td className="px-4 py-3">{m.second.name ?? "-"}</td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-red-50 px-2 py-0.5 font-semibold text-red-700">
                        {m.second.bloodType}
                      </span>
                    </td>
                    <td className="px-4 py-3">{fmtDate(m.second.requestDate)}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[m.second.requestStatus] || "bg-gray-100 text-gray-700"}`}>
                        {m.second.requestStatus ?? "-"}
                      </span>
                    </td>
                  </tr>
                </>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default function Reports() {
  const [days, setDays] = useState(7)

  return (
    <div className="min-h-screen w-full bg-gray-100 p-5 md:p-10">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-red-700">Reports</h3>
          <p className="mt-1 text-sm text-gray-500">Activity summary and possible duplicate requests.</p>
        </div>
        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="self-start rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-red-600 focus:outline-none focus:ring-4 focus:ring-red-100"
        >
          {DAY_OPTIONS.map((d) => (
            <option key={d} value={d}>Last {d} days</option>
          ))}
        </select>
      </div>

      <div className="space-y-6">
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h4 className="mb-4 text-base font-semibold text-gray-900">Summary</h4>
          <ReportSummary days={days} />
        </section>

        <DuplicateDetection days={days} />
      </div>
    </div>
  )
}