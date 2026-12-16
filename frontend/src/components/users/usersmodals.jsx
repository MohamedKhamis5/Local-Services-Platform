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
    <Modal card="card w-[440px] p-6 flex flex-col gap-2" onClose={onClose}>
      <div className="flex justify-between items-center mb-2">
        <div>


          <div className="text-lg font-extrabold text-slate-900">
            {u.name}
          </div>


          <div className="text-[11px] text-slate-400">{u.roleText}</div>
        </div>

        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer">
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
        className="mt-3 bg-sky-500 text-white font-bold text-sm rounded-xl py-3 cursor-pointer" >
        إغلاق
      </button>
    </Modal>
  );
};


const AddUser = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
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

  const ok = form.name.trim() && form.phone.trim();

  const submit = (e) => {
    e.preventDefault();

    if (!ok) return;

    onSave(form);
    onClose();
  };

  const field =
    "chip px-4 py-3 text-sm bg-transparent outline-none w-full text-slate-700";

  return (
    <Modal card="card w-[440px] p-6" onClose={onClose} onSubmit={submit}>
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-extrabold text-slate-900">
          إضافة مستخدم أو فني
        </div>

        <button type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer">
          <LuX />
        </button>
      </div>

      <div className="flex flex-col gap-3">

        <input value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="الاسم بالكامل"
          className={field}
        />

        <input value={form.phone}
          onChange={(e) => set("phone", e.target.value)}
          placeholder="رقم الجوال"
          className={field}
        />



        <input value={form.email}
          onChange={(e) => set("email", e.target.value)}
          placeholder="البريد الإلكتروني"
          className={field}
        />


        <input value={form.area}
          onChange={(e) => set("area", e.target.value)}
          placeholder="المنطقة أو المدينة"
          className={field}
        />

        <select value={form.kind}
          onChange={(e) => set("kind", e.target.value)}
          className={field + " cursor-pointer"}>
          {tabList .filter((t) => t.key !== "all") .map((t) => (
              <option key={t.key} value={t.key}>
                {t.name}
              </option>
            ))}
        </select>
      </div>

      <div className="flex gap-2 mt-5">
        <button type="submit" className={
            "flex-1 font-bold text-sm rounded-xl py-3 text-white " + (ok ? "bg-sky-500 cursor-pointer" : "bg-slate-300")}>
              حفظ الحساب
        </button>

        <button type="button" onClick={onClose}
          className="flex-1 chip font-bold text-sm py-3 text-slate-600 cursor-pointer">
          إلغاء
        </button>
      </div>

    </Modal>
    
  );
};
export { UserDetails, AddUser };