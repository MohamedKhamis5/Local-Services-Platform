/*
 * المكون (Component): ServicesTab
 * الوصف (Purpose): يعرض الخدمات والتخصصات التي يقدمها المهني في ملفه.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id
 * نقاط مهمة للشرح (Key Notes): props: ServicesTab(services,canBook)؛ مكونات: EmptyState.
 */
import { Link } from "react-router-dom";
import { LuShieldCheck, LuClock3, LuCheck, LuPackageOpen } from "react-icons/lu";
import { EmptyState } from "../../common/States";
import { formatMoney } from "../../../config/locale";
import { getCategory } from "../../../config/categories";


export default function ServicesTab({ services, canBook }) {
  if (!services.length) {
    return (
      <EmptyState
        icon={LuPackageOpen}
        title="لا توجد باقات بأسعار ثابتة حاليًا"
        text="تقدر تنشر طلبك وتستقبل عرض سعر مخصص من المهني بعد ما يشوف التفاصيل."
      />);

  }
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {services.map((s) => {
        const cat = getCategory(s.category);
        return (
          <li key={s.id} className="rounded-2xl border border-slate-100 dark:border-slate-800 p-5 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${cat.color}`}>
                  <cat.icon /> {cat.short}
                </span>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 mt-1.5">{s.title}</h3>
              </div>
              <p className="text-lg font-extrabold text-[#006591] dark:text-sky-400 whitespace-nowrap">{formatMoney(s.price)}</p>
            </div>
            {s.description && <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.description}</p>}
            {s.includes?.length > 0 &&
            <ul className="space-y-1">
                {s.includes.map((i) =>
              <li key={i} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <LuCheck className="text-emerald-600 dark:text-emerald-400" /> {i}
                  </li>
              )}
              </ul>
            }
            <div className="flex flex-wrap gap-2 text-[11px] font-bold">
              {s.warranty > 0 &&
              <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-1 rounded-lg">
                  <LuShieldCheck /> ضمان {s.warranty} يوم
                </span>
              }
              {s.duration > 0 &&
              <span className="inline-flex items-center gap-1 bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400 px-2 py-1 rounded-lg">
                  <LuClock3 /> {s.duration} دقيقة
                </span>
              }
            </div>
            {canBook &&
            <Link
              to={`/create-request?${new URLSearchParams({ category: s.category, title: s.title })}`}
              className="mt-auto text-center py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold transition"
            >
                اطلب هذه الخدمة
              </Link>
            }
          </li>);

      })}
    </ul>);

}