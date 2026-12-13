import { Link } from "react-router-dom";
import {
  LuChevronLeft,
  LuArrowRight,
  LuShieldCheck,
  LuSparkles,
} from "react-icons/lu";

const CompareHeaderBanner = ({
  order,
  totalOffers,
  showAll,
  setShowAll,
}) => {
  const shortCode = `#MH-${String(order._id).slice(-4).toUpperCase()}`;

  return (
    <div dir="rtl" className="mb-6 space-y-4">
      {/* شريط المسار وزر العودة */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 flex-wrap">
          <Link to="/" className="hover:text-[#0284c7] transition-colors">
            الرئيسية
          </Link>
          <LuChevronLeft className="text-xs" />
          <Link to="/orders" className="hover:text-[#0284c7] transition-colors">
            طلباتي
          </Link>
          <LuChevronLeft className="text-xs" />
          <Link
            to={`/orders/${order._id}`}
            className="hover:text-[#0284c7] transition-colors"
          >
            طلب رقم {shortCode}
          </Link>
          <LuChevronLeft className="text-xs" />
          <span className="font-bold text-[#0284c7]">مقارنة عروض الأسعار</span>
        </nav>

        <Link
          to={`/orders/${order._id}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-[#025988] hover:border-sky-200 transition"
        >
          <LuArrowRight className="text-sm" />
          <span>العودة لصفحة الطلب</span>
        </Link>
      </div>

      {/* العنوان الرئيسي وأزرار التبديل */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-right">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              مقارنة عروض الأسعار الواردة
            </h1>
            <span className="px-3 py-1 rounded-full bg-sky-100/80 text-[#025988] text-xs font-extrabold">
              {totalOffers} عروض متنافسة
            </span>
            <span className="font-mono text-xs font-bold text-slate-400">
              {shortCode}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            قارن بين عروض الفنيين المعتمدين واختر العرض الأنسب من حيث السعر
            والتقييم وسرعة الوصول.
          </p>
        </div>

        {totalOffers > 3 && (
          <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1 self-start md:self-center shrink-0">
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                !showAll
                  ? "bg-[#025988] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              أفضل 3 عروض
            </button>
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                showAll
                  ? "bg-[#025988] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              عرض الكل ({totalOffers})
            </button>
          </div>
        )}
      </div>

      {/* بنر ضمان حماية المشتري (Escrow Protection) */}
      <div className="rounded-2xl bg-gradient-to-l from-sky-50 via-cyan-50/70 to-emerald-50/60 border border-sky-200/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 text-right">
          <div className="w-10 h-10 rounded-xl bg-[#025988] text-white flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-xl" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-900">
              <span>ضمان حماية المشتري والضمان الذهبي (Escrow Protection)</span>
              <LuSparkles className="text-amber-500 text-sm" />
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
              يحتفظ نظام مهارتي بالمبلغ بأمان ولا يُحوّل للفني إلا بعد حضوره
              وإتمام الخدمة وموافقتك التامة مع كفالة 30 يوماً.
            </p>
          </div>
        </div>

        <Link
          to="/terms"
          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#025988] hover:underline shrink-0 self-end sm:self-center"
        >
          <LuShieldCheck className="text-sm" />
          <span>فحص شروط الضمان</span>
        </Link>
      </div>
    </div>
  );
};

export default CompareHeaderBanner;