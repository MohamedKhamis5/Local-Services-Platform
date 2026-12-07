import {
  LuCircleCheck,
  LuClock,
  LuFileText,
  LuImage,
  LuLock,
  LuMapPin,
  LuScale,
  LuSearchCheck,
  LuTimer,
  LuUser,
  LuWrench,
  LuX,
} from "react-icons/lu";
import { num } from "./helpers.jsx";
import { Modal } from "./ui.jsx";
import { actions, statusColor, statusName } from "./dispData.js";

const DisputeDetailsHeader = ({ d, currency }) => {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-xl font-extrabold">
            تذكرة نزاع #{d.code || d.id}
          </h2>
          <span
            className={
              "text-[10px] rounded-full px-2 py-1 " +
              (statusColor[d.status] || "")
            }
          >
            {statusName[d.status] || "-"}
          </span>
          {d.tag && (
            <span className="text-[10px] rounded-full px-2 py-1 bg-orange-50 text-orange-600">
              {d.tag}
            </span>
          )}
        </div>
        <div className="text-sm text-slate-600">{d.title2 || d.title || "-"}</div>
        <p className="text-xs text-slate-500 mt-2 leading-6 max-w-[520px]">
          {d.summary || "-"}
        </p>
      </div>
      <div className="chip p-4 text-center min-w-[170px]">
        <div className="text-[10px] text-slate-500 flex items-center justify-center gap-1">
          <LuLock /> مبلغ الضمان المحتجز (Escrow)
        </div>
        <div className="text-2xl font-extrabold text-sky-700 mt-1">
          {d.amount === undefined ? "-" : num(d.amount) + " " + currency}
        </div>
      </div>
    </div>
  );
};

const DisputeMeta = ({ d }) => {
  const cells = [
    ["رقم الطلب الميداني", d.requestNo, LuFileText],
    ["تاريخ المعاينة", d.date, LuClock],
    ["موقع العمل", d.place, LuMapPin],
    ["مهلة الحسم", d.deadline, LuTimer],
  ];

  return (
    <div className="grid grid-cols-4 gap-3 text-xs">
      {cells.map(([k, v, Icon]) => (
        <div key={k} className="bg-slate-50 rounded-xl p-3">
          <div className="text-[10px] text-slate-500 flex items-center gap-1">
            <Icon /> {k}
          </div>
          <div className="font-bold mt-1">{v || "-"}</div>
        </div>
      ))}
    </div>
  );
};

