const reviews = [
  "Amazing product",
  "Quality is excellent",
  "Packaging could improve",
];

export default function ReviewHistory() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-5 text-2xl font-bold">
        Recent Reviews
      </h2>

      {reviews.map((item, index) => (
        <div
          key={index}
          className="mb-3 rounded-xl bg-slate-800 p-4"
        >
          {item}
        </div>
      ))}

    </div>
  );
}