"use client";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import { Heart, Trash2, Sparkles, Lightbulb } from "lucide-react";
import Link from "next/link";
import { algorithms, tips } from "@/lib/algorithms";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function FavoritesPage() {
  const { favorites, count, clear } = useFavorites();

  const algoFavs = favorites.filter((f) => ["reels", "posts", "stories", "explore", "hashtags"].includes(f));
  const tipFavs = favorites.filter((f) => f.startsWith("tip-") || f.includes("-t") || f.includes("rt") || f.includes("pt") || f.includes("st") || f.includes("et") || f.includes("ht"));

  // Resolve tip favorites
  const allTipIds = new Set<string>();
  algorithms.forEach((a) => a.tips.forEach((t) => allTipIds.add(a.id + "-" + t.id)));
  tips.forEach((t) => allTipIds.add("tip-" + t.id));

  const resolvedTips = tipFavs
    .map((id) => {
      if (id.startsWith("tip-")) {
        const tip = tips.find((t) => "tip-" + t.id === id);
        if (tip) return { id, title: tip.title, text: tip.text, href: "/tips" };
      } else {
        for (const algo of algorithms) {
          const tip = algo.tips.find((t) => algo.id + "-" + t.id === id);
          if (tip) return { id, title: tip.title, text: tip.text, href: `/algorithms/${algo.slug}` };
        }
      }
      return null;
    })
    .filter(Boolean) as { id: string; title: string; text: string; href: string }[];

  const algoResolved = algoFavs.map((id) => algorithms.find((a) => a.id === id)).filter(Boolean) as typeof algorithms;

  return (
    <div>
      <PageHeader
        badge={`${count} عنصر`}
        title="مفضلتك"
        description="كل ما حفظته للرجوع إليه لاحقاً. البيانات محفوظة محلياً في متصفحك."
        gradient="from-rose-500 via-pink-500 to-purple-600"
      >
        {count > 0 && (
          <button
            onClick={() => { clear(); toast.success("تم مسح المفضلة"); }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-xl text-sm font-bold hover:bg-white/30"
          >
            <Trash2 className="w-4 h-4" />
            مسح الكل
          </button>
        )}
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {count === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-brand flex items-center justify-center">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-black mb-2">المفضلة فارغة</h2>
            <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
              ابدأ بإضافة الخوارزميات والنصائح التي تهمك. ستجدها كلها هنا في أي وقت.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/algorithms" className="px-5 py-2.5 rounded-xl bg-gradient-brand text-white font-bold text-sm">
                استكشف الخوارزميات
              </Link>
              <Link href="/tips" className="px-5 py-2.5 rounded-xl glass font-bold text-sm">
                تصفح النصائح
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {algoResolved.length > 0 && (
              <section>
                <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-brand-500" />
                  الخوارزميات ({algoResolved.length})
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {algoResolved.map((a, i) => (
                    <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <Card href={`/algorithms/${a.slug}`}>
                        <h3 className="font-black mb-1">{a.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{a.short}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {resolvedTips.length > 0 && (
              <section>
                <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-brand-500" />
                  النصائح ({resolvedTips.length})
                </h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {resolvedTips.map((t, i) => (
                    <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <Card href={t.href}>
                        <h3 className="font-black mb-1">{t.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{t.text}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
