"use client";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function Page() {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="glass-panel p-10 flex flex-col items-center">
            <h1 className="text-2xl font-bold text-white mb-2 capitalize">logout module</h1>
            <p className="text-text-secondary">This section is currently under construction.</p>
          </div>
        </main>
      </div>
    </div>
  );
}
