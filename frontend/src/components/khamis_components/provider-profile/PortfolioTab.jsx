/*
 * المكون (Component): PortfolioTab
 * الوصف (Purpose): يعرض مشاريع وأعمال المهني في تبويب معرض الملف الشخصي.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id
 * نقاط مهمة للشرح (Key Notes): props: PortfolioTab(projects)؛ مكونات: EmptyState.
 */
import { LuImage, LuMapPin, LuImageOff } from "react-icons/lu";
import { EmptyState } from "../../common/States";
import { fileUrl, formatDate } from "../../../config/locale";
import { categoryLabel } from "../../../config/categories";


export default function PortfolioTab({ projects }) {
  if (!projects.length) {
    return <EmptyState icon={LuImageOff} title="لم يضف المهني أعمالًا سابقة بعد" text="المشاريع المنجزة بالصور هتظهر هنا أول ما المهني يضيفها." />;
  }
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((p) => {
        const cover = p.images?.[0]?.url;
        return (
          <li key={p.id} className="rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
            {cover ?
            <a href={fileUrl(cover)} target="_blank" rel="noopener noreferrer" className="block relative">
                <img loading="lazy" decoding="async" src={fileUrl(cover)} alt={p.title} className="w-full h-44 object-cover" />
                {p.images.length > 1 &&
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-lg bg-black/60 text-white text-[11px] font-bold px-2 py-1">
                    <LuImage /> {p.images.length} صور
                  </span>
              }
                {p.beforeAfter &&
              <span className="absolute top-2 right-2 rounded-lg bg-white/90 dark:bg-slate-900/90 text-[11px] font-bold px-2 py-1 text-slate-800 dark:text-slate-200">قبل / بعد</span>
              }
              </a> :

            <div className="h-44 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300 dark:text-slate-600 text-4xl">
                <LuImage />
              </div>
            }
            <div className="p-4 space-y-1">
              <p className="text-[11px] font-bold text-[#006591] dark:text-sky-400">{categoryLabel(p.category)}</p>
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">{p.title}</h3>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                {p.location &&
                <>
                    <LuMapPin /> {p.location} •
                  </>
                }
                {formatDate(p.completedAt, { month: "long", year: "numeric" })}
              </p>
            </div>
          </li>);

      })}
    </ul>);

}