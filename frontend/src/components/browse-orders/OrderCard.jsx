import { api } from "../../services/api";
import {
  LuZap,
  LuClock,
  LuMapPin,
  LuCalendar,
  LuTag,
  LuMessageSquareText,
  LuFileText,
} from "react-icons/lu";
import { FaStar } from "react-icons/fa";

// تحويل الدقايق لنص (منذ 25 دقيقة / منذ ساعتين)
const timeAgo = (minutes) => {
  if (minutes < 60) return "منذ " + minutes + " دقيقة";
  const hours = Math.floor(minutes / 60);
  if (hours === 1) return "منذ ساعة";
  if (hours === 2) return "منذ ساعتين";
  return "منذ " + hours + " ساعات";
};

// أول حرفين من الاسم (س.م)
const initials = (name) => {
  const parts = name.split(" ");
  return parts.map((p) => p.charAt(0)).join(".");
};

// كارت الطلب الواحد
const OrderCard = ({ order, currency, onQuote }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">
      {/* الصف الأول: التاجات + الميزانية */}
      <div className="flex justify-between items-start gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {order.urgent && (
            <span className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">
              <LuZap />
              طلب عاجل ومستعجل
            </span>
          )}
          <span className="bg-sky-100 text-[#00658f] px-3 py-1 rounded-full font-semibold">
            {order.categoryName}
          </span>
          {order.tag && (
            <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
              {order.tag}
            </span>
          )}
          <span className="flex items-center gap-1 text-slate-500">
            <LuClock />
            نشر {timeAgo(order.minutesAgo)}
          </span>
        </div>

        <div className="bg-[#F0F3FF] rounded-xl px-4 py-2 text-center shrink-0">
          <div className="text-[11px] text-slate-500">الميزانية المتوقعة</div>
          <div className="text-lg font-bold text-[#8a3b00]">
            {order.budgetMax} {currency}
          </div>
        </div>
      </div>

      {/* العنوان والوصف */}
      <h3 className="text-lg font-bold text-[#111C2D] mb-2">{order.title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">
        {order.description}
      </p>

      {/* التفاصيل */}
      <div className="flex flex-wrap justify-between gap-3 bg-[#F0F3FF] rounded-xl px-4 py-2.5 text-xs text-slate-600 mb-4">
        <span className="flex items-center gap-1">
          <LuMapPin className="text-[#00658f]" />
          {order.location}
        </span>
        <span className="flex items-center gap-1">
          <LuCalendar className="text-[#00658f]" />
          الموعد: {order.time}
        </span>
        <span className="flex items-center gap-1">
          <LuTag className="text-[#00658f]" />
          العروض المقدمة: {order.offers === 0 ? "لا توجد عروض" : order.offers}
        </span>
      </div>

      {/* الصور المرفقة */}
      {order.images.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-slate-500 mb-2">
            الصور المرفقة من العميل ({order.images.length} صور):
          </div>
          <div className="flex gap-2">
            {order.images.map((img) => (
              <img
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
          <div className="w-10 h-10 rounded-full bg-sky-50 text-[#00658f] font-bold text-sm flex items-center justify-center">
            {initials(order.client.name)}
          </div>
          <div>
            <div className="text-sm font-bold text-slate-800">
              {order.client.name}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-500">
              <FaStar className="text-amber-400" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={async () => {
              const text = prompt("اكتب استفسارك للعميل");
              if (text)
                try {
                  await api("messages", "POST", { serviceId: order.id, text });
                  alert("تم إرسال الاستفسار");
                } catch (e) {
                  alert(e.message);
                }
            }}
            type="button"
            className="flex items-center gap-1.5 bg-[#F0F3FF] text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl cursor-pointer hover:bg-sky-100"
          >
            <LuMessageSquareText />
            استفسار سريع
          </button>
          <button
            type="button"
            onClick={() => onQuote(order)}
            className="flex items-center gap-1.5 bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            <LuFileText />
            تقديم عرض سعر
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
