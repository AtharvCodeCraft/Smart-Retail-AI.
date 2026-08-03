const suggestions = [
  "Show today's predictions",
  "Top selling products",
  "Low confidence products",
  "Weekly report",
];

export default function SuggestionCards() {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

      {suggestions.map((item) => (
        <button
          key={item}
          className="rounded-2xl border border-white/5 bg-white/5 p-5 text-left transition hover:border-orange-500 hover:bg-orange-500/10"
        >
          {item}
        </button>
      ))}

    </div>
  );
}