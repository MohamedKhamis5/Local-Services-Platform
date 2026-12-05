import { useState } from "react";
import {
  LuScale,
  LuTriangleAlert,
  LuSearchCheck,
  LuTimer,
  LuDownload,
  LuShieldCheck,
  LuUser,
  LuWrench,
  LuImage,
  LuX,
  LuFileText,
  LuLock,
  LuClock,
  LuMapPin,
  LuUndo2,
  LuBanknote,
  LuHandshake,
  LuMessageCircleQuestion,
  LuCircleCheck,
  LuArchive,
} from "react-icons/lu";
import { Sidebar, TopBar, num, useToast } from "./adminlayout.jsx";
import "./admindashboard.css";

const tabList = [
  { key: "all", name: "جميع النزاعات" },
  { key: "investigating", name: "قيد التحقيق والفحص" },
  { key: "awaiting", name: "بانتظار الأطراف" },
  { key: "urgent", name: "عاجل" },
  { key: "closed", name: "تم الفصل والإغلاق" },
];

const statusColor = {
  open: "bg-red-50 text-red-600",
  investigating: "bg-sky-50 text-sky-700",
  awaiting: "bg-orange-50 text-orange-600",
  closed: "bg-emerald-50 text-emerald-600",
};

const statusName = {
  open: "مفتوح",
  investigating: "قيد التحقيق",
  awaiting: "بانتظار الأطراف",
  closed: "تم الفصل",
};

const actions = [
  {
    key: "refund",
    name: "استرداد كامل للعميل وإنهاء المهمة",
    icon: LuUndo2,
    color: "bg-orange-500 text-white",
    done: "تم استرداد المبلغ للعميل",
  },
  {
    key: "fix",
    name: "صرف المبلغ للفني + إلزام بالإصلاح الفوري",
    icon: LuWrench,
    color: "bg-sky-500 text-white",
    done: "تم الصرف للفني مع إلزامه بالإصلاح",
  },
  {
    key: "pay",
    name: "صرف المبلغ للفني وإغلاق النزاع",
    icon: LuBanknote,
    color: "chip text-slate-700",
    done: "تم الصرف للفني",
  },
  {
    key: "split",
    name: "تسوية ودية 50/50",
    icon: LuHandshake,
    color: "chip text-slate-700",
    done: "تمت التسوية 50/50",
  },
  {
    key: "info",
    name: "طلب معلومات إضافية من الأطراف",
    icon: LuMessageCircleQuestion,
    color: "chip text-slate-700",
    done: "تم طلب معلومات إضافية",
  },
  {
    key: "reject",
    name: "رفض البلاغ وإغلاقه",
    icon: LuX,
    color: "chip text-red-600",
    done: "تم رفض البلاغ",
  },
];

function Mini({ icon: Icon, color, title, value }) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <div
        className={
          "w-11 h-11 rounded-xl flex items-center justify-center text-xl " +
          color
        }
      >
        <Icon />
      </div>
      <div>
        <div className="text-[11px] text-slate-500">{title}</div>
        <div className="text-3xl font-extrabold leading-9">{value}</div>
      </div>
    </div>
  );
}

