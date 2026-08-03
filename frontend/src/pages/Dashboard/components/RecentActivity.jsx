import ActivityItem from "./ActivityItem";

const activities = [
  {
    product: "Sneakers",
    category: "Shoes",
    confidence: "98%",
    time: "2 min ago",
  },
  {
    product: "Laptop",
    category: "Electronics",
    confidence: "94%",
    time: "8 min ago",
  },
  {
    product: "T-Shirt",
    category: "Clothes",
    confidence: "96%",
    time: "15 min ago",
  },
  {
    product: "Backpack",
    category: "Bags",
    confidence: "91%",
    time: "20 min ago",
  },
];

export default function RecentActivity() {
  return (
    <section className="mt-12">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-3xl font-bold text-white">
          Recent Activity
        </h2>

        <button className="rounded-xl border border-orange-500 px-4 py-2 text-orange-400 hover:bg-orange-500 hover:text-white transition">
          View All
        </button>

      </div>

      <div className="space-y-4">
        {activities.map((item) => (
          <ActivityItem
            key={`${item.product}-${item.time}`}
            {...item}
          />
        ))}
      </div>

    </section>
  );
}