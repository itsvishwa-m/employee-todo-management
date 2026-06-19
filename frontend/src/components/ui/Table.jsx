export function Table({ children, className = "" }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200/60 dark:border-slate-800/60">
      <table className={`w-full text-sm text-left text-slate-500 dark:text-slate-400 ${className}`}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children, className = "" }) {
  return (
    <thead className={`text-xs uppercase tracking-wider text-slate-700 bg-slate-50/70 dark:bg-slate-900/60 dark:text-slate-300 border-b border-slate-200/60 dark:border-slate-800/60 ${className}`}>
      {children}
    </thead>
  );
}

export function TableBody({ children, className = "" }) {
  return (
    <tbody className={`divide-y divide-slate-100 dark:divide-slate-800/40 bg-white/40 dark:bg-slate-950/20 backdrop-blur-sm ${className}`}>
      {children}
    </tbody>
  );
}

export function TableRow({ children, className = "", onClick, ...props }) {
  const isClickable = !!onClick;
  return (
    <tr
      onClick={onClick}
      className={`transition-colors duration-150 ${
        isClickable ? "cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-900/30" : "hover:bg-slate-50/30 dark:hover:bg-slate-900/15"
      } ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHead({ children, className = "" }) {
  return (
    <th className={`px-6 py-4 font-semibold select-none ${className}`}>
      {children}
    </th>
  );
}

export function TableCell({ children, className = "" }) {
  return (
    <td className={`px-6 py-4 text-slate-600 dark:text-slate-300 font-medium ${className}`}>
      {children}
    </td>
  );
}
