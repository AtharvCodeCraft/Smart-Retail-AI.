import { useProduct } from "../../../context/ProductContext";
import { predictProduct } from "../../../services/productService";
import toast from "react-hot-toast";
import { getHistory } from "../../../services/analysisService";

export default function AnalyzeButton() {
  const {
  image,
  setPrediction,
  loading,
  setLoading,
  setHistory,
} = useProduct();

  async function handlePredict() {
    if (!image) {
      toast.error("Please upload an image first.");
      return;
    }

    try {
      setLoading(true);

      const result = await predictProduct(image);

      setPrediction(result);
      const history = await getHistory();

      setHistory(history);

      toast.success("Prediction completed!");
    } catch (err) {
      console.error(err);
      toast.error("Prediction failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handlePredict}
      disabled={loading}
      className="mt-8 w-full rounded-2xl bg-orange-500 py-4 text-xl font-bold hover:bg-orange-600 disabled:opacity-50"
    >
      {loading ? "Analyzing..." : "Analyze Product"}
    </button>
  );
}