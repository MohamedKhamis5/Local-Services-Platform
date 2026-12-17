import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { LuSearch, LuMapPin, LuRefreshCw, LuChevronLeft, LuSlidersHorizontal, LuX, LuSearchX, LuShieldCheck, LuArrowLeft } from "react-icons/lu";
import ExploreFilters from "../components/services-explore/ExploreFilters";
import ServiceOfferCard from "../components/services-explore/ServiceOfferCard";
import Pagination from "../components/common/Pagination";
import { SkeletonCards, EmptyState, ErrorState } from "../components/common/States";
import { useApi } from "../lib/useApi";
import { CATEGORY_KEYS, categoryLabel } from "../config/categories";
import { CITY_NAMES, formatDate } from "../config/locale";

const PER_PAGE = 8;
const TRENDING = ["صيانة تكييف", "شحن فريون", "تسريب مياه", "تسليك بالوعة", "تركيب سخان", "تنظيف شقة"];
const SORTS = [
  { key: "rating", label: "الأعلى تقييمًا" },
  { key: "price", label: "الأقل سعرًا" },
  { key: "newest", label: "الأحدث" },
];

// كل حالة الصفحة في الرابط (?q=&city=&category=a,b&...) — قابلة للمشاركة والرجوع
const readFilters = (sp, routeCategory) => {
  const fromRoute = routeCategory === "ac" ? "cooling" : routeCategory; // توافق مع الرابط القديم
  const cats = (sp.get("category") || fromRoute || "").split(",").filter((c) => CATEGORY_KEYS.includes(c));
  return {
    q: sp.get("q") || "",
    city: CITY_NAMES.includes(sp.get("city")) ? sp.get("city") : "",
    category: cats,
    minPrice: sp.get("minPrice") || "",
    maxPrice: sp.get("maxPrice") || "",
    minRating: sp.get("minRating") || "",
    instant: sp.get("instant") === "1",
    verified: sp.get("verified") === "1",
    sort: SORTS.some((s) => s.key === sp.get("sort")) ? sp.get("sort") : "rating",
    page: Math.max(1, Number(sp.get("page")) || 1),
    date: sp.get("date") || "",
  };
};

const toParams = (f) => {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.city) p.set("city", f.city);
  if (f.category.length) p.set("category", f.category.join(","));
  if (f.minPrice) p.set("minPrice", f.minPrice);
  if (f.maxPrice) p.set("maxPrice", f.maxPrice);
  if (f.minRating) p.set("minRating", f.minRating);
  if (f.instant) p.set("instant", "1");
  if (f.verified) p.set("verified", "1");
  if (f.sort !== "rating") p.set("sort", f.sort);
  if (f.page > 1) p.set("page", String(f.page));
  if (f.date) p.set("date", f.date);
  return p;
};

