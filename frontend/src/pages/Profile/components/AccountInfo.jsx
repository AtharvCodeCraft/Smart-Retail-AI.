export default function AccountInfo() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Account Information
      </h2>

      <div className="space-y-4">

        <input
          defaultValue="Atharv Patil"
          className="w-full rounded-xl bg-slate-800 p-4 outline-none"
        />

        <input
          defaultValue="atharv@gmail.com"
          className="w-full rounded-xl bg-slate-800 p-4 outline-none"
        />

        <input
          defaultValue="+91 9876543210"
          className="w-full rounded-xl bg-slate-800 p-4 outline-none"
        />

        <button className="rounded-xl bg-orange-500 px-6 py-3 hover:bg-orange-600">
          Save Changes
        </button>

      </div>

    </div>
  );
}