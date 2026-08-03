import { Mic, Send, Paperclip } from "lucide-react";

export default function ChatInput() {
  return (
    <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/5 bg-white/5 p-4 backdrop-blur-xl">

      <Paperclip className="text-slate-400" />

      <input
        placeholder="Ask anything..."
        className="flex-1 bg-transparent outline-none"
      />

      <Mic className="text-orange-400" />

      <button className="rounded-xl bg-orange-500 p-3 hover:bg-orange-600">
        <Send size={18} />
      </button>

    </div>
  );
}