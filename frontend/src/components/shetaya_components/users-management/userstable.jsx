/*
 * المكون (Component): Table
 * الوصف (Purpose): يعرض جدول بيانات ويدعم تصفح الصفوف والتفاعل معها.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/users
 * نقاط مهمة للشرح (Key Notes): props: Table(users,currency,total,page,pages,perPage,setPerPage,…)؛ hooks: useState؛ تفاعلات: onChange, onClick, onCheck, onAct.
 */
import { useState } from "react";
import {
  LuCheck, LuChevronLeft,
  LuChevronRight, LuCircleCheck,
  LuCopy, LuEllipsisVertical,
  LuEye, LuLock,
  LuPause, LuTrash2, LuX } from


"react-icons/lu";
import { num } from "../../dashboard/format.js";
import { statusColor } from "../../users/usersdata.js";

const Badge = ({ type, text }) => {
  return (
    <span className={
    "text-[10px] font-bold px-2 py-1 rounded-lg " + (
    statusColor[type] || "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400")
    }
    >
      {text}
    </span>);

};

const Row = ({
  u, currency,
  checked, onCheck,
  open, menuPosition, setOpen,
  onAct, onDetails, onCopy, onDelete, currentUserId
}) => {
  const acts =
  u.kind === "pending" ? ["approve", "reject"] : u.statusType === "red" ? ["unban", "penalize"] : ["suspend", "penalize"];

  const label = {
    approve: "اعتماد",
    reject: "رفض",
    suspend: "إيقاف الحساب",
    penalize: "تطبيق عقوبة",
    unban: "فك الحظر"
  };


  const icon = {
    approve: <LuCircleCheck />,
    reject: <LuX />,
    suspend: <LuPause />,
    penalize: <LuLock />,
    unban: <LuCheck />
  };

  return (
    <tr className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-800">
      <td className="px-3 py-3">
        <input
          type="checkbox"
          checked={checked}
          aria-label={`تحديد ${u.name}`}
          onChange={() => onCheck(u.id)}
          className="cursor-pointer"
        />
      </td>

      <td className="px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-extrabold">
            {(u.name || "").trim().charAt(0)}
          </div>

          <div>
            <div className="text-sm font-bold text-slate-800 dark:text-slate-200"><bdi dir="auto">{u.name}</bdi></div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400"><bdi dir="ltr">{u.phone}</bdi></div>
          </div>
        </div>
      </td>

      <td className="px-3 py-3 text-xs text-slate-600 dark:text-slate-300">{u.roleText}</td>
      <td className="px-3 py-3 text-xs text-slate-600 dark:text-slate-300">{u.job}</td>
      <td className="px-3 py-3 text-xs text-slate-600 dark:text-slate-300">{u.area}</td>

      <td className="px-3 py-3 text-xs font-bold text-slate-700 dark:text-slate-300">
        {num(u.balance)} {currency}
      </td>

      <td className="px-3 py-3">
        <Badge type={u.statusType} text={u.status} />
      </td>

      <td className="px-3 py-3 text-[11px] text-slate-600 dark:text-slate-400">{u.joined}</td>


      <td className="px-3 py-3">
        <div className="relative flex items-center gap-1">
          <button
            onClick={(event) => {
              if (open) {
                setOpen(null);
                return;
              }
              const rect = event.currentTarget.getBoundingClientRect();
              const menuHeight = Math.min(window.innerHeight * 0.7, 360);
              setOpen({
                id: u.id,
                left: Math.max(8, Math.min(rect.right - 176, window.innerWidth - 184)),
                top: Math.max(8, Math.min(rect.bottom + 4, window.innerHeight - menuHeight - 8))
              });
            }}
            aria-label={`إجراءات ${u.name}`}
            aria-expanded={Boolean(open)}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 cursor-pointer"
          >
            <LuEllipsisVertical />
          </button>


          {open &&
          <div
            className="fixed z-[80] card p-2 w-44 max-h-[70vh] overflow-y-auto flex flex-col gap-1"
            style={{ left: menuPosition.left, top: menuPosition.top }}
          >
              <button
              onClick={() => {
                setOpen(null);
                onDetails(u);
              }}
              className="text-xs font-bold text-slate-700 dark:text-slate-300 px-2 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
            >

                <LuEye />
                عرض الملف الكامل
              </button>

              {acts.map((a) =>
            <button key={a} onClick={() => {
              setOpen(null);
              onAct(a, u);
            }}
            className="text-xs font-bold text-slate-700 dark:text-slate-300 px-2 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
            >
                  {icon[a]} {label[a]}
                </button>
            )}

              {!u.isAdmin && u.id !== currentUserId &&
              <button onClick={() => {
                setOpen(null);
                onDelete(u);
              }}
              className="text-xs font-bold text-red-600 dark:text-red-400 px-2 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 flex items-center gap-2 cursor-pointer"
              >
                <LuTrash2 />
                حذف الحساب
              </button>
              }

              <button onClick={() => {
              setOpen(null);
              onCopy(u);
            }}
            className="text-xs font-bold text-slate-700 dark:text-slate-300 px-2 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
            >
                <LuCopy />
                نسخ رقم الموبايل
              </button>
            </div>
          } 

        </div> 

      </td>
    </tr>);


};

