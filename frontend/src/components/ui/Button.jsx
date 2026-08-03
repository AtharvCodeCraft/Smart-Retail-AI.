import { motion } from "framer-motion";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) => {
  const baseStyle =
    "w-full rounded-2xl px-6 py-3 font-semibold transition-all duration-300";

  const variants = {
   primary:
"bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white hover:shadow-lg hover:shadow-orange-500/30",
    secondary:
      "border border-slate-600 bg-slate-800 text-white hover:bg-slate-700",

    danger:
      "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;