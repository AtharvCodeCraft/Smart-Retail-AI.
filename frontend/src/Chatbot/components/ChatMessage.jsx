export default function ChatMessage({ message }) {

  const isUser = message.sender === "user";

  return (

    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >

      <div
        className={`max-w-3xl rounded-2xl px-5 py-4 whitespace-pre-wrap ${
          isUser
            ? "bg-orange-500 text-white"
            : "bg-slate-800 text-slate-200"
        }`}
      >
        {message.text}
      </div>

    </div>

  );

}