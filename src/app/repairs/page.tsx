"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { motion } from "framer-motion";
import { Search, Filter, Plus, Clock, CheckCircle2, AlertCircle, Wrench } from "lucide-react";
import { cn } from "@/utils/cn";
import Image from "next/image";

const tickets = [
  { id: "T-1045", customer: "Alex Johnson", device: "MacBook Pro 14\"", issue: "Screen flickering randomly", status: "In Progress", priority: "High", assigned: "Sarah C." },
  { id: "T-1044", customer: "John Doe", device: "iPhone 13 Pro", issue: "Battery drains quickly", status: "Pending Parts", priority: "Medium", assigned: "Mike R." },
  { id: "T-1043", customer: "Alice Smith", device: "iPad Air 4", issue: "Cracked screen replacement", status: "Open", priority: "Low", assigned: "Unassigned" },
  { id: "T-1042", customer: "Bob Wilson", device: "Samsung S22 Ultra", issue: "Camera not focusing", status: "Resolved", priority: "Medium", assigned: "Sarah C." },
  { id: "T-1041", customer: "Emma Watson", device: "Dell XPS 15", issue: "Keyboard keys sticking", status: "In Progress", priority: "High", assigned: "Mike R." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "In Progress": return "text-white border-white/20";
    case "Pending Parts": return "text-warning border-warning/30";
    case "Resolved": return "text-success border-success/30";
    default: return "text-text-secondary border-border";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "In Progress": return <Wrench className="w-3.5 h-3.5" />;
    case "Pending Parts": return <Clock className="w-3.5 h-3.5" />;
    case "Resolved": return <CheckCircle2 className="w-3.5 h-3.5" />;
    default: return <AlertCircle className="w-3.5 h-3.5" />;
  }
};

export default function RepairsPage() {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Active Repairs</h1>
                <p className="text-sm text-text-secondary mt-1">Track and manage all repair tickets in the shop.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search tickets..."
                    className="w-64 bg-black/50 border border-border rounded-lg py-2 pl-10 pr-4 text-[13px] text-white placeholder-text-secondary focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
                <button aria-label="Filter Tickets" className="p-2 border border-border bg-[#111] text-text-secondary rounded-lg hover:text-white hover:bg-[#222] transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
                <button aria-label="New Ticket" className="flex items-center gap-2 bg-white text-black text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-white/90 transition-colors">
                  <Plus className="w-4 h-4" />
                  New Ticket
                </button>
              </div>
            </div>

            {/* Tickets Table / List */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-3"
            >
              <div className="grid grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                <div className="col-span-2">Ticket ID</div>
                <div className="col-span-3">Customer & Device</div>
                <div className="col-span-3">Issue</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2 text-right">Assigned To</div>
              </div>

              {tickets.length > 0 ? (
                tickets.map((ticket) => (
                  <motion.div 
                    key={ticket.id} 
                    variants={itemVariants}
                    className={cn(
                      "group bg-[#111] border border-border p-4 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center cursor-pointer hover:border-[#333] transition-all rounded-xl relative overflow-hidden",
                      ticket.priority === 'High' && "border-l-2 border-l-error"
                    )}
                  >

                    <div className="col-span-2 w-full flex items-center font-mono text-sm font-semibold text-white pl-2">
                      {ticket.id}
                    </div>
                    
                    <div className="col-span-3 w-full">
                      <div className="font-medium text-white">{ticket.customer}</div>
                      <div className="text-xs text-text-secondary mt-0.5">{ticket.device}</div>
                    </div>
                    
                    <div className="col-span-3 w-full">
                      <p className="text-sm text-text-secondary truncate pr-4">{ticket.issue}</p>
                    </div>
                    
                    <div className="col-span-2 w-full flex items-center">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border",
                        getStatusColor(ticket.status)
                      )}>
                        {getStatusIcon(ticket.status)}
                        {ticket.status}
                      </span>
                    </div>
                    
                    <div className="col-span-2 w-full flex items-center justify-end gap-3">
                      <span className="text-[13px] font-medium text-white">{ticket.assigned}</span>
                      <div className="w-7 h-7 rounded-full bg-[#222] border border-border shrink-0 overflow-hidden">
                        <Image
                          src={`https://i.pravatar.cc/150?u=${ticket.assigned}`}
                          alt={ticket.assigned}
                          width={28}
                          height={28}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 text-sm text-text-secondary">No tickets found</div>
              )}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
