import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuWrench, LuX } from "react-icons/lu";
import { num, useToast } from "./helpers.jsx";
import { Modal } from "./ui.jsx";

const badge = {
  blue: "bg-sky-50 text-sky-600",
  amber: "bg-amber-50 text-amber-600",
  green: "bg-emerald-50 text-emerald-600",
};

const OrderRow = ({ o, currency, onView }) => {
  return (
    <tr className="border-b border-slate-100 last:border-0">
      <td className="p-3 font-bold text-sky-700">{o.id}</td>
      <td className="p-3 font-bold">{o.client}</td>
      <td className="p-3 text-slate-500">
        <span className="inline-flex items-center gap-1">
          <LuWrench className="text-sky-600" /> {o.pro}
        </span>
      </td>
      <td className="p-3">
        <span className="chip px-2 py-1 inline-block">{o.job}</span>
      </td>
      <td className="p-3 font-bold">
        {num(o.price)} {currency}
      </td>
      <td className="p-3">
        <span
          className={
            "rounded-full px-3 py-1.5 inline-block font-bold " +
            (badge[o.type] || badge.blue)
          }
        >
          {o.status}
        </span>
      </td>
      <td className="p-3">
        <button
          onClick={() => onView(o)}
          className="chip px-2 py-2 text-sky-700 font-bold cursor-pointer"
        >
          فحص تفصيلي
        </button>
      </td>
    </tr>
  );
};

const OrderDetailsModal = ({ picked, currency, onClose }) => {
  return (
    <Modal card="card w-[420px] p-6 flex flex-col gap-2" onClose={onClose}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-extrabold text-lg">تفاصيل الطلب {picked.id}</h3>
        <button onClick={onClose} className="cursor-pointer">
          <LuX />
        </button>
      </div>
      <div className="text-sm">
        العميل: <b>{picked.client || "-"}</b>
      </div>
      <div className="text-sm">
        الفني المعين: <b>{picked.pro || "-"}</b>
      </div>
      <div className="text-sm">
        التخصص: <b>{picked.job || "-"}</b>
      </div>
      <div className="text-sm">
        المبلغ:{" "}
        <b>
          {num(picked.price)} {currency}
        </b>
      </div>
      <div className="text-sm">
        الحالة: <b>{picked.status || "-"}</b>
      </div>
      {picked.note && (
        <div className="text-sm">
          ملاحظات: <b>{picked.note}</b>
        </div>
      )}
    </Modal>
  );
};

const OrdersTable = ({ orders, total, currency, ordersRoute, onView }) => {
  const [picked, setPicked] = useState(null);
  const [toast, show] = useToast();

  const view = (o) => {
    setPicked(o);
    if (onView) onView(o);
  };

  const allLink =
    "text-sky-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer";

  return (
    <div className="card p-5">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-extrabold text-lg">
            أحدث العمليات والطلبات قيد المتابعة الحية
          </h2>
          <p className="text-[11px] text-slate-500 mt-1">
            مراقبة مسار التنفيذ بين العميل ومزود الخدمة المعتمد
          </p>
        </div>
        {ordersRoute ? (
          <Link to={ordersRoute} className={allLink}>
            <LuArrowLeft /> عرض كافة الطلبات ({num(total)})
          </Link>
        ) : (
          <button
            onClick={() => show("صفحة كل الطلبات لسه مش جاهزة")}
            className={allLink}
          >
            <LuArrowLeft /> عرض كافة الطلبات ({num(total)})
          </button>
        )}
      </div>

      <table className="w-full mt-4 text-[11px] text-right">
        <thead>
          <tr className="bg-sky-50 text-slate-500">
            <th className="p-3 rounded-r-xl font-normal">رقم الطلب</th>
            <th className="p-3 font-normal">العميل</th>
            <th className="p-3 font-normal">الفني المعين</th>
            <th className="p-3 font-normal">التخصص</th>
            <th className="p-3 font-normal">المبلغ</th>
            <th className="p-3 font-normal">الحالة</th>
            <th className="p-3 rounded-l-xl font-normal">إجراء</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <OrderRow key={o.id} o={o} currency={currency} onView={view} />
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <div className="text-center text-sm text-slate-400 py-8">
          لا توجد طلبات حاليا
        </div>
      )}

      {picked && (
        <OrderDetailsModal
          picked={picked}
          currency={currency}
          onClose={() => setPicked(null)}
        />
      )}
      {toast}
    </div>
  );
};

export default OrdersTable;
