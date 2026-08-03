export default function FilterBar() {
  return (
    <div className="mt-6 flex gap-4">

      <select className="rounded-xl bg-white/5 px-4 py-3">
        <option>All Categories</option>
      </select>

      <select className="rounded-xl bg-white/5 px-4 py-3">
        <option>Today</option>
      </select>

      <button className="rounded-xl bg-orange-500 px-6 py-3">
        Export PDF
      </button>

    </div>
  );
}