import {
  LuWrench,
  LuUsers,
  LuWallet,
  LuCalendar,
  LuChevronDown,
  LuFileText,
  LuClipboardCheck,
  LuStar,
  LuTrendingUp,
  LuCircleCheck,
  LuChartPie,
  LuFlame,
  LuArrowLeft,
  LuIdCard,
  LuSlidersHorizontal,
  LuX,
} from "react-icons/lu";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Sidebar, TopBar, num, useToast } from "./adminlayout.jsx";
import "./admindashboard.css";

const colors = [
  "#1ea0e8",
  "#f97316",
  "#0b5f8a",
  "#e09a1a",
  "#10b981",
  "#8b5cf6",
];

const chartTabs = [
  { key: "revenue", name: "الإيرادات" },
  { key: "orders", name: "عدد الطلبات" },
  { key: "pros", name: "المرفقين الجدد" },
];

const badge = {
  blue: "bg-sky-50 text-sky-600",
  amber: "bg-amber-50 text-amber-600",
  green: "bg-emerald-50 text-emerald-600",
};

function growth(v) {
  if (v === undefined || v === null) return null;
  return (v > 0 ? "+" : "") + v + "%";
}

function Growth({ v }) {
  if (growth(v) === null) return <span></span>;
  return (
    <span className="text-[10px] bg-emerald-50 text-emerald-600 rounded-full px-2 py-1 flex items-center gap-1">
      <LuTrendingUp /> {growth(v)}
    </span>
  );
}

function Title({ days, setDays }) {
  return (
    <div className="flex items-start justify-between gap-4 px-2">
      <div className="max-w-[640px]">
        <div className="text-xs text-sky-700 flex items-center gap-1 mb-1">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span> تحديث حي
          ومباشر للمنصة
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          لوحة القيادة والمؤشرات العامة
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          متابعة أداء العمليات الميدانية، نمو المستخدمين، والتدفقات المالية
          لمنصة مهارتي في الوقت الفعلي.
        </p>
      </div>
      <div className="flex flex-col gap-3 items-start">
        <label className="card px-4 py-2 text-sm flex items-center gap-2">
          <LuCalendar className="text-sky-600" />
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="bg-transparent outline-none cursor-pointer"
          >
            <option value={7}>آخر 7 أيام</option>
            <option value={30}>آخر 30 يوما</option>
            <option value={90}>آخر 90 يوما</option>
          </select>
          <LuChevronDown />
        </label>
        <button
          onClick={() => window.print()}
          className="bg-orange-500 text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer print:hidden"
        >
          <LuFileText /> تصدير التقرير الدوري (PDF)
        </button>
      </div>
    </div>
  );
}

