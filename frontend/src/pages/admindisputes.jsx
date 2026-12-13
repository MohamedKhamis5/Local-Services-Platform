import { useState } from "react";
import { LuShieldAlert, LuCircleCheck, LuClock } from "react-icons/lu";
import AdminBar from "../components/dashboard/adminbar.jsx";
import "./admindashboard.css";

const initialDisputes = [
  {
    id: "DSP-104",
    orderCode: "MH-84920",
    client: "محمد السعيد",
    pro: "أحمد منصور",
    reason: "تأخر عن الموعد المحدد بأكثر من ساعة",
    status: "open",
    date: "اليوم",
  },
  {
    id: "DSP-103",
    orderCode: "MH-84895",
    client: "سارة محمود",
    pro: "كريم حسن",
    reason: "استفسار حول تكلفة قطع الغيار الإضافية",
    status: "resolved",
    date: "منذ يومين",
  },
];

export default function AdminDisputes() {
  const [disputes, setDisputes] = useState(initialDisputes);
  const [filter, setFilter] = useState("all");

  const resolveDispute = (id) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "resolved" } : d))
    );
  };

  const shown = disputes.filter((d) =>
    filter === "all" ? true : d.status === filter
  );

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex gap-4 items-start text-slate-800"
    >
      <AdminBar active="disputes" />

      <main className="flex-1 min-w-0 flex flex-col gap-4">
        <div className="card p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              إدارة النزاعات والشكاوى
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              مراجعة البلاغات المفتوحة بين العملاء والفنيين وحلها وفق سياسة الضمان.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { key: "all", label: "الكل" },
              { key: "open", label: "مفتوحة" },
              { key: "resolved", label: "تم الحل" },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setFilter(t.key)}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                  filter === t.key
                    ? "bg-[#006699] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {shown.map((item) => (
            <div
              key={item.id}
              className="card p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[#006699]">
                    {item.id}
                  </span>
                  <span className="text-xs text-slate-400">
                    • طلب {item.orderCode}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      item.status === "open"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-emerald-50 text-emerald-600"
                    }`}
                  >
                    {item.status === "open" ? (
                      <>
                        <LuClock /> قيد المراجعة
                      </>
                    ) : (
                      <>
                        <LuCircleCheck /> تم الحل
                      </>
                    )}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">{item.reason}</p>
                <p className="text-xs text-slate-500">
                  العميل: <strong>{item.client}</strong> — الفني:{" "}
                  <strong>{item.pro}</strong> ({item.date})
                </p>
              </div>

              {item.status === "open" ? (
                <button
                  type="button"
                  onClick={() => resolveDispute(item.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition"
                >
                  <LuShieldAlert />
                  <span>اعتماد الحل وإغلاق البلاغ</span>
                </button>
              ) : (
                <span className="text-xs font-bold text-slate-400">
                  مغلق
                </span>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}