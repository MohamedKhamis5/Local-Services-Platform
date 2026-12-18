/*
 * المكون (Component): ProviderProfile
 * الوصف (Purpose): يعرض ملف المهني وبياناته وخدماته وأعماله وتقييماته عبر معرّف المسار.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id
 * نقاط مهمة للشرح (Key Notes): props: ProviderProfile(user)؛ hooks: useParams, useApi, useState, useEffect؛ API: /api/providers/${…}, /api/providers/${…}/reviews؛ مكونات: ProfileHero, AboutTab, ServicesTab, PortfolioTab, BookingSidebar, ReviewsList؛ تفاعلات: onRetry, onClick.
 */
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LuChevronLeft, LuUserX } from "react-icons/lu";
import ProfileHero from "./ProfileHero";
import AboutTab from "./AboutTab";
import ServicesTab from "./ServicesTab";
import PortfolioTab from "./PortfolioTab";
import BookingSidebar from "./BookingSidebar";
import ReviewsList from "../shared/ReviewsList";
import { LoadingState, EmptyState, ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";
import { isProRole } from "../../../lib/api";
import { setPageTitle } from "../../../lib/pageMeta";


export default function ProviderProfile({ user }) {
  const { id } = useParams();
  const { data, loading, error, status, reload } = useApi(`/api/providers/${id}`, "تعذر تحميل ملف المهني");
  const [tab, setTab] = useState("about");
  const name = data?.provider?.name;

  useEffect(() => {
    if (name) setPageTitle(name);
  }, [name]);

  if (loading) return <LoadingState text="جاري تحميل ملف المهني..." className="min-h-screen" />;
  if (error) {
    return (
      <div dir="rtl" className="max-w-3xl mx-auto px-4 py-16">
        {status === 404 || status === 400 ?
        <EmptyState
          icon={LuUserX}
          titleAs="h1"
          title="المهني غير موجود أو غير متاح حاليًا"
          text="ممكن يكون الحساب لسه تحت المراجعة أو تم إيقافه. تقدر تستكشف مهنيين تانيين."
          action={<Link to="/services" className="px-5 py-2.5 rounded-xl bg-[#006591] dark:bg-[#0077a8] text-white text-sm font-bold">استكشاف الخدمات</Link>}
        /> :

        <ErrorState message={error} onRetry={reload} />
        }
      </div>);

  }

  const { provider, metrics, services, portfolio, reviewsSummary } = data;
  const viewer = !user?._id ? "guest" : user._id === provider.id ? "self" : user.role === "customer" ? "customer" : isProRole(user.role) || user.role === "admin" ? "other" : "customer";
  const tabs = [
  { key: "about", label: "نبذة عن المهني" },
  { key: "services", label: `الخدمات والأسعار (${services.length})` },
  { key: "portfolio", label: `معرض الأعمال (${portfolio.length})` },
  { key: "reviews", label: `التقييمات الموثقة (${reviewsSummary.count})` }];


  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 pb-16">
      <div className="max-w-6xl mx-auto px-4 pt-6 space-y-6">
        <nav className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400" aria-label="مسار التنقل">
          <Link to="/" className="hover:text-[#006591] dark:hover:text-sky-300">الرئيسية</Link>
          <LuChevronLeft />
          <Link to="/services" className="hover:text-[#006591] dark:hover:text-sky-300">استكشاف الخدمات</Link>
          <LuChevronLeft />
          <span className="text-slate-800 dark:text-slate-200 font-bold truncate">{provider.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          <div className="space-y-6 min-w-0">
            <ProfileHero provider={provider} metrics={metrics} />

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex flex-nowrap overflow-x-auto scrollbar-hide border-b border-slate-100 dark:border-slate-800 px-2" role="tablist" aria-label="أقسام الملف">
                {tabs.map((t) =>
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.key}
                  onClick={() => setTab(t.key)}
                  className={`shrink-0 px-4 py-4 text-sm font-bold whitespace-nowrap border-b-2 -mb-px cursor-pointer transition ${
                  tab === t.key ? "border-[#006591] dark:border-sky-500 text-[#006591] dark:text-sky-400" : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"}`
                  }
                >
                    {t.label}
                  </button>
                )}
              </div>
              <div className="p-5 sm:p-6" role="tabpanel">
                {tab === "about" && <AboutTab provider={provider} services={services} />}
                {tab === "services" && <ServicesTab services={services} canBook={viewer === "guest" || viewer === "customer"} />}
                {tab === "portfolio" && <PortfolioTab projects={portfolio} />}
                {tab === "reviews" &&
                <ReviewsList endpoint={`/api/providers/${provider.id}/reviews`} loggedIn={Boolean(user?._id) && viewer !== "self"} />
                }
              </div>
            </div>
          </div>

          <BookingSidebar provider={provider} services={services} viewer={viewer} />
        </div>
      </div>
    </div>);

}