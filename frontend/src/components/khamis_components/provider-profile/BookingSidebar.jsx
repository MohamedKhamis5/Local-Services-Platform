/*
 * المكون (Component): BookingSidebar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id
 * نقاط مهمة للشرح (Key Notes): props: BookingSidebar(provider,services,viewer)؛ hooks: useState؛ مكونات: ComingSoonButton؛ تفاعلات: onClick, onChange.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { LuShieldCheck, LuTimer, LuLock, LuMessageCircle, LuClock, LuSearchCheck } from "react-icons/lu";
import ComingSoonButton from "../../common/ComingSoonButton";
import { formatMoney } from "../../../config/locale";

const isoDay = (offset = 0) => new Date(Date.now() + offset * 86400000).toISOString().split("T")[0];



export default function BookingSidebar({ provider: p, services, viewer }) {
  const [mode, setMode] = useState("today");
  const [date, setDate] = useState(isoDay(1));
  const visitDate = mode === "today" ? isoDay() : date;
  const category = p.category || services[0]?.category || "";
  const bookUrl = `/create-request?${new URLSearchParams({ ...(category && { category }), date: visitDate })}`;
  const firstName = p.name.split(" ")[0];

  const rows = [
  { icon: LuTimer, text: p.avgResponseMinutes ? `يرد عادة خلال ${p.avgResponseMinutes} دقيقة` : "يرد على الطلبات في نفس اليوم" },
  { icon: LuShieldCheck, text: "ضمان مهارتي 30 يومًا على العمل" },
  { icon: LuLock, text: "دفع آمن — المبلغ محجوز لحد ما تأكد الاستلام" }];


  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-600 dark:text-slate-400">رسوم الفحص والكشف</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{p.inspectionFee ? formatMoney(p.inspectionFee) : "مجانًا"}</p>
          </div>
          {p.inspectionFee > 0 && <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2 py-1">تُخصم عند التنفيذ</span>}
        </div>

        <ul className="space-y-2">
          {rows.map(({ icon: Icon, text }) =>
          <li key={text} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <Icon className="text-[#006591] dark:text-sky-400 shrink-0" /> {text}
            </li>
          )}
        </ul>

        {viewer === "self" ?
        <p className="rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400 text-xs font-bold p-3 leading-relaxed">
            ده ملفك العام كما يراه العملاء. حدّث خدماتك ومعرض أعمالك من القائمة العلوية.
          </p> :
        viewer === "other" ?
        <p className="rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold p-3">الحجز متاح لحسابات العملاء فقط.</p> :

        <>
            <fieldset className="space-y-2">
              <legend className="text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-2">اختيار وقت الزيارة</legend>
              <div className="grid grid-cols-2 gap-2">
                {[
              { key: "today", label: "اليوم" },
              { key: "other", label: "اختيار يوم آخر" }].
              map((o) =>
              <button
                key={o.key}
                type="button"
                aria-pressed={mode === o.key}
                onClick={() => setMode(o.key)}
                className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
                mode === o.key ? "bg-[#006591] dark:bg-[#0077a8] text-white border-[#006591] dark:border-sky-500" : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"}`
                }
              >
                    {o.label}
                  </button>
              )}
              </div>
              {mode === "other" &&
            <input
              type="date"
              value={date}
              min={isoDay(1)}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-600/20 dark:focus:ring-sky-400/30"
              aria-label="يوم الزيارة"
            />
            }
            </fieldset>

            <Link
            to={bookUrl}
            className="block text-center py-3.5 rounded-2xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-extrabold transition"
          >
              احجز موعدًا مع {firstName} الآن
            </Link>
            {viewer === "guest" && <p className="text-[11px] text-slate-600 dark:text-slate-400 text-center -mt-2">هنطلب منك تسجيل الدخول قبل نشر الطلب</p>}
            <ComingSoonButton
            wrapperClass="w-full"
            message="المحادثة قريبًا"
            className="w-full py-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
              <LuMessageCircle /> مراسلة واستشارة مجانية
            </ComingSoonButton>
          </>
        }
      </div>

      <div className="rounded-3xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/25 p-5 flex gap-3">
        <LuSearchCheck className="text-2xl text-emerald-700 dark:text-emerald-400 shrink-0" />
        <div>
          <p className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300">الحماية والفحص</p>
          <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80 leading-relaxed mt-1">
            مهارتي بتراجع هوية كل مهني قبل اعتماده، والتقييمات من عملاء استلموا الشغل فعلًا.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5">
        <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-3">
          <LuClock className="text-[#006591] dark:text-sky-400" /> أوقات العمل المعتادة
        </p>
        {p.workingHours.length ?
        <ul className="space-y-2">
            {p.workingHours.map((w) =>
          <li key={w.day} className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-300">{w.day}</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{w.hours}</span>
              </li>
          )}
          </ul> :

        <p className="text-xs text-slate-600 dark:text-slate-400">المواعيد بالاتفاق مع المهني عند الحجز.</p>
        }
      </div>
    </aside>);

}