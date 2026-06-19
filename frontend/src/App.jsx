import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  Menu,
  X,
  Search,
  Bell,
  LogOut,
  Kanban,
  Users,
  BarChart3,
  Plus,
  ChevronDown,
  SlidersHorizontal,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  Briefcase
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


// Component imports
import Login from "./components/Login";
import { ThemeToggle } from "./components/ThemeToggle";
import DashboardStats from "./components/DashboardStats";
import TaskBoard from "./components/TaskBoard";
import EmployeeTable from "./components/EmployeeTable";
import AnalyticsView from "./components/AnalyticsView";
import TaskModal from "./components/TaskModal";
import { ToastContainer } from "./components/ui/Toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-24 bg-slate-200 dark:bg-slate-800/60 rounded-xl" />
        ))}
      </div>
      <div className="h-14 bg-slate-200 dark:bg-slate-800/60 rounded-xl" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="h-10 bg-slate-200 dark:bg-slate-800/60 rounded-lg" />
            <div className="h-48 bg-slate-200 dark:bg-slate-800/60 rounded-xl" />
            <div className="h-32 bg-slate-200 dark:bg-slate-800/60 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  // Authentication & Session
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem("token") || "";
    } catch (e) {
      return "";
    }
  });
  const [userRole, setUserRole] = useState(() => {
    try {
      return localStorage.getItem("role") || "";
    } catch (e) {
      return "";
    }
  });
  const [userName, setUserName] = useState(() => {
    try {
      return localStorage.getItem("name") || "";
    } catch (e) {
      return "";
    }
  });

  // Lists & Loaders
  const [todos, setTodos] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Layout & Navigation
  const [activeTab, setActiveTab] = useState("tasks"); // "tasks" | "employees" | "analytics"
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  
  // Notification States (Simulated)
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "System upgraded to Redesigned SaaS v2.0", time: "Just now", type: "info" },
    { id: 2, text: "Welcome to your new employee control panel", time: "2 hours ago", type: "success" },
    { id: 3, text: "Simulated real-time synchronization active", time: "4 hours ago", type: "info" },
  ]);

  // Modals & Forms
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null); // contains todo if editing, else null

  // Search, Filters & Toolbar
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All"); // "All" | "Overdue" | "Today" | "Future"
  const [employeeFilter, setEmployeeFilter] = useState("All"); // Admin only: filter by employee ID
  const [showFiltersPopover, setShowFiltersPopover] = useState(false);

  // Global Toast State
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const triggerRefresh = useCallback(() => {
    setRefreshTrigger((prev) => prev + 1);
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("name");
    } catch (e) {
      console.warn("Failed to clear localStorage:", e);
    }
    setToken("");
    setUserRole("");
    setUserName("");
    setTodos([]);
    setEmployees([]);
    setActiveTab("tasks");
    addToast("Logged out successfully", "info");
  }, [addToast]);

  // Fetch todos & employees
  useEffect(() => {
    if (!token) return;

    let isMounted = true;
    setIsLoading(true);

    const fetchTodos = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/todos`, {
          headers: {
            Authorization: token,
          },
        });
        if (isMounted) {
          setTodos(res.data);
        }
      } catch (error) {
        console.error(error);
        if (error.response?.status === 401) {
          logout();
        } else {
          addToast("Error fetching tasks", "error");
        }
      }
    };

    const fetchEmployees = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/auth/employees`, {
          headers: {
            Authorization: token,
          },
        });
        if (isMounted) {
          setEmployees(res.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    const loadData = async () => {
      await fetchTodos();
      if (userRole === "admin") {
        await fetchEmployees();
      }
      if (isMounted) {
        setIsLoading(false);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [token, userRole, refreshTrigger, logout, addToast]);

  // Auth Handlers passed to Login component
  const handleLoginSubmit = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token: userToken, role: roleRes, name: nameRes } = res.data;
      setToken(userToken);
      setUserRole(roleRes);
      setUserName(nameRes);
      try {
        localStorage.setItem("token", userToken);
        localStorage.setItem("role", roleRes);
        localStorage.setItem("name", nameRes);
      } catch (e) {
        console.warn("Failed to save to localStorage:", e);
      }

      addToast(`Welcome back, ${nameRes}!`, "success");
    } catch (error) {
      console.error(error);
      addToast(error.response?.data?.message || "Invalid credentials", "error");
      throw error;
    }
  };

  const handleRegisterSubmit = async (name, email, password, role) => {
    try {
      await axios.post(`${API_URL}/api/auth/register`, {
        name,
        email,
        password,
        role,
      });
      addToast("Account registered successfully! Please login.", "success");
    } catch (error) {
      console.error(error);
      addToast(error.response?.data?.message || "Registration failed", "error");
      throw error;
    }
  };

  // Todo CRUD operations
  const handleSaveTodo = async (payload, todoId = null) => {
    try {
      if (todoId) {
        // Edit Mode
        await axios.put(`${API_URL}/api/todos/${todoId}`, payload, {
          headers: {
            Authorization: token,
          },
        });
        addToast("Task updated successfully", "success");
      } else {
        // Create Mode
        const createPayload = { ...payload, status: "Pending" };
        await axios.post(`${API_URL}/api/todos`, createPayload, {
          headers: {
            Authorization: token,
          },
        });
        addToast("Task created successfully", "success");
      }
      setIsTaskModalOpen(false);
      setEditingTodo(null);
      triggerRefresh();
    } catch (error) {
      console.error(error);
      addToast(error.response?.data?.message || "Operation failed", "error");
    }
  };

  const handleUpdateTodoStatus = async (id, status) => {
    try {
      await axios.put(
        `${API_URL}/api/todos/${id}`,
        { status },
        {
          headers: {
            Authorization: token,
          },
        }
      );
      triggerRefresh();
      
      // Add simulated activity log to notification bell
      const task = todos.find((t) => t._id === id);
      const taskTitle = task ? task.title : "Task";
      setNotifications((prev) => [
        {
          id: Date.now(),
          text: `Marked "${taskTitle}" as ${status}`,
          time: "Just now",
          type: "success",
        },
        ...prev,
      ]);

      addToast(`Task marked as ${status}`, "success");
    } catch (error) {
      console.error(error);
      addToast("Failed to update task", "error");
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`${API_URL}/api/todos/${id}`, {
        headers: {
          Authorization: token,
        },
      });
      triggerRefresh();
      addToast("Task deleted successfully", "success");
    } catch (error) {
      console.error(error);
      addToast("Failed to delete task", "error");
    }
  };

  const handleOpenCreateModal = () => {
    setEditingTodo(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (todo) => {
    setEditingTodo(todo);
    setIsTaskModalOpen(true);
  };

  // Client Side Filter Logics
  const filteredTodos = todos.filter((todo) => {
    // 1. Text Search Filter
    const matchesSearch =
      todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (todo.description && todo.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (todo.employee?.name && todo.employee.name.toLowerCase().includes(searchQuery.toLowerCase()));

    // 2. Priority Filter
    const matchesPriority = priorityFilter === "All" || todo.priority === priorityFilter;

    // 3. Employee Filter (Admin view only)
    let matchesEmployee = true;
    if (userRole === "admin" && employeeFilter !== "All") {
      const todoEmpId = typeof todo.employee === "object" ? todo.employee?._id : todo.employee;
      matchesEmployee = todoEmpId === employeeFilter;
    }

    // 4. Date Filter
    let matchesDate = true;
    if (dateFilter !== "All" && todo.dueDate) {
      const dueDate = new Date(todo.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diffTime = dueDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (dateFilter === "Overdue") {
        matchesDate = diffDays < 0 && todo.status !== "Completed";
      } else if (dateFilter === "Today") {
        matchesDate = diffDays === 0;
      } else if (dateFilter === "Future") {
        matchesDate = diffDays > 0;
      }
    } else if (dateFilter !== "All" && !todo.dueDate) {
      // If filtering by specific dates, tasks with no due dates are excluded
      matchesDate = false;
    }

    return matchesSearch && matchesPriority && matchesEmployee && matchesDate;
  });

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onCloseToast={removeToast} />

      {!token ? (
        <div className="w-full h-full overflow-y-auto">
          <Login onLogin={handleLoginSubmit} onRegister={handleRegisterSubmit} />
        </div>
      ) : (
        /* Authenticated Panel Layout */
        <div className="flex w-full h-full relative overflow-hidden">
          
          {/* Collapsible Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div
              className="md:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-30 transition-all duration-200"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* SIDEBAR NAVIGATION PANEL */}
          <aside
            className={`fixed md:sticky top-0 h-screen w-64 glass dark:border-slate-800/80 z-40 flex flex-col justify-between p-5 transition-transform duration-300 ease-in-out border-r border-slate-200/50 shrink-0 overflow-y-auto
              ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
            `}
          >
            <div className="space-y-6">
              {/* Header Logo */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/40 dark:border-slate-800/20">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-blue-500/20 select-none">
                    ✓
                  </div>
                  <div>
                    <h2 className="font-extrabold font-display text-sm tracking-tight leading-none text-slate-900 dark:text-white select-none">
                      Todo Hub
                    </h2>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold select-none">
                      Management Suite
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="md:hidden p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-500"
                >
                  <X size={16} />
                </button>
              </div>

              {/* User Identity Profile Card */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100/50 border border-slate-200/40 dark:bg-slate-900/40 dark:border-slate-800/40 select-none">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-xs select-none shadow-sm shadow-blue-500/10">
                  {getInitials(userName)}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate leading-tight">
                    {userName}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 mt-1 select-none tracking-wider">
                    {userRole === "admin" ? "★ Manager" : "👤 Staff"}
                  </span>
                </div>
              </div>

              {/* Sidebar Navigation Items */}
              <nav className="space-y-1 select-none">
                <button
                  onClick={() => {
                    setActiveTab("tasks");
                    setSidebarOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 outline-none
                    ${activeTab === "tasks"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                      : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100/60 dark:hover:bg-slate-900/60"
                    }
                  `}
                >
                  <Kanban size={16} />
                  <span>Tasks Board</span>
                </button>

                {userRole === "admin" && (
                  <>
                    <button
                      onClick={() => {
                        setActiveTab("employees");
                        setSidebarOpen(false);
                      }}
                      className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 outline-none
                        ${activeTab === "employees"
                          ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                          : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100/60 dark:hover:bg-slate-900/60"
                        }
                      `}
                    >
                      <Users size={16} />
                      <span>Employee Directory</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("analytics");
                        setSidebarOpen(false);
                      }}
                      className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 outline-none
                        ${activeTab === "analytics"
                          ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                          : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100/60 dark:hover:bg-slate-900/60"
                        }
                      `}
                    >
                      <BarChart3 size={16} />
                      <span>Task Analytics</span>
                    </button>
                  </>
                )}
              </nav>
            </div>

            {/* Sidebar Footer Operations */}
            <div className="space-y-4 pt-4 border-t border-slate-200/40 dark:border-slate-800/20">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 select-none">Appearance</span>
                <ThemeToggle />
              </div>
              
              <button
                onClick={logout}
                className="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors duration-150 outline-none select-none"
              >
                <LogOut size={16} />
                <span>Log Out</span>
              </button>
            </div>
          </aside>

          {/* MAIN CONTAINER PANEL */}
          <main className="flex-1 min-w-0 flex flex-col h-screen relative bg-grid-pattern overflow-hidden">
            
            {/* TOP BAR / NAVBAR HEADER */}
            <header className="sticky top-0 z-20 w-full glass border-b border-slate-200/40 dark:border-slate-800/40 px-6 py-3.5 flex items-center justify-between gap-4">
              
              {/* Left Navbar: Mobile Hamburger and Title */}
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="md:hidden p-2 rounded-xl border border-slate-200 bg-white/70 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800/80 text-slate-500 select-none"
                >
                  <Menu size={16} />
                </button>
                <h1 className="font-extrabold font-display text-base tracking-tight text-slate-800 dark:text-white capitalize select-none truncate">
                  {activeTab === "tasks" ? "Todo Kanban Board" : activeTab === "employees" ? "Employee Directory" : "Task Analytics Overview"}
                </h1>
              </div>

              {/* Search Bar in top header */}
              {activeTab === "tasks" && (
                <div className="hidden sm:flex items-center relative flex-1 max-w-sm">
                  <div className="absolute left-3.5 text-slate-400 pointer-events-none dark:text-slate-500">
                    <Search size={15} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search task title, desc, assignee..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-100/50 hover:bg-slate-100 border border-slate-200/60 transition-all text-xs rounded-xl py-2 pl-10 pr-4 outline-none text-slate-900 placeholder:text-slate-400 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:border-slate-800 dark:text-white dark:placeholder:text-slate-500 focus:border-blue-500 dark:focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              )}

              {/* Right Navbar: Actions, Notifications, Avatar */}
              <div className="flex items-center gap-2.5 shrink-0 select-none">
                
                {/* Mobile Search button placeholder */}
                {activeTab === "tasks" && (
                  <div className="sm:hidden">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-28 bg-slate-100/50 border border-slate-200/60 text-xs rounded-xl py-1.5 px-3.5 outline-none text-slate-900 placeholder:text-slate-400 dark:bg-slate-900/40 dark:border-slate-800 dark:text-white"
                    />
                  </div>
                )}

                {/* Notifications Bell Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowNotifications((prev) => !prev);
                      setShowProfileDropdown(false);
                    }}
                    className={`p-2.5 rounded-xl border border-slate-200 bg-white/70 hover:bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors shadow-sm outline-none focus:ring-2 focus:ring-blue-500/20 relative cursor-pointer`}
                  >
                    <Bell size={15} />
                    {notifications.length > 0 && (
                      <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-blue-600 dark:bg-blue-500 border-2 border-white dark:border-slate-900 rounded-full" />
                    )}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2.5 w-72 glass border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-20 py-2.5 overflow-hidden"
                        >
                          <div className="px-4 py-1.5 border-b border-slate-100 dark:border-slate-800/40 flex items-center justify-between mb-2">
                            <span className="font-bold text-xs font-display">Notifications</span>
                            <button
                              onClick={() => setNotifications([])}
                              className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              Clear all
                            </button>
                          </div>

                          <div className="max-h-60 overflow-y-auto px-1.5 space-y-1">
                            {notifications.length === 0 ? (
                              <div className="text-center py-6 text-xs text-slate-400 select-none">
                                No new alerts
                              </div>
                            ) : (
                              notifications.map((n) => (
                                <div
                                  key={n.id}
                                  className="p-2.5 rounded-xl hover:bg-slate-50/50 dark:hover:bg-slate-900/30 flex gap-2.5 items-start transition-colors"
                                >
                                  <span className="text-sm mt-0.5 shrink-0">
                                    {n.type === "success" ? "✅" : "🔔"}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-medium text-slate-800 dark:text-slate-300 break-words leading-normal">
                                      {n.text}
                                    </p>
                                    <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                                      {n.time}
                                    </span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Identity Avatar Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowProfileDropdown((prev) => !prev);
                      setShowNotifications(false);
                    }}
                    className="flex items-center gap-1.5 p-1 rounded-full hover:bg-slate-100/50 dark:hover:bg-slate-900/40 border border-transparent dark:hover:border-slate-800/60 transition-colors duration-150 select-none cursor-pointer outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-[11px] shadow-sm">
                      {getInitials(userName)}
                    </div>
                    <ChevronDown size={14} className="text-slate-400 shrink-0 pr-0.5" />
                  </button>

                  <AnimatePresence>
                    {showProfileDropdown && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowProfileDropdown(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2.5 w-56 glass border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-20 py-2 overflow-hidden"
                        >
                          <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/40 select-none">
                            <p className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate leading-tight">
                              {userName}
                            </p>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-1 block">
                              Signed in as {userRole}
                            </span>
                          </div>

                          <div className="p-1.5">
                            <button
                              onClick={logout}
                              className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                            >
                              <LogOut size={14} />
                              <span>Log Out</span>
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* Add Quick Todo Header Button (Tasks panel only) */}
                {activeTab === "tasks" && (
                  <button
                    onClick={handleOpenCreateModal}
                    className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md shadow-blue-500/10 cursor-pointer outline-none transition-all duration-150 select-none shrink-0"
                  >
                    <Plus size={14} />
                    <span className="hidden sm:inline">New Task</span>
                  </button>
                )}

              </div>
            </header>

            {/* MAIN PANEL VIEW CONTENT */}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              
              {isLoading ? (
                <DashboardSkeleton />
              ) : (
                <>
                  {/* TAB: TASKS BOARD */}
                  {activeTab === "tasks" && (
                    <div className="space-y-6">
                      
                      {/* Integrated Statistics Bar */}
                      <DashboardStats todos={todos} />

                      {/* Advanced Toolbar Filters */}
                      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between glass border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-4 shadow-sm select-none">
                        
                        {/* Summary Description */}
                        <div className="text-center sm:text-left">
                          <p className="font-bold text-sm text-slate-800 dark:text-slate-200 leading-none">
                            Sprint Roadmap
                          </p>
                          <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 block">
                            Showing {filteredTodos.length} of {todos.length} total tasks
                          </span>
                        </div>

                        {/* Interactive Filter Action Row */}
                        <div className="flex flex-wrap items-center justify-center gap-3">
                          
                          {/* Priority Selector */}
                          <div className="flex items-center gap-1.5 bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-xl px-2.5 py-1.5">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Priority:</span>
                            <select
                              value={priorityFilter}
                              onChange={(e) => setPriorityFilter(e.target.value)}
                              className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
                            >
                              <option value="All">All Levels</option>
                              <option value="Low">Low Only</option>
                              <option value="Medium">Medium Only</option>
                              <option value="High">High Only</option>
                            </select>
                          </div>

                          {/* Date Selector */}
                          <div className="flex items-center gap-1.5 bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-xl px-2.5 py-1.5">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Due Date:</span>
                            <select
                              value={dateFilter}
                              onChange={(e) => setDateFilter(e.target.value)}
                              className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
                            >
                              <option value="All">Any Deadline</option>
                              <option value="Overdue">Overdue Tasks</option>
                              <option value="Today">Due Today</option>
                              <option value="Future">Upcoming</option>
                            </select>
                          </div>

                          {/* Assignee Filter (Admins Only) */}
                          {userRole === "admin" && (
                            <div className="flex items-center gap-1.5 bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-xl px-2.5 py-1.5">
                              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Assignee:</span>
                              <select
                                value={employeeFilter}
                                onChange={(e) => setEmployeeFilter(e.target.value)}
                                className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer max-w-[120px]"
                              >
                                <option value="All">All Team</option>
                                {employees.map((emp) => (
                                  <option key={emp._id} value={emp._id}>
                                    {emp.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          {/* Clear Filters Button (If active) */}
                          {(priorityFilter !== "All" || dateFilter !== "All" || employeeFilter !== "All" || searchQuery !== "") && (
                            <button
                              onClick={() => {
                                setPriorityFilter("All");
                                setDateFilter("All");
                                setEmployeeFilter("All");
                                setSearchQuery("");
                              }}
                              className="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 outline-none"
                            >
                              Clear filters
                            </button>
                          )}

                        </div>
                      </div>

                      {/* Kanban Board Layout */}
                      <TaskBoard
                        todos={filteredTodos}
                        userRole={userRole}
                        onUpdateStatus={handleUpdateTodoStatus}
                        onDelete={handleDeleteTodo}
                        onEdit={handleOpenEditModal}
                        onAddTask={handleOpenCreateModal}
                      />
                    </div>
                  )}

                  {/* TAB: EMPLOYEE DIRECTORY */}
                  {activeTab === "employees" && userRole === "admin" && (
                    <EmployeeTable employees={employees} todos={todos} />
                  )}

                  {/* TAB: ANALYTICS */}
                  {activeTab === "analytics" && userRole === "admin" && (
                    <AnalyticsView employees={employees} todos={todos} />
                  )}
                </>
              )}
            </div>
          </main>

          {/* ADD / EDIT TASK MODAL CONTROLLER */}
          <TaskModal
            isOpen={isTaskModalOpen}
            onClose={() => {
              setIsTaskModalOpen(false);
              setEditingTodo(null);
            }}
            onSubmit={handleSaveTodo}
            employees={employees}
            userRole={userRole}
            todo={editingTodo}
          />

        </div>
      )}
    </div>
  );
}

export default App;