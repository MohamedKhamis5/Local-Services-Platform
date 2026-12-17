import { useState } from "react";
import Modal from "../common/Modal";
import { LocationPicker } from "../maps/LazyMaps";
import { api, errorMessage } from "../../lib/api";
import { ADDRESS_LABELS } from "../../lib/addresses";
import { CITIES, CITY_NAMES } from "../../config/locale";

const field = "w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-[#006591]/40 dark:focus:border-sky-500/40 focus:bg-white dark:focus:bg-slate-800 px-3.5 py-2.5 text-sm outline-none transition";

// إضافة / تعديل عنوان مع اختيار الموقع على الخريطة
// address: العنوان للتعديل أو null للإضافة — onSaved(addresses, address)
export default function AddressFormModal({ address, defaultCity, onClose, onSaved }) {
  const editing = Boolean(address?._id);
  const [form, setForm] = useState({
    label: address?.label || "المنزل",
    city: address?.city || (CITY_NAMES.includes(defaultCity) ? defaultCity : ""),
    district: address?.district || "",
    line1: address?.line1 || "",
    details: address?.details || "",
  });
  const [point, setPoint] = useState(address?.lat != null ? { lat: address.lat, lng: address.lng } : null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value, ...(key === "city" && { district: "" }) }));
    if (key === "city") setPoint(null);
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.label.trim().length < 2) return setError("اكتب اسمًا للعنوان");
    if (!form.city) return setError("اختر المحافظة");
    if (form.line1.trim().length < 4) return setError("اكتب العنوان بالتفصيل (الشارع ورقم العمارة)");
    setBusy(true);
    const body = { ...form, lat: point?.lat ?? null, lng: point?.lng ?? null };
    const res = await api(editing ? `/api/user/addresses/${address._id}` : "/api/user/addresses", {
      method: editing ? "PATCH" : "POST",
      body,
    });
    setBusy(false);
    if (!res.ok) return setError(errorMessage(res, "تعذر حفظ العنوان"));
    onSaved(res.data.addresses, res.data.address);
  };

  return (
    <Modal title={editing ? "تعديل العنوان" : "إضافة عنوان جديد"} subtitle="العنوان الدقيق بيوصّل الفني أسرع" onClose={onClose} width="max-w-2xl">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">اسم العنوان</span>
          <div className="flex flex-wrap gap-2 mb-2">
            {ADDRESS_LABELS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setForm((f) => ({ ...f, label: l }))}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${form.label === l ? "bg-[#006591] dark:bg-[#0077a8] text-white border-[#006591] dark:border-sky-500" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800"}`}
              >
                {l}
              </button>
            ))}
          </div>
          <input value={form.label} onChange={set("label")} maxLength={40} className={field} aria-label="اسم العنوان" placeholder="مثال: شقة الإيجار" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">المحافظة</span>
            <select value={form.city} onChange={set("city")} className={`${field} cursor-pointer`}>
              <option value="">اختر المحافظة</option>
              {CITY_NAMES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">الحي / المنطقة</span>
            <select value={form.district} onChange={set("district")} disabled={!form.city} className={`${field} cursor-pointer disabled:opacity-60`}>
              <option value="">{form.city ? "اختر الحي" : "اختر المحافظة أولًا"}</option>
              {(CITIES[form.city] || []).map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">العنوان (الشارع ورقم العمارة)</span>
            <input value={form.line1} onChange={set("line1")} maxLength={160} className={field} placeholder="مثال: 12 شارع عباس العقاد" />
          </label>
          <label className="block sm:col-span-2">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              تفاصيل إضافية <span className="font-normal text-slate-600 dark:text-slate-400">(اختياري)</span>
            </span>
            <input value={form.details} onChange={set("details")} maxLength={160} className={field} placeholder="الدور، رقم الشقة، علامة مميزة" />
          </label>
        </div>

        <div>
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            الموقع على الخريطة <span className="font-normal text-slate-600 dark:text-slate-400">(اختياري لكن بيسهّل الوصول)</span>
          </span>
          {form.city ? (
            <LocationPicker value={point} city={form.city} onChange={setPoint} height="h-60" />
          ) : (
            <p className="h-24 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-slate-400">
              اختر المحافظة الأول عشان تظهر الخريطة
            </p>
          )}
        </div>

        {error && <p role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 rounded-xl px-3 py-2">{error}</p>}

        <div className="flex gap-2 pt-1">
          <button type="submit" disabled={busy} className="flex-1 py-3 rounded-xl bg-[#006591] dark:bg-[#0077a8] hover:bg-[#00507a] dark:hover:bg-[#00507a] text-white text-sm font-bold cursor-pointer disabled:opacity-60">
            {busy ? "جاري الحفظ..." : editing ? "حفظ التعديل" : "إضافة العنوان"}
          </button>
          <button type="button" onClick={onClose} className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold cursor-pointer">
            إلغاء
          </button>
        </div>
      </form>
    </Modal>
  );
}
