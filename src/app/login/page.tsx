"use client";

import { useChatStore } from "@/store/chatStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Cpu, ArrowRight, Loader2, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { trackAction } from "@/utils/telemetry";
import { cn } from "@/utils/cn";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useChatStore();
  const router = useRouter();

  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    
    if (!email || !password) return;

    setIsLoading(true);
    trackAction("User Logged In");
    
    setTimeout(() => {
      login();
      router.push("/dashboard");
    }, 1200);
  };

  const features = [
    "Manage repairs & track device statuses instantly.",
    "Engage with customers via real-time live chat.",
    "Streamline internal notifications & team presence."
  ];

  return (
    <div className="h-screen w-full bg-[#030303] flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Left Side - Visual & Information */}
      <div className="hidden md:flex md:w-1/2 lg:w-[55%] relative flex-col justify-between p-8 lg:p-12 overflow-hidden">
        {/* Stunning Ambient Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black via-transparent to-black pointer-events-none z-0" />
        
        {/* Glowing Orbs */}
        <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-white/10 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen" />
        
        {/* Floating Decorative Elements */}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-12 w-48 h-48 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-2xl backdrop-blur-2xl -rotate-12 z-0 hidden lg:block shadow-2xl"
        />
        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 left-1/2 w-64 h-32 bg-gradient-to-br from-white/5 to-transparent border border-white/5 rounded-2xl backdrop-blur-3xl rotate-6 z-0 hidden lg:block shadow-2xl"
        />

        {/* Content */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl shrink-0 bg-gradient-to-b from-[#333] to-[#111] border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <span className="font-extrabold text-2xl tracking-tighter text-white">
            ElectroFix
          </span>
        </div>

        <div className="relative z-10 max-w-lg mt-8 lg:mt-12 mb-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 tracking-tight leading-[1.05]">
              Streamline your support workflow.
            </h1>
            <p className="text-base lg:text-lg text-text-secondary/80 mt-4 leading-relaxed font-medium">
              The all-in-one command center for repair shops and IT teams. Unify your customer communications, ticket tracking, and analytics in one blazing fast dashboard.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 space-y-4"
          >
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-white/70" />
                </div>
                <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors">{feature}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-text-secondary/50 font-medium">
          <span>© {new Date().getFullYear()} ElectroFix System.</span>
          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Secure Login</span>
          <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> System Operational</span>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 lg:w-[45%] flex items-center justify-center p-6 lg:p-12 relative bg-[#0a0a0a] border-l border-white/5">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none z-0" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[420px] relative z-10"
        >
          <div className="bg-[#111]/80 backdrop-blur-2xl border border-white/10 p-10 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col mb-10">
              <h2 className="text-3xl font-bold text-white tracking-tight">Welcome back</h2>
              <p className="text-sm text-text-secondary mt-2">Sign in to your staff dashboard to continue.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider ml-1">Email address</label>
                <div className="relative">
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@electrofix.com"
                    className={cn(
                      "w-full bg-black/50 border rounded-xl px-4 py-3.5 text-white placeholder-text-secondary/40 focus:outline-none focus:ring-2 transition-all text-sm shadow-inner",
                      hasSubmitted && !email ? "border-error focus:ring-error/20 focus:border-error/30" : "border-white/10 focus:ring-white/20 focus:border-white/30"
                    )}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Password</label>
                  <a href="#" className="text-xs font-medium text-white/50 hover:text-white transition-colors">Forgot password?</a>
                </div>
                <div className="relative">
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={cn(
                      "w-full bg-black/50 border rounded-xl px-4 py-3.5 text-white placeholder-text-secondary/40 focus:outline-none focus:ring-2 transition-all text-sm shadow-inner",
                      hasSubmitted && !password ? "border-error focus:ring-error/20 focus:border-error/30" : "border-white/10 focus:ring-white/20 focus:border-white/30"
                    )}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full mt-8 bg-white text-black font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed text-sm shadow-[0_0_30px_rgba(255,255,255,0.15)] group"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Sign In to Dashboard
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
