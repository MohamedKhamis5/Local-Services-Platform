import { useState } from "react";
import {
  LuCalendar,
  LuInfo,
  LuMapPin,
  LuNavigation,
  LuShieldCheck,
  LuLock,
  LuCreditCard,
  LuWallet,
  LuCheck,
} from "react-icons/lu";

import { PAYMENT_METHODS } from "../../../config/locale";

// طرق الدفع المصرية (قرار 5: محاكاة — الإلكتروني يُحجز بضمان مهارتي)
const paymentMethods = [
  {
    key: "meeza",
    title: PAYMENT_METHODS.meeza,
    subtitle: "الدفع الفوري الآمن",
    badge: "ميزة",
    icon: <LuCreditCard className="text-lg text-[#025988] dark:text-sky-400" />,
  },
  {
    key: "card",
    title: PAYMENT_METHODS.card,
    subtitle: "Visa / Mastercard",
    badge: "VISA",
    icon: <LuCreditCard className="text-lg text-slate-600 dark:text-slate-300" />,
  },
  {
    key: "wallet",
    title: PAYMENT_METHODS.wallet,
    subtitle: "فودافون كاش / اتصالات كاش / إنستاباي",
    badge: "محفظة",
    icon: <LuWallet className="text-lg text-slate-600 dark:text-slate-300" />,
  },
  {
    key: "cash",
    title: PAYMENT_METHODS.cash,
    subtitle: "نقدًا للفني بعد الانتهاء",
    badge: "نقدي",
    icon: <LuWallet className="text-lg text-slate-600 dark:text-slate-300" />,
  },
];

const CheckoutFormColumn = ({
  visitDate,
  setVisitDate,
  visitTime,
  setVisitTime,
  notes,
  setNotes,
  location,
  setLocation,
  paymentMethod,
  setPaymentMethod,
}) => {
  const [editingTime, setEditingTime] = useState(false);
  const [editingAddress, setEditingAddress] = useState(false);

  const formattedDate = visitDate
    ? new Date(visitDate).toLocaleDateString("ar-EG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "اليوم";

  return (
    <div dir="rtl" className="space-y-6">
      {/* 1. تفاصيل الموعد والوصول */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LuCalendar className="text-[#0284c7] dark:text-sky-400 text-lg" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              تفاصيل الموعد والوصول
            </h2>
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 text-[11px] font-bold">
            مؤكد ومجدول
          </span>
        </div>

        {/* بطاقة عرض الموعد المحدد */}
        <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-right">
            <div className="w-12 h-12 rounded-2xl bg-[#025988] dark:bg-[#0077a8] text-white flex flex-col items-center justify-center shrink-0">
              <span className="text-[10px] opacity-80">زيارة</span>
              <span className="text-sm font-extrabold">
                {visitDate ? visitDate.slice(-2) : "اليوم"}
              </span>
            </div>

            <div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {formattedDate}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{visitTime}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEditingTime((v) => !v)}
            className="text-xs font-extrabold text-[#0369a1] dark:text-sky-400 hover:underline cursor-pointer"
          >
            {editingTime ? "حفظ الموعد" : "تغيير الموعد والوقت"}
          </button>
        </div>

        {editingTime && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-sky-50/50 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/25">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                تاريخ الزيارة
              </label>
              <input aria-label="تاريخ الزيارة"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                الفترة الزمنية
              </label>
              <input aria-label="الفترة الزمنية"
                type="text"
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs"
              />
            </div>
          </div>
        )}

        {/* تنبيه فترة السماح */}
        <div className="p-3 rounded-xl bg-sky-50/60 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/25 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <LuInfo className="text-[#0284c7] dark:text-sky-400 text-base shrink-0" />
          <span>
            فترة سماح الوصول: يلتزم الفني بالحضور في الموعد المحدد بمرونة 15
            دقيقة.
          </span>
        </div>

        {/* تعليمات إضافية للفني */}
        <div className="text-right">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
              تعليمات إضافية للفني عند الوصول
            </label>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">اختياري</span>
          </div>
          <textarea aria-label="تعليمات إضافية للفني عند الوصول"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="مثال: رقم المبنى، الدور، رمز البوابة الإلكترونية، أو الاتصال قبل الوصول..."
            className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/60 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500 transition"
          />
        </div>
      </section>

      {/* 2. موقع الصيانة وتأكيد العنوان */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LuMapPin className="text-[#0284c7] dark:text-sky-400 text-lg" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              موقع الصيانة وتأكيد العنوان
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setEditingAddress((v) => !v)}
            className="text-xs font-extrabold text-[#0369a1] dark:text-sky-400 hover:underline cursor-pointer"
          >
            {editingAddress ? "حفظ العنوان" : "تغيير العنوان"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 text-right space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 text-[11px] font-bold">
                العنوان الرئيسي
              </span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400">معتمد للزيارة</span>
            </div>

            {editingAddress ? (
              <input
                aria-label="عنوان الزيارة"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500"
              />
            ) : (
              <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
                {location}
              </p>
            )}

            <p className="text-xs text-slate-600 dark:text-slate-400">
              سيتم إرسال الموقع الدقيق للفني فور إتمام تأكيد الحجز.
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="h-28 rounded-2xl bg-linear-to-l from-sky-100/80 dark:from-sky-500/15 via-slate-100 dark:via-slate-800 to-emerald-50/80 dark:to-emerald-500/10 border border-slate-200/80 dark:border-slate-700 flex flex-col items-center justify-center p-3 text-center">
              <div className="w-8 h-8 rounded-full bg-[#C2410C] text-white flex items-center justify-center shadow-sm mb-1">
                <LuNavigation className="text-sm" />
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-white dark:bg-slate-900 text-[11px] font-bold text-slate-700 dark:text-slate-300 shadow-2xs">
                موقع الخدمة المعتمد
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. طريقة الدفع والضمان المالي */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LuCreditCard className="text-[#0284c7] dark:text-sky-400 text-lg" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              طريقة الدفع والضمان المالي
            </h2>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
            <LuLock className="text-xs" />
            <span>دفع مشفر 100%</span>
          </span>
        </div>

        {/* صندوق نظام الدفع المحفوظ */}
        <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/25 flex items-start gap-3 text-right">
          <div className="w-9 h-9 rounded-xl bg-[#0284c7] text-white flex items-center justify-center shrink-0 mt-0.5">
            <LuShieldCheck className="text-lg" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
              نظام الدفع المحفوظ والضمان المالي
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
              يُحفظ المبلغ في حساب وسيط موثق ولا يتم تحويله للفني إلا بعد
              إتمام الخدمة وتأكيد رضاك التام.
            </p>
          </div>
        </div>

        {/* شبكة خيارات الدفع */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {paymentMethods.map((method) => {
            const selected = paymentMethod === method.key;
            return (
              <button
                key={method.key}
                type="button"
                onClick={() => setPaymentMethod(method.key)}
                className={`p-3.5 rounded-2xl border text-right transition cursor-pointer flex items-center justify-between gap-3 ${
                  selected
                    ? "bg-sky-50/70 dark:bg-sky-500/10 border-2 border-[#0284c7] dark:border-sky-500"
                    : "bg-slate-50/60 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 flex items-center justify-center shrink-0">
                    {method.icon}
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {method.title}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {method.subtitle}
                    </div>
                  </div>
                </div>

                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    selected
                      ? "bg-[#0369a1] text-white"
                      : "border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900"
                  }`}
                >
                  {selected && <LuCheck className="text-xs" />}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default CheckoutFormColumn;