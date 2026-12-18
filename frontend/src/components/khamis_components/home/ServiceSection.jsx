/*
 * المكون (Component): ServicesSection
 * الوصف (Purpose): يعرض تصنيفات الخدمات وبطاقاتها على الصفحة الرئيسية.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): props: ServicesSection(counts,loading)؛ مكونات: ServiceCard.
 */
import { Link } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import ServiceCard from "./ServiceCard";
import categories from "../../../data/category";


const ServicesSection = ({ counts, loading }) => {
  return (
    <section className="bg-[#F7F9FC] dark:bg-slate-950 w-full px-4 py-14 lg:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="font-bold text-sm text-[#006591] dark:text-sky-400 mb-1">التصنيفات المعتمدة</p>
            <h2 className="text-[#111C2D] dark:text-slate-100 font-extrabold text-2xl lg:text-3xl">تصفح الخدمات حسب التخصص</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#006591] dark:text-sky-400 hover:underline">
            عرض كافة التخصصات <LuArrowLeft />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c) =>
          <ServiceCard
            key={c.key}
            slug={c.key}
            Icon={c.Icon}
            color={c.color}
            title={c.title}
            overview={c.description}
            count={counts?.[c.key]}
            loading={loading}
          />
          )}
        </div>
      </div>
    </section>);

};
export default ServicesSection;