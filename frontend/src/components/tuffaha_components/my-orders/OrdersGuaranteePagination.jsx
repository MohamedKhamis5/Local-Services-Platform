/*
 * المكون (Component): OrdersGuaranteePagination
 * الوصف (Purpose): يعرض توضيح الضمان وأدوات الانتقال بين صفحات قائمة الطلبات.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders
 * نقاط مهمة للشرح (Key Notes): props: OrdersGuaranteePagination(currentPage,totalPages,onPageChange,showingFrom,showingTo,totalItems)؛ تفاعلات: onClick.
 */
import { Link } from "react-router-dom";
import {
  LuShieldCheck,
  LuArrowLeft,
  LuChevronRight,
  LuChevronLeft } from
"react-icons/lu";

const OrdersGuaranteePagination = ({
  currentPage,
  totalPages,
  onPageChange,
  showingFrom,
  showingTo,
  totalItems
}) => {
  return (
    <div dir="rtl" className="mt-8 space-y-6">
      
      <div className="rounded-3xl bg-gradient-to-l from-[#025988] to-[#0369a1] text-white p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4 text-right">
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-2xl text-emerald-300" />
          </div>
          <div>
            <h3 className="text-base font-extrabold">
              حماية وضمان مهارتي لكل طلب
            </h3>
            <p className="text-xs text-white/85 mt-1 leading-relaxed">
              جميع الحرفيين يخضعون للتحقق الأمني، مع ضمان إصلاح مجاني لمدة تصل
              إلى 30 يوماً على كافة الخدمات المنفذة.
            </p>
          </div>
        </div>

        <Link
          to="/terms"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 hover:text-amber-200 shrink-0 self-end md:self-center"
        >
          <span>شروط وسياسة الضمان</span>
          <LuArrowLeft className="text-sm" />
        </Link>
      </div>

      
      {totalItems > 0 &&
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <p>
            عرض{" "}
            <strong className="text-slate-800 dark:text-slate-200">
              {showingFrom} - {showingTo}
            </strong>{" "}
            من إجمالي <strong className="text-slate-800 dark:text-slate-200">{totalItems}</strong>{" "}
            طلبات صيانة
          </p>

          <div className="flex items-center gap-1.5">
            <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="الصفحة السابقة"
            className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
              <LuChevronRight />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) =>
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`الصفحة ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`w-8 h-8 rounded-lg text-xs font-extrabold transition cursor-pointer ${
            currentPage === page ?
            "bg-[#025988] dark:bg-[#0077a8] text-white shadow-xs" :
            "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`
            }
          >
                {page}
              </button>
          )}

            <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="الصفحة التالية"
            className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
              <LuChevronLeft />
            </button>
          </div>
        </div>
      }
    </div>);

};

export default OrdersGuaranteePagination;