import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import logo from "../../public/Modern Handyman Services Icon.png";
import {
  IoMoonOutline,
  IoSearchOutline,
  IoChevronDown,
  IoMenu,
  IoClose,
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

function Header({ log, user }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const links = log ? userLinks : guestLinks;
  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");

  // قفل المنيو عند تغيير الصفحة
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // قفل المنيو بزر Escape أو عند تكبير الشاشة للابتوب + منع سكرول الخلفية
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = (e) => e.matches && setOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  const desktopNavClass = ({ isActive }) =>
    `text-sm xl:text-[15px] whitespace-nowrap transition-colors ${
      isActive
        ? "font-bold text-[#006B96]"
        : "font-medium text-slate-700 hover:text-[#006B96]"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `block px-4 py-3 rounded-xl text-sm sm:text-base transition-colors ${
      isActive
        ? "font-bold text-[#006B96] bg-[#006B96]/10"
        : "font-medium text-slate-700 hover:bg-slate-100"
    }`;

  const ctaBase = `text-white font-semibold text-xs sm:text-sm rounded-2xl cursor-pointer transition-colors whitespace-nowrap ${
    log
      ? "bg-[#F97316] hover:bg-[#EA580C]"
      : "bg-[#00A8E8] hover:bg-[#0095CE]"
  }`;
  const ctaLabel = log ? "طلب خدمة جديدة" : "طلب خدمة سريعة";

  const avatar = user?.avatar ? (
    <img
      src={user.avatar}
      alt={fullname}
      className="w-8 h-8 xl:w-9 xl:h-9 rounded-full object-cover border border-slate-200 shrink-0"
    />
  ) : (
    <CgProfile size={26} className="text-slate-400 shrink-0" />
  );

  return (
    <header dir="rtl" className="w-full sticky top-0 z-50">
      {/* الشريط العلوي */}
      <div className="relative z-50 bg-white border-b border-slate-200/80">
        <div className="w-full mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 h-16 lg:h-20 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">
          {/* اللوجو */}
          <NavLink to="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <img
              src={logo}
              alt="مهارتي"
              className="w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11 object-contain"
            />
            <div className="leading-tight">
              <p className="text-lg sm:text-xl xl:text-2xl font-bold text-[#006B96]">
                مهارتي
              </p>
              <p className="hidden sm:block lg:hidden 2xl:block text-[11px] text-slate-500 whitespace-nowrap">
                خدمات الصيانة والمهن المنزلية
              </p>
            </div>
          </NavLink>

          {/* روابط التنقل - من اللابتوب (lg) وفوق */}
          <nav className="hidden lg:flex items-center justify-center gap-3.5 xl:gap-5 2xl:gap-7 flex-1 min-w-0">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={desktopNavClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* الأيقونات + الزر + البروفايل + زر المنيو */}
          <div className="flex items-center gap-0.5 sm:gap-2 lg:gap-3 xl:gap-4 shrink-0">
            <div className="flex items-center text-slate-600">
              <button
                type="button"
                aria-label="بحث"
                className="p-1.5 sm:p-2 cursor-pointer hover:text-[#006B96] transition-colors"
              >
                <IoSearchOutline size={20} />
              </button>

              <button
                type="button"
                aria-label="الوضع الليلي"
                className="p-1.5 sm:p-2 cursor-pointer hover:text-[#006B96] transition-colors"
              >
                <IoMoonOutline size={20} />
              </button>

              {log && (
                <button
                  type="button"
                  aria-label="الإشعارات"
                  className="relative p-1.5 sm:p-2 cursor-pointer hover:text-[#006B96] transition-colors"
                >
                  <IoMdNotificationsOutline size={22} />
                  <span className="absolute top-1 left-1 sm:top-1.5 sm:left-1.5 w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-white" />
                </button>
              )}
            </div>

            {/* زر الطلب - يظهر من التابلت (md) وفوق */}
            <button
              type="button"
              className={`hidden md:inline-flex items-center justify-center px-3.5 xl:px-5 py-2 xl:py-2.5 ${ctaBase}`}
            >
              {ctaLabel}
            </button>

            {/* البروفايل / تسجيل الدخول - من اللابتوب (lg) وفوق */}
            {log ? (
              <button
                type="button"
                className="hidden lg:flex items-center gap-1.5 xl:gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              >
                {avatar}
                <span className="hidden xl:inline max-w-[110px] 2xl:max-w-[150px] truncate text-sm font-semibold text-slate-700">
                  {fullname}
                </span>
                <IoChevronDown size={14} className="text-slate-500 shrink-0" />
              </button>
            ) : (
              <Link
                to="/login"
                className="hidden lg:inline-block text-sm font-semibold text-slate-700 hover:text-[#006B96] transition-colors whitespace-nowrap"
              >
                سجل دخول
              </Link>
            )}

            {/* زر المنيو - موبايل وتابلت فقط */}
            <button
              type="button"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-1.5 sm:p-2 text-slate-700 hover:text-[#006B96] cursor-pointer transition-colors"
            >
              {open ? <IoClose size={26} /> : <IoMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* خلفية شفافة وقائمة الموبايل/التابلت كـ Overlay */}
      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 top-16 bg-slate-900/30 z-40 lg:hidden"
          />

          <div className="absolute inset-x-0 top-full z-50 lg:hidden bg-white border-b border-slate-200/80 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
              {/* البروفايل أو تسجيل الدخول */}
              {log ? (
                <button
                  type="button"
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {avatar}
                    <span className="text-sm font-semibold text-slate-700 truncate">
                      {fullname}
                    </span>
                  </div>
                  <IoChevronDown size={16} className="text-slate-500 shrink-0" />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-3 rounded-xl text-sm sm:text-base font-semibold text-[#006B96] bg-[#006B96]/10 hover:bg-[#006B96]/15 text-center transition-colors"
                >
                  سجل دخول
                </Link>
              )}

              {/* الروابط */}
              <nav className="flex flex-col gap-1 md:grid md:grid-cols-2 md:gap-2">
                {links.map((link) => (
                  <NavLink key={link.to} to={link.to} className={mobileNavClass}>
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              {/* زر الطلب للموبايل الصغير فقط (لأنه ظاهر فوق في التابلت) */}
              <button
                type="button"
                className={`md:hidden w-full px-5 py-3 ${ctaBase}`}
              >
                {ctaLabel}
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

export default Header;