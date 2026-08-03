const data = [
  ["Sneaker", "96%"],
  ["Bag", "92%"],
  ["Shirt", "90%"],
];

export default function RecentPrediction() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-5 text-2xl font-bold">
        Recent Predictions
      </h2>

      <table className="w-full">

        <thead>

          <tr className="text-slate-400">

            <th className="text-left">Product</th>

            <th>Confidence</th>

          </tr>

        </thead>

        <tbody>

          {data.map((row, index) => (
            <tr
              key={index}
              className="border-t border-slate-800"
            >
              <td className="py-4">{row[0]}</td>
              <td className="text-center text-orange-400">
                {row[1]}
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}