import { useProduct } from "../../../context/ProductContext";

export default function PredictionCard() {
  const { prediction } = useProduct();

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        AI Prediction
      </h2>

      {prediction ? (
        <div className="space-y-5">

          <Info
            title="Prediction"
            value={prediction.prediction}
          />

          <Info
            title="Confidence"
            value={`${prediction.confidence}%`}
          />

          <Info
            title="Processing Time"
            value={prediction.processing_time}
          />

          <Info
            title="Image"
            value={prediction.image_name}
          />

          <div>
            <p className="mb-2 text-slate-400">
              Confidence
            </p>

            <div className="h-3 rounded-full bg-slate-700">

              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-700"
                style={{
                  width: `${prediction.confidence}%`,
                }}
              />

            </div>

          </div>

        </div>
      ) : (
        <div className="flex h-60 items-center justify-center text-center text-slate-400">
          Upload an image and click
          <br />
          <span className="font-semibold text-orange-400">
            Analyze Product
          </span>
        </div>
      )}

    </div>
  );
}

function Info({ title, value }) {
  return (
    <div className="flex justify-between border-b border-white/10 pb-3">
      <span className="text-slate-400">{title}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}