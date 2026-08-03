import {
  LayoutDashboard,
  Brain,
  BarChart3,
  History,
  MessageCircle,
  Smile,
  Camera,
  User,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Product AI", icon: Brain, path: "/product-ai" },
  { name: "Analytics", icon: BarChart3, path: "/analytics" },
  { name: "History", icon: History, path: "/history" },
  { name: "Chatbot", icon: MessageCircle, path: "/chatbot" },
  { name: "Sentiment", icon: Smile, path: "/sentiment" },
  { name: "Face Recognition", icon: Camera, path:  "/face" },
  { name: "Profile", icon: User, path: "/profile" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-white/5 bg-slate-900">

      <div className="p-8">

        <h1 className="text-3xl font-extrabold text-orange-500">
          Smart Retail AI
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          AI Powered Dashboard
        </p>

      </div>

      <nav className="space-y-2 px-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-5 py-4 transition-all ${
                  isActive
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}

      </nav>

    </aside>
  );
}