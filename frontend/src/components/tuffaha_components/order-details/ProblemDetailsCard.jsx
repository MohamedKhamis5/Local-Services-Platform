import { base } from "../../../services/api";
import { useState } from "react";
import {
  LuWrench,
  LuWallet,
  LuCalendar,
  LuImage,
  LuZoomIn,
  LuX,
} from "react-icons/lu";

const categoryShortLabels = {
  plumbing: "سباكة وتمديدات",
  electricity: "كهرباء وإنارة",
  cooling: "تكييف وتبريد",
  carpentry: "نجارة وأثاث",
  paint: "دهان وديكورات",
  devices: "أجهزة منزلية",
};

const formatImageUrl = (imgPath) => {
  if (!imgPath) return null;
  return imgPath.startsWith("http")
    ? imgPath
    : `${base}${imgPath.replace(/\\/g, "/")}`;
};

const ProblemDetailsCard = ({ order }) => {
  const [previewImg, setPreviewImg] = useState(null);

  const formattedDate = order.date
    ? new Date(order.date).toLocaleDateString("ar-EG", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "اليوم";

  const rawImages =
    Array.isArray(order.images) && order.images.length > 0
      ? order.images
      : order.image
      ? [order.image]
      : [];

  const imageUrls = rawImages.map(formatImageUrl).filter(Boolean);

  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-5"
    >
      {/* الهيدر */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3 text-right">
          <div className="w-10 h-10 rounded-2xl bg-sky-50 text-[#0284c7] flex items-center justify-center shrink-0">
            <LuWrench className="text-lg" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              تفاصيل العطل والمشكلة
            </h2>
            <p className="text-xs text-slate-400">
              الوصف المقدم من العميل لتوضيح العطل
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-sky-50 text-[#025988] text-xs font-bold">
            {categoryShortLabels[order.category] || "صيانة عامة"}
          </span>
          {order.isUrgent && (
            <span className="px-3 py-1 rounded-full bg-orange-50 text-[#ff6b00] text-xs font-extrabold">
              أولوية عاجلة
            </span>
          )}
        </div>
      </div>

      {/* نص وصف المشكلة */}
      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-right bg-slate-50/60 p-4 rounded-2xl border border-slate-100">
        {order.description}
      </p>

      {/* الميزانية والموعد */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-right">
            <div className="w-10 h-10 rounded-xl bg-sky-100/70 text-[#025988] flex items-center justify-center shrink-0">
              <LuWallet className="text-lg" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400">الميزانية المتوقعة</div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900">
                {isNaN(Number(order.budget))
                  ? order.budget
                  : `${order.budget} ج.م`}
              </div>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-600 shrink-0">
            سعر استرشادي
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-right">
            <div className="w-10 h-10 rounded-xl bg-orange-100/70 text-[#ff6b00] flex items-center justify-center shrink-0">
              <LuCalendar className="text-lg" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400">
                الموعد المفضل للزيارة
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                {formattedDate}
              </div>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-[#ff6b00] text-[11px] font-bold shrink-0">
            {order.time?.split("(")[0].trim() || "مرن"}
          </span>
        </div>
      </div>

      {/* معاينة الصور المرفقة */}
      <div className="pt-1 text-right">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-extrabold text-slate-800">
            معاينة الصور المرفقة من الموقع ({imageUrls.length}{" "}
            {imageUrls.length === 1 ? "صورة" : "صور"})
          </h3>
          {imageUrls.length > 0 && (
            <span className="text-[11px] text-slate-400">
              اضغط على أي صورة لتكبيرها
            </span>
          )}
        </div>

        {imageUrls.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {imageUrls.map((url, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPreviewImg(url)}
                className="relative h-32 rounded-2xl overflow-hidden border border-slate-200 group cursor-pointer"
              >
                <img
                  src={url}
                  alt={`${order.title} - ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <LuZoomIn className="text-xl" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 flex items-center gap-2.5 text-xs text-slate-400">
            <LuImage className="text-base shrink-0" />
            <span>لم يتم إرفاق صور توضيحية مع هذا الطلب.</span>
          </div>
        )}
      </div>

      {/* Lightbox لتكبير الصورة */}
      {previewImg && (
        <div
          onClick={() => setPreviewImg(null)}
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full"
          >
            <button
              type="button"
              onClick={() => setPreviewImg(null)}
              className="absolute -top-10 left-0 text-white hover:text-orange-400 flex items-center gap-1 text-xs font-bold cursor-pointer"
            >
              <LuX size={20} />
              <span>إغلاق</span>
            </button>
            <img
              src={previewImg}
              alt="معاينة"
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProblemDetailsCard;