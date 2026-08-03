export default function Card({ children, className = "" }) {
  return (
    <div
      className={`
      rounded-3xl
      border
      border-white/5
      bg-white/5
      backdrop-blur-xl
      shadow-2xl
      transition-all
      duration-300
      hover:border-orange-500/20
      hover:shadow-orange-500/10
      ${className}
      `}
    >
      {children}
    </div>
  );
}