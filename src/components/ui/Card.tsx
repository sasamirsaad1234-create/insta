"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";

interface CardProps {
  href?: string;
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ href, children, className = "", hover = true }: CardProps) {
  const cls = `glass rounded-2xl p-6 ${hover ? "hover:shadow-glow hover:-translate-y-1 transition-all duration-300" : ""} ${className}`;
  if (href) {
    return (
      <Link href={href} className="block">
        <motion.div whileHover={{ y: -4 }} className={cls}>
          {children}
        </motion.div>
      </Link>
    );
  }
  return <div className={cls}>{children}</div>;
}

export function CardHeader({ icon, title, subtitle }: { icon?: ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex items-start gap-3 mb-3">
      {icon && <div className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shrink-0">{icon}</div>}
      <div className="min-w-0 flex-1">
        <h3 className="font-black text-lg leading-tight">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

export function CardLink({ href, label = "اقرأ المزيد" }: { href: string; label?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-bold text-brand-500 hover:text-brand-600 mt-3">
      {label}
      <ChevronLeft className="w-4 h-4" />
    </Link>
  );
}
