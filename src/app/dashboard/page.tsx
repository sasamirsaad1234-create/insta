"use client";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { TrendingUp, Users, Eye, Heart } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";

const reachData = [
  { name: "الأحد", reach: 4200, engagement: 320 },
  { name: "الإثنين", reach: 5100, engagement: 410 },
  { name: "الثلاثاء", reach: 4800, engagement: 380 },
  { name: "الأربعاء", reach: 6200, engagement: 520 },
  { name: "الخميس", reach: 7100, engagement: 610 },
  { name: "الجمعة", reach: 8400, engagement: 720 },
  { name: "السبت", reach: 7600, engagement: 640 },
];

const growthData = [
  { month: "يناير", followers: 1200 },
  { month: "فبراير", followers: 1850 },
  { month: "مارس", followers: 2400 },
  { month: "أبريل", followers: 3100 },
  { month: "مايو", followers: 4250 },
  { month: "يونيو", followers: 5680 },
];

const algorithmShare = [
  { name: "ريلز", value: 42, color: "#ff2d75" },
  { name: "منشورات", value: 28, color: "#8b5cf6" },
  { name: "ستوري", value: 18, color: "#f59e0b" },
  { name: "استكشاف", value: 8, color: "#3b82f6" },
  { name: "هاشتاقات", value: 4, color: "#10b981" },
];

const kpis = [
  { label: "إجمالي الوصول", value: "43.4K", change: "+18.2%", icon: Eye, color: "from-pink-500 to-rose-500" },
  { label: "متابعين جدد", value: "1,430", change: "+24.5%", icon: Users, color: "from-purple-500 to-violet-500" },
  { label: "معدل التفاعل", value: "6.8%", change: "+2.1%", icon: Heart, color: "from-amber-500 to-orange-500" },
  { label: "نمو المتابعين", value: "+320", change: "+12.4%", icon: TrendingUp, color: "from-emerald-500 to-teal-500" },
];

export default function DashboardPage() {
  const { count } = useFavorites();
  return (
    <div>
      <PageHeader
        badge="لوحة التحكم"
        title="أداؤك على إنستغرام"
        description="نظرة شاملة ومبسطة لكل المؤشرات. (بيانات تجريبية للتوضيح)"
        gradient="from-indigo-500 via-purple-500 to-pink-500"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* KPIs */}
        <section>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k, i) => {
              const Icon = k.icon;
              return (
                <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${k.color} flex items-center justify-center text-white mb-3 shadow-glow`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{k.label}</div>
                  <div className="text-2xl font-black mt-1">{k.value}</div>
                  <div className="text-xs font-bold text-emerald-500 mt-1">{k.change}</div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Charts Row */}
        <section>
          <SectionTitle eyebrow="أسبوعي" title="الوصول والتفاعل اليومي" description="آخر 7 أيام." />
          <div className="glass rounded-2xl p-5">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reachData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
                <XAxis dataKey="name" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip contentStyle={{ background: "rgba(255,255,255,0.95)", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 12, direction: "rtl" }} />
                <Bar dataKey="reach" fill="#ff2d75" radius={[8, 8, 0, 0]} name="الوصول" />
                <Bar dataKey="engagement" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="التفاعل" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <SectionTitle eyebrow="نمو" title="نمو المتابعين" description="آخر 6 أشهر." />
              <div className="glass rounded-2xl p-5">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
                    <XAxis dataKey="month" stroke="currentColor" />
                    <YAxis stroke="currentColor" />
                    <Tooltip contentStyle={{ background: "rgba(255,255,255,0.95)", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 12 }} />
                    <Line type="monotone" dataKey="followers" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 6, fill: "#ff2d75" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <SectionTitle eyebrow="التوزيع" title="مصادر الوصول" description="من أين يأتي جمهورك." />
              <div className="glass rounded-2xl p-5">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={algorithmShare} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={(e: any) => `${e.value}%`}>
                      {algorithmShare.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "rgba(255,255,255,0.95)", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 12 }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <div className="text-3xl font-black gradient-text">{count}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">عنصر في المفضلة</div>
            </Card>
            <Card>
              <div className="text-3xl font-black gradient-text">5</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">خوارزميات متاحة</div>
            </Card>
            <Card>
              <div className="text-3xl font-black gradient-text">12</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">نصيحة مغطاة</div>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
