import { UserCheck } from "lucide-react";

export default function RecognitionCard() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl">

      <UserCheck
        className="text-green-400"
        size={60}
      />

      <h2 className="mt-6 text-3xl font-bold">

        Person Identified

      </h2>

      <p className="mt-3 text-slate-400">

        Confidence : 98%

      </p>

    </div>
  );
}