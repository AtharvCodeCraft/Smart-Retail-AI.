import { motion } from "framer-motion";

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -6,
      }}
      transition={{
        duration: .2,
      }}
      className="rounded-3xl border border-white/5 bg-slate-900 p-6 shadow-xl"
    >

      <div className="flex items-center justify-between">

        <div>

          <p className="text-slate-400">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            {value}
          </h2>

        </div>

        <div className={`rounded-2xl p-4 ${color}`}>
          <Icon size={28} />
        </div>

      </div>

    </motion.div>
  );
}