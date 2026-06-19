import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

const toastIcons = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
  error: <XCircle className="w-5 h-5 text-rose-500 shrink-0" />,
  warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
  info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
};

const toastStyles = {
  success: "border-emerald-500/20 bg-white/95 dark:bg-slate-900/95 shadow-emerald-500/5",
  error: "border-rose-500/20 bg-white/95 dark:bg-slate-900/95 shadow-rose-500/5",
  warning: "border-amber-500/20 bg-white/95 dark:bg-slate-900/95 shadow-amber-500/5",
  info: "border-blue-500/20 bg-white/95 dark:bg-slate-900/95 shadow-blue-500/5",
};

export function Toast({ message, type = "success", onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
      layout
      className={`flex items-start gap-3 w-full max-w-sm p-4 rounded-xl border backdrop-blur-md shadow-lg transition-colors border-slate-100 dark:border-slate-800 ${toastStyles[type]}`}
    >
      {toastIcons[type]}
      <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200 break-words">
        {message}
      </div>
      <button
        onClick={onClose}
        className="p-0.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors shrink-0"
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}

export function ToastContainer({ toasts, onCloseToast }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 w-full max-w-[calc(100vw-3rem)] sm:max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => onCloseToast(toast.id)}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
