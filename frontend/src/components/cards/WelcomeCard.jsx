import { Sparkles } from "lucide-react";

export default function WelcomeCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-r from-orange-500/20 via-orange-400/10 to-transparent p-8 backdrop-blur-xl">

      <Sparkles
        className="mb-4 text-orange-400"
        size={42}
      />

      <h1 className="text-4xl font-bold">

        Welcome Back, Atharv 👋

      </h1>

      <p className="mt-3 max-w-2xl text-slate-300">

        Your AI-powered retail dashboard is ready.
        Analyze products, classify images and monitor
        business insights in one place.

      </p>

    </div>
  );
}