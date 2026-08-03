import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import BackgroundEffects from "../components/layout/BackgroundEffects";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white">

      <BackgroundEffects />

      <div className="relative flex">

        <Sidebar />

        <div className="flex-1">

          <Navbar />

          <main className="p-8">
            {children}
          </main>

        </div>

      </div>

    </div>
  );
}