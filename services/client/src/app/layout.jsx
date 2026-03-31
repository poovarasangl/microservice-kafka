"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Bell, House, Moon, ShoppingCart, Sun } from "lucide-react";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({ children }) {
  const queryClient = new QueryClient();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
      return;
    }

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = prefersDark ? "dark" : "light";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <html lang="en">
      <QueryClientProvider client={queryClient}>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
            <nav className="border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur">
              <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                <div className="flex items-center gap-3">
                  <Image src="/logo.png" alt="logo" width={44} height={44} />
                  <Link href="/" className="text-xl font-semibold tracking-tight text-[var(--text)]">
                    Lama Shop
                  </Link>
                </div>
                <div className="flex items-center gap-5 text-[var(--text-muted)]">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle dark mode"
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-2 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </button>
                  <House className="h-5 w-5 cursor-pointer transition hover:text-[var(--text)]" />
                  <Bell className="h-5 w-5 cursor-pointer transition hover:text-[var(--text)]" />
                  <ShoppingCart className="h-5 w-5 cursor-pointer transition hover:text-[var(--text)]" />
                  <Image
                    src="/avatar.png"
                    alt="avatar"
                    width={34}
                    height={34}
                    className="rounded-full border border-[var(--border)]"
                  />
                </div>
              </div>
            </nav>
            <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-8">{children}</main>
          </div>
        </body>
      </QueryClientProvider>
    </html>
  );
}