function Stats({ stats, currency }) {
  const u = stats.users || {};
  const o = stats.orders || {};
  const r = stats.revenue || {};
  const s = stats.satisfaction || {};
  const total = (o.inProgress || 0) + (o.negotiating || 0) + (o.waiting || 0);
  const part = (v) => (total ? ((v || 0) / total) * 100 : 0) + "%";

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="card p-4">
        <div className="flex justify-between items-start">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-sky-600 flex items-center justify-center text-xl">
            <LuUsers />
          </div>
          <Growth v={u.growth} />
        </div>
        <div className="text-xs text-slate-500 mt-4">
          إجمالي المستخدمين المسجلين
        </div>
        <div className="mt-1">
          <span className="text-3xl font-extrabold">{num(u.total)}</span>
        </div>
        <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
          <span>{num(u.clients)} عميل</span>
          <span>{num(u.pros)} حرفي معتمد</span>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex justify-between items-start">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-sky-600 flex items-center justify-center text-xl">
            <LuClipboardCheck />
          </div>
          <Growth v={o.growth} />
        </div>
        <div className="text-xs text-slate-500 mt-4">
          الطلبات النشطة الحالية
        </div>
        <div className="mt-1">
          <span className="text-3xl font-extrabold">{num(o.active)}</span>
        </div>
        <div className="flex h-1.5 rounded-full overflow-hidden mt-5 gap-0.5 bg-slate-100">
          <div
            className="bg-sky-500"
            style={{ width: part(o.inProgress) }}
          ></div>
          <div
            className="bg-orange-500"
            style={{ width: part(o.negotiating) }}
          ></div>
          <div
            className="bg-slate-300"
            style={{ width: part(o.waiting) }}
          ></div>
        </div>
        <div className="flex justify-between text-[10px] text-slate-500 mt-2">
          <span>{num(o.inProgress)} قيد التنفيذ</span>
          <span>{num(o.negotiating)} تفاوض</span>
          <span>{num(o.waiting)} انتظار</span>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex justify-between items-start">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-orange-500 flex items-center justify-center text-xl">
            <LuWallet />
          </div>
          <Growth v={r.growth} />
        </div>
        <div className="text-xs text-slate-500 mt-4">
          إجمالي الإيرادات والعمولات
        </div>
        <div className="mt-1">
          <span className="text-3xl font-extrabold">{num(r.total)}</span>{" "}
          <span className="text-[10px] text-slate-400">{currency}</span>
        </div>
        <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
          <span>أموال الضمان المحجوزة:</span>
          <span className="font-bold text-sky-700">
            {num(r.escrow)} {currency}
          </span>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex justify-between items-start">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-sky-600 flex items-center justify-center text-xl">
            <LuCircleCheck />
          </div>
          <span className="text-[10px] text-amber-600 font-bold flex items-center gap-1">
            <LuStar /> {s.rating ?? "-"} / 5.0
          </span>
        </div>
        <div className="text-xs text-slate-500 mt-4">
          نسبة رضا العملاء وجودة الإنجاز
        </div>
        <div className="mt-1">
          <span className="text-3xl font-extrabold">{s.rate ?? "-"}%</span>
        </div>
        <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
          <span>متوسط حل الشكاوى:</span>
          <span className="font-bold text-sky-700">{s.avgResolve || "-"}</span>
        </div>
      </div>
    </div>
  );
}

