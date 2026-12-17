import { Link } from "react-router-dom";
import {
  LuWallet,
  LuWrench,
  LuShieldCheck,
  LuMapPin,
  LuRotateCcw,
  LuPhone,
  LuHeadset,
  LuMessageSquare,
  LuInfo,
} from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { WHATSAPP_URL } from "../../../config/contact";

const CompareTableSection = ({ offers = [], onSelectOffer }) => {
  if (!offers.length) return null;

  const rows = [
    {
      label: "إجمالي السعر والتكلفة النهائية",
      icon: <LuWallet className="text-sky-600 dark:text-sky-400" />,
      render: (offer) => (
        <span className="text-sm font-extrabold text-[#025988] dark:text-sky-400">
          سعر: {offer.price} ج.م
        </span>
      ),
    },
    {
      label: "شمولية الخدمة وقطع الغيار",
      icon: <LuWrench className="text-sky-600 dark:text-sky-400" />,
      render: () => (
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
          شاملة الفحص والتركيب والاختبار
        </span>
      ),
    },
    {
      label: "مدة الضمان المعتمد للتركيب",
      icon: <LuShieldCheck className="text-emerald-600 dark:text-emerald-400" />,
      render: (offer) => (
        <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
          {offer.warranty || 0} يومًا (استبدال وإصلاح مجاني)
        </span>
      ),
    },
    {
      label: "موعد الوصول",
      icon: <LuMapPin className="text-sky-600 dark:text-sky-400" />,
      render: (offer) => (
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
          {offer.distance ? `يبعد ${offer.distance} • ` : ""}
          {offer.visitTime ? `الحضور ${offer.visitTime}` : offer.availability}
        </span>
      ),
    },
    {
      label: "سياسة الإلغاء والاستبدال التجاري",
      icon: <LuRotateCcw className="text-slate-500 dark:text-slate-400" />,
      render: () => (
        <span className="text-xs text-slate-600 dark:text-slate-300">
          إلغاء مجاني قبل الموعد بساعتين
        </span>
      ),
    },
    {
      label: "الاتصال والبيانات المباشرة",
      icon: <LuPhone className="text-sky-600 dark:text-sky-400" />,
      render: () => (
        <span className="text-xs font-bold text-[#0369a1] dark:text-sky-400">
          تُفعّل فور تأكيد الحجز
        </span>
      ),
    },
  ];

  return (
    <div dir="rtl" className="space-y-6">
      {/* جدول المقارنة المعياري الدقيق */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-right">
            <LuShieldCheck className="text-[#0284c7] dark:text-sky-400 text-xl" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
              جدول المقارنة المعياري الدقيق
            </h2>
          </div>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            مقارنة تفصيلية لكافة البنود والشروط والضمانات
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-50/90 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-700/60 text-xs">
                <th className="py-4 px-5 font-extrabold text-slate-600 dark:text-slate-300 w-1/4">
                  المعيار / الخدمة
                </th>
                {offers.map((offer) => (
                  <th
                    key={offer._id}
                    className="py-4 px-5 font-extrabold text-slate-900 dark:text-slate-100 text-center"
                  >
                    <div className="inline-flex items-center justify-center gap-1.5">
                      <span>{offer.craftsmanName}</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400 font-bold">
                        <FaStar className="text-[11px]" />
                        {offer.craftsmanRating}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800 transition-colors"
                >
                  <td className="py-4 px-5 font-bold text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      {row.icon}
                      <span>{row.label}</span>
                    </div>
                  </td>
                  {offers.map((offer) => (
                    <td key={offer._id} className="py-4 px-5 text-center">
                      {row.render(offer)}
                    </td>
                  ))}
                </tr>
              ))}

              {/* صف أزرار الاختيار السفلي */}
              <tr className="bg-slate-50/60 dark:bg-slate-800/60">
                <td className="py-4 px-5 font-extrabold text-slate-700 dark:text-slate-300">
                  اختيار العرض
                </td>
                {offers.map((offer, i) => (
                  <td key={offer._id} className="py-4 px-5 text-center">
                    <button
                      type="button"
                      onClick={() => onSelectOffer(offer)}
                      className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                        i === 0
                          ? "bg-[#C2410C] hover:bg-[#9A3412] text-white shadow-xs"
                          : "bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/25 text-[#025988] dark:text-sky-400"
                      }`}
                    >
                      اختر العرض ({offer.price} ج.م)
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* بطاقتا المعلومات السفلية */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-2xs flex items-start gap-3.5 text-right">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#0284c7] dark:text-sky-400 flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-xl" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-1">
              كيف يضمن عمر الفنيين وضمان مهارتي؟
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              يخضع كل فني للتحقق من الهوية والخبرة المهنية، ويظل مبلغ الخدمة
              محفوظاً في المنصة حتى تؤكد استلام العمل بجودة كاملة.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-2xs flex items-start gap-3.5 text-right">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-[#ff6b00] flex items-center justify-center shrink-0">
            <LuInfo className="text-xl" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-1">
              ماذا لو اختلف الفني أثناء المعاينة عن العرض؟
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              لا يحق للفني تعديل السعر المتفق عليه دون موافقتك المسبقة عبر
              المنصة، ويمكنك طلب تدخل الدعم الفوري في أي لحظة.
            </p>
          </div>
        </div>
      </div>

      {/* شريط المساعدة في اختيار العرض */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 text-right">
          <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 flex items-center justify-center shrink-0">
            <LuHeadset className="text-xl" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
              هل تحتاج مساعدة في اختيار العرض الأنسب؟
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              فريق الاستشارات الفنية جاهز لمساعدتك مجاناً في تقييم العروض
              المقدمة.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] hover:bg-[#0369a1] dark:hover:bg-[#0369a1] text-white text-xs font-extrabold transition"
          >
            <LuMessageSquare className="text-sm" />
            <span>تواصل مع مستشار فني مجاناً</span>
          </a>

          <Link
            to="/create-request"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-bold transition"
          >
            <span>اطلب نشر طلب بسعر أعلى</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompareTableSection;