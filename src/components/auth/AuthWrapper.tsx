"use client";

import { useChatStore } from "@/store/chatStore";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useChatStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthenticated && pathname !== "/login") {
      router.push("/login");
    }
  }, [isAuthenticated, pathname, router]);

  if (!isAuthenticated && pathname !== "/login") {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}
