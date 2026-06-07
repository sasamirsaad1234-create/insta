"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, Home } from "lucide-react";

const labels: Record<string, string> = {
  "": "الرئيسية",
  algorithms: "مركز الخوارزميات",
  reels: "خوارزمية الريلز",
  posts: "خوارزمية المنشورات",
  stories: "خوارزمية الستوري",
  explore: "خوارزمية الاستكشاف",
  hashtags: "خوارزمية الهاشتاقات",
  tips: "مركز النصائح",
  search: "البحث",
  favorites: "المفضلة",
  dashboard: "لوحة التحكم",
  settings: "الإعدادات",
  about: "من نحن",
  contact: "تواصل معنا",
  privacy: "سياسة الخصوصية",
};

export default function Breadcrumbs() {
  const pathname = usePathname() || "/";
  const parts = pathname.split("/").filter(Boolean);
  if (pathname === "/") return null;

  return (
    <div className="border-b border-black/5 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 overflow-x-auto whitespace-nowrap">
        <Link href="/" className="flex items-center gap-1 hover:text-brand-500">
          <Home className="w-3.5 h-3.5" />
          <span>الرئيسية</span>
        </Link>
        {parts.map((p, i) => {
          const href = "/" + parts.slice(0, i + 1).join("/");
          const isLast = i === parts.length - 1;
          return (
            <span key={href} className="flex items-center gap-1.5">
              <ChevronLeft className="w-3.5 h-3.5 opacity-50" />
              {isLast ? (
                <span className="font-bold text-gray-900 dark:text-white">{labels[p] || p}</span>
              ) : (
                <Link href={href} className="hover:text-brand-500">
                  {labels[p] || p}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
