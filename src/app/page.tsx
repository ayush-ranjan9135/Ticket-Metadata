"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { ChatArea } from "@/components/chat/ChatArea";
import { RightPanel } from "@/components/dashboard/RightPanel";
import { useSocket } from "@/hooks/useSocket";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Dashboard() {
  // Initialize simulated socket connection
  useSocket();
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (blob1Ref.current && blob2Ref.current) {
      gsap.to(blob1Ref.current, {
        x: "20vw",
        y: "10vh",
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(blob2Ref.current, {
        x: "-20vw",
        y: "-15vh",
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  }, []);

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      {/* Background glow effects with GSAP */}
      <div 
        ref={blob1Ref}
        className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" 
      />
      <div 
        ref={blob2Ref}
        className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" 
      />

      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        
        <main className="flex-1 flex overflow-hidden relative z-10 p-6 gap-6">
          <ChatArea />
          <RightPanel />
        </main>
      </div>
    </div>
  );
}
