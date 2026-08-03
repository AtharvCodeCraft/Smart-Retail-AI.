import { motion } from "framer-motion";

export default function ActionCard({
  title,
  description,
  icon: Icon,
  color,
  onClick,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="cursor-pointer rounded-3xl border border-white/5 bg-slate-900 p-6 shadow-xl hover:border-orange-500/40"
    >
      <div className={`mb-5 inline-flex rounded-2xl p-4 ${color}`}>
        <Icon size={28} />
      </div>

      <h2 className="text-xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-2 text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}