// استكشاف خدمات وحرفيي مهارتي (شاشة 2) — GET /api/catalog
export default function ServicesExplore() {
  const { category: routeCategory } = useParams();
  const [sp] = useSearchParams();
  const navigate = useNavigate();
  const filters = readFilters(sp, routeCategory);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [search, setSearch] = useState({ q: filters.q, city: filters.city });

  const apiParams = toParams({ ...filters, date: "" });
  apiParams.set("limit", String(PER_PAGE));
  const { data, loading, error, reload } = useApi(`/api/catalog?${apiParams}`, "تعذر تحميل الخدمات");

  // أي تغيير يكتب الرابط من جديد على /services (التصنيف بيتنقل لـ ?category=)
  const go = (patch) => {
    const next = { ...filters, page: 1, ...patch };
    const qs = toParams(next).toString();
    navigate(`/services${qs ? `?${qs}` : ""}`);
  };

  const items = data?.items || [];
  const total = data?.total || 0;
  const heading = filters.category.length === 1 ? categoryLabel(filters.category[0]) : "استكشف خدمات وحرفيي مهارتي";
  const filterKey = sp.toString() + (routeCategory || "");

  // لو الرابط اتغير من برة (بحث الهيدر مثلًا) خانة البحث تتحدث معاه
  const [prevKey, setPrevKey] = useState(filterKey);
  if (prevKey !== filterKey) {
    setPrevKey(filterKey);
    setSearch({ q: filters.q, city: filters.city });
  }

  const filtersPanel = (
    <ExploreFilters
      key={filterKey}
      value={filters}
      counts={data?.categoryCounts}
      onApply={(draft) => {
        setMobileFilters(false);
        go(draft);
      }}
      onReset={() => {
        setMobileFilters(false);
        setSearch({ q: "", city: "" });
        navigate("/services");
      }}
    />
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 pb-16">
      {/* الرأس + البحث */}
      <section className="bg-[#F0F3FF] dark:bg-slate-900/50 px-4 pt-6 pb-10">
        <div className="max-w-6xl mx-auto space-y-5">
          <nav className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400" aria-label="مسار التنقل">
            <Link to="/" className="hover:text-[#006591] dark:hover:text-sky-300">الرئيسية</Link>
            <LuChevronLeft />
            <span className="text-slate-800 dark:text-slate-200 font-bold">استكشاف الخدمات</span>
          </nav>
          <div>
            <h1 className="text-2xl lg:text-4xl font-extrabold text-[#111C2D] dark:text-slate-100">{heading}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2" aria-live="polite">
              {loading ? "جاري البحث..." : error ? "" : `تم العثور على ${total.toLocaleString("ar-EG")} خدمة متاحة`}
              {filters.date && ` • موعدك المفضل ${formatDate(filters.date, { day: "numeric", month: "long" })}`}
            </p>
          </div>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              go({ q: search.q.trim(), city: search.city });
            }}
            className="bg-white dark:bg-slate-900 rounded-3xl p-2.5 shadow-lg shadow-slate-200/60 dark:shadow-black/30 flex flex-col md:flex-row gap-2"
          >
            <label className="flex-[1.5] flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-sky-600/20 dark:focus-within:ring-sky-400/30">
              <LuSearch className="text-[#006591] dark:text-sky-400 shrink-0" />
              <input
                value={search.q}
                onChange={(e) => setSearch((s) => ({ ...s, q: e.target.value }))}
                placeholder="ابحث باسم الخدمة: تنظيف تكييف، تسليك..."
                className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-500"
                aria-label="اسم الخدمة"
              />
            </label>
            <label className="flex-1 flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-2xl px-4 py-3">
              <LuMapPin className="text-[#006591] dark:text-sky-400 shrink-0" />
              <select
                value={search.city}
                onChange={(e) => setSearch((s) => ({ ...s, city: e.target.value }))}
                className="w-full bg-transparent text-sm font-semibold outline-none cursor-pointer"
                aria-label="المدينة"
              >
                <option value="">كل المدن</option>
                {CITY_NAMES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="px-6 py-3 rounded-2xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer">
              <LuRefreshCw /> تحديث النتائج
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">عمليات بحث رائجة:</span>
            {TRENDING.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setSearch((s) => ({ ...s, q: t }));
                  go({ q: t });
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition ${
                  filters.q === t ? "bg-[#006591] dark:bg-[#0077a8] text-white border-[#006591] dark:border-sky-500" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#006591] dark:hover:border-sky-500"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 mt-8 grid lg:grid-cols-[280px_1fr] gap-8">
        {/* الفلاتر: عمود جانبي على الديسكتوب ونافذة على الموبايل */}
        <aside className="hidden lg:block">{filtersPanel}</aside>
        {mobileFilters && (
          <div className="fixed inset-0 z-[60] bg-black/40 lg:hidden" onClick={() => setMobileFilters(false)}>
            <div
              className="absolute inset-y-0 right-0 w-[88%] max-w-sm bg-[#F7F9FC] dark:bg-slate-950 p-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="mb-3 w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center cursor-pointer"
                aria-label="إغلاق الفلاتر"
              >
                <LuX />
              </button>
              {filtersPanel}
            </div>
          </div>
        )}

        <div className="space-y-6 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFilters(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold cursor-pointer"
            >
              <LuSlidersHorizontal /> الفلاتر
            </button>
            <div className="flex items-center gap-1 bg-white dark:bg-slate-900 rounded-2xl p-1 border border-slate-100 dark:border-slate-800" role="tablist" aria-label="ترتيب النتائج">
              {SORTS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={filters.sort === s.key}
                  onClick={() => go({ sort: s.key })}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                    filters.sort === s.key ? "bg-[#006591] dark:bg-[#0077a8] text-white" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <h2 className="sr-only">نتائج البحث</h2>
          {loading ? (
            <SkeletonCards count={4} className="h-72" grid="grid-cols-1 md:grid-cols-2" />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : items.length === 0 ? (
            <EmptyState
              icon={LuSearchX}
              title="مفيش خدمات مطابقة للبحث ده"
              text="جرّب تشيل بعض الفلاتر أو تبحث بكلمة تانية. وتقدر دايمًا تنشر طلبك ويوصلك عروض من المهنيين."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={() => navigate("/services")} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold cursor-pointer">
                    تفريغ الفلاتر
                  </button>
                  <Link
                    to={`/create-request${filters.category.length === 1 ? `?category=${filters.category[0]}` : ""}`}
                    className="px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold"
                  >
                    انشر طلبك الآن
                  </Link>
                </div>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((s) => (
                  <ServiceOfferCard key={s.id} service={s} date={filters.date} />
                ))}
              </div>
              <Pagination
                page={data.page}
                pages={data.pages}
                total={total}
                perPage={PER_PAGE}
                unit="خدمة"
                onChange={(page) => {
                  go({ page });
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </>
          )}

          <div className="rounded-3xl bg-linear-to-l from-[#006591] to-[#0284c7] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <LuShieldCheck className="text-3xl text-amber-300 shrink-0" />
              <div>
                <h2 className="font-extrabold text-lg">ضمان مهارتي الذهبي المباشر</h2>
                <p className="text-sm text-sky-100 mt-1">فلوسك محجوزة لحد ما تأكد إن الشغل خلص، وضمان 30 يوم على أي خدمة عبر المنصة.</p>
              </div>
            </div>
            <Link to="/terms" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-[#006591] text-sm font-bold whitespace-nowrap">
              تفاصيل الضمان <LuArrowLeft />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
