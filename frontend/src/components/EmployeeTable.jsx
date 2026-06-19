import { User, CheckCircle, Clock, Play, BarChart } from "lucide-react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "./ui/Table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/Card";

export default function EmployeeTable({ employees = [], todos = [] }) {
  // Get initials for profile avatar
  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  // Compute metrics per employee
  const getEmployeeStats = (empId) => {
    const empTodos = todos.filter((todo) => {
      if (!todo.employee) return false;
      const tEmpId = typeof todo.employee === "object" ? todo.employee._id : todo.employee;
      return tEmpId === empId;
    });

    const total = empTodos.length;
    const completed = empTodos.filter((t) => t.status === "Completed").length;
    const inProgress = empTodos.filter((t) => t.status === "In Progress").length;
    const pending = empTodos.filter((t) => t.status === "Pending" || !t.status).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, pending, completionRate };
  };

  return (
    <Card className="border border-slate-200/60 dark:border-slate-800/60">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <CardTitle>Employee Directory</CardTitle>
          <CardDescription>
            Overview of team members and their task engagement metrics.
          </CardDescription>
        </div>
        <div className="flex items-center gap-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-lg text-xs font-semibold select-none shrink-0 w-fit">
          <User size={14} />
          <span>Total Staff: {employees.length}</span>
        </div>
      </CardHeader>
      
      <CardContent>
        {employees.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center select-none">
            <span className="text-3xl mb-2">👥</span>
            <h4 className="font-semibold text-slate-700 dark:text-slate-300">No Employees Registered</h4>
            <p className="text-xs text-slate-400 dark:text-slate-500">New employees will show up here once registered.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead className="text-center">Active Tasks</TableHead>
                <TableHead className="text-center">Work Status</TableHead>
                <TableHead>Progress</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((emp) => {
                const stats = getEmployeeStats(emp._id);
                return (
                  <TableRow key={emp._id}>
                    {/* User profile info */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-xs select-none shadow-sm shadow-blue-500/10">
                          {getInitials(emp.name)}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-slate-800 dark:text-slate-200 font-semibold truncate leading-tight">
                            {emp.name}
                          </span>
                          <span className="text-xs text-slate-400 dark:text-slate-500 truncate mt-0.5">
                            {emp.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Task count */}
                    <TableCell className="text-center font-bold text-slate-700 dark:text-slate-300">
                      {stats.total}
                    </TableCell>

                    {/* Breakdown status */}
                    <TableCell>
                      <div className="flex items-center justify-center gap-4">
                        <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500" title="Pending">
                          <Clock size={13} />
                          <span className="text-xs font-semibold">{stats.pending}</span>
                        </div>
                        <div className="flex items-center gap-1 text-indigo-500" title="In Progress">
                          <Play size={13} />
                          <span className="text-xs font-semibold">{stats.inProgress}</span>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-500" title="Completed">
                          <CheckCircle size={13} />
                          <span className="text-xs font-semibold">{stats.completed}</span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Progression bar */}
                    <TableCell className="w-[30%] min-w-[140px]">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-700 dark:text-slate-300">
                            {stats.completionRate}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
                            style={{ width: `${stats.completionRate}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
