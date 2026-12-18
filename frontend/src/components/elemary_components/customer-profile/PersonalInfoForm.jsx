/*
 * المكون (Component): PersonalInfoForm
 * الوصف (Purpose): يجمع حقول إدخال ويتحقق من القيم ويوفر حفظها أو إرسالها.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /profile
 * نقاط مهمة للشرح (Key Notes): props: PersonalInfoForm(user,onSaved)؛ hooks: useState؛ API: /api/user/profile؛ تفاعلات: onChange, onSubmit, onClick.
 */
import { useState } from "react";
import { LuShieldCheck, LuLock } from "react-icons/lu";
import { api, errorMessage } from "../../../lib/api";
import { CITIES, CITY_NAMES, PHONE_PLACEHOLDER, formatDate, isEgyptianMobile } from "../../../config/locale";

const field =
"w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-[#006591]/40 dark:focus:border-sky-500/40 focus:bg-white dark:focus:bg-slate-800 px-3.5 py-2.5 text-sm outline-none transition aria-[invalid=true]:border-rose-300 dark:aria-[invalid=true]:border-rose-500/50 aria-[invalid=true]:bg-rose-50/50 dark:aria-[invalid=true]:bg-rose-500/10 disabled:text-slate-500 dark:disabled:text-slate-400";

const fromUser = (u) => ({
  fname: u.fname || "",
  lname: u.lname || "",
  phone: u.phone || "",
  bdate: u.bdate ? String(u.bdate).slice(0, 10) : "",
  city: CITY_NAMES.includes(u.city) ? u.city : "",
  district: u.district || ""
});


export default function PersonalInfoForm({ user, onSaved }) {
  const [initial, setInitial] = useState(() => fromUser(user));
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const dirty = JSON.stringify(form) !== JSON.stringify(initial);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value, ...(key === "city" && { district: "" }) }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setNotice(null);
  };

  const validate = () => {
    const e = {};
    if (form.fname.trim().length < 2) e.fname = "أدخل الاسم الأول";
    if (form.lname.trim().length < 2) e.lname = "أدخل اسم العائلة";
    if (!isEgyptianMobile(form.phone)) e.phone = "أدخل رقم موبايل مصري صحيح";
    if (!form.city) e.city = "اختر المحافظة";
    return e;
  };

  const save = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return setNotice({ type: "error", text: "راجع الحقول المظللة بالأحمر" });
    setBusy(true);
    const res = await api("/api/user/profile", { method: "PATCH", body: form });
    setBusy(false);
    if (!res.ok) {
      setErrors(res.data?.errors || {});
      return setNotice({ type: "error", text: errorMessage(res, "تعذر حفظ التغييرات") });
    }
    const next = fromUser(res.data.user);
    setInitial(next);
    setForm(next);
    setNotice({ type: "ok", text: res.data.message });
    onSaved(res.data.user);
  };

  const input = (key, label, props = {}) =>
  <label className="block">
      <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
        {props.optional && <span className="font-normal text-slate-600 dark:text-slate-400"> (اختياري)</span>}
      </span>
      <input value={form[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} className={field} {...props} optional={undefined} />
      {errors[key] && <span className="block mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400">{errors[key]}</span>}
    </label>;


  return (
    <form id="personal" onSubmit={save} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm scroll-mt-24">
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">البيانات الشخصية والاتصال</h2>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2.5 py-1">
            <LuShieldCheck /> بيانات مشفرة
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {input("fname", "الاسم الأول", { autoComplete: "given-name" })}
          {input("lname", "اسم العائلة", { autoComplete: "family-name" })}
          {input("phone", "رقم الموبايل", { type: "tel", dir: "ltr", inputMode: "numeric", placeholder: PHONE_PLACEHOLDER })}
          <label className="block">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">البريد الإلكتروني</span>
            <span className="relative block">
              <input value={user.email || ""} disabled dir="ltr" className={`${field} pl-9`} />
              <LuLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
            </span>
            <span className="block mt-1 text-[11px] text-slate-600 dark:text-slate-400">البريد لا يمكن تغييره من هنا</span>
          </label>
          {input("bdate", "تاريخ الميلاد", { type: "date", optional: true, max: new Date().toISOString().slice(0, 10) })}
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">المحافظة</span>
              <select value={form.city} onChange={set("city")} aria-invalid={Boolean(errors.city)} className={`${field} cursor-pointer`}>
                <option value="">اختر</option>
                {CITY_NAMES.map((c) =>
                <option key={c} value={c}>{c}</option>
                )}
              </select>
              {errors.city && <span className="block mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400">{errors.city}</span>}
            </label>
            <label className="block">
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">الحي الافتراضي</span>
              <select value={form.district} onChange={set("district")} disabled={!form.city} className={`${field} cursor-pointer`}>
                <option value="">اختر</option>
                {(CITIES[form.city] || []).map((d) =>
                <option key={d} value={d}>{d}</option>
                )}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-700/60 px-5 sm:px-6 py-4 bg-slate-50/60 dark:bg-slate-800/60 rounded-b-3xl">
        <p className={`text-xs ${notice ? notice.type === "ok" ? "text-emerald-700 dark:text-emerald-400 font-bold" : "text-rose-700 dark:text-rose-400 font-bold" : "text-slate-600 dark:text-slate-400"}`} role="status">
          {notice?.text || `آخر تحديث للبيانات: ${formatDate(user.updatedAt)}`}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!dirty || busy}
            onClick={() => {
              setForm(initial);
              setErrors({});
              setNotice(null);
            }}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            إلغاء التعديل
          </button>
          <button type="submit" disabled={!dirty || busy} className="px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
            {busy ? "جاري الحفظ..." : "حفظ التغييرات"}
          </button>
        </div>
      </div>
    </form>);

}