"use client";

import { useChatStore } from "@/store/chatStore";
import { Search, Bell, Wifi, ChevronDown, Clock, MinusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const { userStatus, setUserStatus, logout } = useChatStore();
  const [time, setTime] = useState("");
  const router = useRouter();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };
  
  return (
    <header className="bg-card h-16 w-full flex items-center justify-between px-6 sticky top-0 z-30 border-b border-border">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search customers, tickets, or messages..."
            className="w-full bg-white/5 border border-border rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 relative">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          {userStatus === 'online' ? (
            <>
              <div className="relative flex items-center justify-center">
                <Wifi className="w-4 h-4 text-success" />
                <div className="absolute inset-0 bg-success/20 blur-sm rounded-full" />
              </div>
              <span className="text-xs font-medium text-success">Connected</span>
            </>
          ) : userStatus === 'away' ? (
            <>
              <div className="relative flex items-center justify-center">
                <Clock className="w-4 h-4 text-warning" />
                <div className="absolute inset-0 bg-warning/20 blur-sm rounded-full" />
              </div>
              <span className="text-xs font-medium text-warning">Away</span>
            </>
          ) : (
            <>
              <div className="relative flex items-center justify-center">
                <MinusCircle className="w-4 h-4 text-error" />
                <div className="absolute inset-0 bg-error/20 blur-sm rounded-full" />
              </div>
              <span className="text-xs font-medium text-error">Do Not Disturb</span>
            </>
          )}
        </div>

        <div className="text-sm font-medium text-text-secondary">{time}</div>

        <div className="relative">
          <button 
            aria-label="Notifications"
            className="relative p-2 rounded-full hover:bg-white/5 transition-colors"
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsProfileOpen(false);
            }}
          >
            <Bell className="w-5 h-5 text-text-secondary" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full shadow-[0_0_8px_var(--color-error)]" />
          </button>
          
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-card border border-white/10 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 z-50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white">Notifications</h3>
                <span className="text-xs text-primary cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="space-y-3">
                <div className="flex gap-3 items-start p-2 hover:bg-white/5 rounded-xl cursor-pointer transition-colors">
                  <div className="w-2 h-2 rounded-full bg-error mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm text-white font-medium">New Ticket Assigned</p>
                    <p className="text-xs text-text-secondary line-clamp-1">Ticket T-1045 needs your attention immediately.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start p-2 hover:bg-white/5 rounded-xl cursor-pointer transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm text-white font-medium">Message from Alice</p>
                    <p className="text-xs text-text-secondary line-clamp-1">Has my iPad been repaired yet?</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsNotificationsOpen(false);
                  router.push("/notifications");
                }}
                className="w-full text-center text-xs font-medium text-text-secondary mt-3 pt-3 border-t border-white/5 hover:text-white transition-colors"
              >
                View All Notifications
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotificationsOpen(false);
              setIsStatusMenuOpen(false);
            }}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary p-[2px]">
              <Image
                src="https://i.pravatar.cc/150?u=Staff"
                alt="Profile"
                width={36}
                height={36}
                className="w-full h-full rounded-full bg-card object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white group-hover:text-primary transition-colors">Sarah Connor</span>
              <span className="text-xs text-text-secondary">Support Lead</span>
            </div>
            <ChevronDown className="w-4 h-4 text-text-secondary group-hover:text-white transition-colors" />
          </div>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-card border border-white/10 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 z-50">
              <div className="px-3 py-2 border-b border-white/5 mb-2">
                <p className="text-sm font-medium text-white">Sarah Connor</p>
                <p className="text-xs text-text-secondary">sarah@fixify.com</p>
              </div>
              <Link href="/settings" className="block px-3 py-2 text-sm text-text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                Account Settings
              </Link>
              
              <div className="relative">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsStatusMenuOpen(!isStatusMenuOpen);
                  }}
                  className="w-full text-left flex items-center justify-between px-3 py-2 text-sm text-text-secondary hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                >
                  Set Status
                  <ChevronDown className={`w-3 h-3 transition-transform ${isStatusMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isStatusMenuOpen && (
                  <div className="px-2 pb-2 space-y-1 mt-1 animate-in slide-in-from-top-1">
                    <button onClick={() => setUserStatus('online')} className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <div className="w-2 h-2 rounded-full bg-success"></div> Online
                    </button>
                    <button onClick={() => setUserStatus('away')} className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <div className="w-2 h-2 rounded-full bg-warning"></div> Away
                    </button>
                    <button onClick={() => setUserStatus('dnd')} className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <div className="w-2 h-2 rounded-full bg-error"></div> Do Not Disturb
                    </button>
                  </div>
                )}
              </div>

              <div className="h-px bg-white/5 my-1" />
              <button 
                onClick={handleLogout}
                className="w-full text-left block px-3 py-2 text-sm text-error hover:bg-error/10 rounded-xl transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
