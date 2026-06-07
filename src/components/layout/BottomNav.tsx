"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Film, Image, Compass, Heart } from "lucide-react";

const items = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/algorithms/reels", label: "الريلز", icon: Film },
  { href: "/algorithms/explore", label: "استكشاف", icon: Compass },
  { href: "/favorites", label: "المفضلة", icon: Heart },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 glass-strong border-t border-black/5 dark:border-white/5 no-print">
      <div className="grid grid-cols-4">
        {items.map((it) => {
          const active = pathname === it.href || (it.href !== "/" && pathname?.startsWith(it.href));
          const Icon = it.icon;
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold ${
                active ? "text-brand-500" : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : ""}`} />
              <span>{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
