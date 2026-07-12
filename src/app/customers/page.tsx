"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { motion } from "framer-motion";
import { Search, MoreVertical, Shield, Star, MonitorSmartphone } from "lucide-react";
import { cn } from "@/utils/cn";
import Image from "next/image";

const customers = [
  { id: "C-1029", name: "Alex Johnson", email: "alex.j@example.com", status: "VIP", joined: "Jan 2024", devices: 3, spent: "$1,240" },
  { id: "C-1030", name: "Sarah Connor", email: "s.connor@example.com", status: "Regular", joined: "Mar 2024", devices: 1, spent: "$350" },
  { id: "C-1031", name: "John Doe", email: "john.doe@test.com", status: "New", joined: "Today", devices: 1, spent: "$0" },
  { id: "C-1032", name: "Alice Smith", email: "alice.s@example.com", status: "Regular", joined: "Dec 2023", devices: 2, spent: "$890" },
  { id: "C-1033", name: "Bob Wilson", email: "b.wilson@domain.com", status: "VIP", joined: "Nov 2023", devices: 4, spent: "$2,100" },
  { id: "C-1034", name: "Emma Watson", email: "emma.w@example.com", status: "Regular", joined: "Feb 2024", devices: 1, spent: "$150" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

export default function CustomersPage() {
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
                <h1 className="text-2xl font-bold text-white tracking-tight">Customers</h1>
                <p className="text-sm text-text-secondary mt-1">Manage your repair shop clients and their devices.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    className="w-64 bg-black/50 border border-border rounded-lg py-2 pl-10 pr-4 text-[13px] text-white placeholder-text-secondary focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
                <button className="bg-white text-black text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-white/90 transition-colors">
                  Add Customer
                </button>
              </div>
            </div>

            {/* Customers Table */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px] whitespace-nowrap">
                  <thead className="bg-[#111] text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Customer</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                      <th className="px-6 py-3 font-semibold">Joined</th>
                      <th className="px-6 py-3 font-semibold text-center">Devices</th>
                      <th className="px-6 py-3 font-semibold text-right">Total Spent</th>
                      <th className="px-6 py-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {customers.length > 0 ? (
                      customers.map((customer) => (
                        <motion.tr 
                          key={customer.id} 
                          variants={itemVariants}
                          className="hover:bg-white/5 transition-colors group cursor-pointer border-b border-border/50 last:border-0"
                        >
                          <td className="px-6 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#111] border border-border shrink-0 overflow-hidden">
                                <Image
                                  src={`https://i.pravatar.cc/150?u=${customer.name}`}
                                  alt={customer.name}
                                  width={32}
                                  height={32}
                                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                                />
                              </div>
                              <div>
                                <div className="font-medium text-white">{customer.name}</div>
                                <div className="text-[11px] text-text-secondary">{customer.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-3">
                            <span className={cn(
                              "inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[11px] font-medium",
                              customer.status === "VIP" && "border-warning/30 text-warning",
                              customer.status === "Regular" && "border-border text-text-secondary",
                              customer.status === "New" && "border-white/20 text-white"
                            )}>
                              {customer.status === "VIP" && <Star className="w-3 h-3" />}
                              {customer.status === "Regular" && <Shield className="w-3 h-3" />}
                              {customer.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-text-secondary">
                            {customer.joined}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-1.5 text-white">
                              <MonitorSmartphone className="w-4 h-4 text-text-secondary" />
                              <span className="font-medium">{customer.devices}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right font-medium text-white">
                            {customer.spent}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="p-2 text-text-secondary hover:text-white transition-colors rounded-lg hover:bg-white/10 opacity-0 group-hover:opacity-100" aria-label="Customer Actions">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-sm text-text-secondary">
                          No data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
