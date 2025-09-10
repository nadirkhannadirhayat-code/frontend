import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, ClipboardList, Settings, FileText, LogOut } from "lucide-react";

type Role = "Admin" | "Manager" | "Member" | null;

type SidebarLink = {
  to: string;
  label: string;
  Icon: React.ComponentType<any>;
  // If omitted => visible to any authenticated role.
  allowedRoles?: Role[]; // e.g. ['Admin', 'Manager']
  // if allowedRoles is [] or ['any'] treat as public (but sidebar usually only shows when logged in)
};

const LINKS: SidebarLink[] = [
  {
    to: "/Admin-Dashboard",
    label: "Dashboard",
    Icon: Home,
    allowedRoles: ["Admin"],
  },
  {
    to: "/Manager-Dashboard",
    label: "Dashboard",
    Icon: Home,
    allowedRoles: ["Manager"],
  },
  {
    to: "/Member-Dashboard",
    label: "Dashboard",
    Icon: Home,
    allowedRoles: ["Member"],
  },
  {
    to: "/tasks",
    label: "Tasks",
    Icon: ClipboardList,
    allowedRoles: ["Manager"],
  },
  {
    to: "/my-tasks",
    label: "My Tasks",
    Icon: ClipboardList,
    allowedRoles: ["Member"],
  },
  {
    to: "/reports",
    label: "Reports",
    Icon: FileText,
    allowedRoles: ["Admin", "Manager"],
  },
  {
    to: "/settings",
    label: "Settings",
    Icon: Settings,
    allowedRoles: ["Admin"],
  },
];

function getCurrentRole(): Role {
  try {
    const raw = localStorage.getItem("user_info");
    if (!raw) return null;
    const user = JSON.parse(raw);
    return (user?.role ?? null) as Role;
  } catch {
    return null;
  }
}

export default function Sidebar() {
  const role = getCurrentRole();
  const location = useLocation();
  const navigate = useNavigate();

  const visibleLinks = LINKS.filter((link) => {
    // if allowedRoles is not set -> visible to any authenticated user
    if (!link.allowedRoles) return true;
    // otherwise, show only if role is included
    return role !== null && link.allowedRoles.includes(role);
  });

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_info");

    navigate("/");
  };

  // If no role / not logged in, you may want to return null (hide sidebar)
  if (!role) return null;

  return (
    <aside className="w-64 h-screen sticky top-0 border min-h-screen p-4 bg-gray-800 text-gray-100">
      <div className="mb-6">
        <h2 className="text-lg font-bold">RBAC App</h2>
        <p className="text-sm text-gray-500">
          Role: <span className="font-medium">{role}</span>
        </p>
      </div>

      <nav className="flex flex-col gap-2 text-gray-100">
        {visibleLinks.map((link) => {
          const active =
            location.pathname === link.to ||
            location.pathname.startsWith(link.to + "/");
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                active
                  ? "bg-indigo-50 text-indigo-700 shadow-sm"
                  : "text-gray-100 hover:bg-gray-900"
              }`}
            >
              <link.Icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}

        <button
          onClick={handleLogout}
          className="mt-4 flex items-center gap-3 px-3 py-2 rounded-md text-left w-full hover:bg-gray-100 text-red-600"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </nav>
    </aside>
  );
}
