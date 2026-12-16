import { Link } from "react-router-dom";
import {
  LuHouse,
  LuChevronLeft,
  LuWrench,
  LuMapPin,
  LuCalendar,
  LuUsers,
  LuImage,
  LuBadgeCheck,
} from "react-icons/lu";

// كارت صغير من الأربعة اللي تحت العنوان
const InfoBox = ({ label, icon, children }) => {
  return (
    <div className="bg-[#F0F3FF] rounded-xl px-4 py-3">
      <div className="text-[11px] text-slate-500 mb-1">{label}</div>
      <div className="flex items-center gap-1.5 font-bold text-[#111C2D]">
        {icon}
        {children}
      </div>
    </div>
  );
};

// المسار + ملخص الطلب اللي بنقدم عليه
const OrderSummary = ({ order, orderNumber, currency }) => {
  return (
    <>
      <div className="flex items-center gap-1 text-xs text-slate-500">
        <LuHouse />
        <Link to="/" className="hover:text-[#00658f]">
          الرئيسية
        </Link>
        <LuChevronLeft />
        <Link to="/browse-orders" className="hover:text-[#00658f]">
          طلبات الصيانة
        </Link>
        <LuChevronLeft />
        <span>طلب رقم {orderNumber}</span>
        <LuChevronLeft />
        <span className="font-bold text-[#00658f]">تقديم عرض سعر</span>
      </div>

      <div className="bg-white rounded-3xl shadow-sm p-6 border-r-4 border-orange-500">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-5">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-100 text-[#00658f] flex items-center justify-center text-xl shrink-0">
              <LuWrench />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                <span className="bg-sky-100 text-[#00658f] px-2.5 py-0.5 rounded-full">
                  {order.categoryName}
                </span>
                {order.urgent && (
                  <span className="bg-red-50 text-red-600 px-2.5 py-0.5 rounded-full">
                    ● عاجل
                  </span>
                )}
                <span className="text-slate-500">طلب {orderNumber}</span>
              </div>
              <h1 className="text-xl font-bold text-[#111C2D]">
                {order.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2">
            <div className="w-10 h-10 rounded-full bg-sky-50 text-[#00658f] font-bold flex items-center justify-center">
              {order.client.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-1 text-sm font-bold text-slate-800">
                {order.client.name}
                <LuBadgeCheck className="text-[#00658f]" />
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500">
                <LuMapPin />
                {order.location}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <InfoBox label="الميزانية المقترحة من العميل">
            <span className="text-xl text-[#00658f]">{order.budgetMax}</span>
            <span className="text-xs text-slate-500 font-normal">
              {currency}
            </span>
          </InfoBox>
          <InfoBox
            label="الموعد المطلوب للزيارة"
            icon={<LuCalendar className="text-orange-500" />}
          >
            {order.time}
          </InfoBox>
          <InfoBox
            label="العروض المقدمة حاليا"
            icon={<LuUsers className="text-orange-500" />}
          >
            {order.offers === 0
              ? "لا توجد عروض بعد"
              : order.offers + " فنيين قدموا عروضا"}
          </InfoBox>
          <InfoBox
            label="حالة معاينة الموقع"
            icon={<LuImage className="text-[#00658f]" />}
          >
            {order.images.length > 0
              ? "مرفق " + order.images.length + " صور للمشكلة"
              : "لا توجد صور مرفقة"}
          </InfoBox>
        </div>
      </div>
    </>
  );
};

export default OrderSummary;
