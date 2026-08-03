import { User } from "lucide-react";

export default function ProfileCard() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl text-center">

      <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-orange-500">

        <User size={50} className="text-white" />

      </div>

      <h2 className="mt-6 text-2xl font-bold text-white">
        Atharv Patil
      </h2>

      <p className="text-slate-400">
        Cloud & AI Engineer
      </p>

      <button className="mt-8 rounded-xl bg-orange-500 px-6 py-3 hover:bg-orange-600">
        Upload Photo
      </button>

    </div>
  );
}