function Party({ icon: Icon, color, label, p = {}, onPhoto }) {
  const list = p.evidence || [];
  return (
    <div className="card border border-slate-100 p-4 flex flex-col gap-3 flex-1 min-w-0">
      <div className="flex items-center gap-3">
        <div
          className={
            "w-10 h-10 rounded-full flex items-center justify-center text-lg " +
            color
          }
        >
          <Icon />
        </div>
        <div>
          <div className="font-extrabold text-slate-900">{p.name || "-"}</div>
          <div className="text-[11px] text-slate-500">{p.role || label}</div>
        </div>
      </div>
      <div className="text-[11px] font-bold text-slate-500">{label}</div>
      <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3 leading-6">
        {p.claim || "-"}
      </p>
      <div className="text-[11px] font-bold text-slate-500">
        الأدلة المرفقة ({list.length})
      </div>
      {list.length === 0 ? (
        <div className="text-xs text-slate-400">-</div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {list.map((e, i) => (
            <button
              key={e.id || i}
              onClick={() => onPhoto(e)}
              className="rounded-xl bg-slate-100 h-20 overflow-hidden text-[10px] text-slate-500 flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              {e.url ? (
                <img
                  src={e.url}
                  alt={e.label || ""}
                  className="w-full h-14 object-cover"
                />
              ) : (
                <LuImage className="text-lg" />
              )}
              <span>{e.label || "-"}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Photo({ e, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div className="card p-4 w-[480px]" onClick={(x) => x.stopPropagation()}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-extrabold">{e.label || "دليل"}</h3>
          <button onClick={onClose} className="cursor-pointer">
            <LuX />
          </button>
        </div>
        {e.url ? (
          <img src={e.url} alt={e.label || ""} className="w-full rounded-xl" />
        ) : (
          <div className="text-sm text-slate-500 p-8 text-center">
            مفيش صورة للدليل ده
          </div>
        )}
      </div>
    </div>
  );
}

function Confirm({ action, d, note, busy, onYes, onNo }) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onNo}
    >
      <div
        className="card w-[400px] p-6 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-extrabold text-lg">تأكيد القرار</h3>
        <p className="text-sm text-slate-600">{action.name}</p>
        <p className="text-xs text-slate-500">النزاع: {d.code || d.id}</p>
        {note && (
          <p className="text-xs bg-slate-50 rounded-xl p-3 text-slate-600">
            {note}
          </p>
        )}
        <div className="flex gap-2">
          <button
            disabled={busy}
            onClick={onYes}
            className="flex-1 bg-orange-500 text-white font-bold rounded-xl py-3 cursor-pointer disabled:opacity-50"
          >
            تأكيد
          </button>
          <button
            onClick={onNo}
            className="flex-1 chip font-bold py-3 cursor-pointer"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminDisputes(props) {
  const {
    data = {},
    user = {},
    log = false,
    routes = {},
    onLogout,
    onResolve,
    onPolicyDownload,
    onNotificationClick,
  } = props;
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("new");
  const [pickedId, setPickedId] = useState(null);
  const [note, setNote] = useState("");
  const [asking, setAsking] = useState(null);
  const [busy, setBusy] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [changes, setChanges] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [toast, show] = useToast();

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

  const currency = data.currency || "";
  const policy = data.policy || {};
  const all = (data.disputes || []).map((d) =>
    changes[d.id] ? { ...d, ...changes[d.id] } : d,
  );
  const text = search.trim().toLowerCase();

  const count = {
    all: all.length,
    investigating: all.filter((d) => d.status === "investigating").length,
    awaiting: all.filter((d) => d.status === "awaiting").length,
    urgent: all.filter((d) => d.urgent && d.status !== "closed").length,
    closed: all.filter((d) => d.status === "closed").length,
  };

  const stats = {
    open: all.filter((d) => d.status !== "closed").length,
    investigating: count.investigating,
    ...(data.stats || {}),
  };

  let list = all.filter((d) => {
    if (tab === "urgent" && !(d.urgent && d.status !== "closed")) return false;
    if (tab !== "all" && tab !== "urgent" && d.status !== tab) return false;
    if (!text) return true;
    return [
      d.code,
      d.title,
      d.requestNo,
      d.client && d.client.name,
      d.pro && d.pro.name,
    ]
      .join(" ")
      .toLowerCase()
      .includes(text);
  });
  if (sort === "amount")
    list = [...list].sort((a, b) => (b.amount || 0) - (a.amount || 0));

  const urgentList = list.filter((d) => d.urgent && d.status !== "closed");
  const shownUrgent = showAll ? list : urgentList.slice(0, 3);
  const current = all.find((d) => d.id === pickedId) || list[0] || null;

  function exportCsv() {
    const head = [
      "الكود",
      "العنوان",
      "الحالة",
      "المبلغ",
      "العميل",
      "الفني",
      "رقم الطلب",
    ];
    const rows = list.map((d) => [
      d.code,
      d.title,
      statusName[d.status],
      d.amount,
      d.client && d.client.name,
      d.pro && d.pro.name,
      d.requestNo,
    ]);
    const csv = [head, ...rows]
      .map((r) =>
        r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(
      new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "disputes.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function ask(a) {
    if (!note.trim() && a.key !== "info") {
      show("اكتب أسباب القرار الأول");
      return;
    }
    setAsking(a);
  }

  async function confirm() {
    const a = asking;
    setBusy(true);
    try {
      if (onResolve) await onResolve(a.key, current, note);
      setChanges({
        ...changes,
        [current.id]: {
          status: a.key === "info" ? "awaiting" : "closed",
          resolution: a.done,
          note,
        },
      });
      show(onResolve ? a.done : a.done + " (محليا، لسه متحفظش في السيرفر)");
      setNote("");
      setAsking(null);
    } catch {
      show("حصل خطأ، حاول تاني");
    }
    setBusy(false);
  }

  function downloadPolicy() {
    if (onPolicyDownload) onPolicyDownload(policy);
    else if (policy.url) window.open(policy.url, "_blank");
    else show("مفيش ملف سياسة متوصل");
  }

  const d = current;

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex gap-4 items-start text-slate-800"
    >
      <Sidebar
        system={data.system || {}}
        routes={routes}
        onLogout={onLogout}
        active="disputes"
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

        <div className="card p-6 flex items-center justify-between gap-4">
          <div className="flex gap-3 flex-1">
            <span className="w-1.5 h-10 rounded-full bg-orange-500 mt-1"></span>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">
                إدارة البلاغات وفض النزاعات (Dispute &amp; Moderation)
              </h1>
              <p className="text-sm text-slate-500 mt-2">
                مراجعة الشكاوى الميدانية بين العملاء ومقدمي الخدمة، تدقيق وثائق
                الفحص الميداني، والتحكم في ضمان الدفع لحماية حقوق المنظومة.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Mini
              icon={LuTriangleAlert}
              color="bg-red-50 text-red-500"
              title="نزاعات مفتوحة"
              value={num(stats.open)}
            />
            <Mini
              icon={LuSearchCheck}
              color="bg-orange-50 text-orange-500"
              title="قيد التحقيق"
              value={num(stats.investigating)}
            />
            <Mini
              icon={LuTimer}
              color="bg-sky-50 text-sky-600"
              title="متوسط الإغلاق (دقيقة)"
              value={num(stats.avgClose)}
            />
          </div>
        </div>

        <div className="card p-5 flex flex-col gap-3">
          <div className="flex gap-2 flex-wrap items-center">
            {tabList.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={
                  "rounded-full px-4 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer " +
                  (tab === t.key
                    ? "bg-sky-100 text-sky-800"
                    : "bg-slate-100 text-slate-600")
                }
              >
                {t.name}
                <span className="bg-white rounded-full px-2 py-0.5 text-[10px] text-sky-600">
                  {num(count[t.key])}
                </span>
              </button>
            ))}
            <div className="flex-1"></div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="chip px-3 py-2 text-xs outline-none cursor-pointer"
            >
              <option value="new">الترتيب: الأحدث</option>
              <option value="amount">الترتيب: الأعلى ضمانا</option>
            </select>
            <button
              onClick={exportCsv}
              className="chip px-4 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <LuDownload /> تصدير CSV
            </button>
          </div>
        </div>

        <div className="flex gap-5 items-start">
          <aside className="w-[300px] shrink-0 flex flex-col gap-4">
            <div className="card p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <LuScale className="text-sky-600" /> قائمة النزاعات{" "}
                  {showAll ? "" : "العاجلة"}
                </h3>
                <span className="text-[10px] bg-red-50 text-red-600 rounded-full px-2 py-1">
                  {num(shownUrgent.length)} نزاع
                </span>
              </div>
              {shownUrgent.length === 0 && (
                <div className="text-xs text-slate-400 text-center py-6">
                  مفيش نزاعات
                </div>
              )}
              {shownUrgent.map((x) => (
                <button
                  key={x.id}
                  onClick={() => {
                    setPickedId(x.id);
                    setNote("");
                  }}
                  className={
                    "text-right rounded-xl p-3 border cursor-pointer flex flex-col gap-1 " +
                    (d && d.id === x.id
                      ? "border-sky-400 bg-sky-50"
                      : "border-slate-100 bg-white")
                  }
                >
                  <span className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-500">
                      {x.code || "-"}
                    </span>
                    <span
                      className={
                        "text-[10px] rounded-full px-2 py-0.5 " +
                        (statusColor[x.status] || "")
                      }
                    >
                      {x.statusText || statusName[x.status] || "-"}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-slate-800 leading-5">
                    {x.title || "-"}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {x.amount === undefined
                      ? "-"
                      : num(x.amount) + " " + currency}
                  </span>
                </button>
              ))}
              <button
                onClick={() => setShowAll(!showAll)}
                className="chip text-xs font-bold py-2 flex items-center justify-center gap-2 cursor-pointer"
              >
                <LuArchive />{" "}
                {showAll
                  ? "عرض العاجلة فقط"
                  : "عرض أرشيف النزاعات (" + num(list.length) + ")"}
              </button>
            </div>

            <div className="card p-4 flex flex-col gap-3">
              <h3 className="font-extrabold text-sm flex items-center gap-2">
                <LuShieldCheck className="text-sky-600" />{" "}
                {policy.title || "ميثاق الضمان الذهبي وسياسة التحكيم"}
              </h3>
              {policy.text && (
                <p className="text-[11px] text-slate-500 leading-5">
                  {policy.text}
                </p>
              )}
              {(policy.items || []).map((it, i) => (
                <div key={i} className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-800">
                    {it.title || "-"}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 leading-5">
                    {it.text || "-"}
                  </div>
                </div>
              ))}
              <button
                onClick={downloadPolicy}
                className="text-xs font-bold text-sky-700 flex items-center gap-2 cursor-pointer"
              >
                <LuFileText /> تحميل ملف السياسة PDF
              </button>
            </div>
          </aside>

          <section className="flex-1 min-w-0 card p-5 flex flex-col gap-4">
            {!d ? (
              <div className="text-center text-slate-400 py-24">
                اختار نزاع من القائمة عشان تشوف تفاصيله
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h2 className="text-xl font-extrabold">
                        تذكرة نزاع #{d.code || d.id}
                      </h2>
                      <span
                        className={
                          "text-[10px] rounded-full px-2 py-1 " +
                          (statusColor[d.status] || "")
                        }
                      >
                        {statusName[d.status] || "-"}
                      </span>
                      {d.tag && (
                        <span className="text-[10px] rounded-full px-2 py-1 bg-orange-50 text-orange-600">
                          {d.tag}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-slate-600">
                      {d.title2 || d.title || "-"}
                    </div>
                    <p className="text-xs text-slate-500 mt-2 leading-6 max-w-[520px]">
                      {d.summary || "-"}
                    </p>
                  </div>
                  <div className="chip p-4 text-center min-w-[170px]">
                    <div className="text-[10px] text-slate-500 flex items-center justify-center gap-1">
                      <LuLock /> مبلغ الضمان المحتجز (Escrow)
                    </div>
                    <div className="text-2xl font-extrabold text-sky-700 mt-1">
                      {d.amount === undefined
                        ? "-"
                        : num(d.amount) + " " + currency}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3 text-xs">
                  {[
                    ["رقم الطلب الميداني", d.requestNo, LuFileText],
                    ["تاريخ المعاينة", d.date, LuClock],
                    ["موقع العمل", d.place, LuMapPin],
                    ["مهلة الحسم", d.deadline, LuTimer],
                  ].map(([k, v, I]) => (
                    <div key={k} className="bg-slate-50 rounded-xl p-3">
                      <div className="text-[10px] text-slate-500 flex items-center gap-1">
                        <I /> {k}
                      </div>
                      <div className="font-bold mt-1">{v || "-"}</div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Party
                    icon={LuUser}
                    color="bg-sky-100 text-sky-700"
                    label="ادعاء العميل"
                    p={d.client}
                    onPhoto={setPhoto}
                  />
                  <Party
                    icon={LuWrench}
                    color="bg-orange-100 text-orange-600"
                    label="رد مقدم الخدمة"
                    p={d.pro}
                    onPhoto={setPhoto}
                  />
                </div>

                <div className="bg-sky-50 rounded-xl p-4">
                  <div className="text-sm font-extrabold text-sky-800 flex items-center gap-2">
                    <LuSearchCheck /> تقرير التحقيق الانتقالي لنظام النزاعات
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-6">
                    {d.report || "-"}
                  </p>
                </div>

                {d.status === "closed" ? (
                  <div className="bg-emerald-50 text-emerald-700 rounded-xl p-4 text-sm font-bold flex items-center gap-2">
                    <LuCircleCheck /> {d.resolution || "تم الفصل في النزاع"}
                    {d.note && (
                      <span className="font-normal text-xs text-slate-600">
                        - {d.note}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <h3 className="font-extrabold text-sm flex items-center gap-2">
                      <LuScale className="text-sky-600" /> قرار المشرف والحكم
                      النهائي (Escrow Disposition)
                    </h3>
                    {d.status === "awaiting" && d.resolution && (
                      <div className="text-xs text-orange-600">
                        {d.resolution}
                      </div>
                    )}
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      placeholder="اكتب أسباب القرار وتوجيهك للأطراف..."
                      className="chip w-full p-3 text-sm outline-none"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      {actions.map((a) => (
                        <button
                          key={a.key}
                          onClick={() => ask(a)}
                          className={
                            "rounded-xl px-4 py-3 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer " +
                            a.color
                          }
                        >
                          <a.icon /> {a.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      {asking && d && (
        <Confirm
          action={asking}
          d={d}
          note={note}
          busy={busy}
          onYes={confirm}
          onNo={() => setAsking(null)}
        />
      )}
      {photo && <Photo e={photo} onClose={() => setPhoto(null)} />}
      {toast}
    </div>
  );
}

export default AdminDisputes;
