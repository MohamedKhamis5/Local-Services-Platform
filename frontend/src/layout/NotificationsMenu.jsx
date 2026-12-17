import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LuArrowLeft,
  LuBadgeCheck,
  LuBell,
  LuBellOff,
  LuCalendarClock,
  LuCheckCheck,
  LuCircleCheck,
  LuClipboardList,
  LuGavel,
  LuMapPin,
  LuRefreshCw,
  LuStar,
  LuTag,
} from "react-icons/lu";
import { isProRole } from "../lib/api";
import { useNotifications } from "../lib/useNotifications";
import { timeAgo } from "../config/locale";

const TYPES = {
  offer: { icon: LuTag, cls: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400" },
  visit: { icon: LuCalendarClock, cls: "bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400" },
  order: { icon: LuClipboardList, cls: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
  done: { icon: LuCircleCheck, cls: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  address: { icon: LuMapPin, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  review: { icon: LuStar, cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  approval: { icon: LuBadgeCheck, cls: "bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400" },
  dispute: { icon: LuGavel, cls: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400" },
};

const footerFor = (user) => {
  if (user.role === "admin") return { to: "/admin", label: "الذهاب للوحة الإدارة" };
  if (!isProRole(user.role)) return { to: "/orders", label: "عرض كل الطلبات" };
  return user.status === "pending"
    ? { to: "/pro/onboarding", label: "الذهاب لملف الاعتماد" }
    : { to: "/pro/jobs", label: "عرض كل الأعمال" };
};

const badge = (n) => (n > 9 ? "9+" : n);

function NotificationItem({ item, onSelect }) {
  const { icon: Icon, cls } = TYPES[item.type];
  return (
    <li>
      <Link
        to={item.to}
        onClick={onSelect}
        className={`flex items-start gap-3 px-4 py-3 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500 ${
          item.unread
            ? "bg-sky-50/70 dark:bg-sky-500/10 hover:bg-sky-100/70 dark:hover:bg-sky-500/20"
            : "hover:bg-slate-50 dark:hover:bg-slate-800"
        }`}
      >
        <span className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${cls}`}>
          <Icon />
        </span>
        <span className="flex-1 min-w-0">
          <span className={`block text-sm leading-snug text-slate-900 dark:text-slate-100 ${item.unread ? "font-bold" : "font-semibold"}`}>
            {item.title}
          </span>
          {item.text && (
            <span className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">{item.text}</span>
          )}
          <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-1">{item.status || timeAgo(item.at)}</span>
        </span>
        {item.unread && (
          <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0 mt-1.5">
            <span className="sr-only">غير مقروء</span>
          </span>
        )}
      </Link>
    </li>
  );
}

// زر الجرس + قائمة الإشعارات — الفتح والقفل متحكم فيهم من الهيدر (قائمة واحدة مفتوحة في المرة)
export default function NotificationsMenu({ user, open, onToggle, onClose }) {
  const { pathname } = useLocation();
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const { items, unreadCount, loading, failed, reload, markRead, markAllRead } = useNotifications(user, pathname);
  const footer = footerFor(user);

  useEffect(() => {
    if (!open) return undefined;
    // rootRef شامل الزرار والقائمة، فالضغط على الجرس يعدّي للـ toggle بس
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) onClose();
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      onClose();
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleToggle = () => {
    if (!open) reload();
    onToggle();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={unreadCount ? `الإشعارات، ${unreadCount} غير مقروءة` : "الإشعارات"}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={handleToggle}
        className={`relative w-9 h-9 inline-flex items-center justify-center rounded-xl cursor-pointer transition active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
          open
            ? "bg-sky-50 dark:bg-sky-500/15 text-[#006591] dark:text-sky-400"
            : "hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#006591] dark:hover:text-sky-300"
        }`}
      >
        <LuBell size={20} />
        {unreadCount > 0 && (
          <span
            dir="ltr"
            className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-[#C2410C] text-white text-[10px] font-bold leading-none flex items-center justify-center ring-2 ring-white dark:ring-slate-900"
          >
            {badge(unreadCount)}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="الإشعارات"
          className="fixed inset-x-4 top-17 sm:absolute sm:inset-x-auto sm:left-0 sm:top-full sm:mt-2 sm:w-96 max-w-[calc(100vw-2rem)] z-50 origin-top sm:origin-top-left animate-menu-in motion-reduce:animate-none overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl dark:shadow-black/40 text-right"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
              الإشعارات
              {unreadCount > 0 && (
                <span dir="ltr" className="min-w-5 h-5 px-1.5 rounded-full bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400 text-[11px] font-bold inline-flex items-center justify-center">
                  {badge(unreadCount)}
                </span>
              )}
            </h2>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer"
              >
                <LuCheckCheck /> تحديد الكل كمقروء
              </button>
            )}
          </div>

          {items.length > 0 ? (
            <ul className="max-h-[360px] overflow-y-auto overscroll-contain scroll-smooth divide-y divide-slate-100 dark:divide-slate-800">
              {items.map((n) => (
                <NotificationItem
                  key={n.id}
                  item={n}
                  onSelect={() => {
                    markRead([n.id]);
                    onClose();
                  }}
                />
              ))}
            </ul>
          ) : loading ? (
            <div className="p-4 space-y-4" role="status" aria-label="جاري تحميل الإشعارات">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3 animate-pulse">
                  <span className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
                  <span className="flex-1 space-y-2 pt-1">
                    <span className="block h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
                    <span className="block h-3 w-4/5 rounded bg-slate-100 dark:bg-slate-800" />
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-10 flex flex-col items-center gap-2 text-center">
              <span className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center text-2xl">
                <LuBellOff />
              </span>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {failed ? "تعذر تحميل الإشعارات" : "لا توجد إشعارات حالياً"}
              </p>
              {failed ? (
                <button type="button" onClick={reload} className="inline-flex items-center gap-1 text-xs font-bold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer">
                  <LuRefreshCw /> إعادة المحاولة
                </button>
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-400">أي جديد يخصك هيظهر هنا</p>
              )}
            </div>
          )}

          <Link
            to={footer.to}
            onClick={onClose}
            className="flex items-center justify-center gap-1.5 px-4 py-3 border-t border-slate-200 dark:border-slate-800 text-xs font-bold text-[#006591] dark:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {footer.label} <LuArrowLeft />
          </Link>
        </div>
      )}
    </div>
  );
}
