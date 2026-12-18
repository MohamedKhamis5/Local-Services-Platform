/*
 * المكون (Component): HelpCard
 * الوصف (Purpose): يعرض بطاقة تذكيرية بمساعدة المستخدم خلال إكمال مهام التأهيل.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): مكونات: ComingSoonButton.
 */
import { Link } from "react-router-dom";
import { LuHeadset } from "react-icons/lu";
import ComingSoonButton from "../../common/ComingSoonButton";

export default function HelpCard() {
  return (
    <section className="bg-[#111C2D] dark:bg-slate-900 text-white rounded-3xl p-5">
      <LuHeadset className="text-2xl text-sky-300 mb-2" />
      <h2 className="text-sm font-extrabold">هل تحتاج لمساعدة في التسجيل؟</h2>
      <p className="text-xs text-slate-300 mt-1 leading-relaxed">هتلاقي إجابات أكتر الأسئلة تكرارًا في صفحة المساعدة.</p>
      <div className="flex flex-wrap gap-2 mt-4">
        <Link to="/faq" className="px-4 py-2 rounded-xl bg-white text-[#111C2D] text-xs font-bold">الأسئلة الشائعة</Link>
        <ComingSoonButton message="المحادثة قريبًا" className="px-4 py-2 rounded-xl border border-white/30 text-xs font-bold cursor-pointer">
          محادثة الدعم
        </ComingSoonButton>
      </div>
    </section>);

}