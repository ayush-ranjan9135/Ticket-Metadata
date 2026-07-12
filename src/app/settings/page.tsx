"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { motion } from "framer-motion";
import { User, Shield, Bell, HardDrive, Save, Loader2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/utils/cn";

const tabs = [
  { id: "profile", label: "Profile Settings", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "system", label: "System Preferences", icon: HardDrive },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 800);
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="max-w-5xl mx-auto space-y-6">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Account Settings</h1>
                <p className="text-sm text-text-secondary mt-1">Manage your profile, preferences, and security.</p>
              </div>
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="bg-white text-black text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2 disabled:opacity-70"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
              {/* Settings Sidebar */}
              <div className="w-full md:w-64 shrink-0 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[13px] font-medium transition-all text-left",
                      activeTab === tab.id 
                        ? "bg-[#111] text-white border border-border shadow-sm" 
                        : "text-text-secondary hover:text-white hover:bg-white/5 border border-transparent"
                    )}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Settings Content */}
              <div className="flex-1">
                {activeTab === "profile" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border p-6 rounded-xl space-y-8"
                  >
                    <div>
                      <h3 className="text-[15px] font-semibold text-white">Profile Information</h3>
                      <p className="text-[13px] text-text-secondary mt-1">Update your personal details and public profile.</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-[#111] border border-border shrink-0 flex items-center justify-center overflow-hidden">
                        <Image
                          src={`https://i.pravatar.cc/150?u=Sarah`}
                          alt="Profile"
                          width={80}
                          height={80}
                          className="w-full h-full object-cover grayscale"
                        />
                      </div>
                      <button className="px-4 py-2 text-[13px] font-medium text-white bg-[#111] border border-border rounded-lg hover:bg-[#222] transition-colors">
                        Change Avatar
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-text-secondary">Full Name</label>
                        <input 
                          type="text"
                          defaultValue="Sarah Connor"
                          className="w-full bg-[#111] border border-border rounded-lg px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-text-secondary">Role</label>
                        <input 
                          type="text"
                          defaultValue="Support Lead"
                          disabled
                          className="w-full bg-[#111] border border-border rounded-lg px-4 py-2.5 text-[13px] text-text-secondary opacity-70 cursor-not-allowed"
                        />
                      </div>
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-[13px] font-medium text-text-secondary">Email Address</label>
                        <input 
                          type="email"
                          defaultValue="sarah@electrofix.com"
                          className="w-full bg-[#111] border border-border rounded-lg px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "security" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border p-6 rounded-xl space-y-8"
                  >
                    <div>
                      <h3 className="text-[15px] font-semibold text-white">Security Settings</h3>
                      <p className="text-[13px] text-text-secondary mt-1">Manage your password and secure your account.</p>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-4 pb-6 border-b border-border/50">
                        <h4 className="text-[13px] font-medium text-white">Change Password</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="password" placeholder="Current Password" className="w-full bg-[#111] border border-border rounded-lg px-4 py-2 text-[13px] text-white focus:border-white/30 transition-all outline-none" />
                          <input type="password" placeholder="New Password" className="w-full bg-[#111] border border-border rounded-lg px-4 py-2 text-[13px] text-white focus:border-white/30 transition-all outline-none" />
                        </div>
                        <button className="bg-white text-black text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-white/90 transition-colors">Update Password</button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-[13px] font-medium text-white">Two-Factor Authentication</h4>
                          <p className="text-[11px] text-text-secondary mt-0.5">Add an extra layer of security to your account.</p>
                        </div>
                        <button className="bg-[#111] border border-border text-white text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-[#222] transition-colors">Enable 2FA</button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "notifications" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border p-6 rounded-xl space-y-8"
                  >
                    <div>
                      <h3 className="text-[15px] font-semibold text-white">Notification Preferences</h3>
                      <p className="text-[13px] text-text-secondary mt-1">Choose what you want to be notified about.</p>
                    </div>
                    <div className="space-y-4">
                      {[
                        { title: "New Chat Messages", desc: "Get notified when a customer sends a new message" },
                        { title: "Ticket Updates", desc: "Get notified when a ticket status changes" },
                        { title: "System Alerts", desc: "Receive alerts about platform maintenance and updates" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start justify-between p-4 rounded-lg border border-border bg-[#111]">
                          <div>
                            <h4 className="text-[13px] font-medium text-white">{item.title}</h4>
                            <p className="text-[11px] text-text-secondary mt-0.5">{item.desc}</p>
                          </div>
                          <div className="w-9 h-5 bg-success rounded-full relative cursor-pointer opacity-90 hover:opacity-100 transition-opacity">
                            <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "system" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border p-6 rounded-xl space-y-8"
                  >
                    <div>
                      <h3 className="text-[15px] font-semibold text-white">System Preferences</h3>
                      <p className="text-[13px] text-text-secondary mt-1">Customize your workspace and local settings.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-text-secondary">Language</label>
                        <select className="w-full bg-[#111] border border-border rounded-lg px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-white/30 transition-all appearance-none">
                          <option>English (US)</option>
                          <option>Spanish</option>
                          <option>French</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-medium text-text-secondary">Timezone</label>
                        <select className="w-full bg-[#111] border border-border rounded-lg px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-white/30 transition-all appearance-none">
                          <option>Eastern Time (EST)</option>
                          <option>Pacific Time (PST)</option>
                          <option>Central Time (CST)</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
