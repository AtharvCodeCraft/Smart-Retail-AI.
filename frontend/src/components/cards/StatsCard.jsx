import { motion } from "framer-motion";

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="
        rounded-3xl
        border
        border-white/5
        bg-white/5
        backdrop-blur-xl
        p-6
        shadow-xl
        transition-all
        duration-300
        hover:border-orange-500/20
        hover:shadow-orange-500/20
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h2>
        </div>

        <div className={`rounded-2xl p-4 ${color}`}>
          <Icon size={26} />
        </div>
      </div>
    </motion.div>
  );
}