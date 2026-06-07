"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Moon, Sun, Search, Menu, X, Sparkles } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/lib/nav";

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 glass-strong shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-black text-sm gradient-text">مركز الخوارزميات</div>
            <div className="text-[10px] text-gray-500 dark:text-gray-400">إنستغرام 2026</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 mx-auto">
          {navLinks.map((l) => {
            const active = pathname === l.href || (l.href !== "/" && pathname?.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  active
                    ? "text-white bg-gradient-brand shadow-glow"
                    : "text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 ms-auto">
          <form action="/search" className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              name="q"
              defaultValue={query}
              placeholder="ابحث..."
              className="w-44 lg:w-56 bg-black/5 dark:bg-white/5 border border-transparent focus:border-brand-400 focus:bg-white dark:focus:bg-white/10 rounded-xl pr-9 pl-3 py-2 text-sm outline-none transition"
            />
          </form>
          <button
            onClick={toggle}
            aria-label="تبديل الوضع"
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 flex items-center justify-center transition"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2 ms-auto">
          <Link href="/search" aria-label="بحث" className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center">
            <Search className="w-4 h-4" />
          </Link>
          <button
            onClick={toggle}
            aria-label="تبديل الوضع"
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="القائمة"
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-black/5 dark:border-white/5"
          >
            <nav className="flex flex-col p-3 gap-1">
              {navLinks.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold ${
                      active
                        ? "bg-gradient-brand text-white"
                        : "bg-black/5 dark:bg-white/5"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
