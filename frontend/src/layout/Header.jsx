import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../../public/Modern Handyman Services Icon.png";
import {
  IoMoonOutline,
  IoSearchOutline,
  IoMenu,
  IoClose,
} from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

function Header({ log, user }) {
  const [open, setOpen] = useState(false);

  const links = (
    !log
      ? [
          ["/", "الرئيسية"],
          ["/login", "تسجيل الدخول"],
          ["/signup", "إنشاء حساب"],
        ]
      : user.role === "customer"
        ? [
            ["/dashboard", "لوحة التحكم"],
            ["/my-requests", "طلباتي"],
            ["/create-request", "طلب خدمة جديدة"],
            ["/profile", "حسابي"],
          ]
        : user.role === "provider"
          ? [
              ["/browse-orders", "تصفح الطلبات"],
              ["/provider-setup", "حسابي"],
              ["/manage-services", "خدماتي"],
              ["/portfolio", "أعمالي"],
            ]
          : [
              ["/admin", "الإدارة"],
              ["/admin/users", "المستخدمون"],
              ["/admin/disputes", "الشكاوى"],
            ]
  ).map(([to, label]) => ({ to, label }));
  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");
  const ctaLabel = log ? "تسجيل الخروج" : "إنشاء حساب";
  async function cta() {
    if (log)
      await fetch("http://localhost:3000/api/user/logout", {
        credentials: "include",
      }).catch(() => {});
    window.location.assign(log ? "/" : "/signup");
  }
  const ctaClass = `px-4 py-2 text-white font-semibold text-xs sm:text-sm rounded-2xl cursor-pointer transition-colors whitespace-nowrap ${
    log ? "bg-[#F97316] hover:bg-[#EA580C]" : "bg-[#00A8E8] hover:bg-[#0095CE]"
  }`;

  const linkClass = ({ isActive }) =>
    `text-sm whitespace-nowrap transition-colors ${
      isActive
        ? "font-bold text-[#006B96]"
        : "font-medium text-slate-700 hover:text-[#006B96]"
    }`;

  return (
    <header
      dir="rtl"
      className="w-full sticky top-0 z-50 bg-white border-b border-slate-200 "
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
          <div className="flex items-center text-slate-600">
            <button
              type="button"
              aria-label="بحث"
              className="inline-flex items-center justify-center p-1.5 cursor-pointer hover:text-[#006B96] transition-colors"
            >
              <IoSearchOutline size={20} />
            </button>
            <button
              type="button"
              aria-label="الوضع الليلي"
              className="inline-flex items-center justify-center p-1.5 cursor-pointer hover:text-[#006B96] transition-colors"
            >
              <IoMoonOutline size={20} />
            </button>
            {log && (
              <button
                type="button"
                aria-label="الإشعارات"
                className="relative inline-flex items-center justify-center p-1.5 cursor-pointer hover:text-[#006B96] transition-colors"
              >
                <IoMdNotificationsOutline size={22} />
                <span className="absolute top-1 left-1 w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-white" />
              </button>
            )}
          </div>

          <button
            onClick={cta}
            type="button"
            className={`hidden md:inline-flex items-center justify-center ${ctaClass}`}
          >
            {ctaLabel}
          </button>

          {log ? (
            <div className="flex items-center gap-2 ms-2 sm:ms-4 text-sm font-semibold text-slate-700">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={fullname}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200"
                />
              ) : (
                <CgProfile size={24} className="text-slate-500" />
              )}
              <span className="hidden sm:inline max-w-30 lg:max-w-none truncate">
                {fullname}
              </span>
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
          <button
            onClick={cta}
            type="button"
            className={`md:hidden mt-2 w-full ${ctaClass}`}
          >
            {ctaLabel}
          </button>
        </nav>
      )}
    </header>
  );
}

export default Header;
