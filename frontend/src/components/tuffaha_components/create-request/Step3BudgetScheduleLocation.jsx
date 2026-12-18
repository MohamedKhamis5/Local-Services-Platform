/*
 * المكون (Component): Step3BudgetScheduleLocation
 * الوصف (Purpose): يعرض مرحلة من خطوات الواجهة ويربط حالة اكتمالها بالتقدم.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /create-request
 * نقاط مهمة للشرح (Key Notes): props: Step3BudgetScheduleLocation(budget,setBudget,negotiable,setNegotiable,date,setDate,minDate,…)؛ hooks: useState؛ مكونات: AddressCard, AddressFormModal, MapView, ErrorState, SkeletonCards؛ تفاعلات: onClick, onChange, onRetry, onSelect.
 */
import { useState } from "react";
import { LuWallet, LuPlus, LuMapPin, LuNavigation, LuHandshake } from "react-icons/lu";
import AddressCard from "../../addresses/AddressCard";
import AddressFormModal from "../../addresses/AddressFormModal";
import { MapView } from "../../maps/LazyMaps";
import { ErrorState, SkeletonCards } from "../../common/States";
import { BUDGET_PRESETS, TIME_SLOTS } from "../../../config/requests";
import { hasPoint } from "../../../lib/addresses";

const presetOf = (b) => BUDGET_PRESETS.find((p) => p.type === b.type && p.min === b.min && p.max === b.max)?.key;



