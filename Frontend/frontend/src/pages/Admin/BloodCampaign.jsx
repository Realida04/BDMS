import { useMemo, useState } from "react";

// Sample data: replace with your own campaign list.
const SAMPLE_CAMPAIGNS = [
  {
    id: 1,
    name: "City Hall Blood Drive",
    location: "Central Community Hall",
    date: "2027-01-08",
    status: "Upcoming",
    needed: ["O-", "O+", "A-"],
    target: 80,
    collected: 0,
  },
  {
    id: 2,
    name: "University Campus Drive",
    location: "North Campus Student Center",
    date: "2026-12-18",
    status: "Active",
    needed: ["B+", "AB-"],
    target: 60,
    collected: 34,
  },
  {
    id: 3,
    name: "Hospital Partner Drive",
    location: "Riverside General Hospital",
    date: "2026-11-27",
    status: "Completed",
    needed: ["O-", "A+"],
    target: 50,
    collected: 58,
  },
];

const FILTERS = ["All", "Upcoming", "Active", "Completed"];

const STATUS_STYLES = {
  Upcoming: "bg-sky-50 text-sky-800 ring-sky-200",
  Active: "bg-red-50 text-red-800 ring-red-200",
  Completed: "bg-stone-100 text-stone-700 ring-stone-300",
};

const EMPTY_DRAFT = { name: "", location: "", date: "", target: "", needed: "" };

