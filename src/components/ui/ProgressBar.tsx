"use client";
import { motion } from "framer-motion";

export default function ProgressBar({ value, color = "from-pink-500 to-purple-600" }: { value: number; color?: string }) {
  return (
    <div className="h-2.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(100, value)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
      />
    </div>
  );
}