function Chart({ chart }) {
  const [tab, setTab] = useState("revenue");
  const [showPeak, setShowPeak] = useState(false);
  const series = chart.series || {};
  const values = series[tab] || (tab === "revenue" ? chart.values : []) || [];
  const labels = chart.labels || [];
  const min = Math.min(...values);
  const max = Math.max(...values);

  // نقطة لكل قيمة: x من 0 لـ 600 و y من 190 (الاقل) لـ 50 (الاعلى)
  const pts = values.map((v, i) => [
    (i * 600) / (values.length - 1),
    190 - ((v - min) / (max - min || 1)) * 140,
  ]);

  let line = "";
  pts.forEach((p, i) => {
    if (i === 0) {
      line = "M" + p[0] + " " + p[1];
    } else {
      const mid = (pts[i - 1][0] + p[0]) / 2;
      line +=
        " C " +
        mid +
        " " +
        pts[i - 1][1] +
        ", " +
        mid +
        " " +
        p[1] +
        ", " +
        p[0] +
        " " +
        p[1];
    }
  });

  return (
    <div className="card p-5 flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-extrabold text-xl leading-7">
            حجم العمليات والتدفقات المالية الأسبوعية
          </h2>
          <p className="text-[11px] text-slate-500 mt-1">
            مقارنة أداء الأسابيع الأربعة الماضية مع ذروة عطلات نهاية الأسبوع
          </p>
        </div>
        <div className="chip p-1 flex text-[11px] font-bold">
          {chartTabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={
                "rounded-lg px-3 py-2 cursor-pointer " +
                (tab === t.key
                  ? "bg-white shadow text-sky-700"
                  : "text-slate-500")
              }
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div dir="ltr" className="mt-6 relative h-[200px]">
        {pts.length < 2 ? (
          <div className="h-full flex items-center justify-center text-sm text-slate-400">
            لا توجد بيانات
          </div>
        ) : (
          <>
            <svg
              viewBox="0 0 600 200"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1ea0e8" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#1ea0e8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={line + " L600 200 L0 200 Z"} fill="url(#fill)" />
              <path d={line} fill="none" stroke="#1ea0e8" strokeWidth="3" />
            </svg>
            {pts.map((p, i) => (
              <span
                key={i}
                className={
                  "absolute w-3 h-3 rounded-full border-2 " +
                  (i === pts.length - 1
                    ? "bg-orange-500 border-white"
                    : "bg-white border-sky-500")
                }
                style={{
                  left: p[0] / 6 + "%",
                  top: p[1] / 2 + "%",
                  transform: "translate(-50%, -50%)",
                }}
              ></span>
            ))}
          </>
        )}
      </div>

      <div
        dir="ltr"
        className="flex justify-between text-[10px] text-slate-600 mt-2"
      >
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>

      {chart.peak && (
        <div className="chip mt-4 p-3 flex items-center justify-between text-[11px] text-slate-600">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-orange-500">
              <LuFlame />
            </span>
            <span>{chart.peak}</span>
          </div>
          {chart.peakDetails && (
            <button
              onClick={() => setShowPeak(!showPeak)}
              className="text-sky-700 font-bold cursor-pointer"
            >
              {showPeak ? "إخفاء التفاصيل" : "عرض تفاصيل الذروة"}
            </button>
          )}
        </div>
      )}
      {showPeak && (
        <div className="text-[11px] text-slate-600 mt-2 px-3 whitespace-pre-line">
          {chart.peakDetails}
        </div>
      )}
    </div>
  );
}

function Services({ services }) {
  // نبني الدونات من النسب
  let start = 0;
  const parts = services.map((s, i) => {
    const from = start;
    start += Number(s.percent) || 0;
    return colors[i % colors.length] + " " + from + "% " + start + "%";
  });
  const bg = parts.length
    ? "conic-gradient(" + parts.join(", ") + ")"
    : "#e5e7eb";

  return (
    <div className="card p-5 flex flex-col">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-extrabold text-lg">الخدمات الأكثر طلبا</h2>
          <p className="text-[11px] text-slate-500 mt-1">
            توزيع حصة الطلبات المكتملة حسب التخصص
          </p>
        </div>
        <LuChartPie className="text-slate-500" />
      </div>

      <div className="flex justify-center my-6">
        <div
          className="w-[190px] h-[190px] rounded-full flex items-center justify-center"
          style={{ background: bg }}
        >
          <div className="w-[130px] h-[130px] rounded-full bg-white flex flex-col items-center justify-center">
            <div className="font-extrabold text-xl">
              {services.length ? "100%" : "-"}
            </div>
            <div className="text-[10px] text-slate-500">تغطية القطاعات</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-auto">
        {services.map((s, i) => (
          <div
            key={s.name}
            className="chip px-3 py-2 flex items-center justify-between text-[11px]"
          >
            <span className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: colors[i % colors.length] }}
              ></span>{" "}
              {s.name}
            </span>
            <b>{s.percent}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function Orders({ orders, total, currency, ordersRoute, onView }) {
  const [picked, setPicked] = useState(null);
  const [toast, show] = useToast();

  function view(o) {
    setPicked(o);
    if (onView) onView(o);
  }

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
            <tr key={o.id} className="border-b border-slate-100 last:border-0">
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
                  onClick={() => view(o)}
                  className="chip px-2 py-2 text-sky-700 font-bold cursor-pointer"
                >
                  فحص تفصيلي
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <div className="text-center text-sm text-slate-400 py-8">
          لا توجد طلبات حاليا
        </div>
      )}

      {picked && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setPicked(null)}
        >
          <div
            className="card w-[420px] p-6 flex flex-col gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-extrabold text-lg">
                تفاصيل الطلب {picked.id}
              </h3>
              <button
                onClick={() => setPicked(null)}
                className="cursor-pointer"
              >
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
          </div>
        </div>
      )}
      {toast}
    </div>
  );
}

function Verify({ count, usersRoute }) {
  return (
    <div className="card p-5">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-amber-50 text-orange-500 flex items-center justify-center text-xl">
          <LuIdCard />
        </div>
        <span className="text-[10px] bg-amber-50 text-amber-600 rounded-full px-2 py-1">
          {num(count)} طلب معلق
        </span>
      </div>
      <h3 className="font-extrabold text-lg mt-3">توثيق هويات المهنيين</h3>
      <p className="text-[11px] text-slate-500 mt-1">
        يوجد {num(count)} حرفيا بانتظار التحقق من شهادات مزاولة المهنة والسجل
        التجاري الوطني لتفعيل حساباتهم.
      </p>
      <Link
        to={usersRoute + "?tab=pending"}
        className="w-full mt-4 bg-orange-500 text-white font-bold text-sm rounded-xl py-3 flex items-center justify-center gap-2"
      >
        <LuSlidersHorizontal /> بدء التدقيق المباشر الآن
      </Link>
    </div>
  );
}

