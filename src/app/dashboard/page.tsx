"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { motion } from "framer-motion";
import { MessageSquare, Wrench, Clock, Star, ArrowUpRight, ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const data = [
  { name: "Mon", chats: 45, repairs: 24 },
  { name: "Tue", chats: 52, repairs: 30 },
  { name: "Wed", chats: 38, repairs: 20 },
  { name: "Thu", chats: 65, repairs: 42 },
  { name: "Fri", chats: 48, repairs: 28 },
  { name: "Sat", chats: 80, repairs: 55 },
  { name: "Sun", chats: 60, repairs: 38 },
];

const kpis = [
  { title: "Active Chats", value: "24", change: "+12%", trend: "up", icon: MessageSquare },
  { title: "Total Repairs", value: "148", change: "+5%", trend: "up", icon: Wrench },
  { title: "Avg Response", value: "1.2m", change: "-15%", trend: "down", icon: Clock },
  { title: "Satisfaction", value: "4.9", change: "+2%", trend: "up", icon: Star },
];

const recentActivity = [
  { id: 1, action: "Ticket Resolved", customer: "Sarah Connor", device: "MacBook Pro 16\"", time: "2 mins ago" },
  { id: 2, action: "New Chat", customer: "John Doe", device: "iPhone 13 Pro", time: "5 mins ago" },
  { id: 3, action: "Payment Received", customer: "Alice Smith", device: "iPad Air", time: "15 mins ago" },
  { id: 4, action: "Ticket Assigned", customer: "Bob Wilson", device: "Samsung S22", time: "1 hour ago" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function DashboardPage() {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto space-y-6"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Overview</h1>
                <p className="text-sm text-text-secondary mt-1">Here&apos;s what&apos;s happening at the repair shop today.</p>
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kpis.map((kpi) => (
                <motion.div key={kpi.title} variants={itemVariants}>
                  <Card className="p-5 h-full transition-colors hover:border-[#333]">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 rounded-lg bg-[#111] border border-border">
                        <kpi.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className={`flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md border ${kpi.trend === 'up' ? 'text-success border-success/20 bg-success/10' : 'text-error border-error/20 bg-error/10'}`}>
                        {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {kpi.change}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white tracking-tight">{kpi.value}</h3>
                      <p className="text-[13px] text-text-secondary mt-0.5 font-medium">{kpi.title}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Chart */}
              <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col h-full">
                <Card className="p-6 flex-1 flex flex-col min-h-[400px]">
                  <h3 className="text-[15px] font-semibold text-white mb-6">Volume & Activity</h3>
                <div className="flex-1 w-full relative min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorChats" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EDEDED" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#EDEDED" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorRepairs" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#555555" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#555555" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                      <XAxis dataKey="name" stroke="#888" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#888" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0A0A0A', borderColor: '#222', borderRadius: '8px', fontSize: '12px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="chats" stroke="#EDEDED" strokeWidth={2} fillOpacity={1} fill="url(#colorChats)" />
                      <Area type="monotone" dataKey="repairs" stroke="#555555" strokeWidth={2} fillOpacity={1} fill="url(#colorRepairs)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div variants={itemVariants} className="flex flex-col h-full">
              <Card className="p-6 flex-1 flex flex-col">
                <h3 className="text-[15px] font-semibold text-white mb-6">Recent Activity</h3>
                <div className="flex-1 space-y-2">
                  {recentActivity.length > 0 ? (
                    recentActivity.map((activity) => (
                      <div key={activity.id} className="group flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full bg-[#111] border border-border shrink-0 flex items-center justify-center relative overflow-hidden">
                          <Image 
                            src={`https://i.pravatar.cc/150?u=${activity.customer}`} 
                            alt="Avatar" 
                            width={32}
                            height={32}
                            className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 transition-all"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-white truncate">{activity.action}</p>
                          <p className="text-[11px] text-text-secondary truncate">{activity.customer} • {activity.device}</p>
                        </div>
                        <span className="text-[10px] text-text-secondary whitespace-nowrap pt-1">
                          {activity.time}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-sm text-text-secondary text-center py-4">No data found</div>
                  )}
                </div>
                <Button variant="secondary" className="w-full mt-4">
                  View All Activity
                </Button>
              </Card>
            </motion.div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
