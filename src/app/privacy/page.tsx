import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { Shield, Lock, Database, Eye } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        badge="الخصوصية"
        title="سياسة الخصوصية"
        description="نحترم خصوصيتك ونلتزم بحماية بياناتك."
        gradient="from-slate-700 via-slate-800 to-slate-900"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <section>
          <Card>
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-brand-500 shrink-0 mt-1" />
              <div>
                <h3 className="font-black mb-2">التزامنا</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  هذا التطبيق لا يجمع أي بيانات شخصية. كل ما تحفظه من مفضلة وإعدادات يبقى
                  على جهازك فقط ولا يُرسل لأي خادم.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <SectionTitle eyebrow="التخزين" title="أين تُحفظ بياناتك؟" />
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <Database className="w-6 h-6 text-brand-500 mb-2" />
              <h3 className="font-black mb-1">LocalStorage</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">المفضلة، الإعدادات، والوضع الليلي تُحفظ في متصفحك.</p>
            </Card>
            <Card>
              <Lock className="w-6 h-6 text-brand-500 mb-2" />
              <h3 className="font-black mb-1">بدون خوادم</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">لا نخزن أي شيء على خوادمنا.</p>
            </Card>
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="الشفافية" title="ما نجمعه" />
          <Card>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Eye className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span><strong>لا شيء يخرج من جهازك.</strong> كل التفاعلات تتم محلياً.</span>
              </li>
              <li className="flex items-start gap-2">
                <Eye className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span><strong>لا كوكيز تتبع.</strong> لا نستخدم أدوات تحليلات خارجية.</span>
              </li>
              <li className="flex items-start gap-2">
                <Eye className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span><strong>لا إعلانات.</strong> التطبيق مجاني وخالي من الإعلانات.</span>
              </li>
              <li className="flex items-start gap-2">
                <Eye className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span><strong>حقك في المسح.</strong> يمكنك مسح كل بياناتك من صفحة الإعدادات.</span>
              </li>
            </ul>
          </Card>
        </section>

        <p className="text-center text-xs text-gray-500 dark:text-gray-400">
          آخر تحديث: يونيو 2026
        </p>
      </div>
    </div>
  );
}
