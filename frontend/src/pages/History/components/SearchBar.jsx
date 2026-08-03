import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative mt-8">

      <Search
        className="absolute left-4 top-3 text-slate-500"
      />

      <input
        placeholder="Search prediction..."
        className="w-full rounded-xl border border-white/5 bg-white/5 py-3 pl-12 pr-4 backdrop-blur-xl"
      />

    </div>
  );
}