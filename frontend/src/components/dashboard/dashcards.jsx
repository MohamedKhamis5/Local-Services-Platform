import { LuUsers,LuClipboardCheck,LuWallet,LuCircleCheck,LuStar,LuTrendingUp,LuIdCard,LuSlidersHorizontal

} from "react-icons/lu";

import { Link } from "react-router-dom";
import { num, dash } from "./helpers.jsx";

const Card = ({
  icon: Icon,tone,title,value,unit,note,foot,}) => {

  return (
    <div className="card p-4">
      <div className="flex justify-between items-start">
        <div
          className={
            "w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-xl " +
            tone
          }
        >
          <Icon />
        </div>

        {note}
      </div>

      <div className="text-xs text-slate-500 mt-4">
        {title}
      </div>

      <div className="mt-1">
        <span className="text-3xl font-extrabold">
          {value}
        </span>{" "}

        {unit && (
          <span className="text-[10px] text-slate-400">
            {unit}
          </span>
        )}
      </div>

      {foot}
    </div>
  );
};

const rise = (v) => {
  if (v === undefined || v === null) return "";

  return (v > 0 ? "+" : "") + v + "%";
};

const Rise = ({ v }) => {
  const text = rise(v);

  if (!text) return <span></span>;

  return (
    <span className="text-[10px] bg-emerald-50 text-emerald-600 rounded-full px-2 py-1 flex items-center gap-1">
      <LuTrendingUp /> {text}
    </span>
  );
};

const Chip = ({ left, right, mark }) => {
  return (
    <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
      <span>{left}</span>

      <span className={mark ? "font-bold text-sky-700" : ""}>
        {right}
      </span>
    </div>
  );
};

const Split = ({ orders }) => {
  const total =
    (orders.inProgress || 0) +(orders.negotiating || 0) +(orders.waiting || 0);


  const width = (v) => {
    if (!total) return "0%";

    return ((v || 0) / total) * 100 + "%";
  };

  const bars = [
    { cls: "bg-sky-500", v: orders.inProgress },
    { cls: "bg-orange-500", v: orders.negotiating },
    { cls: "bg-slate-300", v: orders.waiting },
  ];

  return (
    <div>
      <div className="flex h-1.5 rounded-full overflow-hidden mt-5 gap-0.5 bg-slate-100">
        {bars.map((b) => (
          <div
            key={b.cls}
            className={b.cls}
            style={{ width: width(b.v) }}
          ></div>
        ))}
      </div>

      <div className="flex justify-between text-[10px] text-slate-500 mt-2">
        <span>{num(orders.inProgress)} قيد التنفيذ</span>
        <span>{num(orders.negotiating)} تفاوض</span>
        <span>{num(orders.waiting)} انتظار</span>
      </div>
    </div>
  );
};

2/3
const Stats = ({ stats = {}, currency }) => {

  const users = stats.users || {};
  const orders = stats.orders || {};
  const money = stats.revenue || {};
  const rate = stats.satisfaction || {};

  return (
    <div className="grid grid-cols-4 gap-4">
      <Card
        icon={LuUsers}
        tone="text-sky-600"
        title="إجمالي المستخدمين المسجلين"
        value={num(users.total)}
        note={<Rise v={users.growth} />}
        foot={
          <Chip
            left={num(users.clients) + " عميل"}
            right={num(users.pros) + " حرفي معتمد"}
          />
        }
      />


      <Card
        icon={LuClipboardCheck}
        tone="text-sky-600"
        title="الطلبات النشطة الحالية"
        value={num(orders.active)}
        note={<Rise v={orders.growth} />}
        foot={<Split orders={orders} />}
      />

      <Card
        icon={LuWallet}
        tone="text-orange-500"
        title="إجمالي الإيرادات والعمولات"
        value={num(money.total)}
        unit={currency}
        note={<Rise v={money.growth} />}
        foot={
          <Chip
            left="أموال الضمان المحجوزة:"
            right={num(money.escrow) + " " + currency}
            mark
          />
        }
      />


      <Card
        icon={LuCircleCheck}
        tone="text-sky-600"
        title="نسبة رضا العملاء وجودة الإنجاز"
        value={dash(rate.rate) + "%"}
        note={
          <span className="text-[10px] text-amber-600 font-bold flex items-center gap-1">
            <LuStar /> {dash(rate.rating)} / 5.0
          </span>
        }
        foot={
          <Chip left="متوسط حل الشكاوى:" right={rate.avgResolve || "-"} mark />
        }
      />
    </div>
  );
};

const Verify = ({ count, usersRoute }) => {
  return (
    <div className="card p-5">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-amber-50 text-orange-500 flex items-center justify-center text-xl">
          <LuIdCard />
        </div>

        <span className="text-[10px] bg-amber-50 text-amber-600 rounded-full px-2 py-1">
          {num(count)} طلب معلق
        </span>
      </div>

      <h3 className="font-extrabold text-lg mt-3">
        توثيق هويات المهنيين
      </h3>

      <p className="text-[11px] text-slate-500 mt-1">
        يوجد {num(count)} حرفيا بانتظار التحقق من شهادات مزاولة المهنة والسجل
        التجاري الوطني لتفعيل حساباتهم.
      </p>

      <Link
        to={usersRoute + "?tab=pending"}
        className="w-full mt-4 bg-orange-500 text-white font-bold text-sm rounded-xl py-3 flex items-center justify-center gap-2"
      >
        <LuSlidersHorizontal /> بدء التدقيق المباشر الآن
      </Link>
    </div>
  );
};

const Meter = ({ name, value, width, bar, track }) => {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span>{name}</span>
        {value}
      </div>

      <div className={"h-1.5 rounded-full " + track}>
        <div
          className={"h-1.5 rounded-full " + bar}
          style={{ width: width }}
        ></div>
      </div>
    </div>
  );
};

const Stability = ({ system = {} }) => {
  const ms = Number(system.responseMs) || 0;
  const speed = Math.max(10, 100 - ms / 10) + "";
  const up = Number(system.uptime) || 0;
  const pay = system.paymentsOk;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-lg">
          مؤشر استقرار المنظومة
        </h3>

        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
      </div>

      <div className="flex flex-col gap-3 mt-4 text-[10px] text-slate-600">
        <Meter
          name="جاهزية السيرفرات (Uptime)"
          value={<b>{dash(system.uptime)} </b>}
          width={up + "%"}
          bar="bg-emerald-500"
          track="bg-slate-100"
        />

        <Meter
          name="سرعة استجابة واجهة التطبيق"
          value={<b>{dash(system.responseMs)}ms</b>}
          width={speed}
          bar="bg-sky-500"
          track="bg-sky-100"
        />

        <Meter
          name="بوابات الدفع الإلكتروني"
          value={
            <b className={pay ? "text-emerald-600" : "text-red-600"}>
              {pay ? "تعمل بنجاح" : "غير متاحة"}
            </b>
          }
          width="100%"
          bar={pay ? "bg-emerald-500" : "bg-red-400"}
          track=""
        />
      </div>

      <div className="border-t border-slate-100 mt-4 pt-3 flex justify-between text-[10px] text-slate-500">
        <span>{system.region || ""}</span>

        <b className="text-sky-700">
          {system.state || ""}
        </b>
      </div>
    </div>
  );
};
export { Verify, Stability };
export default Stats;
