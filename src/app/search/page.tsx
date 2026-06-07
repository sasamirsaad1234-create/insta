"use client";
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Search, FileText, Lightbulb, Sparkles, ArrowLeft } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import { searchAll, SearchResult } from "@/lib/search";
import Link from "next/link";

function SearchInner() {
  const params = useSearchParams();
  const initial = params?.get("q") || "";
  const [query, setQuery] = useState(initial);

  useEffect(() => {
    setQuery(initial);
  }, [initial]);

  const results: SearchResult[] = useMemo(() => searchAll(query), [query]);
  const grouped = useMemo(() => {
    const g: Record<string, SearchResult[]> = { algorithm: [], tip: [], page: [] };
    results.forEach((r) => g[r.type]?.push(r));
    return g;
  }, [results]);

  return (
    <div>
      <PageHeader
        badge="بحث ذكي"
        title="ابحث في كل شيء"
        description="نتائج فورية من كل الخوارزميات والنصائح والصفحات."
        gradient="from-blue-500 via-indigo-500 to-purple-600"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="glass-strong rounded-2xl p-2 mb-8">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثال: ريلز، هاشتاقات، خوارزمية..."
              className="w-full bg-transparent pr-12 pl-4 py-4 text-base outline-none"
            />
          </div>
        </div>

        {!query && (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">🔎</div>
            <h3 className="font-black text-lg mb-2">ابدأ بكتابة كلمة</h3>
            <p className="text-sm text-gray-500 mb-6">جرّب: ريلز، ستوري، هاشتاق، استكشاف، نصائح</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {["ريلز", "ستوري", "هاشتاق", "استكشاف", "خوارزمية", "منشور"].map((s) => (
                <button key={s} onClick={() => setQuery(s)} className="px-4 py-2 rounded-full glass text-sm font-bold hover:scale-105 transition">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {query && results.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">😕</div>
            <h3 className="font-black text-lg mb-1">لا نتائج لـ "{query}"</h3>
            <p className="text-sm text-gray-500">جرب كلمة مختلفة أو تحقق من الإملاء</p>
          </div>
        )}

        {query && results.length > 0 && (
          <>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span className="font-bold text-brand-500">{results.length}</span> نتيجة
            </div>

            {grouped.algorithm.length > 0 && (
              <Section title="خوارزميات" icon={<Sparkles className="w-4 h-4" />}>
                {grouped.algorithm.map((r) => <ResultCard key={r.id} r={r} />)}
              </Section>
            )}
            {grouped.tip.length > 0 && (
              <Section title="نصائح" icon={<Lightbulb className="w-4 h-4" />}>
                {grouped.tip.map((r) => <ResultCard key={r.id} r={r} />)}
              </Section>
            )}
            {grouped.page.length > 0 && (
              <Section title="صفحات" icon={<FileText className="w-4 h-4" />}>
                {grouped.page.map((r) => <ResultCard key={r.id} r={r} />)}
              </Section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="font-black text-sm mb-3 flex items-center gap-2 text-gray-700 dark:text-gray-300">
        {icon} {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function ResultCard({ r }: { r: SearchResult }) {
  return (
    <Link href={r.href} className="block">
      <div className="glass rounded-2xl p-4 hover:shadow-glow transition flex items-center gap-3 group">
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-black text-brand-500 mb-0.5">{r.category}</div>
          <h4 className="font-black mb-0.5 truncate">{r.title}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">{r.text}</p>
        </div>
        <ArrowLeft className="w-4 h-4 text-brand-500 group-hover:-translate-x-1 transition" />
      </div>
    </Link>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">جاري التحميل...</div>}>
      <SearchInner />
    </Suspense>
  );
}