function formatDate(iso) {
  if (!iso) return "No date set";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function BloodCampaignTracker() {
  const [campaigns, setCampaigns] = useState(SAMPLE_CAMPAIGNS);
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [draft, setDraft] = useState(EMPTY_DRAFT);

  const visible = useMemo(
    () => (filter === "All" ? campaigns : campaigns.filter((c) => c.status === filter)),
    [campaigns, filter]
  );

  const summary = useMemo(() => {
    const active = campaigns.filter((c) => c.status === "Active").length;
    const collected = campaigns.reduce((sum, c) => sum + c.collected, 0);
    const target = campaigns.reduce((sum, c) => sum + c.target, 0);
    return { active, collected, target };
  }, [campaigns]);

  function updateCampaign(id, changes) {
    setCampaigns((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)));
  }

  function addUnits(id, amount) {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, collected: Math.max(0, c.collected + amount) } : c
      )
    );
  }

  function saveCampaign() {
    if (!draft.name.trim() || !draft.location.trim()) return;
    const newCampaign = {
      id: Date.now(),
      name: draft.name.trim(),
      location: draft.location.trim(),
      date: draft.date,
      status: "Upcoming",
      needed: draft.needed
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      target: Number(draft.target) || 0,
      collected: 0,
    };
    setCampaigns((prev) => [...prev, newCampaign]);
    setDraft(EMPTY_DRAFT);
    setShowAdd(false);
  }

  const inputClass =
    "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-200";

  return (
    <div className="min-h-screen bg-stone-50 p-6 font-sans text-stone-900">
      <div className="mx-auto max-w-4xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-stone-900">Blood campaigns</h1>
            <p className="mt-1 text-sm text-stone-600">
              Track drives by location, status and units collected.
            </p>
          </div>
          <button
            onClick={() => setShowAdd((v) => !v)}
            className="rounded-md bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-300"
          >
            {showAdd ? "Cancel" : "New campaign"}
          </button>
        </header>

        <section className="mt-6 grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-white p-4 ring-1 ring-stone-200">
            <p className="text-sm text-stone-600">Active drives</p>
            <p className="mt-1 font-serif text-2xl font-semibold">{summary.active}</p>
          </div>
          <div className="rounded-lg bg-white p-4 ring-1 ring-stone-200">
            <p className="text-sm text-stone-600">Units collected</p>
            <p className="mt-1 font-serif text-2xl font-semibold">{summary.collected}</p>
          </div>
          <div className="rounded-lg bg-white p-4 ring-1 ring-stone-200">
            <p className="text-sm text-stone-600">Overall target</p>
            <p className="mt-1 font-serif text-2xl font-semibold">{summary.target}</p>
          </div>
        </section>

        {showAdd && (
          <section className="mt-6 rounded-lg bg-white p-5 ring-1 ring-stone-200">
            <h2 className="font-serif text-lg font-semibold">Add a campaign</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <label className="text-sm text-stone-700">
                Campaign name
                <input
                  className={`${inputClass} mt-1`}
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </label>
              <label className="text-sm text-stone-700">
                Location
                <input
                  className={`${inputClass} mt-1`}
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                />
              </label>
              <label className="text-sm text-stone-700">
                Date
                <input
                  type="date"
                  className={`${inputClass} mt-1`}
                  value={draft.date}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                />
              </label>
              <label className="text-sm text-stone-700">
                Target units
                <input
                  type="number"
                  min="0"
                  className={`${inputClass} mt-1`}
                  value={draft.target}
                  onChange={(e) => setDraft({ ...draft, target: e.target.value })}
                />
              </label>
              <label className="col-span-2 text-sm text-stone-700">
                Blood types needed (comma separated)
                <input
                  placeholder="O-, A+, B+"
                  className={`${inputClass} mt-1`}
                  value={draft.needed}
                  onChange={(e) => setDraft({ ...draft, needed: e.target.value })}
                />
              </label>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={saveCampaign}
                className="rounded-md bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                Save campaign
              </button>
            </div>
          </section>
        )}

        <nav className="mt-8 flex gap-2" aria-label="Filter campaigns by status">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-3 py-1 text-sm ring-1 focus:outline-none focus:ring-2 focus:ring-red-300 ${
                filter === f
                  ? "bg-stone-900 text-white ring-stone-900"
                  : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100"
              }`}
            >
              {f}
            </button>
          ))}
        </nav>

        <ul className="mt-4 space-y-3">
          {visible.length === 0 && (
            <li className="rounded-lg border border-dashed border-stone-300 p-6 text-center text-sm text-stone-600">
              No campaigns with this status yet.
            </li>
          )}
          {visible.map((c) => {
            const percent = c.target > 0 ? Math.min(100, Math.round((c.collected / c.target) * 100)) : 0;
            return (
              <li key={c.id} className="rounded-lg bg-white p-5 ring-1 ring-stone-200">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-semibold">{c.name}</h3>
                    <p className="mt-0.5 text-sm text-stone-600">
                      {c.location} · {formatDate(c.date)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${STATUS_STYLES[c.status]}`}
                  >
                    {c.status}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm text-stone-700">
                    <span>
                      {c.collected} of {c.target} units
                    </span>
                    <span>{percent}%</span>
                  </div>
                  <div
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200"
                    role="progressbar"
                    aria-valuenow={percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div className="h-full rounded-full bg-red-800" style={{ width: `${percent}%` }} />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {c.needed.length === 0 && (
                      <span className="text-xs text-stone-500">No blood types listed</span>
                    )}
                    {c.needed.map((type) => (
                      <span
                        key={type}
                        className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-900"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => addUnits(c.id, 1)}
                      className="rounded-md px-3 py-1.5 text-sm text-stone-800 ring-1 ring-stone-300 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-red-300"
                    >
                      +1 unit
                    </button>
                    <button
                      onClick={() => addUnits(c.id, 5)}
                      className="rounded-md px-3 py-1.5 text-sm text-stone-800 ring-1 ring-stone-300 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-red-300"
                    >
                      +5 units
                    </button>
                    {c.status !== "Completed" && (
                      <button
                        onClick={() => updateCampaign(c.id, { status: "Completed" })}
                        className="rounded-md px-3 py-1.5 text-sm text-stone-800 ring-1 ring-stone-300 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-red-300"
                      >
                        Mark completed
                      </button>
                    )}
                    {c.status === "Upcoming" && (
                      <button
                        onClick={() => updateCampaign(c.id, { status: "Active" })}
                        className="rounded-md bg-red-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-300"
                      >
                        Start drive
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}