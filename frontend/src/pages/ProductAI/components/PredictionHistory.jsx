import { useEffect, useState } from "react";
import api from "../../../services/api";

export default function PredictionHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    try {
      const response = await api.get("/analysis/history");
      setHistory(response.data);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="mt-8 rounded-3xl bg-slate-900 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Prediction History
      </h2>

      {history.length === 0 ? (
        <p className="text-slate-400">
          No predictions yet.
        </p>
      ) : (
        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="py-3 text-left">
                Product
              </th>

              <th className="text-left">
                Confidence
              </th>

              <th className="text-left">
                Image
              </th>

              <th className="text-left">
                Date
              </th>

            </tr>

          </thead>

          <tbody>

            {history.map((item) => (

              <tr
                key={item.id}
                className="border-b border-slate-800"
              >

                <td className="py-4">
                  {item.prediction}
                </td>

                <td>
                  {item.confidence}%
                </td>

                <td>
                  {item.image_name}
                </td>

                <td>
                  {new Date(item.created_at).toLocaleString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>
      )}

    </div>
  );
}