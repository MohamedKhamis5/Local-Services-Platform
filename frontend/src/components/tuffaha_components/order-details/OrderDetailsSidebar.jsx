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
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs text-right">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-extrabold text-slate-900">
            حالة الطلب والجدول الزمني
          </h2>
          <LuClock className="text-sky-500 text-lg" />
        </div>

        <div className="space-y-5 relative before:content-[''] before:absolute before:top-3 before:bottom-3 before:right-3.5 before:w-0.5 before:bg-slate-100">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-3.5 pr-0.5">
              {/* دائرة الحالة */}
              {step.state === "done" && (
                <span className="relative z-10 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <LuCheck className="text-xs stroke-[3]" />
                </span>
              )}
              {step.state === "active" && (
                <span className="relative z-10 w-6 h-6 rounded-full bg-[#0284c7] text-white flex items-center justify-center shrink-0 mt-0.5 ring-4 ring-sky-100">
                  <span className="w-2 h-2 rounded-full bg-white" />
                </span>
              )}
              {step.state === "pending" && (
                <span className="relative z-10 w-6 h-6 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center shrink-0 mt-0.5" />
              )}

              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    className={`text-xs sm:text-sm font-extrabold ${
                      step.state === "pending"
                        ? "text-slate-400"
                        : step.state === "active"
                        ? "text-[#025988]"
                        : "text-slate-900"
                    }`}
                  >
                    {step.title}
                  </h3>
                  {step.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-[#025988] text-[10px] font-bold">
                      {step.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {step.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. موقع الصيانة المحدد */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs text-right space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LuMapPin className="text-[#0284c7] text-lg" />
            <h2 className="text-base font-extrabold text-slate-900">
              موقع الصيانة المحدد
            </h2>
          </div>
          <Link
            to="/create-request"
            className="text-xs font-bold text-[#0284c7] hover:underline"
          >
            تعديل
          </Link>
        </div>

        {/* خريطة مصغرة */}
        <div className="relative h-28 rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-l from-sky-100/70 via-slate-100 to-emerald-50/70 flex flex-col items-center justify-center p-3 text-center">
          <div className="w-8 h-8 rounded-full bg-[#025988] text-white flex items-center justify-center shadow-sm mb-1">
            <LuMapPin className="text-base" />
          </div>
          <span className="text-xs font-extrabold text-slate-800">
            {order.location}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
          <LuInfo className="text-sky-500 text-sm shrink-0 mt-0.5" />
          <span>
            سيتم مشاركة الموقع الدقيق ورقم الهاتف مع الفني فور قبولك لأحد
            العروض.
          </span>
        </div>
      </div>

      {/* 3. ضمان حماية العميل 100% */}
      <div className="rounded-3xl bg-emerald-50/70 border border-emerald-200/70 p-6 shadow-xs text-right space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-xl" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
              ضمان حماية العميل 100%
            </h2>
            <p className="text-[11px] font-bold text-emerald-700">
              حماية مالية كاملة للطرفين
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          لا يتم تسليم أي مبالغ مالية للفني إلا بعد حضور الفني وتنفيذ الإصلاح
          بنجاح وتأكيدك التام على جودة الأداء وعدم وجود تسريبات.
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-extrabold text-emerald-800">
          <span className="px-2.5 py-1 rounded-lg bg-white/80">
            ✓ دفع آمن 100%
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/80">
            ✓ كفالة عمل 30 يوماً
          </span>
        </div>
      </div>

      {/* 4. هل تحتاج مساعدة عاجلة؟ */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-xs text-right space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#ff6b00] flex items-center justify-center shrink-0">
            <LuHeadset className="text-lg" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
              هل تحتاج مساعدة عاجلة؟
            </h3>
            <p className="text-[11px] text-slate-400">
              فريق خدمة العملاء متاح لمساعدتك على مدار الساعة
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:55555"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
          >
            <LuPhone className="text-sm" />
            <span>اتصال للدعم</span>
          </a>

          <a
            href="https://wa.me/20101010101"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition"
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