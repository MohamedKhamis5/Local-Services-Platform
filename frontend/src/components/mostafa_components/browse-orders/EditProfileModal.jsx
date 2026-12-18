/*
 * المكون (Component): EditProfileModal
 * الوصف (Purpose): يعرض نافذة مخصصة لمعالجة إدخال المستخدم وحفظه.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /browse-orders
 * نقاط مهمة للشرح (Key Notes): props: EditProfileModal(user,onClose,onSaved)؛ hooks: useState؛ API: /api/pro/profile؛ مكونات: Modal؛ تفاعلات: onClose, onSubmit, onChange, onClick.
 */
import { useState } from "react";
import { LuSave } from "react-icons/lu";
import Modal from "../../khamis_components/shared/Modal";
import { api, errorMessage } from "../../../lib/api";
import { CATEGORIES } from "../../../config/categories";
import { CITIES, CITY_NAMES, PHONE_PLACEHOLDER, isEgyptianMobile, normalizePhone } from "../../../config/locale";

const createForm = (user) => ({
  fname: user?.fname || "",
  lname: user?.lname || "",
  phone: user?.phone || "",
  email: user?.email || "",
  specialty: user?.specialty || "",
  mainCategory: user?.mainCategory || "",
  city: user?.city || "",
  district: user?.district || "",
  serviceAreas: Array.isArray(user?.serviceAreas) ? user.serviceAreas : [],
  headline: user?.headline || "",
  bio: user?.bio || "",
  experienceYears: user?.experienceYears ?? 0
});

const fieldClass = "w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-sky-500";
const labelClass = "block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5";

export default function EditProfileModal({ user, onClose, onSaved }) {
  const [form, setForm] = useState(() => createForm(user));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const toggleArea = (area) => {
    setForm((current) => ({
      ...current,
      serviceAreas: current.serviceAreas.includes(area) ?
        current.serviceAreas.filter((item) => item !== area) :
        [...current.serviceAreas, area]
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.fname.trim().length < 2 || form.lname.trim().length < 2) {
      setError("أدخل الاسم الأول واسم العائلة");
      return;
    }
    if (!isEgyptianMobile(form.phone)) {
      setError("أدخل رقم موبايل مصري صحيح (010 / 011 / 012 / 015)");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("أدخل بريدًا إلكترونيًا صحيحًا");
      return;
    }
    if (!form.city) {
      setError("اختر المحافظة");
      return;
    }
    if (!form.specialty.trim()) {
      setError("أدخل التخصص أو المهنة");
      return;
    }

    setSaving(true);
    const response = await api("/api/pro/profile", {
      method: "PATCH",
      body: {
        ...form,
        phone: normalizePhone(form.phone),
        experienceYears: Number(form.experienceYears)
      }
    });
    setSaving(false);
    if (!response.ok) {
      setError(errorMessage(response));
      return;
    }
    onSaved(response.data.user);
  };

  return (
    <Modal
      title="تعديل الملف الشخصي"
      subtitle="حدّث بياناتك المهنية ومناطق تقديم الخدمة"
      onClose={() => !saving && onClose()}
      width="max-w-2xl"
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label>
            <span className={labelClass}>الاسم الأول</span>
            <input className={fieldClass} value={form.fname} onChange={(event) => setField("fname", event.target.value)} maxLength={40} autoComplete="given-name" />
          </label>
          <label>
            <span className={labelClass}>اسم العائلة</span>
            <input className={fieldClass} value={form.lname} onChange={(event) => setField("lname", event.target.value)} maxLength={40} autoComplete="family-name" />
          </label>
          <label>
            <span className={labelClass}>رقم الموبايل</span>
            <input className={fieldClass} value={form.phone} onChange={(event) => setField("phone", event.target.value)} placeholder={PHONE_PLACEHOLDER} inputMode="tel" autoComplete="tel" />
          </label>
          <label>
            <span className={labelClass}>البريد الإلكتروني</span>
            <input className={fieldClass} type="email" value={form.email} onChange={(event) => setField("email", event.target.value)} maxLength={120} autoComplete="email" dir="ltr" />
          </label>
          <label>
            <span className={labelClass}>المهنة / التخصص</span>
            <input className={fieldClass} value={form.specialty} onChange={(event) => setField("specialty", event.target.value)} maxLength={80} />
          </label>
          <label>
            <span className={labelClass}>التصنيف المهني</span>
            <select className={fieldClass} value={form.mainCategory} onChange={(event) => setField("mainCategory", event.target.value)}>
              <option value="">اختر التصنيف</option>
              {CATEGORIES.map((category) => <option key={category.key} value={category.key}>{category.label}</option>)}
            </select>
          </label>
          <label>
            <span className={labelClass}>المحافظة</span>
            <select
              className={fieldClass}
              value={form.city}
              onChange={(event) => setForm((current) => ({ ...current, city: event.target.value, district: "", serviceAreas: [] }))}
            >
              <option value="">اختر المحافظة</option>
              {CITY_NAMES.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </label>
          <label>
            <span className={labelClass}>المنطقة</span>
            <select className={fieldClass} value={form.district} onChange={(event) => setField("district", event.target.value)} disabled={!form.city}>
              <option value="">اختر المنطقة (اختياري)</option>
              {(CITIES[form.city] || []).map((area) => <option key={area} value={area}>{area}</option>)}
            </select>
          </label>
          <label>
            <span className={labelClass}>سنوات الخبرة</span>
            <input className={fieldClass} type="number" min="0" max="60" step="1" value={form.experienceYears} onChange={(event) => setField("experienceYears", event.target.value)} inputMode="numeric" />
          </label>
          <label className="sm:col-span-2">
            <span className={labelClass}>عنوان مهني مختصر</span>
            <input className={fieldClass} value={form.headline} onChange={(event) => setField("headline", event.target.value)} maxLength={90} />
          </label>
          <label className="sm:col-span-2">
            <span className={labelClass}>نبذة عنك</span>
            <textarea className={`${fieldClass} min-h-24 resize-y`} value={form.bio} onChange={(event) => setField("bio", event.target.value)} maxLength={1500} />
          </label>
        </div>

        <fieldset className="rounded-xl border border-slate-200 dark:border-slate-700 p-3">
          <legend className="px-1 text-sm font-semibold text-slate-700 dark:text-slate-300">مناطق الخدمة الإضافية</legend>
          {!form.city ?
            <p className="text-xs text-slate-500 dark:text-slate-400">اختر المحافظة أولاً</p> :
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
              {(CITIES[form.city] || []).map((area) =>
                <label key={area} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <input type="checkbox" checked={form.serviceAreas.includes(area)} onChange={() => toggleArea(area)} className="accent-sky-600" />
                  <span>{area}</span>
                </label>
              )}
            </div>
          }
        </fieldset>

        {error && <p role="alert" className="rounded-xl bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300">{error}</p>}

        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-1">
          <button type="button" onClick={onClose} disabled={saving} className="rounded-xl border border-slate-200 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 disabled:opacity-50">
            إلغاء
          </button>
          <button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60">
            <LuSave />
            {saving ? "جارٍ الحفظ..." : "حفظ التعديلات"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
