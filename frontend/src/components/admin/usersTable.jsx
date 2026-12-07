import { useState } from "react";
import {
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuCircleCheck,
  LuCircleX,
  LuClock,
  LuEllipsisVertical,
  LuFileText,
  LuGavel,
  LuLock,
  LuMapPin,
  LuPause,
  LuStar,
  LuX,
} from "react-icons/lu";
import { num } from "./helpers.jsx";
import { statusColor } from "./usersData.js";

const pageList = (cur, last) => {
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
};

const UsersPagination = ({
  first,
  last,
  total,
  page,
  pages,
  perPage,
  setPerPage,
  server,
  goPage,
}) => {
  return (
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
  );
};

const UserAvatar = ({ u }) => {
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
};

const VerifiedIcon = ({ v }) => {
  if (v === "ok") return <LuCircleCheck className="text-sky-500" />;
  if (v === "wait") return <LuClock className="text-orange-500" />;
  if (v === "bad") return <LuCircleX className="text-red-500" />;
  return null;
};

const UserActions = ({ u, onAct, onDetails, onCopy }) => {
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
};

const UserRow = ({ u, currency, checked, onCheck, onAct, onDetails, onCopy }) => {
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
          <UserAvatar u={u} />
          <div>
            <div className="font-bold text-sm flex items-center gap-1">
              {u.name || "-"} <VerifiedIcon v={u.verified} />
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
        <UserActions
          u={u}
          onAct={onAct}
          onDetails={onDetails}
          onCopy={onCopy}
        />
      </td>
    </tr>
  );
};

const UsersTable = ({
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
  onAct,
  onDetails,
  onCopy,
}) => {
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
            <UserRow
              key={u.id}
              u={u}
              currency={currency}
              checked={selected.includes(u.id)}
              onCheck={onCheck}
              onAct={onAct}
              onDetails={onDetails}
              onCopy={onCopy}
            />
          ))}
        </tbody>
      </table>

      {users.length === 0 && (
        <div className="text-center text-sm text-slate-400 py-10">
          لا توجد نتائج
        </div>
      )}

      <UsersPagination
        first={first}
        last={last}
        total={total}
        page={page}
        pages={pages}
        perPage={perPage}
        setPerPage={setPerPage}
        server={server}
        goPage={goPage}
      />
    </div>
  );
};

export default UsersTable;
