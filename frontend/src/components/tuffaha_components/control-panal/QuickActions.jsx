/*
 * المكون (Component): QuickActions
 * الوصف (Purpose): يعرض اختصارات لوحة العميل لطلب صيانة عاجلة وإدارة العناوين والوصول إلى الخدمات المساندة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): props: QuickActions(area)؛ مكونات: ComingSoonButton.
 */
import { Link } from "react-router-dom";
import { LuZap, LuSiren, LuFileText, LuHeadset, LuMapPin, LuChevronLeft } from "react-icons/lu";
import ComingSoonButton from "../../common/ComingSoonButton";

const rowClass =
"w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 hover:bg-slate-100/80 dark:hover:bg-slate-700 border border-slate-100 dark:border-slate-700/60 transition text-right cursor-pointer group";

const Row = ({ icon, iconBg, title, subtitle, soon }) =>
<>
    <span className="flex items-center gap-3">
      <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>{icon}</span>
      <span>
        <span className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#006B96] dark:group-hover:text-sky-300 transition-colors">{title}</span>
        <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{subtitle}</span>
      </span>
    </span>
    {soon ?
  <span className="text-[10px] font-bold bg-slate-200/70 dark:bg-slate-700/60 text-slate-600 dark:text-slate-400 rounded-full px-2 py-0.5 shrink-0">قريبًا</span> :

  <LuChevronLeft className="text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 group-hover:-translate-x-0.5 transition shrink-0" />
  }
  </>;



const QuickActions = ({ area }) => {
  const place = [area?.city, area?.district].filter(Boolean).join(" - ");
  return (
    <div dir="rtl" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">إجراءات سريعة</h2>
        <LuZap className="text-sky-500 dark:text-sky-400 text-lg" />
      </div>

      <div className="space-y-3">
        <Link to="/create-request?urgent=1" className={rowClass}>
          <Row icon={<LuSiren className="text-lg" />} iconBg="bg-orange-100/80 dark:bg-orange-500/15 text-orange-700 dark:text-orange-500" title="طلب فني طارئ وعاجل" subtitle="بيظهر للفنيين كأولوية عاجلة" />
        </Link>
        <ComingSoonButton wrapperClass="w-full" className={rowClass} message="سجل الفواتير قريبًا">
          <Row icon={<LuFileText className="text-lg" />} iconBg="bg-sky-100/80 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400" title="استعراض الفواتير والمدفوعات" subtitle="حالة الدفع ظاهرة على كل طلب في طلباتي" soon />
        </ComingSoonButton>
        <ComingSoonButton wrapperClass="w-full" className={rowClass} message="رقم الدعم على واتساب قريبًا">
          <Row icon={<LuHeadset className="text-lg" />} iconBg="bg-emerald-100/80 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" title="الدعم الفني المباشر (واتساب)" subtitle="لأي مشكلة في طلب: الإبلاغ عن مشكلة من طلباتي" soon />
        </ComingSoonButton>
        <Link to="/profile#addresses" className={rowClass}>
          <Row icon={<LuMapPin className="text-lg" />} iconBg="bg-slate-200/70 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300" title="إدارة وتحديث العناوين" subtitle={place ? `${place} — العنوان الافتراضي` : "أضف عنوانك وحدده على الخريطة"} />
        </Link>
      </div>
    </div>);

};

export default QuickActions;