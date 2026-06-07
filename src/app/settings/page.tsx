"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Monitor, Trash2, Download, Bell } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { favorites, clear } = useFavorites();
  const [notif, setNotif] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const n = localStorage.getItem("notifications");
    if (n !== null) setNotif(n === "true");
  }, []);

  const handleNotif = (v: boolean) => {
    setNotif(v);
    try { localStorage.setItem("notifications", String(v)); } catch {}
    toast.success("تم حفظ الإعداد");
  };

  const exportData = () => {
    const data = { favorites, theme, notifications: notif, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `instagram-algorithms-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تنزيل البيانات");
  };

  if (!mounted) return <div className="p-12 text-center">جاري التحميل...</div>;

  return (
    <div>
      <PageHeader
        badge="الإعدادات"
        title="خصص تجربتك"
        description="كل الإعدادات محفوظة في متصفحك فقط."
        gradient="from-slate-700 via-purple-700 to-pink-600"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <section>
          <SectionTitle eyebrow="المظهر" title="الوضع الليلي والنهاري" />
          <div className="grid grid-cols-3 gap-3">
            {[
              { v: "light", label: "نهاري", icon: Sun },
              { v: "dark", label: "ليلي", icon: Moon },
            ].map((m) => {
              const Icon = m.icon;
              const active = theme === m.v;
              return (
                <motion.button
                  key={m.v}
                  whileHover={{ y: -2 }}
                  onClick={() => { setTheme(m.v as any); toast.success(`تم التبديل إلى الوضع ${m.label}`); }}
                  className={`p-4 rounded-2xl font-bold flex flex-col items-center gap-2 transition ${
                    active ? "bg-gradient-brand text-white shadow-glow" : "glass"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-sm">{m.label}</span>
                </motion.button>
              );
            })}
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="الإشعارات" title="التنبيهات" />
          <Card>
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-brand-500" />
                <div>
                  <div className="font-bold">إشعارات داخل التطبيق</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Toast notifications</div>
                </div>
              </div>
              <button
                onClick={() => handleNotif(!notif)}
                className={`relative w-12 h-6 rounded-full transition ${notif ? "bg-gradient-brand" : "bg-gray-300 dark:bg-gray-700"}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${notif ? "right-7" : "right-1"}`} />
              </button>
            </label>
          </Card>
        </section>

        <section>
          <SectionTitle eyebrow="البيانات" title="إدارة بياناتك" description="بياناتك محفوظة محلياً. يمكنك تصديرها أو مسحها في أي وقت." />
          <div className="grid sm:grid-cols-2 gap-3">
            <motion.button
              whileHover={{ y: -2 }}
              onClick={exportData}
              className="glass rounded-2xl p-5 flex items-center gap-3 text-right"
            >
              <Download className="w-6 h-6 text-brand-500" />
              <div>
                <div className="font-bold">تصدير البيانات</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">احفظ نسخة من بياناتك</div>
              </div>
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              onClick={() => {
                if (confirm("هل أنت متأكد من مسح كل المفضلة؟")) {
                  clear();
                  toast.success("تم مسح المفضلة");
                }
              }}
              className="glass rounded-2xl p-5 flex items-center gap-3 text-right"
            >
              <Trash2 className="w-6 h-6 text-red-500" />
              <div>
                <div className="font-bold">مسح المفضلة</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{favorites.length} عنصر</div>
              </div>
            </motion.button>
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="حول" title="عن التطبيق" />
          <Card>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">الإصدار</span><span className="font-bold">1.0.0 · 2026</span></div>
              <div className="flex justify-between"><span className="text-gray-500">آخر تحديث</span><span className="font-bold">يونيو 2026</span></div>
              <div className="flex justify-between"><span className="text-gray-500">اللغة</span><span className="font-bold">العربية (RTL)</span></div>
              <div className="flex justify-between"><span className="text-gray-500">التقنيات</span><span className="font-bold">Next.js 14 · React 18</span></div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
