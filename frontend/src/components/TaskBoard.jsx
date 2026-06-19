import { useState } from "react";
import { Clock, Play, CheckCircle, Plus } from "lucide-react";
import TaskCard from "./TaskCard";
import { Button } from "./ui/Button";

function BoardColumn({
  title,
  status,
  todos,
  userRole,
  onUpdateStatus,
  onDelete,
  onEdit,
  icon: Icon,
  colorClass,
  headerBgClass,
  onAddTask,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const todoId = e.dataTransfer.getData("text/plain");
    if (todoId) {
      onUpdateStatus(todoId, status);
    }
    setIsDragOver(false);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col h-full min-h-[500px] w-full rounded-2xl p-4 transition-all duration-200 border-2 select-none
        ${isDragOver 
          ? "bg-slate-100/60 dark:bg-slate-900/40 border-dashed border-blue-400 dark:border-blue-500/60 scale-[1.005]" 
          : "bg-slate-50/40 dark:bg-slate-900/10 border-slate-100 dark:border-slate-800/40"
        }
      `}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200/40 dark:border-slate-800/20">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${headerBgClass} ${colorClass}`}>
            <Icon size={16} />
          </div>
          <h3 className="font-bold font-display text-sm text-slate-800 dark:text-slate-200">
            {title}
          </h3>
          <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-slate-200/50 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            {todos.length}
          </span>
        </div>

        {/* Quick add button (except for completed column, just a neat option for user) */}
        {status === "Pending" && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onAddTask}
            className="p-1 h-6 w-6 rounded-md text-slate-400 hover:text-blue-500 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            title="Create task"
          >
            <Plus size={14} />
          </Button>
        )}
      </div>

      {/* Task Cards List */}
      <div className="flex flex-col gap-3.5 flex-1 overflow-y-auto max-h-[750px] pr-1">
        {todos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center select-none flex-1">
            <span className="text-2xl mb-1.5 opacity-60">
              {status === "Completed" ? "🎉" : status === "In Progress" ? "⚡" : "💤"}
            </span>
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              {status === "Completed"
                ? "No completed tasks yet"
                : status === "In Progress"
                ? "No tasks in progress"
                : "No pending tasks"}
            </p>
          </div>
        ) : (
          todos.map((todo) => (
            <TaskCard
              key={todo._id}
              todo={todo}
              userRole={userRole}
              onUpdateStatus={onUpdateStatus}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default function TaskBoard({
  todos = [],
  userRole,
  onUpdateStatus,
  onDelete,
  onEdit,
  onAddTask,
}) {
  const pendingTodos = todos.filter((t) => t.status === "Pending" || !t.status);
  const inProgressTodos = todos.filter((t) => t.status === "In Progress");
  const completedTodos = todos.filter((t) => t.status === "Completed");

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-start">
      <BoardColumn
        title="To Do"
        status="Pending"
        todos={pendingTodos}
        userRole={userRole}
        onUpdateStatus={onUpdateStatus}
        onDelete={onDelete}
        onEdit={onEdit}
        icon={Clock}
        colorClass="text-slate-600 dark:text-slate-400"
        headerBgClass="bg-slate-100 dark:bg-slate-800"
        onAddTask={onAddTask}
      />
      <BoardColumn
        title="In Progress"
        status="In Progress"
        todos={inProgressTodos}
        userRole={userRole}
        onUpdateStatus={onUpdateStatus}
        onDelete={onDelete}
        onEdit={onEdit}
        icon={Play}
        colorClass="text-indigo-600 dark:text-indigo-400"
        headerBgClass="bg-indigo-500/10 dark:bg-indigo-500/20"
        onAddTask={onAddTask}
      />
      <BoardColumn
        title="Completed"
        status="Completed"
        todos={completedTodos}
        userRole={userRole}
        onUpdateStatus={onUpdateStatus}
        onDelete={onDelete}
        onEdit={onEdit}
        icon={CheckCircle}
        colorClass="text-emerald-600 dark:text-emerald-400"
        headerBgClass="bg-emerald-500/10 dark:bg-emerald-500/20"
        onAddTask={onAddTask}
      />
    </div>
  );
}
