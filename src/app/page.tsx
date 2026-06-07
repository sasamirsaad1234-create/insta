"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Film, Image, BookOpen, Compass, Hash, ArrowLeft, TrendingUp, Users, Zap, BarChart3, Search, Heart, Settings } from "lucide-react";
import Card, { CardHeader, CardLink } from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import { algorithms } from "@/lib/algorithms";

const iconMap: Record<string, any> = { reels: Film, posts: Image, stories: BookOpen, explore: Compass, hashtags: Hash };

const stats = [
  { label: "خوارزمية مغطاة", value: "5+", icon: Sparkles },
  { label: "نصيحة عملية", value: "120+", icon: Zap },
  { label: "مستخدم نشط", value: "10K+", icon: Users },
  { label: "تحديث شهري", value: "4×", icon: TrendingUp },
];

const updates = [
  { date: "2026/06/01", title: "تحديث جديد لخوارزمية الريلز", text: "تغييرات في ترتيب Hook حسب بيانات Q2 2026." },
  { date: "2026/05/20", title: "الستوري والصور المتحركة", text: "الستوريز المتحركة تحصل على 30% تفاعل إضافي." },
  { date: "2026/05/05", title: "الكلمات المفتاحية في الكابشن", text: "إنستغرام بدأت تقرأ الكابشن بعمق لفهم المحتوى." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand opacity-10" />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,45,117,0.25) 0, transparent 50%), radial-gradient(circle at 70% 80%, rgba(139,92,246,0.25) 0, transparent 50%)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-28">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full glass text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span>الإصدار 2026 · محدّث بأحدث بيانات الخوارزميات</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
              افهم <span className="gradient-text">خوارزميات إنستغرام</span><br />
              وانمُ بذكاء، ليس بالحظ
            </h1>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              شرح تفصيلي وتحليل احترافي لخمس خوارزميات رئيسية، مع نصائح عملية وأدوات ذكية
              تساعد صناع المحتوى والمسوقين على تحقيق نتائج حقيقية ومستدامة.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/algorithms" className="inline-flex items-center gap-2 bg-gradient-brand text-white px-6 py-3 rounded-2xl font-bold shadow-glow hover:scale-105 active:scale-95 transition">
                ابدأ الاستكشاف
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link href="/dashboard" className="inline-flex items-center gap-2 glass px-6 py-3 rounded-2xl font-bold hover:scale-105 active:scale-95 transition">
                <BarChart3 className="w-4 h-4" />
                لوحة التحكم
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 md:-mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-strong rounded-2xl p-4 md:p-5 text-center"
              >
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-brand flex items-center justify-center text-white">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl md:text-3xl font-black gradient-text">{s.value}</div>
                <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Algorithms Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <SectionTitle
          eyebrow="الخوارزميات"
          title="خمسة خوارزميات. استراتيجيات مختلفة."
          description="لكل قسم من إنستغرام خوارزميته الخاصة. افهم كل واحدة واستخدمها لصالحك."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {algorithms.map((algo, i) => {
            const Icon = iconMap[algo.slug] || Sparkles;
            return (
              <motion.div
                key={algo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card href={`/algorithms/${algo.slug}`}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${algo.color} flex items-center justify-center text-white mb-4 shadow-glow`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black mb-2">{algo.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">{algo.short}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-brand-500">اقرأ المزيد</span>
                    <ArrowLeft className="w-4 h-4 text-brand-500" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Card href="/algorithms">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white mb-4 shadow-glow">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black mb-2">كل الخوارزميات في مكان واحد</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">دليل شامل ومنظم لكل ما تحتاج معرفته.</p>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-brand-500">افتح المركز</span>
                <ArrowLeft className="w-4 h-4 text-brand-500" />
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gradient-soft dark:bg-gradient-dark py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="أدوات ذكية"
            title="كل ما تحتاجه في مكان واحد"
            description="أدوات عملية لمساعدتك على فهم وتطبيق ما تعلمته."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card href="/search">
              <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center text-white mb-3">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-black mb-1">بحث ذكي</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">ابحث في كل شيء فورياً.</p>
            </Card>
            <Card href="/favorites">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white mb-3">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-black mb-1">المفضلة</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">احفظ ما يهمك للرجوع لاحقاً.</p>
            </Card>
            <Card href="/dashboard">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white mb-3">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="font-black mb-1">لوحة التحكم</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">إحصائيات ورسوم بيانية.</p>
            </Card>
            <Card href="/settings">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white mb-3">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="font-black mb-1">الإعدادات</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">خصص تجربتك بالكامل.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <SectionTitle
          eyebrow="آخر التحديثات"
          title="تابع جديد خوارزميات إنستغرام"
          description="نحدث قاعدة البيانات شهرياً بأحدث التغييرات والاكتشافات."
        />
        <div className="space-y-3">
          {updates.map((u, i) => (
            <motion.div
              key={u.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 flex items-start gap-4"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-brand flex items-center justify-center text-white font-black text-xs">
                {u.date.split("/")[1]}
              </div>
              <div className="min-w-0">
                <div className="text-xs text-brand-500 font-bold mb-0.5">{u.date}</div>
                <h3 className="font-black mb-1">{u.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{u.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-8 md:p-14 text-white">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.4) 0, transparent 50%)" }} />
          <div className="relative max-w-2xl">
            <h2 className="text-2xl md:text-4xl font-black mb-3">جاهز للنمو على إنستغرام؟</h2>
            <p className="opacity-90 mb-6 text-sm md:text-base">ابدأ بفهم الخوارزميات وتطبيق النصائح العملية اليوم.</p>
            <Link href="/algorithms" className="inline-flex items-center gap-2 bg-white text-brand-600 px-6 py-3 rounded-2xl font-black hover:scale-105 active:scale-95 transition">
              ابدأ الآن
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
