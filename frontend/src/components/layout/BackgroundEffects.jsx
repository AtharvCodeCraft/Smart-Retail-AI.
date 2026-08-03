import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -40, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
        }}
        className="fixed left-20 top-20 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, 50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
        }}
        className="fixed right-20 bottom-10 h-96 w-96 rounded-full bg-amber-500/10 blur-[150px]"
      />
    </>
  );
}