import { useState } from "react";
import {
  LuWrench,
  LuLayoutDashboard,
  LuUsers,
  LuGavel,
  LuWallet,
  LuSettings2,
  LuSearch,
  LuBell,
  LuMessageSquare,
  LuHouse,
  LuLogOut,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import "./admindashboard.css";

const LOGOUT_URL = "http://localhost:3000/api/logout";

const defaultRoutes = {
  overview: "/admin",
  users: "/admin/users",
  disputes: "/admin/disputes",
};

const menu = [
  { key: "overview", name: "نظرة عامة والتحليلات", icon: LuLayoutDashboard },
  { key: "users", name: "إدارة المستخدمين والمهنيين", icon: LuUsers },
  { key: "disputes", name: "بلاغات النزاعات والشكاوى", icon: LuGavel },
  { key: "wallet", name: "المعاملات المالية والمحفظة", icon: LuWallet },
  { key: "settings", name: "إعدادات المنصة", icon: LuSettings2 },
];

function num(v) {
  if (v === undefined || v === null || v === "") return "-";
  return Number(v).toLocaleString("en-US");
}

function userName(u) {
  if (!u) return "-";
  const full = ((u.firstName || "") + " " + (u.lastName || "")).trim();
  return u.name || u.fullName || u.full_name || u.username || full || "-";
}

function userRole(u) {
  if (!u) return "-";
  return u.role || u.userType || u.type || "-";
}

function useToast() {
  const [msg, setMsg] = useState("");

  function show(text) {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  }

  const box = msg ? (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-sm rounded-xl px-5 py-3 z-[70]">
      {msg}
    </div>
  ) : null;

  return [box, show];
}

function Sidebar({ system, routes = {}, onLogout, active = "overview" }) {
  const [toast, show] = useToast();
  const all = { ...defaultRoutes, ...routes };

  async function logout() {
    if (onLogout) {
      onLogout();
      return;
    }
    try {
      await fetch(LOGOUT_URL, { method: "POST", credentials: "include" });
    } catch {}
    window.location.href = "/login";
  }

  const cls = (key) =>
    "flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-bold w-full text-right cursor-pointer " +
    (key === active
      ? "bg-sky-500 text-white"
      : "text-slate-700 hover:bg-slate-50");

  return (
    <aside
      className="print:hidden card w-[240px] shrink-0 p-4 sticky top-4 flex flex-col gap-3"
      style={{ minHeight: 560 }}
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center text-xl">
          <LuWrench />
        </div>
        <div>
          <div className="font-extrabold text-lg leading-5 text-sky-700">
            مهارتي
          </div>
          <div className="text-[10px] text-slate-400">لوحة الإدارة العليا</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1 mt-2">
        {menu.map((m) =>
          all[m.key] ? (
            <Link key={m.key} to={all[m.key]} className={cls(m.key)}>
              <m.icon /> {m.name}
            </Link>
          ) : (
            <button
              key={m.key}
              onClick={() => show("الصفحة دي لسه مش جاهزة")}
              className={cls(m.key)}
            >
              <m.icon /> {m.name}
            </button>
          ),
        )}
      </nav>

      <div className="flex-1"></div>

      <div className="chip text-[11px] px-3 py-3 flex items-center justify-between font-bold">
        <span className="flex items-center gap-2 text-sky-700">
          <span className="w-2 h-2 rounded-full bg-sky-500"></span> حالة النظام
        </span>
        <span className="text-slate-500 font-normal">
          {system.state || "-"}
        </span>
      </div>

      <div className="text-xs flex flex-col gap-3 px-2 pb-2">
        <Link to="/" className="flex items-center gap-2 text-slate-600">
          <LuHouse /> العودة للمنصة الرئيسية
        </Link>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-red-600 cursor-pointer"
        >
          <LuLogOut /> تسجيل الخروج
        </button>
      </div>
      {toast}
    </aside>
  );
}


function Dropdown({ items, empty, onPick }) {
  return (
    <div className="card absolute top-12 left-0 w-[300px] p-2 z-40 max-h-[320px] overflow-auto">
      {items.length === 0 && (
        <div className="text-xs text-slate-400 text-center py-6">{empty}</div>
      )}
      {items.map((i) => (
        <button
          key={i.id}
          onClick={() => onPick(i)}
          className={
            "w-full text-right px-3 py-2 rounded-lg hover:bg-slate-50 cursor-pointer " +
            (i.unread ? "bg-sky-50" : "")
          }
        >
          <div className="text-xs font-bold text-slate-800">{i.title}</div>
          <div className="text-[11px] text-slate-500">{i.text}</div>
          <div className="text-[10px] text-slate-400 mt-1">{i.time}</div>
        </button>
      ))}
    </div>
  );
}

function TopBar({
  user,
  search = "",
  onSearch,
  notifications = [],
  messages = [],
  onItemClick,
}) {
  const [open, setOpen] = useState("");
  const [read, setRead] = useState([]);

  function prepare(list) {
    return list.map((i) => ({
      ...i,
      unread: !i.read && !read.includes(i.kind + i.id),
    }));
  }

  const notes = prepare(notifications.map((n) => ({ ...n, kind: "n" })));
  const msgs = prepare(messages.map((m) => ({ ...m, kind: "m" })));

  function pick(item) {
    setRead([...read, item.kind + item.id]);
    setOpen("");
    if (onItemClick)
      onItemClick(item.kind === "n" ? "notification" : "message", item);
  }

  const count = (list) => list.filter((i) => i.unread).length;
  const btn =
    "card w-10 h-10 flex items-center justify-center cursor-pointer relative";
  const dot = (n) =>
    n > 0 && (
      <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center">
        {n}
      </span>
    );

  return (
    <div className="print:hidden flex items-center justify-between gap-4">
      {open && (
        <div className="fixed inset-0 z-30" onClick={() => setOpen("")}></div>
      )}

      <div className="card flex-1 max-w-[540px] px-4 py-3 flex items-center gap-2 text-sm text-slate-400">
        <LuSearch />
        <input
          value={search}
          onChange={(e) => onSearch && onSearch(e.target.value)}
          placeholder="بحث سريع في النظام (مستخدم، طلب، نزاع ...)"
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="relative z-40">
          <button
            className={btn}
            onClick={() => setOpen(open === "n" ? "" : "n")}
          >
            <LuBell />
            {dot(count(notes))}
          </button>
          {open === "n" && (
            <Dropdown items={notes} empty="لا توجد إشعارات" onPick={pick} />
          )}
        </div>
        <div className="relative z-40">
          <button
            className={btn}
            onClick={() => setOpen(open === "m" ? "" : "m")}
          >
            <LuMessageSquare />
            {dot(count(msgs))}
          </button>
          {open === "m" && (
            <Dropdown items={msgs} empty="لا توجد رسائل" onPick={pick} />
          )}
        </div>

        <div className="flex items-center gap-2 mr-3">
          <div className="w-9 h-9 rounded-full bg-sky-700"></div>
          <div>
            <div className="text-sm font-bold">{userName(user)}</div>
            <div className="text-[10px] text-slate-400">{userRole(user)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Sidebar, TopBar, num, useToast };
