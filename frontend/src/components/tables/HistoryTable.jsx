const history = [
  {
    id: 1,
    product: "Sneaker",
    confidence: "98%",
    status: "Success",
  },
  {
    id: 2,
    product: "Bag",
    confidence: "96%",
    status: "Success",
  },
  {
    id: 3,
    product: "Dress",
    confidence: "91%",
    status: "Success",
  },
];

export default function HistoryTable() {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6 shadow-xl">

      <h2 className="mb-5 text-xl font-bold text-white">
        Recent Predictions
      </h2>

      <table className="w-full text-left">

        <thead>

          <tr className="border-b border-slate-700 text-slate-400">

            <th className="pb-3">Product</th>

            <th className="pb-3">Confidence</th>

            <th className="pb-3">Status</th>

          </tr>

        </thead>

        <tbody>

          {history.map((item) => (

            <tr
              key={item.id}
              className="border-b border-slate-800"
            >

              <td className="py-4 text-white">
                {item.product}
              </td>

              <td className="text-orange-400">
                {item.confidence}
              </td>

              <td>

                <span className="rounded-full bg-green-500/20 px-3 py-1 text-green-400">
                  {item.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}