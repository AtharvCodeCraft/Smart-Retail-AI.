import DashboardLayout from "../../layouts/DashboardLayout";

import ProfileCard from "./components/ProfileCard";
import AccountInfo from "./components/AccountInfo";
import SecurityCard from "./components/SecurityCard";

export default function Profile() {
  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold text-white">
        My Profile
      </h1>

      <div className="mt-8 grid gap-6 xl:grid-cols-3">

        <ProfileCard />

        <div className="xl:col-span-2 space-y-6">

          <AccountInfo />

          <SecurityCard />

        </div>

      </div>

    </DashboardLayout>
  );
}