export default function SecurityCard() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold">

        Security

      </h2>

      <input
        type="password"
        placeholder="Current Password"
        className="mb-4 w-full rounded-xl bg-slate-800 p-4"
      />

      <input
        type="password"
        placeholder="New Password"
        className="mb-4 w-full rounded-xl bg-slate-800 p-4"
      />

      <button className="rounded-xl bg-orange-500 px-6 py-3">

        Change Password

      </button>

    </div>
  );
}