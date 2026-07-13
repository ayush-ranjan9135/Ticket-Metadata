"use client";

import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Wrench, 
  Bell, 
  Settings, 
  LogOut,
  Cpu
} from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: MessageSquare, label: "Live Chat", href: "/chat" },
  { icon: Users, label: "Customers", href: "/customers" },
  { icon: Wrench, label: "Repairs", href: "/repairs" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
];

const bottomItems = [
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: LogOut, label: "Logout", href: "/logout" },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const pathname = usePathname();

  const sidebarVariants = {
    expanded: { width: "240px" },
    collapsed: { width: "80px" }
  };

  return (
    <motion.aside
      initial="expanded"
      animate={sidebarCollapsed ? "collapsed" : "expanded"}
      variants={sidebarVariants}
      className="bg-card h-full flex flex-col justify-between py-6 border-r border-border shrink-0 relative z-20"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div>
        <div 
          className="flex items-center px-6 mb-10 cursor-pointer"
          onClick={toggleSidebar}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl shrink-0 bg-gradient-to-br from-[#222] to-[#0a0a0a] border border-white/20 shadow-lg">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="ml-4 font-bold text-xl tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70"
            >
              ElectroFix
            </motion.span>
          )}
        </div>

        <nav className="flex flex-col gap-2 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.label} href={item.href}>
                <div
                  className={cn(
                    "flex items-center px-3 py-3 rounded-xl cursor-pointer transition-all duration-200 group relative",
                    isActive ? "text-white" : "text-text-secondary hover:text-white hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary/20 rounded-xl border border-primary/30"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full shadow-[0_0_10px_var(--color-primary)]" />
                  )}
                  <item.icon className={cn("w-5 h-5 relative z-10", isActive && "text-primary")} />
                  {!sidebarCollapsed && (
                    <span className="ml-4 font-medium relative z-10">{item.label}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2 px-3">
        {bottomItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <div
              className="flex items-center px-3 py-3 rounded-xl cursor-pointer transition-all duration-200 text-text-secondary hover:text-white hover:bg-white/5"
            >
              <item.icon className="w-5 h-5" />
              {!sidebarCollapsed && (
                <span className="ml-4 font-medium">{item.label}</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </motion.aside>
  );
}
