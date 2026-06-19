import { motion } from "framer-motion";
import { ListTodo, Clock, CheckCircle2, AlertTriangle, Percent } from "lucide-react";
import { Card, CardContent } from "./ui/Card";

export default function DashboardStats({ todos = [] }) {
  const totalCount = todos.length;
  const pendingCount = todos.filter((t) => t.status === "Pending").length;
  const inProgressCount = todos.filter((t) => t.status === "In Progress").length;
  const completedCount = todos.filter((t) => t.status === "Completed").length;
  const highPriorityCount = todos.filter(
    (t) => t.priority === "High" && t.status !== "Completed"
  ).length;

  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const stats = [
    {
      title: "Total Tasks",
      value: totalCount,
      icon: ListTodo,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10 dark:bg-blue-500/20",
      borderColor: "border-blue-500/10 dark:border-blue-500/15",
    },
    {
      title: "Completed",
      value: completedCount,
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-500/10 dark:bg-emerald-500/20",
      borderColor: "border-emerald-500/10 dark:border-emerald-500/15",
    },
    {
      title: "Pending Tasks",
      value: pendingCount,
      icon: Clock,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-500/10 dark:bg-amber-500/20",
      borderColor: "border-amber-500/10 dark:border-amber-500/15",
    },
    {
      title: "High Priority",
      value: highPriorityCount,
      icon: AlertTriangle,
      color: "text-rose-600 dark:text-rose-400",
      bgColor: "bg-rose-500/10 dark:bg-rose-500/20",
      borderColor: "border-rose-500/10 dark:border-rose-500/15",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.15 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
    >
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <motion.div key={idx} variants={itemVariants}>
            <Card className={`border ${stat.borderColor} relative overflow-hidden group hover:shadow-md`}>
              {/* Subtle accent hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-100/30 dark:to-slate-800/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardContent className="p-5 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold font-display text-slate-800 dark:text-slate-100">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-105 ${stat.bgColor} ${stat.color}`}>
                  <Icon size={24} className="shrink-0" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}

      {/* Completion Rate Card */}
      <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
        <Card className="border border-indigo-500/10 dark:border-indigo-500/15 relative overflow-hidden group hover:shadow-md">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <CardContent className="p-5 flex flex-col justify-between h-full min-h-[96px]">
            <div className="flex items-center justify-between w-full mb-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">
                Completion Rate
              </p>
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 shrink-0">
                <Percent size={14} />
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
                  {completionRate}%
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                  {completedCount} of {totalCount} tasks
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 dark:from-indigo-400 dark:to-blue-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionRate}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
