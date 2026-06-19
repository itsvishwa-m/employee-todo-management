import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { BarChart3, PieChart as PieIcon, Flame } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/Card";

// Custom glassmorphic tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card-light dark:glass-card-dark border border-slate-200 dark:border-slate-800/80 p-3 rounded-xl shadow-xl text-xs font-semibold">
        {label && <p className="text-slate-800 dark:text-slate-100 mb-1.5 border-b border-slate-100 dark:border-slate-800/40 pb-1 font-bold">{label}</p>}
        {payload.map((pld, index) => (
          <div key={index} className="flex items-center gap-2 py-0.5" style={{ color: pld.color || pld.fill }}>
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: pld.color || pld.fill }} />
            <span>
              {pld.name}: <strong className="text-slate-800 dark:text-slate-100 font-bold">{pld.value}</strong>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsView({ employees = [], todos = [] }) {
  // 1. Status distribution
  const pendingCount = todos.filter((t) => t.status === "Pending" || !t.status).length;
  const inProgressCount = todos.filter((t) => t.status === "In Progress").length;
  const completedCount = todos.filter((t) => t.status === "Completed").length;

  const statusData = [
    { name: "Pending", value: pendingCount, color: "#F59E0B" },
    { name: "In Progress", value: inProgressCount, color: "#6366F1" },
    { name: "Completed", value: completedCount, color: "#10B981" },
  ].filter(item => item.value > 0); // Hide zero values in Pie Chart

  // 2. Priority breakdown
  const lowCount = todos.filter((t) => t.priority === "Low").length;
  const mediumCount = todos.filter((t) => t.priority === "Medium").length;
  const highCount = todos.filter((t) => t.priority === "High").length;

  const priorityData = [
    { name: "Low", Count: lowCount, color: "#10B981" },
    { name: "Medium", Count: mediumCount, color: "#F59E0B" },
    { name: "High", Count: highCount, color: "#EF4444" },
  ];

  // 3. Workload per employee
  const employeeData = employees.map((emp) => {
    const empTodos = todos.filter((todo) => {
      if (!todo.employee) return false;
      const tEmpId = typeof todo.employee === "object" ? todo.employee._id : todo.employee;
      return tEmpId === emp._id;
    });

    const completed = empTodos.filter((t) => t.status === "Completed").length;
    const active = empTodos.filter((t) => t.status !== "Completed").length;

    return {
      name: emp.name.split(" ")[0], // Use first name to avoid overcrowding X-axis
      Completed: completed,
      Active: active,
    };
  });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Workload Bar Chart */}
      <Card className="lg:col-span-2 border border-slate-200/60 dark:border-slate-800/60">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
            <BarChart3 size={18} />
          </div>
          <div>
            <CardTitle>Team Workload Breakdown</CardTitle>
            <CardDescription>Active vs. Completed tasks assigned per employee.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="h-[300px]">
          {employeeData.length === 0 ? (
            <div className="flex items-center justify-center h-full text-sm text-slate-400">
              No employee workload data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={employeeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800/30" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(148, 163, 184, 0.04)" }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="Active" name="Active Tasks" fill="#6366F1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Completed" name="Completed" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Task Status Pie Chart */}
      <Card className="border border-slate-200/60 dark:border-slate-800/60">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <PieIcon size={18} />
          </div>
          <div>
            <CardTitle>Task Status Mix</CardTitle>
            <CardDescription>Relative distribution of todo statuses.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="h-[300px] flex flex-col justify-between">
          <div className="h-[210px] w-full">
            {statusData.length === 0 ? (
              <div className="flex items-center justify-center h-full text-sm text-slate-400">
                No tasks available to analyze.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          {/* Custom Status Legend */}
          <div className="flex justify-center gap-4 text-xs select-none">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Priorities Bar Chart */}
      <Card className="lg:col-span-3 border border-slate-200/60 dark:border-slate-800/60">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2 rounded-lg bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
            <Flame size={18} />
          </div>
          <div>
            <CardTitle>Task Priority Profile</CardTitle>
            <CardDescription>Task count volume analyzed by High, Medium, and Low priorities.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="h-[220px]">
          {todos.length === 0 ? (
            <div className="flex items-center justify-center h-full text-sm text-slate-400">
              No priorities data.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800/30" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(148, 163, 184, 0.04)" }} />
                <Bar dataKey="Count" fill="#2563EB" radius={[4, 4, 0, 0]}>
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
