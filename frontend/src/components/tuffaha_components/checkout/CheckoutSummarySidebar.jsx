/*
 * المكون (Component): CheckoutSummarySidebar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /checkout/:orderId/:offerId
 * نقاط مهمة للشرح (Key Notes): props: CheckoutSummarySidebar(order,offer,onConfirmBooking,submitting)؛ تفاعلات: onClick.
 */
import { Link } from "react-router-dom";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import {
  LuLock,
  LuShieldCheck,
  LuHeadset,
  LuRotateCcw } from
"react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { WHATSAPP_URL } from "../../../config/contact";

const CheckoutSummarySidebar = ({
  order,
  offer,
  onConfirmBooking,
  submitting
}) => {
  const price = Number(offer.price) || 0;

  return (
    <aside dir="rtl" className="space-y-4 lg:sticky lg:top-20">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-5">
        
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            ملخص الحجز والدفع
          </h2>
          <Link
            to={`/orders/${order._id}/compare`}
            className="text-xs font-bold text-[#0369a1] dark:text-sky-400 hover:underline"
          >
            تغيير الفني
          </Link>
        </div>

        
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3 text-right">
          <div className="relative shrink-0">
            {offer.craftsmanAvatar ?
            <img loading="lazy" decoding="async"
            src={offer.craftsmanAvatar}
            alt={offer.craftsmanName}
            className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
            /> :

            <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 flex items-center justify-center">
                <CgProfile size={28} />
              </div>
            }
            <FaCheckCircle className="absolute -bottom-1 -right-1 text-sky-500 dark:text-sky-400 bg-white dark:bg-slate-900 rounded-full text-xs" />
          </div>

          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {offer.craftsmanName}
            </h3>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {offer.craftsmanSpecialty}
            </p>
            <div className="flex items-center gap-1 text-[11px] mt-0.5">
              <FaStar className="text-amber-400" />
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {offer.craftsmanRating}
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                ({offer.reviewsCount} تقييم)
              </span>
            </div>
          </div>
        </div>

        
        <div className="text-right border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="text-[11px] text-slate-600 dark:text-slate-400 mb-1">الخدمة المطلوبة</div>
          <p className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-200 leading-snug">
            {order.title}
          </p>
        </div>

        
        <div className="space-y-2.5 text-xs border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-600 dark:text-slate-400">تكلفة وأجور العمل المعتمدة</span>
            <span className="font-extrabold text-slate-800 dark:text-slate-200">{price} ج.م</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-600 dark:text-slate-400">
              تغطية الضمان الذهبي ومصاريف المنصة
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">
              مشمول مجاناً
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-600 dark:text-slate-400">ضريبة القيمة المضافة</span>
            <span className="font-bold text-slate-600 dark:text-slate-300">مشمولة</span>
          </div>
        </div>

        
        <div className="flex items-center justify-between">
          <div className="text-right">
            <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              الإجمالي المستحق
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              شامل كافة الضرائب والرسوم
            </div>
          </div>

          <div className="text-2xl font-extrabold text-orange-700 dark:text-[#ff6b00]">
            {price} <span className="text-xs font-bold">ج.م</span>
          </div>
        </div>

        
        <button
          type="button"
          disabled={submitting}
          onClick={onConfirmBooking}
          className="w-full py-3.5 px-5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-orange-500/20 transition cursor-pointer flex items-center justify-center gap-2"
        >
          <LuLock className="text-base" />
          <span>
            {submitting ?
            "جاري تأكيد الحجز..." :
            `تأكيد الحجز والدفع الآمن (${price} ج.م)`}
          </span>
        </button>

        
        <ul className="space-y-2 pt-1 text-[11px] text-slate-600 dark:text-slate-400">
          <li className="flex items-center gap-2">
            <LuShieldCheck className="text-emerald-600 dark:text-emerald-400 text-sm shrink-0" />
            <span>ضمان ذهبي لمدة 30 يوماً على كافة الأعمال</span>
          </li>
          <li className="flex items-center gap-2">
            <LuHeadset className="text-sky-600 dark:text-sky-400 text-sm shrink-0" />
            <span>دعم فني متاح على مدار الساعة 24/7</span>
          </li>
          <li className="flex items-center gap-2">
            <LuRotateCcw className="text-slate-500 dark:text-slate-400 text-sm shrink-0" />
            <span>إلغاء مجاني بالكامل قبل الموعد بساعتين</span>
          </li>
        </ul>
      </div>

      
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 shadow-2xs flex items-center justify-between gap-3">
        <div className="text-right">
          <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
            تحتاج مساعدة أو استفسار؟
          </div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">
            فريق الدعم متواجد للرد على استفساراتك
          </div>
        </div>

        <a
          href={WHATSAPP_URL}
          aria-label="تواصل مع الدعم على واتساب"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#0284c7] dark:text-sky-400 flex items-center justify-center shrink-0 hover:bg-sky-100 dark:hover:bg-sky-500/25 transition"
        >
          <LuHeadset className="text-lg" />
        </a>
      </div>
    </aside>);

};

export default CheckoutSummarySidebar;