const Step3BudgetScheduleLocation = ({
  budget,
  setBudget,
  negotiable,
  setNegotiable,
  date,
  setDate,
  minDate,
  timeSlot,
  setTimeSlot,
  addresses,
  addressId,
  setAddressId,
  onAddressSaved,
  defaultCity
}) => {

  const [modal, setModal] = useState(null);
  const activePreset = presetOf(budget);
  const { list, loading, error, reload } = addresses;
  const selected = list.find((a) => a._id === addressId);

  return (
    <section dir="rtl" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-6">
      <div className="bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 rounded-2xl p-4 flex items-center gap-3.5">
        <span className="w-8 h-8 rounded-full bg-[#025988] dark:bg-[#0077a8] text-white font-extrabold text-sm flex items-center justify-center shrink-0">3</span>
        <div className="text-right">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">الميزانية والجدول الزمني والموقع</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">حدد السعر التقديري المناسب وموعد ومكان الزيارة</p>
        </div>
      </div>

      
      <fieldset className="text-right">
        <legend className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-2.5">الميزانية المتوقعة للعمل (ج.م)</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
          {BUDGET_PRESETS.map((p) => {
            const active = activePreset === p.key;
            return (
              <button
                key={p.key}
                type="button"
                aria-pressed={active}
                onClick={() => setBudget({ type: p.type, min: p.min, max: p.max, amount: "" })}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                active ? "bg-[#025988] dark:bg-[#0077a8] text-white border-[#025988] dark:border-sky-500" : "bg-slate-50/70 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700"}`
                }
              >
                {p.label}
              </button>);

          })}
        </div>
        <div className="relative">
          <input
            type="number"
            min="1"
            max="1000000"
            inputMode="numeric"
            aria-label="مبلغ محدد بالجنيه"
            value={budget.type === "fixed" ? budget.amount : ""}
            onChange={(e) => setBudget({ type: "fixed", min: 0, max: 0, amount: e.target.value })}
            placeholder="أو اكتب مبلغًا محددًا (مثال: 450)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/60 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500 transition"
          />
          <LuWallet className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500 dark:text-sky-400 text-base pointer-events-none" />
        </div>
        {budget.type !== "inspection" &&
        <label className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={negotiable} onChange={(e) => setNegotiable(e.target.checked)} className="w-4 h-4 accent-[#025988] dark:accent-sky-500 cursor-pointer" />
            <LuHandshake className="text-amber-500" /> قابلة للتفاوض مع المهني
          </label>
        }
      </fieldset>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right">
        <label className="block">
          <span className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">تاريخ الزيارة المفضل</span>
          <input
            type="date"
            required
            min={minDate}
            value={date}
            disabled={timeSlot === "urgent"}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/60 text-sm text-slate-800 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500 transition disabled:opacity-60"
          />
          {timeSlot === "urgent" && <span className="block mt-1.5 text-[11px] font-semibold text-orange-700 dark:text-orange-400">الطلب الطارئ بيتسجل لزيارة النهارده</span>}
        </label>

        <fieldset>
          <legend className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">الفترة الزمنية المفضلة</legend>
          <div className="grid grid-cols-2 gap-2">
            {TIME_SLOTS.map((slot) => {
              const on = timeSlot === slot.key;
              const cls = slot.urgent ?
              on ?
              "bg-orange-50 dark:bg-orange-500/10 border-orange-400 text-orange-800 dark:text-orange-300" :
              "bg-orange-50/40 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/25 text-orange-700 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-500/20" :
              on ?
              "bg-sky-50/80 dark:bg-sky-500/10 border-[#0284c7] dark:border-sky-500 text-[#025988] dark:text-sky-400" :
              "bg-slate-50/60 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700";
              return (
                <button
                  key={slot.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTimeSlot(slot.key)}
                  className={`p-2.5 rounded-xl border text-right transition cursor-pointer ${cls}`}
                >
                  <span className="block text-xs font-extrabold">{slot.title}</span>
                  <span className="block text-[10px]">{slot.sub}</span>
                </button>);

            })}
          </div>
        </fieldset>
      </div>

      
      <div className="text-right">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">موقع تقديم الخدمة والعنوان</h3>
          {!loading && !error &&
          <button type="button" onClick={() => setModal({})} className="inline-flex items-center gap-1 text-xs font-bold text-[#0369a1] dark:text-sky-400 hover:underline cursor-pointer">
              <LuPlus /> إضافة عنوان جديد
            </button>
          }
        </div>

        {loading ?
        <SkeletonCards count={2} className="h-32" grid="grid-cols-1 sm:grid-cols-2" /> :
        error ?
        <ErrorState message={error} onRetry={reload} /> :
        list.length === 0 ?
        <button
          type="button"
          onClick={() => setModal({})}
          className="w-full rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-[#0284c7] dark:hover:border-sky-500 bg-slate-50/50 dark:bg-slate-800/60 py-8 px-4 text-center cursor-pointer transition"
        >
            <LuMapPin className="mx-auto text-2xl text-[#0284c7] dark:text-sky-400 mb-2" />
            <span className="block text-sm font-extrabold text-slate-800 dark:text-slate-200">مفيش عناوين محفوظة لسه</span>
            <span className="block text-xs text-slate-600 dark:text-slate-400 mt-1">اضغط لإضافة عنوانك وتحديده على الخريطة</span>
          </button> :

        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              {list.map((a) =>
            <AddressCard key={a._id} address={a} selected={a._id === addressId} onSelect={(x) => setAddressId(x._id)} />
            )}
            </div>
            {selected &&
          <>
                <MapView
              city={selected.city}
              points={hasPoint(selected) ? [{ id: selected._id, lat: selected.lat, lng: selected.lng, label: selected.label, active: true }] : []}
              height="h-52"
            />
                <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs">
                  <span className={`inline-flex items-center gap-1 font-semibold ${hasPoint(selected) ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}`}>
                    <LuNavigation />
                    {hasPoint(selected) ? "تم تحديد الموقع بدقة، وبيظهر بالتفصيل للفني اللي تقبل عرضه بس" : "العنوان ده لسه من غير موقع على الخريطة"}
                  </span>
                  <button type="button" onClick={() => setModal(selected)} className="font-bold text-[#0369a1] dark:text-sky-400 hover:underline cursor-pointer">
                    تعديل على الخريطة
                  </button>
                </div>
              </>
          }
          </>
        }
      </div>

      {modal &&
      <AddressFormModal
        address={modal._id ? modal : null}
        defaultCity={defaultCity}
        onClose={() => setModal(null)}
        onSaved={(all, saved) => {
          onAddressSaved(all, saved);
          setModal(null);
        }}
      />
      }
    </section>);

};

export default Step3BudgetScheduleLocation;