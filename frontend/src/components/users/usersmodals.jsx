import { Modal } from "../dashboard/Widgets.jsx";
import { useState } from "react";
import { LuX } from "react-icons/lu";
import { num } from "../dashboard/helpers.jsx";
import { tabList } from "./usersdata.js";

const line = (label, v) => {
  return (
    <div className="text-sm text-slate-600">
      {label}:{" "}
      <b className="text-slate-800">
        {v === undefined || v === null || v === "" ? "-" : v}
      </b>
    </div>
  );
};

const UserDetails = ({ u, currency, onClose }) => {
  return (
    <Modal
      card="card max-h-[92vh] overflow-auto w-[min(440px,95vw)] p-6 flex flex-col gap-2"
      onClose={onClose}
    >
      <div className="flex justify-between items-center mb-2">
        <div>
          <div className="text-lg font-extrabold text-slate-900">{u.name}</div>

          <div className="text-[11px] text-slate-400">{u.roleText}</div>
        </div>

        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
        >
          <LuX />
        </button>
      </div>

      {line("الرقم التعريفي", u.id)}
      {line("رقم الجوال", u.phone)}
      {line("البريد الإلكتروني", u.email)}
      {line("المنطقة", u.area)}
      {line("التخصص", u.job)}
      {line("الرصيد الحالي", num(u.balance) + " " + currency)}
      {line("الحالة", u.status)}
      {line("تاريخ الانضمام", u.joined)}

      <button
        onClick={onClose}
        className="mt-3 bg-sky-500 text-white font-bold text-sm rounded-xl py-3 cursor-pointer"
      >
        إغلاق
      </button>
    </Modal>
  );
};

const AddUser = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
    password: "",
    bdate: "",
    name: "",
    phone: "",
    email: "",
    area: "",
    kind: "clients",
  });

  const set = (k, v) => {
    const next = Object.assign({}, form);
    next[k] = v;
    setForm(next);
  };

  const ok =
    form.password.length >= 8 &&
    form.bdate &&
    form.area &&
    form.email &&
    form.name.trim() &&
    form.phone.trim();

  const submit = (e) => {
    e.preventDefault();

    if (!ok) return;

    onSave(form);
    onClose();
  };

  const field =
    "chip px-4 py-3 text-sm bg-transparent outline-none w-full text-slate-700";

  return (
    <Modal
      card="card max-h-[90vh] overflow-auto w-[min(440px,95vw)] p-6"
      onClose={onClose}
      onSubmit={submit}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-extrabold text-slate-900">
          إضافة مستخدم أو فني
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
        >
          <LuX />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <form onSubmit={submit} id="new-user" className="grid gap-2">
          <input
            required
            pattern=".+ .+"
            title="الاسم الأول واسم العائلة"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="الاسم بالكامل"
            className={field}
          />

          <input
            required
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="رقم الجوال"
            className={field}
          />

          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="البريد الإلكتروني"
            className={field}
          />

          <input
            required
            value={form.area}
            onChange={(e) => set("area", e.target.value)}
            placeholder="المنطقة أو المدينة"
            className={field}
          />

          <input
            type="date"
            required
            className={field}
            aria-label="تاريخ الميلاد"
            onChange={(e) => set("bdate", e.target.value)}
          />
          <input
            type="password"
            minLength={8}
            required
            placeholder="كلمة المرور (٨ أحرف على الأقل)"
            className={field}
            onChange={(e) => set("password", e.target.value)}
          />
          <select
            value={form.kind}
            onChange={(e) => set("kind", e.target.value)}
            className={field + " cursor-pointer"}
          >
            {tabList
              .filter((t) => !["all", "pending"].includes(t.key))
              .map((t) => (
                <option key={t.key} value={t.key}>
                  {t.name}
                </option>
              ))}
          </select>
        </form>
      </div>

      <div className="flex gap-2 mt-5">
        <button
          form="new-user"
          type="submit"
          className={
            "flex-1 font-bold text-sm rounded-xl py-3 text-white " +
            (ok ? "bg-sky-500 cursor-pointer" : "bg-slate-300")
          }
        >
          حفظ الحساب
        </button>

        <button
          type="button"
          onClick={onClose}
          className="flex-1 chip font-bold text-sm py-3 text-slate-600 cursor-pointer"
        >
          إلغاء
        </button>
      </div>
    </Modal>
  );
};
export { UserDetails, AddUser };
