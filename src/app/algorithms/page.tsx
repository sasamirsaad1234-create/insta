"use client";
import { motion } from "framer-motion";
import { Film, Image, BookOpen, Compass, Hash, ArrowLeft, Sparkles } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import { algorithms } from "@/lib/algorithms";

const iconMap: Record<string, any> = { reels: Film, posts: Image, stories: BookOpen, explore: Compass, hashtags: Hash };

export default function AlgorithmsIndexPage() {
  return (
    <div>
      <PageHeader
        badge="محدّث 2026"
        title="مركز خوارزميات إنستغرام"
        description="دليل شامل ومنظم لكل خوارزميات إنستغرام. شرح تفصيلي، عوامل الانتشار، أمثلة، ونصائح عملية."
        gradient="from-pink-500 via-rose-500 to-purple-600"
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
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
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${algo.color} flex items-center justify-center text-white mb-4 shadow-glow`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-black mb-2">{algo.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">{algo.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/5">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400">{algo.factors.length} عوامل</span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-500">
                      افتح <ArrowLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
