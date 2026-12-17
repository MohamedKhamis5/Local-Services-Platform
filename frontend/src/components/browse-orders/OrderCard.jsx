import {
  LuZap,
  LuClock,
  LuMapPin,
  LuCalendar,
  LuTag,
  LuFileText,
  LuBadgeCheck,
  LuCircleCheck,
  LuMessageSquareText,
} from "react-icons/lu";

// تحويل الدقايق لنص (منذ 25 دقيقة / منذ ساعتين)
const timeAgo = (minutes) => {
  if (minutes < 60) return "منذ " + minutes + " دقيقة";
  const hours = Math.floor(minutes / 60);
  if (hours === 1) return "منذ ساعة";
  if (hours === 2) return "منذ ساعتين";
  if (hours < 24) return "منذ " + hours + " ساعات";
  const days = Math.floor(hours / 24);
  return days === 1 ? "منذ يوم" : "منذ " + days + " أيام";
};

// أول حرفين من الاسم (أ.م)
const initials = (name = "") =>
  name
    .replace(/\./g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0))
    .join(".");

// كارت الطلب الواحد
const OrderCard = ({ order, onQuote, canQuote = true }) => {
  const client = order.client || { name: "عميل مهارتي" };
  const alreadyQuoted = order.myOfferStatus === "pending";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-6">
      {/* الصف الأول: التاجات + الميزانية */}
      <div className="flex justify-between items-start gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {order.urgent && (
            <span className="flex items-center gap-1 bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400 px-3 py-1 rounded-full font-semibold">
              <LuZap />
              طلب عاجل ومستعجل
            </span>
          )}
          <span className="bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 px-3 py-1 rounded-full font-semibold">
            {order.categoryName}
          </span>
          {order.tag && (
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full">
              {order.tag}
            </span>
          )}
          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <LuClock />
            نشر {timeAgo(order.minutesAgo)}
          </span>
        </div>

        <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-2 text-center shrink-0">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">ميزانية العميل</div>
          <div className="text-lg font-bold text-[#8a3b00] dark:text-orange-300">{order.budgetText}</div>
        </div>
      </div>

      {/* العنوان والوصف */}
      <h2 className="text-lg font-bold text-[#111C2D] dark:text-slate-100 mb-2">{order.title}</h2>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
        {order.description}
      </p>

      {/* التفاصيل */}
      <div className="flex flex-wrap justify-between gap-3 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 mb-4">
        <span className="flex items-center gap-1">
          <LuMapPin className="text-[#00658f] dark:text-sky-400" />
          {order.location}
          {/* المسافة تظهر فقط لو متاحة فعليًا */}
          {order.distance != null && ` (يبعد ${order.distance} كم)`}
        </span>
        <span className="flex items-center gap-1">
          <LuCalendar className="text-[#00658f] dark:text-sky-400" />
          الموعد: {order.time}
        </span>
        <span className="flex items-center gap-1">
          <LuTag className="text-[#00658f] dark:text-sky-400" />
          العروض المقدمة: {order.offers === 0 ? "لا توجد عروض" : order.offers}
        </span>
      </div>

      {/* الصور المرفقة */}
      {order.images.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-slate-600 dark:text-slate-400 mb-2">
            الصور المرفقة من العميل ({order.images.length} صور):
          </div>
          <div className="flex gap-2">
            {order.images.map((img) => (
              <img loading="lazy" decoding="async"
                key={img}
                src={img}
                alt="صورة المشكلة"
                className="w-28 h-20 rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      )}

      {/* العميل + الأزرار */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 font-bold text-sm flex items-center justify-center">
            {initials(client.name)}
          </div>
          <div>
            <div className="flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-200">
              {client.name}
              {client.verified && (
                <LuBadgeCheck className="text-emerald-500 dark:text-emerald-400" title="عميل موثق" />
              )}
            </div>
            {client.note && (
              <div className="text-[11px] text-slate-600 dark:text-slate-400">{client.note}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
        {/* المحادثة لم تُبنَ بعد (بانتظار تصميم شاشة الرسائل) */}
        <button
          type="button"
          disabled
          title="المحادثة مع العميل قريبًا"
          className="flex items-center gap-1.5 bg-[#F0F3FF] dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-semibold px-4 py-2.5 rounded-xl cursor-not-allowed"
        >
          <LuMessageSquareText />
          استفسار سريع (قريبًا)
        </button>
        {alreadyQuoted ? (
          <span className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-bold px-5 py-2.5 rounded-xl">
            <LuCircleCheck />
            تم تقديم عرضك
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onQuote(order)}
            disabled={!canQuote}
            title={canQuote ? "" : "حسابك قيد المراجعة من الإدارة"}
            className="flex items-center gap-1.5 bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer disabled:bg-slate-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            <LuFileText />
            تقديم عرض سعر
          </button>
        )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
