import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../../public/Modern Handyman Services Icon.png";
import {
  IoSearchOutline,
  IoMenu,
  IoClose,
  IoLogOutOutline,
} from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const guestLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/services", label: "استكشاف الخدمات" },
  { to: "/about", label: "عن مهارتي" },
  { to: "/join", label: "انضم كمهني" },
];

const userLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/browse-orders", label: "تصفح الطلبات" },
  { to: "/dashboard", label: "لوحة التحكم" },
  { to: "/orders", label: "طلباتي" },
  { to: "/services", label: "استكشاف الخدمات" },
  { to: "/about", label: "عن مهارتي" },
];

function Header({ log, user, onLogout }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const links = log ? userLinks : guestLinks;
  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");
  const ctaLabel = log ? "طلب خدمة جديدة" : "طلب خدمة سريعة";
  const ctaClass = `px-4 py-2 text-white font-semibold text-xs sm:text-sm rounded-2xl cursor-pointer transition-colors whitespace-nowrap ${
    log ? "bg-[#F97316] hover:bg-[#EA580C]" : "bg-[#00A8E8] hover:bg-[#0095CE]"
  }`;

  const linkClass = ({ isActive }) =>
    `text-sm whitespace-nowrap transition-colors ${
      isActive
        ? "font-bold text-[#006B96]"
        : "font-medium text-slate-700 hover:text-[#006B96]"
    }`;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    navigate(q ? `/services?q=${encodeURIComponent(q)}` : "/services");
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("http://localhost:3000/api/user/logout", {
        credentials: "include",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setOpen(false);
      setNotifOpen(false);
      setLoggingOut(false);
      if (onLogout) {
        await onLogout();
        navigate("/login");
      } else {
        window.location.href = "/login";
      }
    }
  };

  return (
    <header
      dir="rtl"
      className="w-full sticky top-0 z-50 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <img
            src={logo}
            alt="مهارتي"
            className="w-16 h-16 mt-1 object-contain"
          />
          <span className="text-xl font-bold text-[#006B96]">مهارتي</span>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative flex items-center text-slate-600">
            <button
              type="button"
              aria-label="بحث"
              onClick={() => {
                setSearchOpen((v) => !v);
                setNotifOpen(false);
              }}
              className="inline-flex items-center justify-center p-1.5 cursor-pointer hover:text-[#006B96] transition-colors"
            >
              <IoSearchOutline size={20} />
            </button>

            {log && (
              <div className="relative">
                <button
                  type="button"
                  aria-label="الإشعارات"
                  onClick={() => {
                    setNotifOpen((v) => !v);
                    setSearchOpen(false);
                  }}
                  className="relative inline-flex items-center justify-center p-1.5 cursor-pointer hover:text-[#006B96] transition-colors"
                >
                  <IoMdNotificationsOutline size={22} />
                  <span className="absolute top-1 left-1 w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-white" />
                </button>

                {notifOpen && (
                  <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200 shadow-lg p-3 z-50 text-right">
                    <div className="text-xs font-extrabold text-slate-800 pb-2 mb-2 border-b border-slate-100">
                      التنبيهات السريعة
                    </div>
                    <div className="space-y-2 text-xs">
                      <Link
                        to="/orders"
                        onClick={() => setNotifOpen(false)}
                        className="block p-2 rounded-xl hover:bg-slate-50 text-slate-700"
                      >
                        راجع أحدث عروض الأسعار المقدمة على طلباتك الحالية.
                      </Link>
                      <Link
                        to="/dashboard"
                        onClick={() => setNotifOpen(false)}
                        className="block p-2 rounded-xl hover:bg-slate-50 text-slate-700"
                      >
                        تابع مواعيد زيارات الفنيين من لوحة التحكم.
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <Link
            to="/create-request"
            className={`hidden md:inline-flex items-center justify-center ${ctaClass}`}
          >
            {ctaLabel}
          </Link>

          {log ? (
            <div className="flex items-center gap-2 sm:gap-3 ms-2 sm:ms-4">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#006B96] transition-colors"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={fullname}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200"
                  />
                ) : (
                  <CgProfile size={24} className="text-slate-500" />
                )}
                <span className="hidden sm:inline max-w-32 lg:max-w-none truncate">
                  {fullname}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                title="تسجيل الخروج"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                <IoLogOutOutline size={18} />
                <span className="hidden md:inline">خروج</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center ms-2 sm:ms-4 text-sm font-semibold text-[#006B96] hover:underline whitespace-nowrap"
            >
              سجل دخول
            </Link>
          )}

          <button
            type="button"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center p-1.5 text-slate-700 hover:text-[#006B96] cursor-pointer"
          >
            {open ? <IoClose size={24} /> : <IoMenu size={24} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-2xl mx-auto flex items-center gap-2"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث عن خدمة: سباكة، تكييف، كهرباء، نجارة..."
              className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs sm:text-sm outline-none focus:border-[#006B96]"
              autoFocus
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#006B96] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              بحث
            </button>
          </form>
        </div>
      )}

      {open && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/create-request"
            onClick={() => setOpen(false)}
            className={`md:hidden mt-2 w-full inline-flex items-center justify-center ${ctaClass}`}
          >
            {ctaLabel}
          </Link>
          {log && (
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <IoLogOutOutline size={18} />
              <span>تسجيل الخروج</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;