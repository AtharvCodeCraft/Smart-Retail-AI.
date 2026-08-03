import { Bot } from "lucide-react";

export default function ChatHeader() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <div className="flex items-center gap-4">

        <div className="rounded-2xl bg-orange-500 p-4">
          <Bot size={32} className="text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-white">
            AI Retail Assistant
          </h1>

          <p className="text-slate-400">
            Ask anything about your products
          </p>
        </div>

      </div>

    </div>
  );
}