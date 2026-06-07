"use client";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { Lightbulb, ArrowLeft, Search, Filter } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import FavoriteButton from "@/components/ui/FavoriteButton";
import { tips } from "@/lib/algorithms";
import Link from "next/link";

const categories = Array.from(new Set(tips.map((t) => t.category)));
const priorities = ["الكل", "عالي", "متوسط", "منخفض"];

const priorityColor = (p: string) => p === "عالي" ? "from-red-500 to-pink-500" : p === "متوسط" ? "from-amber-500 to-orange-500" : "from-slate-400 to-slate-500";

export default function TipsPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("الكل");
  const [prio, setPrio] = useState<string>("الكل");

  const filtered = useMemo(() => {
    return tips.filter((t) => {
      if (cat !== "الكل" && t.category !== cat) return false;
      if (prio !== "الكل" && t.priority !== prio) return false;
      if (query && !(t.title + t.text).toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [query, cat, prio]);

  return (
    <div>
      <PageHeader
        badge="مركز النصائح"
        title="نصائح عملية للنمو على إنستغرام"
        description="نصائح مبنية على تجارب صناع محتوى حقيقيين. مصنفة حسب الموضوع والأولوية."
        gradient="from-amber-500 via-orange-500 to-rose-500"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Filters */}
        <div className="glass-strong rounded-2xl p-4 md:p-5 mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في النصائح..."
              className="w-full bg-black/5 dark:bg-white/5 rounded-xl pr-10 pl-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 mb-2">
              <Filter className="w-3.5 h-3.5" />
              <span>التصنيف</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["الكل", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                    cat === c ? "bg-gradient-brand text-white shadow-glow" : "bg-black/5 dark:bg-white/5"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400 mb-2">
              <span>الأولوية</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {priorities.map((p) => (
                <button
                  key={p}
                  onClick={() => setPrio(p)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                    prio === p ? "bg-gradient-brand text-white shadow-glow" : "bg-black/5 dark:bg-white/5"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          عرض <span className="font-bold text-brand-500">{filtered.length}</span> من {tips.length} نصيحة
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center text-white shrink-0">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <FavoriteButton id={"tip-" + tip.id} size="sm" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">{tip.category}</span>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full text-white bg-gradient-to-r ${priorityColor(tip.priority)}`}>
                    {tip.priority}
                  </span>
                </div>
                <h3 className="font-black mb-2 leading-tight">{tip.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{tip.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-3">🔍</div>
            <h3 className="font-black text-lg mb-1">لا توجد نتائج</h3>
            <p className="text-sm text-gray-500">جرب تغيير الفلاتر أو البحث بكلمات أخرى</p>
          </div>
        )}
      </div>
    </div>
  );
}
