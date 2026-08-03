import CountUp from "react-countup";
import { motion } from "framer-motion";

export default function AnimatedStat({
  title,
  value,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      className="
      rounded-3xl
      bg-white/5
      border
      border-white/5
      backdrop-blur-xl
      p-6
      shadow-xl
      transition-all
      duration-300
      hover:border-orange-500/30
      hover:shadow-orange-500/20
      "
    >
      <div className="flex justify-between">

        <div>

          <p className="text-slate-400">
            {title}
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white">

            <CountUp
              end={value}
              duration={2}
            />

          </h1>

        </div>

        <div className={`rounded-2xl p-4 ${color}`}>

          <Icon size={28} />

        </div>

      </div>

    </motion.div>
  );
}