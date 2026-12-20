import { useEffect, useState } from "react"
import { API_BASE_URL } from "../../lib/api/api"

const profileFields = [
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "age", label: "Age" },
  { key: "bloodType", label: "Blood Type" },
  { key: "address", label: "Address" },
]

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")
}

function formatValue(value) {
  if (value === null || value === undefined || value === "") return "-"
  return value
}

function MyProfile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      setError(null)
      try {
        const token = localStorage.getItem("token")
        if (!token) throw new Error("You are not logged in.")

        const response = await fetch(`${API_BASE_URL}/Patient/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.status === 401) throw new Error("Your session has expired. Please log in again.")
        if (!response.ok) throw new Error(`Server responded ${response.status}`)

        setProfile(await response.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [])

  return (
    <div className="min-h-screen w-full bg-gray-100 p-5 md:p-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-red-700">My Profile</h3>
          <p className="mt-1 text-sm text-gray-500">Your personal information.</p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
          {loading && (
            <p className="py-16 text-center text-sm text-gray-500">Loading...</p>
          )}

          {!loading && error && (
            <p className="py-16 text-center text-sm text-red-600">
              Could not load profile. {error}
            </p>
          )}

          {!loading && !error && !profile && (
            <p className="py-16 text-center text-sm text-gray-500">No profile found.</p>
          )}

          {!loading && !error && profile && (
            <>
              <div className="flex flex-col items-center gap-4 bg-gradient-to-r from-red-600 to-red-700 px-6 py-8 text-center sm:flex-row sm:text-left">
                <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-white text-2xl font-bold text-red-600 shadow">
                  {getInitials(profile.name) || "?"}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-xl font-semibold text-white">
                    {formatValue(profile.name)}
                  </h4>
                  <p className="mt-1 text-sm text-red-100">
                    Patient #{profile.patientId}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-px bg-gray-100 sm:grid-cols-2">
                {profileFields.map(({ key, label }) => (
                  <div key={key} className="bg-white px-6 py-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-gray-900">
                      {formatValue(profile[key])}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyProfile