"use client";
import Link from "next/link";
import { Home, Search, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-[140px] md:text-[180px] font-black gradient-text leading-none mb-2"
        >
          404
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-2xl md:text-3xl font-black mb-3">
          الصفحة غير موجودة
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-8">
          يبدو أن الصفحة التي تبحث عنها قد تكون قد نُقلت أو حُذفت. لا تقلق، يمكنك العودة بسهولة.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="inline-flex items-center gap-2 bg-gradient-brand text-white px-5 py-2.5 rounded-xl font-bold shadow-glow hover:scale-105 transition">
            <Home className="w-4 h-4" /> الرئيسية
          </Link>
          <Link href="/algorithms" className="inline-flex items-center gap-2 glass px-5 py-2.5 rounded-xl font-bold hover:scale-105 transition">
            الخوارزميات
          </Link>
          <Link href="/search" className="inline-flex items-center gap-2 glass px-5 py-2.5 rounded-xl font-bold hover:scale-105 transition">
            <Search className="w-4 h-4" /> بحث
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
