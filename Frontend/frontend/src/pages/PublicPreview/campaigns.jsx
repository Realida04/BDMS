import React, { useMemo, useState } from "react";

const h = React.createElement;

// Sample data: replace with campaigns from your system.
const CAMPAIGNS = [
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

const FILTERS = ["Open now", "Upcoming", "Completed"];

function formatDate(iso) {
  if (!iso) return "Date to be announced";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function matchesFilter(campaign, filter) {
  if (filter === "Open now") return campaign.status === "Active";
  if (filter === "Upcoming") return campaign.status === "Upcoming";
  return campaign.status === "Completed";
}

function CampaignItem({ campaign: c }) {
  const percent =
    c.target > 0 ? Math.min(100, Math.round((c.collected / c.target) * 100)) : 0;
  const isCompleted = c.status === "Completed";

  return h(
    "li",
    { className: "rounded-lg bg-white p-5 ring-1 ring-stone-200" },
    h("h2", { className: "font-serif text-lg font-semibold" }, c.name),
    h(
      "p",
      { className: "mt-1 text-sm text-stone-600" },
      `${c.location} · ${formatDate(c.date)}`
    ),
    !isCompleted &&
      h(
        "div",
        null,
        h(
          "p",
          { className: "mt-4 text-sm font-medium text-stone-800" },
          "Blood types needed"
        ),
        h(
          "div",
          { className: "mt-2 flex flex-wrap gap-1.5" },
          c.needed.map((type) =>
            h(
              "span",
              {
                key: type,
                className:
                  "rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-900",
              },
              type
            )
          )
        )
      ),
    h(
      "div",
      { className: "mt-4" },
      h(
        "div",
        { className: "flex justify-between text-sm text-stone-700" },
        h(
          "span",
          null,
          isCompleted
            ? `Goal reached: ${c.collected} units`
            : `${c.collected} of ${c.target} units collected`
        ),
        h("span", null, `${percent}%`)
      ),
      h(
        "div",
        {
          className:
            "mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200",
          role: "progressbar",
          "aria-valuenow": percent,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
        },
        h("div", {
          className: "h-full rounded-full bg-red-800",
          style: { width: `${percent}%` },
        })
      )
    )
  );
}

export default function PatientCampaigns() {
  const [filter, setFilter] = useState("Open now");

  const visible = useMemo(
    () => CAMPAIGNS.filter((c) => matchesFilter(c, filter)),
    [filter]
  );

  return h(
    "div",
    { className: "min-h-screen bg-stone-50 p-6 font-sans text-stone-900" },
    h(
      "div",
      { className: "mx-auto max-w-2xl" },
      h(
        "header",
        null,
        h(
          "h1",
          { className: "font-serif text-3xl font-semibold" },
          "Blood donation drives near you"
        ),
        h(
          "p",
          { className: "mt-2 text-sm text-stone-600" },
          "Patients depend on donated blood every day. See where donors are needed and when you can give."
        )
      ),
      h(
        "nav",
        { className: "mt-6 flex gap-2", "aria-label": "Filter drives" },
        FILTERS.map((f) =>
          h(
            "button",
            {
              key: f,
              onClick: () => setFilter(f),
              "aria-pressed": filter === f,
              className: `rounded-full px-3 py-1 text-sm ring-1 focus:outline-none focus:ring-2 focus:ring-red-300 ${
                filter === f
                  ? "bg-stone-900 text-white ring-stone-900"
                  : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-100"
              }`,
            },
            f
          )
        )
      ),
      h(
        "ul",
        { className: "mt-5 space-y-4" },
        visible.length === 0
          ? h(
              "li",
              {
                className:
                  "rounded-lg border border-dashed border-stone-300 p-6 text-center text-sm text-stone-600",
              },
              "No drives in this list right now. Check back soon."
            )
          : visible.map((c) => h(CampaignItem, { key: c.id, campaign: c }))
      ),
      h(
        "p",
        { className: "mt-8 text-xs text-stone-500" },
        "Eligibility rules vary. Check with your local blood service before you visit a drive."
      )
    )
  );
}