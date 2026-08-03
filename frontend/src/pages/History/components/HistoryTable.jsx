const data = [
  {
    product: "Sneaker",
    confidence: "96%",
    date: "Today",
    status: "Success",
  },
  {
    product: "Backpack",
    confidence: "92%",
    date: "Today",
    status: "Success",
  },
  {
    product: "Shirt",
    confidence: "90%",
    date: "Yesterday",
    status: "Success",
  },
];

export default function HistoryTable() {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl">

      <table className="w-full">

        <thead className="bg-orange-500/10">

          <tr>

            <th className="p-5 text-left">Product</th>

            <th>Confidence</th>

            <th>Date</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {data.map((item, index) => (

            <tr
              key={index}
              className="border-t border-white/5"
            >

              <td className="p-5">
                {item.product}
              </td>

              <td className="text-orange-400">
                {item.confidence}
              </td>

              <td>
                {item.date}
              </td>

              <td className="text-green-400">
                {item.status}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}