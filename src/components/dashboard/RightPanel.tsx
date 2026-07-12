"use client";

import { useChatStore } from "@/store/chatStore";
import { motion } from "framer-motion";
import { Clock, Shield, CreditCard, Laptop, AlertCircle, FileText, ChevronRight } from "lucide-react";
import Image from "next/image";

export function RightPanel() {
  const { currentCustomer } = useChatStore();

  if (!currentCustomer) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-80 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2 pb-6 shrink-0"
    >
      {/* Customer Details */}
      <div className="glass-card p-5">
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Customer Info</h3>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-secondary to-primary p-[2px]">
            <Image
              src={`https://i.pravatar.cc/150?u=${currentCustomer.name}`}
              alt={currentCustomer.name}
              width={48}
              height={48}
              className="w-full h-full rounded-full bg-card"
            />
          </div>
          <div>
            <h4 className="font-semibold text-white">{currentCustomer.name}</h4>
            <span className="text-xs text-text-secondary">Premium Member</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary flex items-center gap-2"><Clock className="w-4 h-4" /> Local Time</span>
            <span className="text-white">10:42 AM</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary flex items-center gap-2"><CreditCard className="w-4 h-4" /> Payment</span>
            <span className="text-success flex items-center gap-1">Verified <Shield className="w-3 h-3" /></span>
          </div>
        </div>
      </div>

      {/* Repair Ticket */}
      <div className="glass-card p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-warning/10 blur-[30px] rounded-full pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider">Active Ticket</h3>
          <span className="bg-warning/10 text-warning text-[10px] font-bold px-2 py-1 rounded-full uppercase">High Priority</span>
        </div>

        <div className="space-y-4">
          <div>
            <span className="text-xs text-text-secondary mb-1 block">Device</span>
            <div className="flex items-center gap-2 text-sm text-white font-medium">
              <Laptop className="w-4 h-4 text-primary" />
              {currentCustomer.device}
            </div>
          </div>
          
          <div>
            <span className="text-xs text-text-secondary mb-1 block">Reported Issue</span>
            <div className="flex items-start gap-2 text-sm text-white">
              <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
              <span className="leading-snug">{currentCustomer.issue}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <span className="text-xs text-text-secondary mb-2 block">Assigned To</span>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">SC</div>
                <span className="text-sm text-white">Sarah Connor</span>
              </div>
              <span className="text-xs text-warning font-medium">In Progress</span>
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="glass-card p-5">
        <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Recent History</h3>
        
        <div className="space-y-3">
          {[
            { id: 'T-1029', desc: 'Battery Replacement', status: 'Completed', date: 'Oct 12' },
            { id: 'T-0842', desc: 'Screen Repair (iPhone)', status: 'Completed', date: 'Jul 04' },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <FileText className="w-4 h-4 text-text-secondary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-sm text-white font-medium">{item.id}</div>
                  <div className="text-xs text-text-secondary">{item.desc}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-text-secondary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
