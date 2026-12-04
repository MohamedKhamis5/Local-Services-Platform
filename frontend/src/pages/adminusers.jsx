import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  LuBan,
  LuClipboardList,
  LuShieldCheck,
  LuUsers,
  LuDownload,
  LuUserPlus,
  LuSearch,
  LuBuilding2,
  LuCircleCheck,
  LuClock,
  LuCircleX,
  LuMapPin,
  LuStar,
  LuPause,
  LuGavel,
  LuEllipsisVertical,
  LuCheck,
  LuX,
  LuLock,
  LuFileText,
  LuChevronRight,
  LuChevronLeft,
} from "react-icons/lu";
import { Sidebar, TopBar, num, useToast } from "./adminlayout.jsx";
import "./admindashboard.css";

const tabList = [
  { key: "all", name: "الكل" },
  { key: "clients", name: "العملاء" },
  { key: "pros", name: "المهنيون المعتمدون" },
  { key: "pending", name: "المهنيون تحت التحقق" },
  { key: "supervisors", name: "المشرفون" },
];

const statusColor = {
  green: "bg-emerald-50 text-emerald-600",
  amber: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600",
};

function Mini({ icon: Icon, color, title, value, note, noteColor }) {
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
      <div className="flex-1">
        <div className="text-[11px] text-slate-500">{title}</div>
        <div className="flex items-end justify-between gap-2">
          <span className="text-3xl font-extrabold leading-9">{value}</span>
          <span className={"text-[10px] " + noteColor}>{note}</span>
        </div>
      </div>
    </div>
  );
}

function Stats({ stats }) {
  const g = stats.growth;
  return (
    <div className="grid grid-cols-4 gap-4">
      <Mini
        icon={LuUsers}
        color="bg-sky-50 text-sky-600"
        title="إجمالي المستخدمين"
        value={num(stats.total)}
        noteColor="text-emerald-600"
        note={g === undefined || g === null ? "" : "+" + g + "%"}
      />
      <Mini
        icon={LuShieldCheck}
        color="bg-sky-50 text-sky-600"
        title="المهنيون المعتمدون"
        value={num(stats.pros)}
        noteColor="text-sky-600"
        note={stats.prosNote || ""}
      />
      <Mini
        icon={LuClipboardList}
        color="bg-orange-50 text-orange-500"
        title="طلبات توثيق قيد التحقيق"
        value={num(stats.pending)}
        noteColor="text-orange-500"
        note=""
      />
      <Mini
        icon={LuBan}
        color="bg-red-50 text-red-500"
        title="حسابات مقيدة أو محظورة"
        value={num(stats.restricted)}
        noteColor="text-red-600"
        note=""
      />
    </div>
  );
}

function Head({ onExport, onAdd, count }) {
  return (
    <div className="card p-6 flex items-center justify-between gap-4 print:hidden">
      <div className="flex gap-3 max-w-[560px]">
        <span className="w-1.5 h-10 rounded-full bg-orange-500 mt-1"></span>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            إدارة المستخدمين ومزودي الخدمات
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            متابعة سجلات الحسابات، تصاريح الحرفيين، تدقيق الوثائق والتحكم في
            حالات التفعيل والحظر.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <button
          onClick={onExport}
          className="chip px-5 py-3 text-sm font-bold text-slate-700 flex items-center gap-2 cursor-pointer"
        >
          <LuDownload /> تصدير القائمة (CSV/Excel)
          {count > 0 ? " - " + count + " محدد" : ""}
        </button>
        <button
          onClick={onAdd}
          className="bg-orange-500 text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer"
        >
          <LuUserPlus /> إضافة مستخدم أو فني جديد
        </button>
      </div>
    </div>
  );
}

