/*
 * المكون (Component): Reviews
 * الوصف (Purpose): يعرض صفحة التقييمات العامة ويستخدم بيانات المستخدم عند تفاعل الزوار.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /reviews
 * نقاط مهمة للشرح (Key Notes): props: Reviews(user)؛ API: /api/reviews/mine؛ مكونات: ReviewsList.
 */
import { Link } from "react-router-dom";
import { LuShieldCheck, LuSearchCheck, LuExternalLink, LuBadgeCheck } from "react-icons/lu";
import ReviewsList from "../shared/ReviewsList";


export default function Reviews({ user }) {
  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 pb-16">
      <section className="bg-[#F0F3FF] dark:bg-slate-900/50 px-4 py-8 lg:py-12">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 text-xs font-bold text-emerald-700 dark:text-emerald-400 shadow-sm">
              <LuBadgeCheck /> تقييمات موثقة 100% بعد اكتمال الخدمة والدفع الآمن
            </span>
            <h1 className="text-2xl lg:text-4xl font-extrabold text-[#111C2D] dark:text-slate-100">تقييمات ومراجعات العملاء</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              كل تقييم هنا من عميل استلم الشغل فعلًا. الرد اللطيف على المراجعات بيزود ثقة العملاء الجداد في ملفك.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
              <LuShieldCheck className="text-[#006591] dark:text-sky-400" /> ضمان مهارتي
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
              <LuSearchCheck className="text-[#006591] dark:text-sky-400" /> فحص دقيق للمحتوى
            </span>
            {user?._id &&
            <Link
              to={`/providers/${user._id}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#006591] dark:bg-[#0077a8] text-white text-xs font-bold"
            >
                <LuExternalLink /> ملفي العام كما يراه العملاء
              </Link>
            }
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 mt-8">
        <ReviewsList endpoint="/api/reviews/mine" mode="owner" loggedIn />
      </div>
    </div>);

}