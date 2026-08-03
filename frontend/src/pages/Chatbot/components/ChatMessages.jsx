const messages = [
  {
    sender: "bot",
    text: "Hello Atharv 👋 How can I help you today?",
  },
  {
    sender: "user",
    text: "Show me today's predictions",
  },
  {
    sender: "bot",
    text: "Today's total predictions are 248.",
  },
];

export default function ChatMessages() {
  return (
    <div className="mt-8 space-y-5 rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      {messages.map((msg, index) => (
        <div
          key={index}
          className={`max-w-lg rounded-2xl p-4 ${
            msg.sender === "bot"
              ? "bg-orange-500/10 text-white"
              : "ml-auto bg-slate-700 text-white"
          }`}
        >
          {msg.text}
        </div>
      ))}

    </div>
  );
}