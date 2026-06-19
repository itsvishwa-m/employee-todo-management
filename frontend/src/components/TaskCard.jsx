import { useState } from "react";
import { Clock, User, Trash2, Edit2, Calendar, CheckSquare } from "lucide-react";
import { Button } from "./ui/Button";

export default function TaskCard({
  todo,
  userRole,
  onUpdateStatus,
  onDelete,
  onEdit,
}) {
  const [isDragging, setIsDragging] = useState(false);

  // Status and Priority classes
  const getPriorityConfig = (level) => {
    switch (level) {
      case "High":
        return {
          bg: "bg-rose-50 dark:bg-rose-950/30",
          text: "text-rose-700 dark:text-rose-400 border-rose-200/50 dark:border-rose-800/30",
          dot: "bg-rose-500",
        };
      case "Medium":
        return {
          bg: "bg-amber-50 dark:bg-amber-950/30",
          text: "text-amber-700 dark:text-amber-400 border-amber-200/50 dark:border-amber-800/30",
          dot: "bg-amber-500",
        };
      default:
        return {
          bg: "bg-emerald-50 dark:bg-emerald-950/30",
          text: "text-emerald-700 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-800/30",
          dot: "bg-emerald-500",
        };
    }
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "Completed":
        return {
          text: "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200/50",
          dot: "bg-emerald-500",
        };
      case "In Progress":
        return {
          text: "text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200/50",
          dot: "bg-indigo-500",
        };
      default:
        return {
          text: "text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border-slate-200/60 dark:border-slate-800",
          dot: "bg-slate-400",
        };
    }
  };

  const pConfig = getPriorityConfig(todo.priority);
  const sConfig = getStatusConfig(todo.status);

  // Date and Countdown Calculations
  const getDueInfo = (dateString) => {
    if (!dateString) return { text: "No due date", color: "text-slate-400 dark:text-slate-500" };
    
    const dueDate = new Date(dateString);
    dueDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const formattedDate = dueDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });

    if (diffDays < 0) {
      const absDays = Math.abs(diffDays);
      return {
        text: `Overdue by ${absDays} day${absDays > 1 ? "s" : ""} (${formattedDate})`,
        color: "text-rose-600 dark:text-rose-400 font-semibold bg-rose-500/5 px-2 py-0.5 rounded border border-rose-500/10",
      };
    } else if (diffDays === 0) {
      return {
        text: `Due today (${formattedDate})`,
        color: "text-amber-600 dark:text-amber-400 font-semibold bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10",
      };
    } else if (diffDays === 1) {
      return {
        text: `Due tomorrow (${formattedDate})`,
        color: "text-amber-500 dark:text-amber-400 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/5",
      };
    } else {
      return {
        text: `${diffDays} days left (${formattedDate})`,
        color: "text-slate-500 dark:text-slate-400",
      };
    }
  };

  const dueInfo = getDueInfo(todo.dueDate);

  // HTML5 Drag Start
  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", todo._id);
    e.dataTransfer.effectAllowed = "move";
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`glass-card rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-5 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-all duration-200 relative group
        ${isDragging ? "opacity-45 scale-[0.98] border-dashed border-blue-400" : ""}
      `}
    >
      {/* Top row: Priority & Status Badges */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${pConfig.bg} ${pConfig.text}`}>
          {todo.priority} Priority
        </span>
        <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium border ${sConfig.text}`}>
          {todo.status}
        </span>
      </div>

      {/* Title & Description */}
      <div className="space-y-1.5 mb-4 select-none">
        <h4 className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
          {todo.title}
        </h4>
        {todo.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {todo.description}
          </p>
        )}
      </div>

      {/* Horizontal divider */}
      <div className="border-t border-slate-100 dark:border-slate-800/40 my-3.5" />

      {/* Footer Meta: Date, Assignee, Actions */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 select-none">
          <div className="flex items-center gap-1.5 min-w-0">
            <Calendar size={13} className="shrink-0" />
            <span className={`truncate ${dueInfo.color}`}>{dueInfo.text}</span>
          </div>

          {todo.employee && (
            <div className="flex items-center gap-1 max-w-[45%] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 px-1.5 py-0.5 rounded border border-slate-200/40 dark:border-slate-700/30">
              <User size={10} className="shrink-0" />
              <span className="truncate font-semibold">{todo.employee.name}</span>
            </div>
          )}
        </div>

        {/* Quick status controls and details */}
        <div className="flex items-center justify-between mt-1 select-none">
          <div className="flex items-center gap-1">
            {todo.status !== "In Progress" && todo.status !== "Completed" && (
              <Button
                variant="outline"
                size="sm"
                className="py-1 px-2.5 text-[11px] h-7 border-indigo-200 hover:bg-indigo-50 dark:border-indigo-800/50 dark:hover:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-semibold"
                onClick={() => onUpdateStatus(todo._id, "In Progress")}
              >
                Start
              </Button>
            )}
            {todo.status !== "Completed" && (
              <Button
                variant="outline"
                size="sm"
                className="py-1 px-2.5 text-[11px] h-7 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-800/50 dark:hover:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 font-semibold"
                onClick={() => onUpdateStatus(todo._id, "Completed")}
              >
                Complete
              </Button>
            )}
            {todo.status === "Completed" && (
              <Button
                variant="outline"
                size="sm"
                className="py-1 px-2.5 text-[11px] h-7 border-slate-200 hover:bg-slate-50 dark:border-slate-800/80 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-400 font-semibold"
                onClick={() => onUpdateStatus(todo._id, "Pending")}
              >
                Reopen
              </Button>
            )}
          </div>

          <div className="flex items-center gap-1">
            {userRole === "admin" && (
              <Button
                variant="ghost"
                size="sm"
                className="p-1 h-7 w-7 text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() => onEdit(todo)}
                title="Edit Task"
              >
                <Edit2 size={13} />
              </Button>
            )}
            
            {/* Delete button (accessible by employees for their own, admins for any) */}
            <Button
              variant="ghost"
              size="sm"
              className="p-1 h-7 w-7 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
              onClick={() => onDelete(todo._id)}
              title="Delete Task"
            >
              <Trash2 size={13} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
