"use client";
import { motion } from "framer-motion";

export default function SectionTitle({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8 max-w-3xl"
    >
      {eyebrow && <div className="text-xs font-black tracking-widest text-brand-500 mb-2">{eyebrow}</div>}
      <h2 className="text-2xl md:text-3xl font-black mb-2 leading-tight">{title}</h2>
      {description && <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>}
    </motion.div>
  );
}
