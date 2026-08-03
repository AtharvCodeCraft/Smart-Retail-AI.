import DashboardLayout from "../../components/layout/DashboardLayout";

import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

export default function Chatbot() {
  return (
    <DashboardLayout>

      <h1 className="mb-8 text-4xl font-bold text-white">
        AI Assistant
      </h1>

      <div className="flex h-[75vh] flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900">

        <ChatWindow />

        <ChatInput />

      </div>

    </DashboardLayout>
  );
}