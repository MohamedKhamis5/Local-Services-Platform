/*
 * المكون (Component): TopRatedPros
 * الوصف (Purpose): يعرض قائمة المهنيين الأعلى تقييمًا في الصفحة الرئيسية.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): hooks: useApi؛ API: /api/providers?sort=rating&limit=3؛ مكونات: ProviderCard, SkeletonCards, EmptyState, ErrorState؛ تفاعلات: onRetry.
 */
import { Link } from "react-router-dom";
import { LuArrowLeft, LuUsers } from "react-icons/lu";
import ProviderCard from "./ProviderCard";
import { SkeletonCards, EmptyState, ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";


const TopRatedPros = () => {
  const { data, loading, error, reload } = useApi("/api/providers?sort=rating&limit=3", "تعذر تحميل المهنيين");
  const items = data?.items || [];

  return (
    <section className="bg-white dark:bg-slate-950 w-full px-4 py-14 lg:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="font-bold text-sm text-orange-700 dark:text-[#FD761A] mb-1">نخبة مهارتي</p>
            <h2 className="text-[#111C2D] dark:text-slate-100 font-extrabold text-2xl lg:text-3xl">الأعلى تقييمًا لهذا الأسبوع</h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">مهنيون موثقون بتقييمات حقيقية من عملاء أتمّوا الخدمة والدفع عبر المنصة.</p>
          </div>
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#006591] dark:text-sky-400 hover:underline">
            استكشف كل المهنيين <LuArrowLeft />
          </Link>
        </div>

        {loading ?
        <SkeletonCards count={3} className="h-80" /> :
        error ?
        <ErrorState message={error} onRetry={reload} /> :
        items.length === 0 ?
        <EmptyState
          icon={LuUsers}
          title="لا يوجد مهنيون معتمدون بعد"
          text="أول المهنيين المعتمدين هيظهروا هنا بمجرد اعتماد حساباتهم."
          action={
          <Link to="/signup?role=worker" className="text-sm font-bold text-[#006591] dark:text-sky-400 hover:underline">
                سجّل كمهني الآن
              </Link>
          }
        /> :

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p) =>
          <ProviderCard key={p.id} provider={p} />
          )}
          </div>
        }
      </div>
    </section>);

};

export default TopRatedPros;