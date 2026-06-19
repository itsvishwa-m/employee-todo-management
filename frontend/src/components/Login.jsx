import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Briefcase, Sparkles, CheckCircle2, Shield } from "lucide-react";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { ThemeToggle } from "./ThemeToggle";

export default function Login({ onLogin, onRegister }) {
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Local form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isRegistering) {
        await onRegister(name, email, password, role);
      } else {
        await onLogin(email, password);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsRegistering((prev) => !prev);
    setName("");
    setEmail("");
    setPassword("");
    setRole("employee");
  };

  // Variants for animations
  const fadeVariants = {
    hidden: { opacity: 0, x: 10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -10, transition: { duration: 0.2 } },
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row relative bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans">
      {/* Background decoration elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Theme Toggle (Login Specific Location) */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Left side: Premium illustration & presentation */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 relative items-center justify-center p-12 overflow-hidden border-r border-slate-200/10">
        {/* Animated Gradient Mesh backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(37,99,235,0.12),transparent_40%)]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        {/* Dashboard Preview Demo Screen */}
        <div className="relative w-full max-w-lg z-10 space-y-8">
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold w-fit shadow-lg backdrop-blur-md"
            >
              <Sparkles size={13} className="animate-pulse" />
              <span>Next-Gen Enterprise Workflow</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl lg:text-5xl font-extrabold font-display text-white tracking-tight leading-tight"
            >
              Simplify Your team's <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">
                Todo Management
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-sm max-w-sm leading-relaxed"
            >
              Assign responsibilities, track deliverables, and compile analytical metrics in a single unified SaaS dashboard.
            </motion.p>
          </div>

          {/* Interactive Floating Mockup Elements */}
          <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl space-y-4 select-none">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Todo Hub Pro</span>
            </div>

            {/* Simulated task list */}
            <div className="space-y-3">
              {/* Task 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1 bg-blue-500/20 text-blue-400 rounded-lg">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">Refactor landing UI</p>
                    <p className="text-[10px] text-slate-500">Assigned: Mark Johnson</p>
                  </div>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">
                  Completed
                </span>
              </motion.div>

              {/* Task 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1 bg-yellow-500/20 text-yellow-400 rounded-lg animate-pulse">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">Prepare analytical slides</p>
                    <p className="text-[10px] text-slate-500">Assigned: You</p>
                  </div>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 font-bold uppercase">
                  In Progress
                </span>
              </motion.div>
            </div>

            {/* Overlapping statistics bubble */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.6 }}
              className="absolute bottom-[-25px] right-[-15px] p-3 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 border border-white/10 shadow-xl flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white">
                📊
              </div>
              <div>
                <p className="text-[9px] font-bold text-slate-200 uppercase tracking-wider">Productivity</p>
                <p className="text-xs font-black text-white">+87.4% Rate</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right side: Authentications Form (Glass Card layout) */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <div className="w-full max-w-md space-y-6">
          
          {/* Header Brand */}
          <div className="text-center md:text-left space-y-1">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-blue-600 text-white font-bold text-lg select-none mb-3 shadow-md shadow-blue-500/20">
              ✓
            </div>
            <h2 className="text-2xl font-black font-display text-slate-800 dark:text-white tracking-tight">
              {isRegistering ? "Register your profile" : "Welcome back"}
            </h2>
            <p className="text-sm text-slate-400 dark:text-slate-500 font-medium">
              {isRegistering
                ? "Enter your details to create a free staff account."
                : "Enter your credentials to access your task dashboard."}
            </p>
          </div>

          {/* Form Card (Glassmorphic) */}
          <div className="glass-card border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {isRegistering ? (
                  <motion.div
                    key="reg-fields"
                    variants={fadeVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-4"
                  >
                    <Input
                      id="name-field"
                      label="Full Name"
                      type="text"
                      placeholder="e.g. John Doe"
                      icon={User}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <Input
                id="email-field"
                label="Email Address"
                type="email"
                placeholder="e.g. name@company.com"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                id="password-field"
                label="Security Password"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <AnimatePresence mode="wait">
                {isRegistering ? (
                  <motion.div
                    key="reg-role"
                    variants={fadeVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex flex-col gap-1.5"
                  >
                    <label
                      htmlFor="role-field"
                      className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none"
                    >
                      Select Role
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3.5 text-slate-400 pointer-events-none dark:text-slate-500">
                        <Shield size={16} />
                      </div>
                      <select
                        id="role-field"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 dark:border-slate-800/80 focus:border-blue-500 transition-all duration-200 text-sm rounded-xl py-2.5 pl-11 pr-4 outline-none text-slate-900 dark:bg-slate-900/40 dark:hover:bg-slate-900/60 dark:text-white focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                      >
                        <option value="employee">Employee Account</option>
                        <option value="admin">Administrator (Manager)</option>
                      </select>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <Button
                type="submit"
                isLoading={isLoading}
                icon={isRegistering ? Briefcase : Sparkles}
                className="w-full shadow-md font-bold mt-2"
              >
                {isRegistering ? "Create Staff Profile" : "Secure Log In"}
              </Button>
            </form>

            {/* Toggle Sign In / Sign Up Link */}
            <div className="text-center mt-6 border-t border-slate-100 dark:border-slate-800/40 pt-4 text-xs select-none">
              {isRegistering ? (
                <p className="text-slate-500">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={toggleAuthMode}
                    className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 outline-none hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              ) : (
                <p className="text-slate-500">
                  Need a company staff account?{" "}
                  <button
                    type="button"
                    onClick={toggleAuthMode}
                    className="font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 outline-none hover:underline"
                  >
                    Sign Up
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
