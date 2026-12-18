/*
 * المكون (Component): UserDetails, AddUser, DeleteUser
 * الوصف (Purpose): يعرض نافذة مخصصة لمعالجة إدخال المستخدم وحفظه.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/users
 * نقاط مهمة للشرح (Key Notes): props: UserDetails(u,currency,onClose); AddUser(onClose,onSave); DeleteUser(u,onClose,onConfirm)؛ hooks: useState؛ مكونات: Modal؛ تفاعلات: onClose, onClick, onSubmit, onChange.
 */
import { useState } from "react";
import { LuFileText, LuTrash2, LuX } from "react-icons/lu";
import { Modal } from "./helpers.jsx";
import { num } from "../../dashboard/format.js";
import { tabList } from "../../users/usersdata.js";
import { CITY_NAMES, PHONE_PLACEHOLDER, fileUrl, isEgyptianMobile } from "../../../config/locale";

const line = (label, v) => {
  return (
    <div className="text-sm text-slate-600 dark:text-slate-300">
      {label}:{" "}
      <b className="text-slate-800 dark:text-slate-200">
        {v === undefined || v === null || v === "" ? "-" : v}
      </b>
    </div>);

};


const DOCS = [
{ key: "idCard", label: "صورة الهوية" },
{ key: "license", label: "وثيقة العمل الحر / الاعتماد" }];

const ProDocuments = ({ u }) =>
<div className="mt-2 border-t border-slate-100 dark:border-slate-800 pt-3">
    <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">وثائق الاعتماد</div>
    <div className="flex flex-col gap-2">
      {DOCS.map((d) =>
    u.documents[d.key] ?
    <a
      key={d.key}
      href={fileUrl(`api/admin/users/${u.id}/documents/${d.key}`)}
      target="_blank"
      rel="noopener noreferrer"
      className="chip px-3 py-2 text-sm font-bold text-sky-700 dark:text-sky-400 flex items-center gap-2 hover:bg-sky-50 dark:hover:bg-sky-500/20"
    >
            <LuFileText /> عرض {d.label}
          </a> :

    <div key={d.key} className="text-xs text-slate-600 dark:text-slate-400">{d.label}: لم تُرفع</div>

    )}
    </div>
  </div>;


const UserDetails = ({ u, currency, onClose }) => {
  return (
    <Modal card="card w-full max-w-[440px] max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-2" onClose={onClose}>
      <div className="flex justify-between items-center mb-2">
        <div>


          <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {u.name}
          </div>


          <div className="text-[11px] text-slate-600 dark:text-slate-400">{u.roleText}</div>
        </div>

        <button
          onClick={onClose}
          aria-label="إغلاق"
          className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer">
          <LuX />
        </button>
      </div>

      {line("الرقم التعريفي", u.id)}
      {line("رقم الموبايل", u.phone)}
      {line("البريد الإلكتروني", u.email)}
      {line("المحافظة", u.area)}
      {line("التخصص والنشاط", u.job)}
      {line(u.kind === "clients" ? "إجمالي المدفوعات" : "الرصيد الحالي", num(u.balance) + " " + currency)}
      {line("الحالة", u.status)}
      {u.statusReason && line("سبب الإجراء", u.statusReason)}
      {u.openDispute &&
      line("نزاع مفتوح", `${u.openDispute.number} (${num(u.openDispute.amount)} ${currency})`)}
      {line("تاريخ الانضمام", u.joined)}
      {u.isPro && <ProDocuments u={u} />}

      <button
        onClick={onClose}
        className="mt-3 bg-sky-700 text-white font-bold text-sm rounded-xl py-3 cursor-pointer">
        إغلاق
      </button>
    </Modal>);

};

const DeleteUser = ({ u, onClose, onConfirm }) => {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setSaving(true);
    setError("");
    const message = await onConfirm();
    if (message) {
      setError(message);
      setSaving(false);
    }
  };

  return (
    <Modal
      card="card w-full max-w-[440px] p-6 flex flex-col gap-4"
      onClose={() => {
        if (!saving) onClose();
      }}
    >
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
          <LuTrash2 />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">تأكيد حذف الحساب</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            راجع بيانات الحساب قبل التأكيد.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          disabled={saving}
          aria-label="إغلاق"
          className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center disabled:opacity-50"
        >
          <LuX />
        </button>
      </div>

      <div className="chip p-4 flex flex-col gap-1">
        <div className="font-bold text-slate-900 dark:text-slate-100">{u.name}</div>
        <div className="text-xs text-slate-600 dark:text-slate-400">
          {u.roleText} · {u.phone || "لا يوجد رقم هاتف"}
        </div>
      </div>

      <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
        سيتم حذف الحساب نهائيًا من قاعدة البيانات، مع الطلبات والعروض والنزاعات والتقييمات والملفات المرتبطة به. لا يمكن التراجع عن هذا الإجراء.
      </p>

      {error &&
      <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>
      }

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onClose}
          disabled={saving}
          className="flex-1 chip font-bold text-sm py-3 text-slate-700 dark:text-slate-300 disabled:opacity-50"
        >
          إلغاء
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={saving}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? "جارٍ الحذف..." : "تأكيد الحذف"}
        </button>
      </div>
    </Modal>
  );
};