const DisputeParty = ({ icon: Icon, color, label, p = {}, onPhoto }) => {
  const list = p.evidence || [];

  return (
    <div className="card border border-slate-100 p-4 flex flex-col gap-3 flex-1 min-w-0">
      <div className="flex items-center gap-3">
        <div
          className={
            "w-10 h-10 rounded-full flex items-center justify-center text-lg " +
            color
          }
        >
          <Icon />
        </div>
        <div>
          <div className="font-extrabold text-slate-900">{p.name || "-"}</div>
          <div className="text-[11px] text-slate-500">{p.role || label}</div>
        </div>
      </div>
      <div className="text-[11px] font-bold text-slate-500">{label}</div>
      <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3 leading-6">
        {p.claim || "-"}
      </p>
      <div className="text-[11px] font-bold text-slate-500">
        الأدلة المرفقة ({list.length})
      </div>
      {list.length === 0 ? (
        <div className="text-xs text-slate-400">-</div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {list.map((e, i) => (
            <button
              key={e.id || i}
              onClick={() => onPhoto(e)}
              className="rounded-xl bg-slate-100 h-20 overflow-hidden text-[10px] text-slate-500 flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              {e.url ? (
                <img
                  src={e.url}
                  alt={e.label || ""}
                  className="w-full h-14 object-cover"
                />
              ) : (
                <LuImage className="text-lg" />
              )}
              <span>{e.label || "-"}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const DisputeParties = ({ d, onPhoto }) => {
  return (
    <div className="flex gap-4">
      <DisputeParty
        icon={LuUser}
        color="bg-sky-100 text-sky-700"
        label="ادعاء العميل"
        p={d.client}
        onPhoto={onPhoto}
      />
      <DisputeParty
        icon={LuWrench}
        color="bg-orange-100 text-orange-600"
        label="رد مقدم الخدمة"
        p={d.pro}
        onPhoto={onPhoto}
      />
    </div>
  );
};

const DisputeReport = ({ report }) => {
  return (
    <div className="bg-sky-50 rounded-xl p-4">
      <div className="text-sm font-extrabold text-sky-800 flex items-center gap-2">
        <LuSearchCheck /> تقرير التحقيق الانتقالي لنظام النزاعات
      </div>
      <p className="text-xs text-slate-600 mt-2 leading-6">{report || "-"}</p>
    </div>
  );
};

const DisputeDecision = ({ d, note, setNote, onAsk }) => {
  if (d.status === "closed") {
    return (
      <div className="bg-emerald-50 text-emerald-700 rounded-xl p-4 text-sm font-bold flex items-center gap-2">
        <LuCircleCheck /> {d.resolution || "تم الفصل في النزاع"}
        {d.note && (
          <span className="font-normal text-xs text-slate-600">
            - {d.note}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-extrabold text-sm flex items-center gap-2">
        <LuScale className="text-sky-600" /> قرار المشرف والحكم النهائي (Escrow
        Disposition)
      </h3>
      {d.status === "awaiting" && d.resolution && (
        <div className="text-xs text-orange-600">{d.resolution}</div>
      )}
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        placeholder="اكتب أسباب القرار وتوجيهك للأطراف..."
        className="chip w-full p-3 text-sm outline-none"
      />
      <div className="grid grid-cols-2 gap-3">
        {actions.map((a) => (
          <button
            key={a.key}
            onClick={() => onAsk(a)}
            className={
              "rounded-xl px-4 py-3 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer " +
              a.color
            }
          >
            <a.icon /> {a.name}
          </button>
        ))}
      </div>
    </div>
  );
};

const DisputeDetails = ({ d, currency, note, setNote, onAsk, onPhoto }) => {
  return (
    <section className="flex-1 min-w-0 card p-5 flex flex-col gap-4">
      {!d ? (
        <div className="text-center text-slate-400 py-24">
          اختار نزاع من القائمة عشان تشوف تفاصيله
        </div>
      ) : (
        <>
          <DisputeDetailsHeader d={d} currency={currency} />
          <DisputeMeta d={d} />
          <DisputeParties d={d} onPhoto={onPhoto} />
          <DisputeReport report={d.report} />
          <DisputeDecision d={d} note={note} setNote={setNote} onAsk={onAsk} />
        </>
      )}
    </section>
  );
};

const DisputeConfirm = ({ action, d, note, busy, onYes, onNo }) => {
  return (
    <Modal card="card w-[400px] p-6 flex flex-col gap-3" onClose={onNo}>
      <h3 className="font-extrabold text-lg">تأكيد القرار</h3>
      <p className="text-sm text-slate-600">{action.name}</p>
      <p className="text-xs text-slate-500">النزاع: {d.code || d.id}</p>
      {note && (
        <p className="text-xs bg-slate-50 rounded-xl p-3 text-slate-600">
          {note}
        </p>
      )}
      <div className="flex gap-2">
        <button
          disabled={busy}
          onClick={onYes}
          className="flex-1 bg-orange-500 text-white font-bold rounded-xl py-3 cursor-pointer disabled:opacity-50"
        >
          تأكيد
        </button>
        <button
          onClick={onNo}
          className="flex-1 chip font-bold py-3 cursor-pointer"
        >
          إلغاء
        </button>
      </div>
    </Modal>
  );
};

const DisputePhoto = ({ e, onClose }) => {
  return (
    <Modal card="card p-4 w-[480px]" dark onClose={onClose}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-extrabold">{e.label || "دليل"}</h3>
        <button onClick={onClose} className="cursor-pointer">
          <LuX />
        </button>
      </div>
      {e.url ? (
        <img src={e.url} alt={e.label || ""} className="w-full rounded-xl" />
      ) : (
        <div className="text-sm text-slate-500 p-8 text-center">
          مفيش صورة للدليل ده
        </div>
      )}
    </Modal>
  );
};

export { DisputeConfirm, DisputePhoto };
export default DisputeDetails;
