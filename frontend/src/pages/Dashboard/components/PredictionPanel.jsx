export default function PredictionPanel() {
  return (
    <div className="h-80 rounded-3xl border border-white/5 bg-slate-900 p-8">

      <h2 className="mb-8 text-2xl font-bold text-white">
        AI Prediction
      </h2>

      <div className="space-y-6">

        <div>
          <p className="text-slate-400">Product</p>
          <h3 className="text-xl font-bold text-white">
            Waiting for image...
          </h3>
        </div>

        <div>
          <p className="text-slate-400">Category</p>
          <h3 className="text-white">---</h3>
        </div>

        <div>
          <p className="text-slate-400">Confidence</p>

          <div className="mt-3 h-3 rounded-full bg-slate-700">
            <div className="h-full w-0 rounded-full bg-orange-500"></div>
          </div>
        </div>

        <div>
          <p className="text-slate-400">Recommendation</p>
          <p className="mt-2 text-white">
            Upload an image to start AI analysis.
          </p>
        </div>

      </div>

    </div>
  );
}