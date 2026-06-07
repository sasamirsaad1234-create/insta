"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-[#0a0a0f] dark:to-[#10081a]"
        >
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-gradient-brand animate-ping opacity-30" />
              <div className="absolute inset-2 rounded-full bg-gradient-brand" />
              <div className="absolute inset-0 flex items-center justify-center text-white font-black text-2xl">IG</div>
            </div>
            <div className="text-lg font-bold gradient-text">مركز الخوارزميات</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">جاري التحميل...</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
