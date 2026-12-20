// src/config/navigation.ts
export type NavItem= {
  label: string;
  href: string;
  end?: boolean;
};

export const adminNavigation: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", end: true },
  { label: "Request Review", href: "/admin/requests" },
  { label: "Matching Workspace", href: "/admin/matching" },
 ,
];

export const clientNavigation: NavItem[] = [
  { label: "Dashboard", href: "/client/dashboard", end: true },
  { label: "Message", href: "/client/message" },
  { label: "My Consultations", href: "/client/myConsultation" },
  { label: "Browse Experts", href: "/client/browse-experts" },
  { label: "Consultation Request", href: "/client/consultation" },
  { label: "My Requests", href: "/client/request" },
  { label: "Documents & Files", href: "/client/document" },
  { label: "Billing & Invoice", href: "/client/billings" },
  { label: "Account Settings", href: "/client/settings" },
];