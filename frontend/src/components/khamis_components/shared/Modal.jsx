/*
 * المكون (Component): Modal
 * الوصف (Purpose): يعرض نافذة منبثقة قابلة لإعادة الاستخدام للمحتوى والإجراءات.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /pro/jobs, /dashboard, /create-request, /orders, /orders/:id, /browse-orders, /profile
 * نقاط مهمة للشرح (Key Notes): props: Modal(title,subtitle,onClose,children,width)؛ تفاعلات: onClick.
 */
import { LuX } from "react-icons/lu";


export default function Modal({ title, subtitle, onClose, children, width = "max-w-lg" }) {
  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className={`bg-white dark:bg-slate-900 rounded-3xl shadow-xl w-full min-w-0 ${width} max-h-[90vh] overflow-y-auto p-4 sm:p-6`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">{title}</h3>
            {subtitle && <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer shrink-0"
          >
            <LuX />
          </button>
        </div>
        {children}
      </div>
    </div>);

}