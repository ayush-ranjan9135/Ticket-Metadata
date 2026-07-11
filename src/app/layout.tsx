import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthWrapper } from "@/components/auth/AuthWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chat Support Dashboard | Repair Shop",
  description: "Real-Time Chat Support web application for Electronics Repair Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col overflow-hidden`}>
        <AuthWrapper>{children}</AuthWrapper>
      </body>
    </html>
  );
}
