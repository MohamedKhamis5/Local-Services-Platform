/*
 * المكون (Component): OrderSummary
 * الوصف (Purpose): يعرض ملخصًا رقميًا أو إحصائيًا لحالة البيانات الحالية.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: OrderSummary(order,orderNumber).
 */
import { Link } from "react-router-dom";
import {
  LuHouse,
  LuChevronLeft,
  LuWrench,
  LuMapPin,
  LuCalendar,
  LuUsers,
  LuImage,
  LuBadgeCheck } from
"react-icons/lu";


const InfoBox = ({ label, icon, children }) => {
  return (
    <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3">
      <div className="text-[11px] text-slate-600 dark:text-slate-400 mb-1">{label}</div>
      <div className="flex items-center gap-1.5 font-bold text-[#111C2D] dark:text-slate-100">
        {icon}
        {children}
      </div>
    </div>);

};


const OrderSummary = ({ order, orderNumber }) => {
  return (
    <>
      <div className="flex flex-wrap items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
        <LuHouse />
        <Link to="/" className="hover:text-[#00658f] dark:hover:text-sky-300">الرئيسية</Link>
        <LuChevronLeft />
        <Link to="/browse-orders" className="hover:text-[#00658f] dark:hover:text-sky-300">طلبات الصيانة</Link>
        <LuChevronLeft />
        <span>طلب رقم {orderNumber}</span>
        <LuChevronLeft />
        <span className="font-bold text-[#00658f] dark:text-sky-400">تقديم عرض سعر</span>
      </div>

      <div className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 sm:p-6 border-r-4 border-orange-500">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-5">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 flex items-center justify-center text-xl shrink-0">
              <LuWrench />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                <span className="bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 px-2.5 py-0.5 rounded-full">
                  {order.categoryName}
                </span>
                {order.urgent &&
                <span className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 px-2.5 py-0.5 rounded-full">
                    ● عاجل
                  </span>
                }
                <span className="text-slate-600 dark:text-slate-400">طلب {orderNumber}</span>
              </div>
              <h1 className="text-xl font-bold text-[#111C2D] dark:text-slate-100 break-words">{order.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2">
            <div className="w-10 h-10 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 font-bold flex items-center justify-center">
              {order.client.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-200">
                {order.client.name}
                {order.client.verified && <LuBadgeCheck className="text-[#00658f] dark:text-sky-400" />}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
                <LuMapPin />
                {order.location}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <InfoBox label="الميزانية المقترحة من العميل">
            <span className="text-xl text-[#00658f] dark:text-sky-400">{order.budgetText}</span>
          </InfoBox>
          <InfoBox label="الموعد المطلوب للزيارة" icon={<LuCalendar className="text-orange-500" />}>
            {order.time}
          </InfoBox>
          <InfoBox label="العروض المقدمة حاليا" icon={<LuUsers className="text-orange-500" />}>
            {order.offers === 0 ? "لا توجد عروض بعد" : order.offers + " فنيين قدموا عروضا"}
          </InfoBox>
          <InfoBox label="حالة معاينة الموقع" icon={<LuImage className="text-[#00658f] dark:text-sky-400" />}>
            {order.images.length > 0 ?
            "مرفق " + order.images.length + " صور للمشكلة" :
            "لا توجد صور مرفقة"}
          </InfoBox>
        </div>

        {order.video &&
        <video src={order.video} controls preload="metadata" className="mt-4 w-full max-h-72 rounded-2xl bg-slate-900" />
        }
      </div>
    </>);

};

export default OrderSummary;