import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { Target, Heart, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="من نحن"
        title="مركز خوارزميات إنستغرام"
        description="مشروع تعليمي احترافي يهدف لتمكين صناع المحتوى العرب من فهم خوارزميات إنستغرام والنمو بذكاء."
        gradient="from-purple-600 via-pink-600 to-rose-600"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <section>
          <SectionTitle eyebrow="رسالتنا" title="لماذا هذا المشروع؟" />
          <Card>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              نؤمن أن فهم الخوارزميات هو المفتاح الحقيقي للنجاح على إنستغرام. كثير من صناع المحتوى
              العرب ينشرون محتوى ممتاز لكن لا يصل لجمهوره المستحق بسبب نقص المعرفة بكيفية عمل المنصة.
              هدفنا تقديم شرح عربي احترافي، منظم، وعملي لكل ما تحتاج معرفته.
            </p>
          </Card>
        </section>

        <section>
          <SectionTitle eyebrow="قيمنا" title="ما الذي يميزنا" />
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center text-white mb-3"><Target className="w-6 h-6" /></div>
              <h3 className="font-black mb-1">دقة المعلومات</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">نبحث في أحدث الدراسات والتجارب.</p>
            </Card>
            <Card>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white mb-3"><Heart className="w-6 h-6" /></div>
              <h3 className="font-black mb-1">مجاني 100%</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">كل المحتوى متاح للجميع بدون اشتراكات.</p>
            </Card>
            <Card>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white mb-3"><Sparkles className="w-6 h-6" /></div>
              <h3 className="font-black mb-1">تحديث مستمر</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">نواكب تغييرات الخوارزميات أولًا بأول.</p>
            </Card>
            <Card>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white mb-3"><Users className="w-6 h-6" /></div>
              <h3 className="font-black mb-1">مجتمع عربي</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">محتوى مخصص للسوق والصناع العرب.</p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
