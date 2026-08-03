export default function Pagination() {
  return (
    <div className="mt-8 flex justify-center gap-3">

      {[1, 2, 3, 4].map((page) => (
        <button
          key={page}
          className="h-10 w-10 rounded-lg bg-white/5 hover:bg-orange-500"
        >
          {page}
        </button>
      ))}

    </div>
  );
}