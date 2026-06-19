import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      type="button"
      className={`p-2.5 rounded-xl border border-slate-200 bg-white/70 hover:bg-slate-50 text-slate-500 hover:text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors shadow-sm cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 ${className}`}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun size={16} className="shrink-0" />
      ) : (
        <Moon size={16} className="shrink-0" />
      )}
    </motion.button>
  );
}
