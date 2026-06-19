import { motion } from "framer-motion";

export function Card({ children, className = "", animate = false, ...props }) {
  const CardComponent = animate ? motion.div : "div";
  const motionProps = animate 
    ? {
        whileHover: { y: -4, transition: { duration: 0.2 } },
      }
    : {};

  return (
    <CardComponent
      className={`glass-card rounded-xl overflow-hidden transition-all duration-200 ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </CardComponent>
  );
}

export function CardHeader({ children, className = "", ...props }) {
  return (
    <div className={`p-6 pb-4 flex flex-col gap-1.5 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "", ...props }) {
  return (
    <h3
      className={`text-lg font-semibold font-display tracking-tight text-slate-900 dark:text-white leading-none ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = "", ...props }) {
  return (
    <p
      className={`text-sm text-slate-500 dark:text-slate-400 ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div
      className={`p-6 pt-0 flex items-center border-t border-slate-100/50 dark:border-slate-800/40 mt-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
