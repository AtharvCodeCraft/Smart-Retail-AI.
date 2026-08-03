import { Bell, Search, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="flex h-20 items-center justify-between border-b border-white/10 bg-slate-900 px-8">

      {/* Left */}
      <div className="min-w-fit">
        <h1 className="text-2xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-sm text-slate-400">
          Welcome back 👋
        </p>
      </div>

      {/* Center */}
      <div className="mx-10 hidden flex-1 lg:flex">
        <div className="flex w-full max-w-xl items-center rounded-xl bg-slate-800 px-4">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent px-3 py-3 text-white outline-none placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        <button className="relative rounded-xl bg-slate-800 p-3 hover:bg-slate-700">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500"></span>
        </button>

        <div className="flex items-center gap-3 rounded-xl bg-slate-800 px-4 py-2">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500">
            <User size={18} />
          </div>

          <div className="hidden xl:block">
            <p className="font-semibold text-white">
              {user?.full_name || "User"}
            </p>

            <p className="text-xs text-slate-400">
              {user?.email}
            </p>
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </header>
  );
}