function Stability({ system }) {
  const ms = Number(system.responseMs) || 0;
  const speed = Math.max(10, 100 - ms / 10) + "%";
  const up = system.uptime ?? 0;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-lg">مؤشر استقرار المنظومة</h3>
        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
      </div>
      <div className="flex flex-col gap-3 mt-4 text-[10px] text-slate-600">
        <div>
          <div className="flex justify-between mb-1">
            <span>جاهزية السيرفرات (Uptime)</span>
            <b>{system.uptime ?? "-"}%</b>
          </div>
          <div className="h-1.5 rounded-full bg-slate-100">
            <div
              className="h-1.5 rounded-full bg-emerald-500"
              style={{ width: up + "%" }}
            ></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>سرعة استجابة واجهة التطبيق</span>
            <b>{system.responseMs ?? "-"}ms</b>
          </div>
          <div className="h-1.5 rounded-full bg-sky-100">
            <div
              className="h-1.5 rounded-full bg-sky-500"
              style={{ width: speed }}
            ></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>بوابات الدفع الإلكتروني</span>
            <b
              className={
                system.paymentsOk ? "text-emerald-600" : "text-red-600"
              }
            >
              {system.paymentsOk ? "تعمل بنجاح" : "غير متاحة"}
            </b>
          </div>
          <div
            className={
              "h-1.5 rounded-full " +
              (system.paymentsOk ? "bg-emerald-500" : "bg-red-400")
            }
          ></div>
        </div>
      </div>
      <div className="border-t border-slate-100 mt-4 pt-3 flex justify-between text-[10px] text-slate-500">
        <span>{system.region || ""}</span>
        <b className="text-sky-700">{system.state || ""}</b>
      </div>
    </div>
  );
}

/*
  props إضافية اختيارية: onRangeChange(days)، onOrderView(order)، onNotificationClick(kind, item)
  data.notifications و data.messages: [{ id, title, text, time, read }]
*/
function AdminDashboard({
  data = {},
  user = {},
  log = false,
  routes = {},
  onLogout,
  onRangeChange,
  onOrderView,
  onNotificationClick,
}) {
  const [search, setSearch] = useState("");
  const [days, setDays] = useState(30);

  function changeDays(d) {
    setDays(d);
    if (onRangeChange) onRangeChange(d);
  }
  const stats = data.stats || {};
  const system = data.system || {};
  const currency = data.currency || "";

  // البحث العلوي بيفلتر جدول الطلبات
  const text = search.trim().toLowerCase();
  const orders = (data.orders || []).filter((o) => {
    if (!text) return true;
    return [o.id, o.client, o.pro, o.job]
      .join(" ")
      .toLowerCase()
      .includes(text);
  });

  if (!log) {
    return (
      <div
        dir="rtl"
        className="adminPage min-h-screen flex items-center justify-center text-slate-600"
      >
        من فضلك سجل الدخول أولا
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex gap-4 items-start text-slate-800"
    >
      <Sidebar
        system={system}
        routes={routes}
        onLogout={onLogout}
        active="overview"
      />

      <main className="flex-1 min-w-0 flex flex-col gap-5">
        <TopBar
          user={user}
          search={search}
          onSearch={setSearch}
          notifications={data.notifications}
          messages={data.messages}
          onItemClick={onNotificationClick}
        />
        <Title days={days} setDays={changeDays} />
        <Stats stats={stats} currency={currency} />

        <div className="grid grid-cols-[3fr_2fr] gap-4">
          <Chart chart={data.chart || {}} />
          <Services services={data.services || []} />
        </div>

        <div className="grid grid-cols-[3fr_2fr] gap-4">
          <Orders
            orders={orders}
            total={data.totalOrders}
            currency={currency}
            ordersRoute={routes.orders}
            onView={onOrderView}
          />
          <div className="flex flex-col gap-4">
            <Verify
              count={data.pendingPros}
              usersRoute={routes.users || "/admin/users"}
            />
            <Stability system={system} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
