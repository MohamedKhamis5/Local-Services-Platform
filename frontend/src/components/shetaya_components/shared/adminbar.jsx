/*
 * المكون (Component): AdminBar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin, /admin/users, /admin/disputes
 * نقاط مهمة للشرح (Key Notes): props: AdminBar(active)؛ hooks: useState, useTheme؛ تفاعلات: onClick.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuWrench,
  LuLayoutDashboard,
  LuUsers,
  LuGavel,
  LuLogOut,
  LuHouse,
  LuSun,
  LuMoon,
  LuMenu,
  LuX } from
"react-icons/lu";
import { logout } from "../../../lib/api";
import { useTheme } from "../../../lib/useTheme";

const menu = [
{ key: "overview", name: "نظرة عامة والتحليلات", to: "/admin", icon: LuLayoutDashboard },
{ key: "users", name: "إدارة المستخدمين", to: "/admin/users", icon: LuUsers },
{ key: "disputes", name: "بلاغات النزاعات", to: "/admin/disputes", icon: LuGavel }];


const AdminBar = ({ active }) => {
  const [leaving, setLeaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();


  const handleLogout = async () => {
    if (leaving) return;
    setLeaving(true);
    await logout();

    window.location.assign("/login");
  };

  const cls = (key) => {
    const on = key === active;
    return (
      "flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-bold w-full text-right transition-colors " + (
      on ?
      "bg-sky-700 text-white" :
      "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"));

  };

  return (
    <aside
      className="print:hidden card w-full lg:w-[240px] shrink-0 p-3 sm:p-4 lg:sticky lg:top-4 lg:min-h-[560px] flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center text-xl shrink-0">
          <LuWrench />
        </div>
        <div>
          <div className="font-extrabold text-lg leading-5 text-sky-700 dark:text-sky-400">مهارتي</div>
          <div className="text-[10px] text-slate-600 dark:text-slate-400">لوحة الإدارة العليا</div>
        </div>
        </div>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="admin-navigation"
          onClick={() => setMenuOpen((value) => !value)}
          className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label={menuOpen ? "إغلاق قائمة الإدارة" : "فتح قائمة الإدارة"}
        >
          {menuOpen ? <LuX size={20} /> : <LuMenu size={20} />}
        </button>
      </div>

      <div id="admin-navigation" className={`${menuOpen ? "flex" : "hidden"} lg:flex flex-col flex-1 gap-3`}>
      <nav aria-label="أقسام الإدارة" className="flex flex-col gap-1 mt-2">
        {menu.map((m) =>
        <Link key={m.key} to={m.to} onClick={() => setMenuOpen(false)} className={cls(m.key)}>
            <m.icon />
            {m.name}
          </Link>
        )}
      </nav>

      <div className="lg:mt-auto flex flex-col gap-1">
        
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors"
        >
          {dark ? <LuSun size={16} /> : <LuMoon size={16} />}
          {dark ? "الوضع الفاتح" : "الوضع الداكن"}
        </button>

        <Link
          to="/"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <LuHouse />
          الموقع الرئيسي
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={leaving}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/20 cursor-pointer disabled:opacity-60 text-right transition-colors"
        >
          <LuLogOut />
          {leaving ? "جارٍ الخروج..." : "تسجيل الخروج"}
        </button>
      </div>
      </div>
    </aside>);

};

export default AdminBar;