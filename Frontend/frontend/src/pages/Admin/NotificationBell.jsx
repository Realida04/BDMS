import { useEffect, useMemo, useState } from "react"
import { API_BASE_URL } from "../../lib/api/api"

const POLL_INTERVAL_MS = 30000
const SEEN_KEY = "admin-notifications-seen"

const urgencyStyles = {
  normal: "bg-green-100 text-green-800",
  urgent: "bg-yellow-100 text-yellow-800",
  critical: "bg-red-100 text-red-800",
}

function timeAgo(dateString) {
  if (!dateString) return ""
  const diff = Date.now() - new Date(dateString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

function NotificationBell() {
  const [requests, setRequests] = useState([])
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(null)
  const [seenIds, setSeenIds] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || "[]"))
    } catch {
      return new Set()
    }
  })

  const loadRequests = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/BloodRequest`)
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setRequests(await res.json())
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadRequests()
    const timer = setInterval(loadRequests, POLL_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seenIds]))
  }, [seenIds])

  // Newest first. Pending requests are the ones an admin needs to act on.
  const notifications = useMemo(() => {
    return [...requests]
      .sort((a, b) => new Date(b.requestDate ?? 0) - new Date(a.requestDate ?? 0))
      .slice(0, 20)
      .map((r) => ({
        id: r.bloodRequestId,
        title: `New ${r.urgency ?? ""} blood request`.replace(/\s+/g, " "),
        message: `${r.name ?? "Unknown"} needs ${r.quantity ?? "?"} unit(s) of ${r.bloodType ?? "?"}`,
        urgency: r.urgency,
        status: r.requestStatus,
        date: r.requestDate,
      }))
  }, [requests])

  const unreadCount = notifications.filter((n) => !seenIds.has(n.id)).length

  const markAllRead = () => {
    setSeenIds(new Set(notifications.map((n) => n.id)))
  }

  const markRead = (id) => {
    setSeenIds((prev) => new Set(prev).add(id))
  }

  const toggleOpen = () => {
    setOpen((o) => !o)
  }

  return (
    <div className="relative inline-block">
      <button
        onClick={toggleOpen}
        aria-label="Notifications"
        className="relative rounded-full bg-white p-2.5 text-gray-600 shadow-sm hover:bg-gray-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 01-6 0m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-black/5">
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
              <h4 className="text-sm font-semibold text-gray-900">
                Notifications {unreadCount > 0 && <span className="text-red-600">({unreadCount} new)</span>}
              </h4>
              <div className="flex gap-3">
                <button
                  onClick={loadRequests}
                  className="text-xs font-medium text-gray-500 hover:text-gray-700"
                >
                  Refresh
                </button>
                <button
                  onClick={markAllRead}
                  disabled={unreadCount === 0}
                  className="text-xs font-medium text-red-600 hover:text-red-700 disabled:text-gray-300"
                >
                  Mark all read
                </button>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {error && (
                <p className="p-4 text-sm text-red-600">Could not load notifications. {error}</p>
              )}

              {!error && notifications.length === 0 && (
                <p className="p-6 text-center text-sm text-gray-500">No notifications yet.</p>
              )}

              {!error &&
                notifications.map((n) => {
                  const isNew = !seenIds.has(n.id)
                  return (
                    <button
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      className={`flex w-full gap-3 border-b border-gray-50 px-4 py-3 text-left hover:bg-gray-50 ${
                        isNew ? "bg-red-50/40" : ""
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${
                          isNew ? "bg-red-600" : "bg-transparent"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-gray-900">{n.title}</p>
                          <span className="flex-shrink-0 text-xs text-gray-400">{timeAgo(n.date)}</span>
                        </div>
                        <p className="mt-0.5 text-sm text-gray-600">{n.message}</p>
                        <div className="mt-1.5 flex gap-2">
                          {n.urgency && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                                urgencyStyles[n.urgency] || "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {n.urgency}
                            </span>
                          )}
                          {n.status && (
                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                              {n.status}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  )
                })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default NotificationBell