const Table = ({
  users, currency, total,
  page, pages, perPage,
  setPerPage, goPage, selected,
  onCheck, onCheckAll, onAct,
  onDetails, onCopy, onDelete, currentUserId
}) => {
  const [open, setOpen] = useState(null);

  const every =
  users.length > 0 && users.every((u) => selected.includes(u.id));

  return (
    <div className="card min-w-0 p-3 sm:p-4 flex flex-col gap-3">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-right">
          <thead>
            <tr className="text-[11px] text-slate-600 dark:text-slate-400">
              <td className="px-3 pb-2">
                <input
                  type="checkbox"
                  checked={every}
                  aria-label="تحديد كل الحسابات المعروضة"
                  onChange={onCheckAll}
                  className="cursor-pointer"
                />
              </td>

              <th className="px-3 pb-2 font-normal">المستخدم</th>
              <th className="px-3 pb-2 font-normal">الدور</th>
              <th className="px-3 pb-2 font-normal">التخصص</th>
              <th className="px-3 pb-2 font-normal">المنطقة</th>
              <th className="px-3 pb-2 font-normal">الرصيد</th>
              <th className="px-3 pb-2 font-normal">الحالة</th>
              <th className="px-3 pb-2 font-normal">تاريخ الانضمام</th>
              <th className="px-3 pb-2 font-normal">إجراءات</th>
            </tr>
          </thead>

          <tbody>

            {users.map((u) =>
            <Row key={u.id}
            u={u}
            currency={currency}
            checked={selected.includes(u.id)}
            onCheck={onCheck}
            open={open?.id === u.id}
            menuPosition={open}
            setOpen={setOpen}
            onAct={onAct}
            onDetails={onDetails}
            onCopy={onCopy}
            onDelete={onDelete}
            currentUserId={currentUserId}
            />
            )}

            {users.length === 0 &&
            <tr>
                <td colSpan="9" className="text-center text-sm text-slate-600 dark:text-slate-400 py-10">
                  مفيش نتائج مطابقة للفلتر الحالي
                </td>
              </tr>
            }

          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400">
          عرض

          <select aria-label="عدد الحسابات في الصفحة" value={perPage}
          onChange={(e) => setPerPage(Number(e.target.value))}
          className="chip px-2 py-1 bg-transparent cursor-pointer">
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>

          من إجمالي {num(total)} حساب
        </div>

        <div className="flex items-center gap-1">
          <button onClick={() => goPage(page - 1)} aria-label="الصفحة السابقة"
          className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer">
            <LuChevronRight />
          </button>

          {Array.from({ length: pages }).map((_, i) =>
          <button key={i}
          onClick={() => goPage(i + 1)}
          aria-label={`الصفحة ${i + 1}`}
          aria-current={page === i + 1 ? "page" : undefined}
          className={
          "w-8 h-8 rounded-lg text-xs font-bold cursor-pointer " + (
          page === i + 1 ? "bg-sky-700 text-white" : "hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300")
          }
          >
              {i + 1}
            </button>
          )}

          <button onClick={() => goPage(page + 1)} aria-label="الصفحة التالية"
          className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer">
            <LuChevronLeft />
          </button>
        </div>

      </div>
    </div>);


};
export default Table;