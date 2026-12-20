// // src/components/Sidebar.tsx
// import { NavLink } from "react-router-dom";

// import {NavItem} from "./navigation"
// type SidebarProps = {
//   items: NavItem[];
// };

// export default function Sidebar({ items }: SidebarProps) {
//   return (
//     <aside className="min-h-screen w-60 border-r border-gray-200 bg-white p-4">
//       <nav className="flex flex-col gap-1">
//         {items.map((item) => (
//           <NavLink
//             key={item.href}
//             to={item.href}
//             end={item.end}
//             className={({ isActive }) =>
//               `rounded-lg px-4 py-2 text-sm font-medium transition ${
//                 isActive
//                   ? "bg-red-600 text-white"
//                   : "text-gray-700 hover:bg-red-50"
//               }`
//             }
//           >
//             {item.label}
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   );
// }