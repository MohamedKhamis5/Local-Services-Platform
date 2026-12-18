/*
 * المكون (Component): Orders
 * الوصف (Purpose): يعرض أحدث طلبات العملاء في لوحة الإدارة، مع صفوف الطلبات وإمكانية فتح تفاصيلها.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin
 * نقاط مهمة للشرح (Key Notes): props: Orders(orders,total,currency,ordersRoute,onView)؛ hooks: useState؛ تفاعلات: onClick, onClose, onView.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuWrench, LuX } from "react-icons/lu";
import { num } from "../../dashboard/format.js";

const badge = {
  blue: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400",
  amber: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
  green: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
};

const Box = ({ onClose, children }) => {
  const stop = (e) => e.stopPropagation();

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >


      <div
        className="card w-full max-w-[420px] p-6 flex flex-col gap-2"
        onClick={stop}
      >


        {children}
      </div>
    </div>);

};


const Line = ({ name, val }) => {
  return (
    <div className="text-sm">
      {name}: <b>{val || "-"}</b>
    </div>);


};


const Row = ({ o, currency, onView }) => {
  return (
    <tr className="border-b border-slate-100 dark:border-slate-800 last:border-0">
      <td className="p-3 font-bold text-sky-700 dark:text-sky-400">
        {o.id}
      </td>

      <td className="p-3 font-bold">
        {o.client}
      </td>

      <td className="p-3 text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <LuWrench className="text-sky-600 dark:text-sky-400" /> {o.pro}
        </span>
      </td>

      <td className="p-3">
        <span className="chip px-2 py-1 inline-block">
          {o.job}
        </span>
      </td>

      <td className="p-3 font-bold">
        {num(o.price)} {currency}
      </td>

      <td className="p-3">
        <span
          className={
          "rounded-full px-3 py-1.5 inline-block font-bold " + (
          badge[o.type] || badge.blue)
          }
        >
          {o.status}
        </span>

      </td>

      <td className="p-3">
        <button
          onClick={() => onView(o)}
          className="chip px-2 py-2 text-sky-700 dark:text-sky-400 font-bold cursor-pointer"
        >
          فحص تفصيلي
        </button>
      </td>
    </tr>);

};

const Details = ({ picked, currency, onClose }) => {
  return (
    <Box onClose={onClose}>
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-extrabold text-lg">
          تفاصيل الطلب {picked.id}
        </h2>

        <button onClick={onClose}
        aria-label="إغلاق" className="cursor-pointer">
          <LuX />
        </button>
      </div>

      <Line name="العميل" val={picked.client} />
      <Line name="الفني المعين" val={picked.pro} />
      <Line name="الطلب" val={picked.job} />
      <Line name="التخصص" val={picked.specialty} />
      <Line
        name="المبلغ"
        val={num(picked.price) + " " + currency}
      />
      <Line name="الحالة" val={picked.status} />

      {picked.note &&
      <Line name="ملاحظات" val={picked.note} />
      }
    </Box>);

};

const Orders = ({ orders, total, currency, ordersRoute, onView }) => {
  const [picked, setPicked] = useState(null);
  const [msg, setMsg] = useState("");

  const view = (o) => {
    setPicked(o);

    if (onView) onView(o);
  };

  const allLink =
  "text-sky-700 dark:text-sky-400 text-[11px] font-bold flex items-center gap-1 cursor-pointer";

  return (
    <div className="card p-5">
      <div className="flex flex-wrap gap-2 justify-between items-start">
        <div>
          <h2 className="font-extrabold text-lg">
            أحدث العمليات والطلبات قيد المتابعة الحية
          </h2>

          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
            مراقبة مسار التنفيذ بين العميل ومزود الخدمة المعتمد
          </p>
        </div>

        {ordersRoute ?
        <Link to={ordersRoute} className={allLink}>
            <LuArrowLeft /> عرض كافة الطلبات ({num(total)})
          </Link> :

        <button
          onClick={() =>
          setMsg("صفحة كل الطلبات للإدارة قيد التجهيز، استخدم \"فحص تفصيلي\" لكل طلب حاليًا")
          }
          className={allLink}
        >
            <LuArrowLeft /> عرض كافة الطلبات ({num(total)})
          </button>
        }
      </div>

      {msg &&
      <div className="text-[11px] text-orange-700 dark:text-orange-500 mt-2">
          {msg}
        </div>
      }

      <div className="overflow-x-auto mt-4">
      <table className="w-full min-w-[560px] text-[11px] text-right">
        <thead>
          <tr className="bg-sky-50 dark:bg-sky-500/10 text-slate-600 dark:text-slate-400">
            <th className="p-3 rounded-r-xl font-normal">
              رقم الطلب
            </th>

            <th className="p-3 font-normal">العميل</th>
            <th className="p-3 font-normal">الفني المعين</th>
            <th className="p-3 font-normal">التخصص</th>
            <th className="p-3 font-normal">المبلغ</th>
            <th className="p-3 font-normal">الحالة</th>

            <th className="p-3 rounded-l-xl font-normal">
              إجراء
            </th>
          </tr>
        </thead>
  

        <tbody>
          {orders.map((o) =>
            <Row
              key={o.id}
              o={o}
              currency={currency}
              onView={view}
            />
            )}
        </tbody>
      </table>
      </div>


      {orders.length === 0 &&
      <div className="text-center text-sm text-slate-600 dark:text-slate-400 py-8">
          لا توجد طلبات حاليا
        </div>
      }

      {picked &&
      <Details
        picked={picked}
        currency={currency}
        onClose={() => setPicked(null)}
      />
      }
    </div>);

};
export default Orders;