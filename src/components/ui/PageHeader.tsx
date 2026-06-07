"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  gradient?: string;
  children?: ReactNode;
  badge?: string;
}

export default function PageHeader({ title, description, gradient = "from-pink-500 to-purple-600", children, badge }: PageHeaderProps) {
  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${gradient}`}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5) 0, transparent 50%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.3) 0, transparent 50%)" }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-white">
        {badge && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur text-xs font-bold">
            {badge}
          </motion.div>
        )}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-3xl md:text-5xl font-black mb-4 leading-tight">
          {title}
        </motion.h1>
        {description && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-xl opacity-90 max-w-3xl">
            {description}
          </motion.p>
        )}
        {children && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-6">{children}</motion.div>}
      </div>
    </section>
  );
}
