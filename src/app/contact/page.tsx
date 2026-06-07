"use client";
import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { Mail, MessageSquare, Send, Github, Twitter } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("يرجى ملء كل الحقول");
      return;
    }
    setSent(true);
    toast.success("تم إرسال رسالتك بنجاح ✨");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div>
      <PageHeader
        badge="تواصل معنا"
        title="نحب نسمع منك"
        description="عندك سؤال، اقتراح، أو ملاحظة؟ أرسلها لنا."
        gradient="from-blue-600 via-purple-600 to-pink-600"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3">
          <Card>
            <Mail className="w-6 h-6 text-brand-500 mb-2" />
            <h3 className="font-black mb-1">البريد الإلكتروني</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">hello@instagram-algorithms.app</p>
          </Card>
          <Card>
            <MessageSquare className="w-6 h-6 text-brand-500 mb-2" />
            <h3 className="font-black mb-1">وقت الرد</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">خلال 24-48 ساعة</p>
          </Card>
          <Card>
            <div className="flex gap-2 mb-2">
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 transition"><Twitter className="w-4 h-4" /></a>
              <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 transition"><Github className="w-4 h-4" /></a>
            </div>
            <h3 className="font-black mb-1">تابعنا</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">آخر التحديثات</p>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-black mb-4">أرسل رسالة</h2>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 block">الاسم</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-black/5 dark:bg-white/5 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-400"
                  placeholder="اسمك الكامل"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 block">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-black/5 dark:bg-white/5 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-400"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 block">الرسالة</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-black/5 dark:bg-white/5 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-400 resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>
              <button
                type="submit"
                disabled={sent}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-brand text-white px-6 py-3 rounded-xl font-bold shadow-glow hover:scale-105 active:scale-95 transition disabled:opacity-60"
              >
                {sent ? "تم الإرسال ✓" : (<><Send className="w-4 h-4" /> إرسال الرسالة</>)}
              </button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
