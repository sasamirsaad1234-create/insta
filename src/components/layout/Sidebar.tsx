"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Film, Image, Hash, Home, Lightbulb, BarChart3, Mail, Info, Lock, Heart, Settings } from "lucide-react";

const sections = [
  { href: "/", label: "الرئيسية", icon: Home, group: "عام" },
  { href: "/algorithms", label: "مركز الخوارزميات", icon: Compass, group: "الخوارزميات" },
  { href: "/algorithms/reels", label: "خوارزمية الريلز", icon: Film, group: "الخوارزميات" },
  { href: "/algorithms/posts", label: "خوارزمية المنشورات", icon: Image, group: "الخوارزميات" },
  { href: "/algorithms/stories", label: "خوارزمية الستوري", icon: BookOpen, group: "الخوارزميات" },
  { href: "/algorithms/explore", label: "خوارزمية الاستكشاف", icon: Compass, group: "الخوارزميات" },
  { href: "/algorithms/hashtags", label: "خوارزمية الهاشتاقات", icon: Hash, group: "الخوارزميات" },
  { href: "/tips", label: "مركز النصائح", icon: Lightbulb, group: "أدوات" },
  { href: "/favorites", label: "المفضلة", icon: Heart, group: "أدوات" },
  { href: "/dashboard", label: "لوحة التحكم", icon: BarChart3, group: "أدوات" },
  { href: "/settings", label: "الإعدادات", icon: Settings, group: "عام" },
  { href: "/about", label: "من نحن", icon: Info, group: "معلومات" },
  { href: "/contact", label: "تواصل معنا", icon: Mail, group: "معلومات" },
  { href: "/privacy", label: "سياسة الخصوصية", icon: Lock, group: "معلومات" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const groups = Array.from(new Set(sections.map((s) => s.group)));

  return (
    <aside className="hidden md:block w-64 shrink-0 sticky top-16 self-start h-[calc(100vh-4rem)] overflow-y-auto border-l border-black/5 dark:border-white/5 p-4 no-print">
      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g}>
            <div className="text-[10px] uppercase tracking-widest font-black text-gray-400 dark:text-gray-500 mb-2 px-2">
              {g}
            </div>
            <div className="space-y-1">
              {sections
                .filter((s) => s.group === g)
                .map((s) => {
                  const active = pathname === s.href || (s.href !== "/" && pathname?.startsWith(s.href));
                  const Icon = s.icon;
                  return (
                    <Link
                      key={s.href}
                      href={s.href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                        active
                          ? "bg-gradient-brand text-white shadow-glow"
                          : "text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{s.label}</span>
                    </Link>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
