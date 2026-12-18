import { useCallback, useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import {
  IoSearchOutline,
  IoMenu,
  IoClose,
  IoLogOutOutline } from
"react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { LuSun, LuMoon } from "react-icons/lu";
import { logout, isProRole, homeForRole, needsOnboarding } from "../lib/api";
import { fileUrl } from "../config/locale";
import { useTheme } from "../lib/useTheme";
import NotificationsMenu from "./NotificationsMenu";


const NAV = {
  guest: {
    links: [
    { to: "/", label: "الرئيسية" },
    { to: "/services", label: "استكشاف الخدمات" },
    { to: "/about", label: "عن مهارتي" },
    { to: "/join", label: "انضم كمهني" }],

    cta: { to: "/create-request", label: "طلب خدمة سريعة" }
  },
  customer: {
    links: [
    { to: "/", label: "الرئيسية" },
    { to: "/dashboard", label: "لوحة التحكم" },
    { to: "/orders", label: "طلباتي" },
    { to: "/services", label: "استكشاف الخدمات" },
    { to: "/about", label: "عن مهارتي" }],

    cta: { to: "/create-request", label: "طلب خدمة جديدة" }
  },
  pro: {
    links: [
    { to: "/", label: "الرئيسية" },
    { to: "/pro/jobs", label: "طلباتي" },
    { to: "/manage-services", label: "خدماتي" },
    { to: "/portfolio", label: "معرض أعمالي" },
    { to: "/reviews", label: "التقييمات والآراء" }],

    cta: { to: "/browse-orders", label: "تصفح الطلبات" }
  },
  admin: {
    links: [
    { to: "/", label: "الرئيسية" },
    { to: "/admin", label: "لوحة الإدارة" },
    { to: "/services", label: "استكشاف الخدمات" }],

    cta: { to: "/admin", label: "لوحة الإدارة" }
  }
};

function Header({ log, user, onLogout }) {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const [menu, setMenu] = useState(null);
  const toggleMenu = (name) => setMenu((m) => m === name ? null : name);
  const closeMenu = useCallback(() => setMenu(null), []);
  const open = menu === "nav";
  const [searchTerm, setSearchTerm] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const { dark, toggle: toggleTheme } = useTheme();


  const route = pathname + search;
  const [lastRoute, setLastRoute] = useState(route);
  if (route !== lastRoute) {
    setLastRoute(route);
    setMenu(null);
  }

  const roleKey = !log ? "guest" : user?.role === "admin" ? "admin" : isProRole(user?.role) ? "pro" : "customer";
  const { links, cta } = NAV[roleKey];
  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");
  const ctaClass = `px-4 py-2 text-white font-semibold text-xs sm:text-sm rounded-2xl cursor-pointer transition-colors whitespace-nowrap ${
  log ? "bg-[#C2410C] hover:bg-[#9A3412]" : "bg-[#006591] hover:bg-[#004f73] dark:bg-[#0077a8] dark:hover:bg-[#006591]"}`;


  const linkClass = ({ isActive }) =>
  `text-sm whitespace-nowrap transition-colors ${
  isActive ?
  "font-bold text-[#006B96] dark:text-sky-400" :
  "font-medium text-slate-700 dark:text-slate-300 hover:text-[#006B96] dark:hover:text-sky-300"}`;


  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    closeMenu();
    navigate(q ? `/services?q=${encodeURIComponent(q)}` : "/services");
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    await logout();
    closeMenu();
    setLoggingOut(false);
    if (onLogout) {
      onLogout();
      navigate("/login");
    } else {
      window.location.href = "/login";
    }
  };

  return (
    <header
      dir="rtl"
      className="w-full sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <img
            src={logo}
            alt=""
            width="192"
            height="184"
            className="w-12 h-12 sm:w-16 sm:h-16 mt-1 object-contain dark:bg-[radial-gradient(circle_closest-side_at_50%_46%,#e2e8f0_56%,transparent_60%)]"
          />
          <span className="text-lg sm:text-xl font-bold text-[#006B96] dark:text-sky-400">مهارتي</span>
        </NavLink>

        <nav aria-label="القائمة الرئيسية" className="hidden xl:flex items-center gap-4">
          {links.map((link) =>
          <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          <div className="relative flex items-center text-slate-600 dark:text-slate-300">
            <button
              type="button"
              aria-label="بحث"
              aria-expanded={menu === "search"}
              onClick={() => toggleMenu("search")}
              className={`w-9 h-9 items-center justify-center rounded-lg p-1.5 cursor-pointer hover:text-[#006B96] dark:hover:text-sky-300 transition-colors ${roleKey === "pro" ? "hidden sm:inline-flex" : "inline-flex"}`}
            >
              <IoSearchOutline size={20} />
            </button>

            {log &&
            <NotificationsMenu
              key={user._id}
              user={user}
              open={menu === "notif"}
              onToggle={() => toggleMenu("notif")}
              onClose={closeMenu}
            />
            }

            
            <button
              type="button"
              aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
              onClick={toggleTheme}
              className="hidden lg:inline-flex items-center justify-center p-1.5 cursor-pointer hover:text-[#006B96] dark:hover:text-sky-300 transition-colors"
            >
              {dark ? <LuSun size={18} /> : <LuMoon size={18} />}
            </button>
          </div>

          <Link
            to={cta.to}
            className={`hidden xl:inline-flex items-center justify-center ${ctaClass}`}
          >
            {cta.label}
          </Link>

          {log ?
          <div className="flex items-center gap-1 sm:gap-3 ms-0 sm:ms-4">
              <Link
              to={roleKey === "customer" ? "/profile" : needsOnboarding(user) ? "/pro/onboarding" : homeForRole(user?.role)}
              title={roleKey === "customer" ? "الملف الشخصي" : fullname}
              className="w-9 h-9 sm:w-auto sm:h-auto flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#006B96] dark:hover:text-sky-300 transition-colors"
            >
                {user?.avatar ?
              <img
                src={fileUrl(user.avatar)}
                alt={fullname}
                className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
              /> :

              <CgProfile size={24} className="text-slate-600 dark:text-slate-400" />
              }
                <span className="hidden xl:inline max-w-32 truncate">
                  {fullname}
                </span>
              </Link>

              <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              title="تسجيل الخروج"
              className={`${roleKey === "pro" ? "hidden sm:inline-flex" : "inline-flex"} items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/25 text-rose-700 dark:text-rose-400 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60`}
            >
                <IoLogOutOutline size={18} />
                <span className="hidden md:inline">خروج</span>
              </button>
            </div> :

          <Link
            to="/login"
            className="inline-flex items-center ms-2 sm:ms-4 text-sm font-semibold text-[#006B96] dark:text-sky-400 hover:underline whitespace-nowrap"
          >
              سجل دخول
            </Link>
          }

          <button
            type="button"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => toggleMenu("nav")}
            className="xl:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 hover:text-[#006B96] dark:hover:text-sky-300 cursor-pointer"
          >
            {open ? <IoClose size={24} /> : <IoMenu size={24} />}
          </button>
        </div>
      </div>

      {menu === "search" &&
      <div className="border-t border-slate-100 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800 px-4 py-3">
          <form
          onSubmit={handleSearchSubmit}
          className="max-w-2xl mx-auto flex items-center gap-2"
        >
            <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="ابحث عن خدمة"
            placeholder="ابحث عن خدمة: سباكة، تكييف، كهرباء، نجارة..."
            className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs sm:text-sm outline-none focus:border-[#006B96] dark:focus:border-sky-500"
            autoFocus
          />
            <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#006B96] dark:bg-[#0077a8] text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
              بحث
            </button>
          </form>
        </div>
      }

      {open &&
      <nav aria-label="قائمة الموبايل" className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex flex-col gap-2 max-h-[calc(100vh-3.5rem)] overflow-y-auto">
          <button
          type="button"
          onClick={() => toggleMenu("search")}
          className="flex min-h-10 items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"
        >
            <IoSearchOutline size={18} />
            بحث عن خدمة
          </button>
          {links.map((link) =>
        <NavLink
          key={link.to}
          to={link.to}
          onClick={closeMenu}
          className={linkClass}
        >
              {link.label}
            </NavLink>
        )}
          <Link
          to={cta.to}
          onClick={closeMenu}
          className={`xl:hidden mt-2 w-full inline-flex items-center justify-center ${ctaClass}`}
        >
            {cta.label}
          </Link>
          <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center gap-2 py-1 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-[#006B96] dark:hover:text-sky-300 transition-colors cursor-pointer"
        >
            {dark ? <LuSun size={18} /> : <LuMoon size={18} />}
            {dark ? "الوضع الفاتح" : "الوضع الداكن"}
          </button>
          {log &&
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-1 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/25 text-rose-700 dark:text-rose-400 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
        >
              <IoLogOutOutline size={18} />
              <span>تسجيل الخروج</span>
            </button>
        }
        </nav>
      }
    </header>);

}

export default Header;