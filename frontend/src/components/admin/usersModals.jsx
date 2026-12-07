import { useState } from "react";
import { LuX } from "react-icons/lu";
import { num } from "./helpers.jsx";
import { Modal } from "./ui.jsx";

const UserDetails = ({ u, currency, onClose }) => {
  const line = (label, v) => (
    <div className="text-sm">
      {label}: <b>{v === undefined || v === null || v === "" ? "-" : v}</b>
    </div>
  );

  return (
    <Modal card="card w-[420px] p-6 flex flex-col gap-2" onClose={onClose}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-extrabold text-lg">{u.name}</h3>
        <button onClick={onClose} className="cursor-pointer">
          <LuX />
        </button>
      </div>
      {line("الدور", u.roleText)}
      {line("التخصص", u.job)}
      {line("المنطقة", u.area)}
      {line("الجوال", u.phone)}
      {line("البريد", u.email)}
      {line("التوثيق", u.idText)}
      {line("التقييم", u.rating)}
      {line("المهام المنجزة", u.jobsDone)}
      {line(
        "الرصيد",
        u.balance === undefined ? "-" : num(u.balance) + " " + currency,
      )}
      {line("الحالة", u.status)}
      {line("ملاحظات", u.note)}
      {line("التسجيل", u.joined)}
    </Modal>
  );
};

const AddUserForm = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    kind: "clients",
    area: "",
  });
  const [msg, setMsg] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const send = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setMsg("الاسم ورقم الجوال مطلوبين");
      return;
    }
    try {
      await onSave(form);
      onClose();
    } catch {
      setMsg("حصل خطأ، حاول تاني");
    }
  };

  const input = "chip w-full px-3 py-3 text-sm outline-none";

  return (
    <Modal
      as="form"
      onSubmit={send}
      card="card w-[420px] p-6 flex flex-col gap-3"
      onClose={onClose}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-extrabold text-lg">إضافة مستخدم أو فني جديد</h3>
        <button type="button" onClick={onClose} className="cursor-pointer">
          <LuX />
        </button>
      </div>
      <input
        name="name"
        value={form.name}
        onChange={change}
        placeholder="الاسم"
        className={input}
      />
      <input
        name="phone"
        value={form.phone}
        onChange={change}
        placeholder="رقم الجوال"
        className={input}
        dir="ltr"
      />
      <input
        name="email"
        value={form.email}
        onChange={change}
        placeholder="البريد الإلكتروني"
        className={input}
        dir="ltr"
      />
      <input
        name="area"
        value={form.area}
        onChange={change}
        placeholder="المحافظة / المدينة"
        className={input}
      />
      <select name="kind" value={form.kind} onChange={change} className={input}>
        <option value="clients">عميل</option>
        <option value="pros">فني</option>
        <option value="supervisors">مشرف</option>
      </select>
      {msg && <div className="text-xs text-red-600">{msg}</div>}
      <button
        type="submit"
        className="bg-orange-500 text-white font-bold rounded-xl py-3 cursor-pointer"
      >
        إضافة
      </button>
    </Modal>
  );
};

export { UserDetails, AddUserForm };
