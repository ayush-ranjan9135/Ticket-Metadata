"use client";

import { useChatStore } from "@/store/chatStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Zap, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useChatStore();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      login();
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-6 relative">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[400px]"
      >
        <div className="bg-card border border-border p-8 rounded-xl shadow-xl relative overflow-hidden">
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="w-14 h-14 rounded-xl overflow-hidden mb-5 border border-white/10">
              <img src="/logo.png" alt="ElectroFix Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-xl font-semibold text-white tracking-tight">Welcome to ElectroFix</h1>
            <p className="text-sm text-text-secondary mt-1.5">Sign in to the staff dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-text-secondary ml-1">Email</label>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sarah@electrofix.com"
                className="w-full bg-black/50 border border-border rounded-lg px-4 py-2.5 text-white placeholder-text-secondary/50 focus:outline-none focus:border-white/30 transition-all text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between ml-1">
                <label className="text-sm font-medium text-text-secondary">Password</label>
                <a href="#" className="text-xs text-text-secondary hover:text-white transition-colors">Forgot?</a>
              </div>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/50 border border-border rounded-lg px-4 py-2.5 text-white placeholder-text-secondary/50 focus:outline-none focus:border-white/30 transition-all text-sm"
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full mt-6 bg-white text-black font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-white/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-sm"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
