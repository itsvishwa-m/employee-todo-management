import { useState, forwardRef } from "react";
import { Eye, EyeOff } from "lucide-react";

export const Input = forwardRef(({
  label,
  type = "text",
  error,
  icon: Icon,
  className = "",
  id,
  required = false,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const currentType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-slate-400 pointer-events-none dark:text-slate-500">
            <Icon size={16} />
          </div>
        )}
        
        <input
          id={id}
          type={currentType}
          ref={ref}
          required={required}
          className={`w-full bg-slate-50/50 hover:bg-slate-50 border transition-all duration-200 text-sm rounded-xl py-2.5 outline-none text-slate-900 placeholder:text-slate-400/80 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:border-slate-800 dark:text-white dark:placeholder:text-slate-500/80
            ${Icon ? "pl-11" : "pl-4"}
            ${isPassword ? "pr-11" : "pr-4"}
            ${error 
              ? "border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-500" 
              : "border-slate-200 dark:border-slate-800/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:focus:border-blue-500/60 dark:focus:ring-blue-500/20"
            }
          `}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={handleTogglePassword}
            className="absolute right-3.5 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && (
        <span className="text-xs font-medium text-red-500 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";
