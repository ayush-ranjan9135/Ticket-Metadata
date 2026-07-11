"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { motion } from "framer-motion";
import { MessageSquare, CreditCard, ShieldAlert, CheckCircle2, MoreHorizontal } from "lucide-react";
import { cn } from "@/utils/cn";

const notifications = [
  { id: 1, type: "message", title: "New Message from Alex Johnson", desc: "Hi, my MacBook Pro screen is flickering...", time: "2 mins ago", unread: true, icon: MessageSquare, color: "text-white" },
  { id: 2, type: "payment", title: "Payment Successful", desc: "Invoice #INV-2049 paid by Bob Wilson ($240.00)", time: "1 hour ago", unread: true, icon: CreditCard, color: "text-success" },
  { id: 3, type: "system", title: "System Update", desc: "Scheduled maintenance will occur tonight at 2:00 AM EST.", time: "3 hours ago", unread: false, icon: ShieldAlert, color: "text-warning" },
  { id: 4, type: "success", title: "Ticket Resolved", desc: "Ticket T-1042 has been marked as resolved by Sarah C.", time: "Yesterday", unread: false, icon: CheckCircle2, color: "text-text-secondary" },
  { id: 5, type: "message", title: "New Message from Alice Smith", desc: "Can I pick up my iPad today?", time: "Yesterday", unread: false, icon: MessageSquare, color: "text-white" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 }
};

export default function NotificationsPage() {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Notifications</h1>
                <p className="text-sm text-text-secondary mt-1">You have 2 unread notifications.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-[13px] font-medium text-text-secondary hover:text-white transition-colors">
                  Mark all as read
                </button>
              </div>
            </div>

            {/* Notification Feed */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {notifications.map((notification) => (
                <motion.div 
                  key={notification.id} 
                  variants={itemVariants}
                  className={cn(
                    "group bg-card border border-border p-4 flex items-start gap-4 cursor-pointer transition-all rounded-xl relative overflow-hidden",
                    notification.unread ? "bg-[#111]" : "opacity-80 hover:opacity-100",
                    notification.unread && "border-l-2 border-l-white"
                  )}
                >
                  <div className="p-2.5 rounded-lg bg-[#111] border border-border shrink-0">
                    <notification.icon className={cn("w-4 h-4", notification.color)} />
                  </div>
                  
                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={cn(
                        "text-[14px] truncate",
                        notification.unread ? "font-bold text-white" : "font-medium text-white/90"
                      )}>
                        {notification.title}
                      </h4>
                      <span className="text-[11px] text-text-secondary whitespace-nowrap shrink-0">{notification.time}</span>
                    </div>
                    <p className={cn(
                      "text-[13px] mt-0.5 line-clamp-2",
                      notification.unread ? "text-text-secondary" : "text-text-secondary/70"
                    )}>
                      {notification.desc}
                    </p>
                  </div>

                  <div className="pt-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button className="text-text-secondary hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
