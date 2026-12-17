import { Link } from "react-router-dom";
import {
  LuCheck,
  LuClock,
  LuMapPin,
  LuShieldCheck,
  LuHeadset,
  LuPhone,
  LuInfo,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { PHONE_URL, WHATSAPP_URL } from "../../../config/contact";

const OrderDetailsSidebar = ({ order, offersCount }) => {
  const status = order.status || "open";

  // تحديد حالة كل خطوة في الجدول الزمني بناءً على حالة الطلب الفعلية
  const steps = [
    {
      title: "1. تم نشر الطلب بنجاح",
      subtitle: "تم التحقق من البيانات ونشر الطلب للفنيين",
      state: "done",
    },
    {
      title: "2. استقبال العروض",
      subtitle:
        status === "open"
          ? `تم استلام ${offersCount} عروض منافسة حتى الآن`
          : `تم اختيار عرض ${order.technicianName || "الفني"}`,
      state: status === "open" ? "active" : "done",
      badge: status === "open" ? "المرحلة الحالية" : null,
    },
    {
      title: "3. حضور الفني وفحص العطل",
      subtitle:
        status === "scheduled" || status === "in_progress"
          ? `الفني المعتمد: ${order.technicianName || "مجدول"}`
          : "تحديد موعد الزيارة وبدء التنفيذ",
      state:
        status === "completed"
          ? "done"
          : status === "scheduled" || status === "in_progress"
          ? "active"
          : "pending",
      badge:
        status === "scheduled" || status === "in_progress"
          ? "المرحلة الحالية"
          : null,
    },
    {
      title: "4. تأكيد الإنجاز وتحرير المبلغ",
      subtitle: "يتم الدفع للفني بعد رضاك وتفعيل الضمان",
      state: status === "completed" ? "done" : "pending",
    },
  ];

  return (
    <aside dir="rtl" className="space-y-6 lg:sticky lg:top-20">
      {/* 1. حالة الطلب والجدول الزمني */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs text-right">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            حالة الطلب والجدول الزمني
          </h2>
          <LuClock className="text-sky-500 dark:text-sky-400 text-lg" />
        </div>

        <div className="space-y-5 relative before:content-[''] before:absolute before:top-3 before:bottom-3 before:right-3.5 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-700">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-3.5 pr-0.5">
              {/* دائرة الحالة */}
              {step.state === "done" && (
                <span className="relative z-10 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <LuCheck className="text-xs stroke-[3]" />
                </span>
              )}
              {step.state === "active" && (
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#0369a1] text-white flex items-center justify-center shrink-0 mt-0.5 ring-4 ring-sky-100 dark:ring-sky-500/25">
                  <span className="w-2 h-2 rounded-full bg-white dark:bg-slate-900" />
                </span>
              )}
              {step.state === "pending" && (
                <span className="relative z-10 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 mt-0.5" />
              )}

              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    className={`text-xs sm:text-sm font-extrabold ${
                      step.state === "pending"
                        ? "text-slate-600 dark:text-slate-400"
                        : step.state === "active"
                        ? "text-[#025988] dark:text-sky-400"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {step.title}
                  </h3>
                  {step.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 text-[10px] font-bold">
                      {step.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {step.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. موقع الصيانة المحدد */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs text-right space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LuMapPin className="text-[#0284c7] dark:text-sky-400 text-lg" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              موقع الصيانة المحدد
            </h2>
          </div>
          <Link
            to="/create-request"
            className="text-xs font-bold text-[#0369a1] dark:text-sky-400 hover:underline"
          >
            تعديل
          </Link>
        </div>

        {/* خريطة مصغرة */}
        <div className="relative h-28 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-gradient-to-l from-sky-100/70 dark:from-sky-500/15 via-slate-100 dark:via-slate-800 to-emerald-50/70 dark:to-emerald-500/10 flex flex-col items-center justify-center p-3 text-center">
          <div className="w-8 h-8 rounded-full bg-[#025988] dark:bg-[#0077a8] text-white flex items-center justify-center shadow-sm mb-1">
            <LuMapPin className="text-base" />
          </div>
          <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
            {order.location}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
          <LuInfo className="text-sky-500 dark:text-sky-400 text-sm shrink-0 mt-0.5" />
          <span>
            سيتم مشاركة الموقع الدقيق ورقم الهاتف مع الفني فور قبولك لأحد
            العروض.
          </span>
        </div>
      </div>

      {/* 3. ضمان حماية العميل 100% */}
      <div className="rounded-3xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/25 p-6 shadow-xs text-right space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-xl" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
              ضمان حماية العميل 100%
            </h2>
            <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
              حماية مالية كاملة للطرفين
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          لا يتم تسليم أي مبالغ مالية للفني إلا بعد حضور الفني وتنفيذ الإصلاح
          بنجاح وتأكيدك التام على جودة الأداء وعدم وجود تسريبات.
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-300">
          <span className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900/80">
            ✓ دفع آمن 100%
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900/80">
            ✓ كفالة عمل 30 يوماً
          </span>
        </div>
      </div>

      {/* 4. هل تحتاج مساعدة عاجلة؟ */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5 shadow-xs text-right space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-[#ff6b00] flex items-center justify-center shrink-0">
            <LuHeadset className="text-lg" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
              هل تحتاج مساعدة عاجلة؟
            </h3>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              فريق خدمة العملاء متاح لمساعدتك على مدار الساعة
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={PHONE_URL}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-bold transition"
          >
            <LuPhone className="text-sm" />
            <span>اتصال للدعم</span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-bold transition"
          >
            <FaWhatsapp className="text-sm" />
            <span>واتساب فوري</span>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default OrderDetailsSidebar;