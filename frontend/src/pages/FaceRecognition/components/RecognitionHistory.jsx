const data = [
  "Atharv",
  "Rahul",
  "Ananya",
];

export default function RecognitionHistory() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-5 text-2xl font-bold">
        Recognition History
      </h2>

      {data.map((person) => (
        <div
          key={person}
          className="mb-3 rounded-xl bg-slate-800 p-4"
        >
          {person}
        </div>
      ))}

    </div>
  );
}