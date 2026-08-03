const categories = [
  { name: "Shoes", value: 40 },
  { name: "Clothes", value: 25 },
  { name: "Bags", value: 20 },
  { name: "Electronics", value: 15 },
];

export default function CategoryChart() {
  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900 p-6">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Category Distribution
      </h2>

      <div className="space-y-5">
        {categories.map((item) => (
          <div key={item.name}>
            <div className="mb-2 flex justify-between">
              <span className="text-white">{item.name}</span>
              <span className="text-orange-400">{item.value}%</span>
            </div>

            <div className="h-3 rounded-full bg-slate-700">
              <div
                className="h-3 rounded-full bg-orange-500"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}