const AddUser = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    area: "",
    kind: "clients"
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(null);

  const set = (k, v) => {
    const next = Object.assign({}, form);
    next[k] = v;
    setForm(next);
  };

  const ok =
  form.name.trim().split(/\s+/).length >= 2 &&
  isEgyptianMobile(form.phone) &&
  form.email.includes("@") &&
  form.area;

  const submit = async (e) => {
    e.preventDefault();

    if (!ok) {
      setError("اكتب الاسم الثنائي ورقم موبايل مصري وبريد صحيح واختر المحافظة");
      return;
    }

    setSaving(true);
    setError("");
    const result = await onSave(form);
    setSaving(false);
    if (typeof result === "string") {
      setError(result);
      return;
    }

    setCreated(result);
  };

  const field =
  "chip px-4 py-3 text-sm bg-transparent outline-none w-full text-slate-700 dark:text-slate-300";

  if (created) {
    return (
      <Modal card="card w-full max-w-[440px] max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-3" onClose={onClose}>
        <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100">تم إنشاء الحساب</div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          سلّم البيانات التالية لـ <b>{form.name}</b>، وكلمة المرور المؤقتة لن تظهر مرة أخرى:
        </p>
        <div className="chip p-4 text-sm flex flex-col gap-1" dir="ltr">
          <span>{form.email}</span>
          <b className="text-lg tracking-wider">{created.tempPassword}</b>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 bg-sky-700 text-white font-bold text-sm rounded-xl py-3 cursor-pointer"
        >
          تم
        </button>
      </Modal>);

  }

  return (
    <Modal card="card w-full max-w-[440px] max-h-[90vh] overflow-y-auto p-6" onClose={onClose} onSubmit={submit}>
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
          إضافة مستخدم أو فني
        </div>

        <button type="button"
        onClick={onClose}
        aria-label="إغلاق"
        className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer">
          <LuX />
        </button>
      </div>

      <div className="flex flex-col gap-3">

        <input value={form.name}
        onChange={(e) => set("name", e.target.value)}
        aria-label="الاسم بالكامل"
        placeholder="الاسم بالكامل"
        className={field}
        />

        <input value={form.phone}
        onChange={(e) => set("phone", e.target.value)}
        aria-label="رقم الموبايل"
        placeholder={"رقم الموبايل: " + PHONE_PLACEHOLDER}
        dir="ltr"
        className={field + " text-right"}
        />



        <input value={form.email}
        onChange={(e) => set("email", e.target.value)}
        placeholder="البريد الإلكتروني"
        className={field}
        />


        <select aria-label="المحافظة" value={form.area}
        onChange={(e) => set("area", e.target.value)}
        className={field + " cursor-pointer"}>
          <option value="">اختر المحافظة</option>
          {CITY_NAMES.map((c) =>
          <option key={c} value={c}>{c}</option>
          )}
        </select>

        <select aria-label="نوع الحساب" value={form.kind}
        onChange={(e) => set("kind", e.target.value)}
        className={field + " cursor-pointer"}>
          {tabList.filter((t) => t.key !== "all").map((t) =>
          <option key={t.key} value={t.key}>
                {t.name}
              </option>
          )}
        </select>
      </div>

      {error && <p className="text-xs text-red-600 dark:text-red-400 mt-3">{error}</p>}

      <div className="flex gap-2 mt-5">
        <button type="submit" disabled={saving} className={
        "flex-1 font-bold text-sm rounded-xl py-3 text-white " + (ok ? "bg-sky-500 cursor-pointer" : "bg-slate-300 dark:bg-slate-600")}>
              {saving ? "جارٍ الحفظ..." : "حفظ الحساب"}
        </button>

        <button type="button" onClick={onClose}
        className="flex-1 chip font-bold text-sm py-3 text-slate-600 dark:text-slate-300 cursor-pointer">
          إلغاء
        </button>
      </div>

    </Modal>);


};
export { UserDetails, AddUser, DeleteUser };