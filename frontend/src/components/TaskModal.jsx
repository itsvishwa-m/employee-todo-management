import { useState, useEffect } from "react";
import { PlusCircle, Save } from "lucide-react";
import { Modal } from "./ui/Modal";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

export default function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  employees = [],
  userRole,
  todo = null, // if editing, this contains the task object
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");
  const [employee, setEmployee] = useState("");

  const isEditing = !!todo;

  // Initialize fields on open/todo change
  useEffect(() => {
    if (isOpen) {
      if (todo) {
        setTitle(todo.title || "");
        setDescription(todo.description || "");
        setPriority(todo.priority || "Low");
        
        // Format date string to YYYY-MM-DD for date input
        if (todo.dueDate) {
          const date = new Date(todo.dueDate);
          const formatted = date.toISOString().split("T")[0];
          setDueDate(formatted);
        } else {
          setDueDate("");
        }

        if (todo.employee) {
          const empId = typeof todo.employee === "object" ? todo.employee._id : todo.employee;
          setEmployee(empId || "");
        } else {
          setEmployee("");
        }
      } else {
        // Reset fields for Create Mode
        setTitle("");
        setDescription("");
        setPriority("Low");
        setDueDate("");
        setEmployee("");
      }
    }
  }, [isOpen, todo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = {
      title,
      description,
      priority,
      dueDate: dueDate || null,
    };

    if (userRole === "admin") {
      payload.employee = employee || null;
    }

    onSubmit(payload, todo?._id);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Modify Task Details" : "Create New Task"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Task Title"
          placeholder="e.g. Finish quarterly reports"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          autoFocus
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
            Description (Optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add detailed description about the requirements..."
            rows={3}
            className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-blue-500 transition-all duration-200 text-sm rounded-xl p-3 outline-none text-slate-900 placeholder:text-slate-400/80 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:border-slate-800 dark:text-white dark:placeholder:text-slate-500/80 dark:focus:border-blue-500/60"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Priority Select */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
              Priority Level
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 dark:border-slate-800/80 focus:border-blue-500 transition-all duration-200 text-sm rounded-xl py-2.5 px-3 outline-none text-slate-900 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:text-white focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </div>

          {/* Due Date */}
          <Input
            type="date"
            label="Due Date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        {/* Assignee Selection (Admins Only) */}
        {userRole === "admin" && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
              Assign Team Member
            </label>
            <select
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 dark:border-slate-800/80 focus:border-blue-500 transition-all duration-200 text-sm rounded-xl py-2.5 px-3 outline-none text-slate-900 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:text-white focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="">-- Assign to Yourself --</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.name} ({emp.email})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/40 mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            icon={isEditing ? Save : PlusCircle}
            className="shadow-md"
          >
            {isEditing ? "Save Changes" : "Create Task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
