import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Files, Clock } from "lucide-react";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "File Explorer",
  description: "A modern file explorer built with Next.js",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex h-screen bg-gray-50 font-sans antialiased">
        <aside className="w-16 md:w-48 lg:w-56 bg-white border-r border-gray-200 p-2 md:p-4 flex flex-col gap-2">
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-700 transition-all hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <Files className="h-4 w-4" />
              <span className="hidden md:inline">My Files</span>
            </Link>
            <Link
              href="/recent"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-700 transition-all hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <Clock className="h-4 w-4" />
              <span className="hidden md:inline">Recent</span>
            </Link>
          </nav>
        </aside>
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