function Filters({
  tabs,
  tab,
  setTab,
  search,
  setSearch,
  statusF,
  setStatusF,
  areaF,
  setAreaF,
  areas,
}) {
  const sel = "bg-transparent outline-none cursor-pointer text-xs";
  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex gap-2 flex-wrap">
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
              {num(tabs[t.key])}
            </span>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="chip flex-1 px-4 py-3 flex items-center gap-2 text-sm text-slate-500">
          <LuSearch />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="البحث بالاسم، رقم الجوال، البريد، أو رقم الهوية الوطنية..."
            className="bg-transparent outline-none w-full text-xs"
          />
        </div>
        <select
          value={statusF}
          onChange={(e) => setStatusF(e.target.value)}
          className={"chip px-4 py-3 " + sel}
        >
          <option value="all">جميع الحالات التشغيلية</option>
          <option value="green">نشط</option>
          <option value="amber">بانتظار الاعتماد</option>
          <option value="red">محظور أو موقوف</option>
        </select>
        <div className="chip px-4 py-3 flex items-center gap-3">
          <LuBuilding2 />
          <select
            value={areaF}
            onChange={(e) => setAreaF(e.target.value)}
            className={sel}
          >
            <option value="all">كافة المناطق والمدن</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

function Avatar({ u }) {
  if (u.avatar) {
    return (
      <img
        src={u.avatar}
        alt=""
        className="w-11 h-11 rounded-xl object-cover"
      />
    );
  }
  return (
    <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 font-bold flex items-center justify-center">
      {(u.name || "-").charAt(0)}
    </div>
  );
}

function Verified({ v }) {
  if (v === "ok") return <LuCircleCheck className="text-sky-500" />;
  if (v === "wait") return <LuClock className="text-orange-500" />;
  if (v === "bad") return <LuCircleX className="text-red-500" />;
  return null;
}

function Actions({ u, onAct, onDetails, onCopy }) {
  const [menu, setMenu] = useState(false);
  const btn =
    "chip w-8 h-8 flex items-center justify-center text-sky-700 cursor-pointer";

  return (
    <div className="flex gap-2 items-center relative">
      {u.statusType === "amber" && (
        <>
          <button
            onClick={() => onAct("approve", u)}
            className="bg-sky-500 text-white rounded-lg px-3 py-2 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
          >
            اعتماد <LuCheck />
          </button>
          <button
            title="رفض"
            onClick={() => onAct("reject", u)}
            className={btn}
          >
            <LuX />
          </button>
        </>
      )}
      {u.statusType === "red" && (
        <>
          <button
            title="فك الحظر"
            onClick={() => onAct("unban", u)}
            className={btn}
          >
            <LuLock />
          </button>
          <button title="التفاصيل" onClick={() => onDetails(u)} className={btn}>
            <LuFileText />
          </button>
        </>
      )}
      {u.statusType !== "amber" && u.statusType !== "red" && (
        <>
          <button
            title="إيقاف الحساب"
            onClick={() => onAct("suspend", u)}
            className={btn}
          >
            <LuPause />
          </button>
          <button
            title="تطبيق عقوبة"
            onClick={() => onAct("penalize", u)}
            className={btn}
          >
            <LuGavel />
          </button>
        </>
      )}
      <button onClick={() => setMenu(!menu)} className={btn}>
        <LuEllipsisVertical />
      </button>

      {menu && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setMenu(false)}
          ></div>
          <div className="card absolute top-10 left-0 w-[150px] p-1 z-40 text-xs">
            <button
              onClick={() => {
                setMenu(false);
                onDetails(u);
              }}
              className="w-full text-right px-3 py-2 hover:bg-slate-50 rounded cursor-pointer"
            >
              عرض التفاصيل
            </button>
            <button
              onClick={() => {
                setMenu(false);
                onCopy(u);
              }}
              className="w-full text-right px-3 py-2 hover:bg-slate-50 rounded cursor-pointer"
            >
              نسخ رقم الجوال
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function Row({ u, currency, checked, onCheck, onAct, onDetails, onCopy }) {
  const bad = u.statusType === "red";
  return (
    <tr
      className={
        "border-b border-slate-100 last:border-0 " + (bad ? "bg-red-50/40" : "")
      }
    >
      <td className="p-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onCheck(u.id)}
        />
      </td>

      <td className="p-3">
        <div className="flex items-center gap-3">
          <Avatar u={u} />
          <div>
            <div className="font-bold text-sm flex items-center gap-1">
              {u.name || "-"} <Verified v={u.verified} />
            </div>
            <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
              <LuMapPin /> {u.area || "-"}
            </div>
            <div className="text-[10px] text-slate-400">{u.joined}</div>
          </div>
        </div>
      </td>

      <td className="p-3 text-center">
        <div className="bg-sky-50 text-sky-800 rounded-2xl px-3 py-2 text-[10px] font-bold inline-block max-w-[120px]">
          <div>{u.roleText || "-"}</div>
          <div className="font-normal">{u.job}</div>
        </div>
        <div className="text-[10px] text-slate-500 mt-1 flex items-center justify-center gap-1">
          {u.rating !== undefined && u.rating !== null && (
            <span className="text-orange-500 flex items-center gap-0.5">
              <LuStar /> {u.rating}
            </span>
          )}
          {u.jobsDone !== undefined && u.jobsDone !== null && (
            <span>({num(u.jobsDone)} مهمة منجزة)</span>
          )}
        </div>
        {u.note && (
          <div className="text-[10px] text-red-600 mt-1">{u.note}</div>
        )}
      </td>

      <td className="p-3 text-[10px] text-slate-600">
        <div className="flex items-center gap-2">
          <span
            className={
              "rounded px-1.5 py-1 " +
              (u.idType === "wait"
                ? "bg-orange-50 text-orange-600"
                : "bg-emerald-50 text-emerald-600")
            }
          >
            {u.idText || "-"}
          </span>
          <span className="font-bold text-slate-800" dir="ltr">
            {u.phone || "-"}
          </span>
        </div>
        <div className="mt-1" dir="ltr">
          {u.email || "-"}
        </div>
      </td>

      <td className="p-3">
        <div
          className={
            "font-bold text-lg " + (bad ? "text-red-600" : "text-slate-900")
          }
        >
          {u.balance === undefined || u.balance === null ? "-" : num(u.balance)}{" "}
          <span className="text-xs">{currency}</span>
        </div>
        <div className="text-[10px] text-slate-400">{u.balanceNote}</div>
      </td>

      <td className="p-3">
        <span
          className={
            "rounded-full px-3 py-2 text-[10px] font-bold inline-block " +
            (statusColor[u.statusType] || statusColor.green)
          }
        >
          {u.status || "-"}
        </span>
      </td>

      <td className="p-3">
        <Actions u={u} onAct={onAct} onDetails={onDetails} onCopy={onCopy} />
      </td>
    </tr>
  );
}

// أرقام الصفحات: 1 ... الحالية ... الأخيرة
function pageList(cur, last) {
  const set = [1, cur - 1, cur, cur + 1, last].filter(
    (p) => p >= 1 && p <= last,
  );
  const list = [];
  [...new Set(set)]
    .sort((a, b) => a - b)
    .forEach((p, i, arr) => {
      if (i > 0 && p - arr[i - 1] > 1) list.push("..." + p);
      list.push(p);
    });
  return list;
}

function Table(props) {
  const {
    users,
    currency,
    total,
    page,
    pages,
    perPage,
    setPerPage,
    server,
    goPage,
    selected,
    onCheck,
    onCheckAll,
  } = props;
  const first = users.length ? (page - 1) * perPage + 1 : 0;
  const last = users.length ? first + users.length - 1 : 0;
  const allChecked =
    users.length > 0 && users.every((u) => selected.includes(u.id));

  return (
    <div className="card p-5">
      <div className="flex justify-between items-center text-[11px] text-slate-600 mb-3">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={allChecked} onChange={onCheckAll} />
          تحديد الكل في الصفحة ({users.length} مستخدمين)
        </label>
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> موثق
            بنفاذ
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span> فحص
            مهني
          </span>
        </div>
      </div>

      <table className="w-full text-right">
        <thead>
          <tr className="bg-sky-50 text-[11px] text-slate-600">
            <th className="p-3 rounded-r-xl"></th>
            <th className="p-3 font-bold">المستخدم والبيانات الأساسية</th>
            <th className="p-3 font-bold text-center">الدور والتخصص</th>
            <th className="p-3 font-bold">بيانات الاتصال والتوثيق</th>
            <th className="p-3 font-bold">الرصيد / المعاملات</th>
            <th className="p-3 font-bold">الحالة</th>
            <th className="p-3 font-bold rounded-l-xl">الإجراءات والتحكم</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <Row
              key={u.id}
              u={u}
              currency={currency}
              checked={selected.includes(u.id)}
              onCheck={onCheck}
              onAct={props.onAct}
              onDetails={props.onDetails}
              onCopy={props.onCopy}
            />
          ))}
        </tbody>
      </table>

      {users.length === 0 && (
        <div className="text-center text-sm text-slate-400 py-10">
          لا توجد نتائج
        </div>
      )}

      <div className="flex justify-between items-center mt-4 text-[11px] text-slate-500 print:hidden">
        <div className="flex items-center gap-4">
          <span>
            عرض <b>{first}</b> إلى <b>{last}</b> من أصل <b>{num(total)}</b>{" "}
            مستخدم
          </span>
          {!server && (
            <label>
              لكل صفحة:{" "}
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className="bg-transparent outline-none font-bold cursor-pointer"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </label>
          )}
        </div>
        <div className="flex gap-2 items-center" dir="ltr">
          <button
            disabled={page <= 1}
            onClick={() => goPage(page - 1)}
            className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <LuChevronLeft />
          </button>
          {pageList(page, pages).map((p) =>
            typeof p === "string" ? (
              <span key={p} className="text-slate-400">
                ...
              </span>
            ) : (
              <button
                key={p}
                onClick={() => goPage(p)}
                className={
                  "w-8 h-8 rounded-full flex items-center justify-center cursor-pointer " +
                  (p === page
                    ? "bg-sky-700 text-white font-bold"
                    : "bg-white shadow")
                }
              >
                {p}
              </button>
            ),
          )}
          <button
            disabled={page >= pages}
            onClick={() => goPage(page + 1)}
            className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <LuChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}

function Details({ u, currency, onClose }) {
  const line = (label, v) => (
    <div className="text-sm">
      {label}: <b>{v === undefined || v === null || v === "" ? "-" : v}</b>
    </div>
  );
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="card w-[420px] p-6 flex flex-col gap-2"
        onClick={(e) => e.stopPropagation()}
      >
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
      </div>
    </div>
  );
}

