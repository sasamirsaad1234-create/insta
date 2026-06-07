"use client";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { TrendingUp, ArrowLeft, CheckCircle2, Lightbulb, Target, Award, BarChart3, BookOpen, ChevronDown } from "lucide-react";
import { algorithms, findAlgorithm } from "@/lib/algorithms";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import ProgressBar from "@/components/ui/ProgressBar";
import FavoriteButton from "@/components/ui/FavoriteButton";
import toast from "react-hot-toast";
import Link from "next/link";

const impactColor = (i: string) => i === "عالي" ? "from-red-500 to-pink-500" : i === "متوسط" ? "from-amber-500 to-orange-500" : "from-slate-400 to-slate-500";

export default function AlgorithmPage({ params }: { params: { slug: string } }) {
  const algo = findAlgorithm(params.slug);
  const [openSection, setOpenSection] = useState<string | null>(algo?.sections[0]?.id || null);
  if (!algo) return notFound();

  const related = algo.related.map((r) => algorithms.find((a) => a.id === r)!).filter(Boolean);

  return (
    <div>
      <PageHeader
        badge={algo.title}
        title={algo.hero}
        description={algo.description}
        gradient={algo.color}
      >
        <div className="flex flex-wrap gap-3 mt-2">
          <button
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              toast.success("تم نسخ الرابط 🔗");
            }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-xl text-sm font-bold hover:bg-white/30"
          >
            مشاركة الرابط
          </button>
          <Link href="/algorithms" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-xl text-sm font-bold hover:bg-white/30">
            <ArrowLeft className="w-4 h-4 rotate-180" />
            كل الخوارزميات
          </Link>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Metrics */}
        <section>
          <SectionTitle eyebrow="إحصائيات" title="مؤشرات الأداء الرئيسية" description="متوسطات الأداء لحسابات تطبق هذه الاستراتيجية." />
          <div className="grid sm:grid-cols-3 gap-4">
            {algo.metrics.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{m.name}</div>
                <div className="text-3xl font-black gradient-text mb-1">{m.value}</div>
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-500">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+{m.change}% نمو</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Factors */}
        <section>
          <SectionTitle eyebrow="عوامل الانتشار" title="ما الذي يحرك الخوارزمية؟" description="كل عامل بنسبة تأثيره على الخوارزمية." />
          <div className="space-y-3">
            {algo.factors.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="glass rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="min-w-0">
                    <h3 className="font-black">{f.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{f.description}</p>
                  </div>
                  <div className="shrink-0 text-lg font-black gradient-text">{f.value}%</div>
                </div>
                <ProgressBar value={f.value} color={algo.color} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Sections / Folds */}
        <section>
          <SectionTitle eyebrow="شرح تفصيلي" title="أقسام الخوارزمية" description="تعمق في كل قسم من أقسام الخوارزمية بالتفصيل." />
          <div className="space-y-3">
            {algo.sections.map((s) => {
              const open = openSection === s.id;
              return (
                <motion.div key={s.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="glass rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenSection(open ? null : s.id)}
                    className="w-full flex items-center gap-4 p-5 text-right hover:bg-black/5 dark:hover:bg-white/5 transition"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-brand flex items-center justify-center text-2xl">{s.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-black mb-0.5">{s.title}</h3>
                      <div className="text-xs text-gray-500 dark:text-gray-400">تأثير {s.weight}%</div>
                    </div>
                    <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 pt-0 text-gray-700 dark:text-gray-300 leading-relaxed">
                      {s.description}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Tips */}
        <section>
          <SectionTitle eyebrow="نصائح عملية" title="طبّقها اليوم" description="نصائح مبنية على تجارب صناع محتوى حقيقيين." />
          <div className="grid md:grid-cols-2 gap-4">
            {algo.tips.map((tip, i) => (
              <motion.div key={tip.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-black flex-1">{tip.title}</h3>
                  <span className={`shrink-0 text-[10px] font-black px-2.5 py-1 rounded-full text-white bg-gradient-to-r ${impactColor(tip.impact)}`}>
                    {tip.impact}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{tip.text}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>نصيحة عملية</span>
                  </div>
                  <FavoriteButton id={algo.id + "-" + tip.id} size="sm" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Examples */}
        <section>
          <SectionTitle eyebrow="أمثلة" title="أمثلة عملية" description="تطبيقات حقيقية لما تم شرحه." />
          <div className="grid md:grid-cols-3 gap-4">
            {algo.examples.map((ex, i) => (
              <motion.div key={ex.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5 border-r-4 border-brand-500">
                <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center text-white mb-3">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-black mb-2">{ex.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{ex.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <SectionTitle eyebrow="ذات صلة" title="خوارزميات قد تهمك" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((r) => (
                <Card key={r.id} href={`/algorithms/${r.slug}`}>
                  <h3 className="font-black mb-1">{r.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{r.short}</p>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section>
          <div className="rounded-3xl bg-gradient-brand p-8 md:p-12 text-white text-center">
            <Target className="w-12 h-12 mx-auto mb-3" />
            <h2 className="text-2xl md:text-3xl font-black mb-2">طبّق ما تعلمته الآن</h2>
            <p className="opacity-90 mb-6 text-sm md:text-base">كل خوارزمية لها أسرار، وأنت الآن تعرفها.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/tips" className="inline-flex items-center gap-2 bg-white text-brand-600 px-6 py-3 rounded-2xl font-black">
                اقرأ النصائح
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link href="/dashboard" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-6 py-3 rounded-2xl font-black">
                لوحة التحكم
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
