import { algorithms, tips } from "./algorithms";

export interface SearchResult {
  id: string;
  title: string;
  text: string;
  type: "algorithm" | "tip" | "page";
  href: string;
  category?: string;
}

export function searchAll(query: string): SearchResult[] {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  algorithms.forEach((algo) => {
    const text = `${algo.title} ${algo.short} ${algo.description} ${algo.sections.map(s=>s.title+" "+s.description).join(" ")}`.toLowerCase();
    if (text.includes(q)) {
      results.push({
        id: algo.id,
        title: algo.title,
        text: algo.short,
        type: "algorithm",
        href: `/algorithms/${algo.slug}`,
        category: "خوارزمية",
      });
    }
    algo.tips.forEach((tip) => {
      if ((tip.title + tip.text).toLowerCase().includes(q)) {
        results.push({
          id: algo.id + "-" + tip.id,
          title: tip.title,
          text: tip.text,
          type: "tip",
          href: `/algorithms/${algo.slug}`,
          category: algo.title,
        });
      }
    });
  });

  tips.forEach((tip) => {
    if ((tip.title + tip.text + tip.category).toLowerCase().includes(q)) {
      results.push({
        id: "tip-" + tip.id,
        title: tip.title,
        text: tip.text,
        type: "tip",
        href: `/tips`,
        category: tip.category,
      });
    }
  });

  // Static pages
  const pages = [
    { id: "home", title: "الصفحة الرئيسية", text: "البداية والتعريف بمركز الخوارزميات", href: "/" },
    { id: "algos", title: "مركز الخوارزميات", text: "كل خوارزميات إنستغرام في مكان واحد", href: "/algorithms" },
    { id: "tips-page", title: "مركز النصائح", text: "نصائح متقدمة للنمو على إنستغرام", href: "/tips" },
    { id: "fav", title: "المفضلة", text: "الخوارزميات والنصائح المفضلة لديك", href: "/favorites" },
    { id: "dashboard", title: "لوحة التحكم", text: "إحصائيات وأداء", href: "/dashboard" },
    { id: "settings", title: "الإعدادات", text: "تخصيص التطبيق", href: "/settings" },
    { id: "about", title: "من نحن", text: "عن مركز الخوارزميات", href: "/about" },
    { id: "contact", title: "تواصل معنا", text: "تواصل مع فريق العمل", href: "/contact" },
  ];
  pages.forEach((p) => {
    if ((p.title + p.text).toLowerCase().includes(q)) {
      results.push({ id: p.id, title: p.title, text: p.text, type: "page", href: p.href, category: "صفحة" });
    }
  });

  return results;
}