function AddForm({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    kind: "clients",
    area: "",
  });
  const [msg, setMsg] = useState("");

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function send(e) {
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
  }

  const input = "chip w-full px-3 py-3 text-sm outline-none";

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <form
        onSubmit={send}
        onClick={(e) => e.stopPropagation()}
        className="card w-[420px] p-6 flex flex-col gap-3"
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
        <select
          name="kind"
          value={form.kind}
          onChange={change}
          className={input}
        >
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
      </form>
    </div>
  );
}

const actionText = {
  suspend: "إيقاف حساب",
  penalize: "تطبيق عقوبة على",
  approve: "اعتماد",
  reject: "رفض",
  unban: "فك الحظر عن",
};

// الحالة الجديدة بعد كل إجراء
const actionResult = {
  suspend: { status: "موقوف", statusType: "red" },
  penalize: { status: "عليه عقوبة", statusType: "amber" },
  approve: { status: "نشط وفعال", statusType: "green" },
  reject: { status: "مرفوض", statusType: "red" },
  unban: { status: "نشط وفعال", statusType: "green" },
};

const kindText = {
  clients: "عميل",
  pros: "فني",
  pending: "فني جديد",
  supervisors: "مشرف",
};

function AdminUsers(props) {
  const {
    data = {},
    user = {},
    log = false,
    routes = {},
    onLogout,
    onAddUser,
    onUserAction,
    onPageChange,
    onNotificationClick,
  } = props;
  const [params] = useSearchParams();
  const firstTab = tabList.some((t) => t.key === params.get("tab"))
    ? params.get("tab")
    : "all";

  const [tab, setTab] = useState(firstTab);
  const [search, setSearch] = useState("");
  const [statusF, setStatusF] = useState("all");
  const [areaF, setAreaF] = useState("all");
  const [selected, setSelected] = useState([]);
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState(null);
  const [changes, setChanges] = useState({});
  const [extra, setExtra] = useState([]);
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
  const server = Boolean(onPageChange);

  // كل اليوزرز: المضافين محليا + اللي جاي من data، مع الحالات اللي اتغيرت
  const all = [...extra, ...(data.users || [])].map((u) =>
    changes[u.id] ? { ...u, ...changes[u.id] } : u,
  );
  const areas = [...new Set(all.map((u) => u.area).filter(Boolean))];
  const text = search.trim().toLowerCase();

  const filtered = all.filter((u) => {
    if (tab !== "all" && u.kind !== tab) return false;
    if (statusF !== "all" && u.statusType !== statusF) return false;
    if (areaF !== "all" && u.area !== areaF) return false;
    if (!text) return true;
    return [u.name, u.phone, u.email].join(" ").toLowerCase().includes(text);
  });

  const tabs = { all: all.length };
  tabList.forEach((t) => {
    if (t.key !== "all")
      tabs[t.key] = all.filter((u) => u.kind === t.key).length;
  });
  const shownTabs = { ...tabs, ...(data.tabs || {}) };

  const perP = server ? data.perPage || filtered.length || 1 : perPage;
  const pages = server
    ? data.pages || 1
    : Math.max(1, Math.ceil(filtered.length / perP));
  const cur = server ? data.page || 1 : Math.min(page, pages);
  const shown = server
    ? filtered
    : filtered.slice((cur - 1) * perP, cur * perP);
  const total = server ? data.total : filtered.length;

  // أي تغيير في الفلاتر بيرجعنا لأول صفحة
  function wrap(setter) {
    return (v) => {
      setter(v);
      setPage(1);
      setSelected([]);
    };
  }

  function goPage(p) {
    if (p < 1 || p > pages) return;
    if (server) onPageChange(p);
    else setPage(p);
  }

  function check(id) {
    setSelected(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id],
    );
  }

  function checkAll() {
    const ids = shown.map((u) => u.id);
    const every = ids.every((id) => selected.includes(id));
    setSelected(
      every
        ? selected.filter((id) => !ids.includes(id))
        : [...new Set([...selected, ...ids])],
    );
  }

  // تنزيل CSV: المحدد لو في تحديد، غير كده كل النتائج
  function exportCsv() {
    const list = selected.length
      ? filtered.filter((u) => selected.includes(u.id))
      : filtered;
    const head = [
      "الاسم",
      "الدور",
      "التخصص",
      "الجوال",
      "البريد",
      "الرصيد",
      "الحالة",
      "المنطقة",
    ];
    const rows = list.map((u) => [
      u.name,
      u.roleText,
      u.job,
      u.phone,
      u.email,
      u.balance,
      u.status,
      u.area,
    ]);
    const lines = [head, ...rows].map((r) =>
      r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(","),
    );
    const blob = new Blob(["\uFEFF" + lines.join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
    URL.revokeObjectURL(url);
    show("تم تنزيل " + list.length + " صف");
  }

  async function act(action, u) {
    if (!window.confirm(actionText[action] + " " + (u.name || "") + "؟"))
      return;
    try {
      if (onUserAction) await onUserAction(action, u);
    } catch {
      show("حصل خطأ، حاول تاني");
      return;
    }
    setChanges({ ...changes, [u.id]: actionResult[action] });
    show(onUserAction ? "تم" : "تم محليا، لسه متحفظش في السيرفر");
  }

  async function copy(u) {
    try {
      await navigator.clipboard.writeText(u.phone || "");
      show("تم نسخ الرقم");
    } catch {
      show("مقدرتش أنسخ الرقم");
    }
  }

  async function save(form) {
    const created = onAddUser ? await onAddUser(form) : null;
    const local = {
      id: "new" + Date.now(),
      name: form.name,
      phone: form.phone,
      email: form.email,
      area: form.area,
      kind: form.kind === "pros" ? "pending" : form.kind,
      roleText: kindText[form.kind],
      joined: "انضم: اليوم",
      balance: 0,
      status: form.kind === "pros" ? "بانتظار الاعتماد" : "نشط وفعال",
      statusType: form.kind === "pros" ? "amber" : "green",
    };
    setExtra([{ ...local, ...(created || {}) }, ...extra]);
    show(onAddUser ? "تمت الإضافة" : "اتضاف محليا، لسه متحفظش في السيرفر");
  }

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex gap-4 items-start text-slate-800"
    >
      <Sidebar
        system={data.system || {}}
        routes={routes}
        onLogout={onLogout}
        active="users"
      />

      <main className="flex-1 min-w-0 flex flex-col gap-5">
        <TopBar
          user={user}
          search={search}
          onSearch={wrap(setSearch)}
          notifications={data.notifications}
          messages={data.messages}
          onItemClick={onNotificationClick}
        />
        <Stats stats={data.stats || {}} />
        <Head
          onExport={exportCsv}
          onAdd={() => setAdding(true)}
          count={selected.length}
        />
        <Filters
          tabs={shownTabs}
          tab={tab}
          setTab={wrap(setTab)}
          search={search}
          setSearch={wrap(setSearch)}
          statusF={statusF}
          setStatusF={wrap(setStatusF)}
          areaF={areaF}
          setAreaF={wrap(setAreaF)}
          areas={areas}
        />
        <Table
          users={shown}
          currency={currency}
          total={total}
          page={cur}
          pages={pages}
          perPage={perP}
          setPerPage={wrap(setPerPage)}
          server={server}
          goPage={goPage}
          selected={selected}
          onCheck={check}
          onCheckAll={checkAll}
          onAct={act}
          onDetails={setPicked}
          onCopy={copy}
        />
      </main>

      {adding && <AddForm onClose={() => setAdding(false)} onSave={save} />}
      {picked && (
        <Details
          u={picked}
          currency={currency}
          onClose={() => setPicked(null)}
        />
      )}
      {toast}
    </div>
  );
}

export default AdminUsers;
