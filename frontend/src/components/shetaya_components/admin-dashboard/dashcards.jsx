/*
 * المكون (Component): Verify, Stability, Stats
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin
 * نقاط مهمة للشرح (Key Notes): props: Verify(count,usersRoute); Stability(system); Stats(stats,currency).
 */
import { LuUsers, LuClipboardCheck, LuWallet, LuCircleCheck, LuStar, LuTrendingUp, LuTrendingDown, LuIdCard, LuSlidersHorizontal } from

"react-icons/lu";

import { Link } from "react-router-dom";
import { num, dash } from "../../dashboard/format.js";

const Card = ({
  icon: Icon, tone, title, value, unit, note, foot }) => {

  return (
    <div className="card p-4">
      <div className="flex justify-between items-start">
        <div
          className={
          "w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-xl " +
          tone
          }
        >
          <Icon />
        </div>

        {note}
      </div>

      <div className="text-xs text-slate-600 dark:text-slate-400 mt-4">
        {title}
      </div>

      <div className="mt-1">
        <span className="text-3xl font-extrabold">
          {value}
        </span>{" "}

        {unit &&
        <span className="text-[10px] text-slate-600 dark:text-slate-400">
            {unit}
          </span>
        }
      </div>

      {foot}
    </div>);

};

const rise = (v) => {
  if (v === undefined || v === null) return "";

  return (v > 0 ? "+" : "") + v + "%";
};

const Rise = ({ v }) => {
  const text = rise(v);

  if (!text) return <span></span>;

  return (
    <span
      className={
      "text-[10px] rounded-full px-2 py-1 flex items-center gap-1 " + (
      v < 0 ?
      "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400" :
      "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400")
      }
    >
      {v < 0 ? <LuTrendingDown /> : <LuTrendingUp />} {text}
    </span>);

};

const Chip = ({ left, right, mark }) => {
  return (
    <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600 dark:text-slate-300">
      <span>{left}</span>

      <span className={mark ? "font-bold text-sky-700 dark:text-sky-400" : ""}>
        {right}
      </span>
    </div>);

};

const Split = ({ orders }) => {
  const total =
  (orders.inProgress || 0) + (orders.negotiating || 0) + (orders.waiting || 0);


  const width = (v) => {
    if (!total) return "0%";

    return (v || 0) / total * 100 + "%";
  };

  const bars = [
  { cls: "bg-sky-500", v: orders.inProgress },
  { cls: "bg-orange-500", v: orders.negotiating },
  { cls: "bg-slate-300 dark:bg-slate-600", v: orders.waiting }];


  return (
    <div>
      <div className="flex h-1.5 rounded-full overflow-hidden mt-5 gap-0.5 bg-slate-100 dark:bg-slate-800">
        {bars.map((b) =>
        <div
          key={b.cls}
          className={b.cls}
          style={{ width: width(b.v) }}
        ></div>
        )}
      </div>

      <div className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 mt-2">
        <span>{num(orders.inProgress)} قيد التنفيذ</span>
        <span>{num(orders.negotiating)} تفاوض</span>
        <span>{num(orders.waiting)} انتظار</span>
      </div>
    </div>);

};

2 / 3;
const Stats = ({ stats = {}, currency }) => {

  const users = stats.users || {};
  const orders = stats.orders || {};
  const money = stats.revenue || {};
  const rate = stats.satisfaction || {};

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card
        icon={LuUsers}
        tone="text-sky-700 dark:text-sky-400"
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
        tone="text-sky-700 dark:text-sky-400"
        title="الطلبات النشطة الحالية"
        value={num(orders.active)}
        note={<Rise v={orders.growth} />}
        foot={<Split orders={orders} />}
      />

      <Card
        icon={LuWallet}
        tone="text-orange-700 dark:text-orange-500"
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
        tone="text-sky-700 dark:text-sky-400"
        title="نسبة رضا العملاء وجودة الإنجاز"
        value={dash(rate.rate) + "%"}
        note={
        <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1">
            <LuStar /> {dash(rate.rating)} / 5.0
          </span>
        }
        foot={
        <Chip left="متوسط حل الشكاوى:" right={rate.avgResolve || "-"} mark />
        }
      />
    </div>);

};

const Verify = ({ count, usersRoute }) => {
  return (
    <div className="card p-5">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-orange-500 flex items-center justify-center text-xl">
          <LuIdCard />
        </div>

        <span className="text-[10px] bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full px-2 py-1">
          {num(count)} طلب معلق
        </span>
      </div>

      <h2 className="font-extrabold text-lg mt-3">
        توثيق هويات المهنيين
      </h2>

      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
        يوجد {num(count)} مهني بانتظار مراجعة إثبات الهوية لتفعيل حساباتهم.
      </p>

      <Link
        to={usersRoute + "?tab=pending"}
        className="w-full mt-4 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm rounded-xl py-3 flex items-center justify-center gap-2"
      >
        <LuSlidersHorizontal /> بدء التدقيق المباشر الآن
      </Link>
    </div>);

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
    </div>);

};


const Stability = ({ system }) => {
  const ok = system?.dbConnected;
  const ms = Number(system?.dbMs) || 0;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-extrabold text-lg">حالة النظام</h2>

        {system &&
        <span className={"w-2 h-2 rounded-full " + (ok ? "bg-emerald-500" : "bg-red-500")}></span>
        }
      </div>

      <div className="flex flex-col gap-3 mt-4 text-[10px] text-slate-600 dark:text-slate-300">
        <Meter
          name="قاعدة البيانات"
          value={
          <b className={ok ? "text-emerald-700 dark:text-emerald-400" : "text-slate-600 dark:text-slate-400"}>
              {!system ? "-" : ok ? "متصلة" : "غير متصلة"}
            </b>
          }
          width={ok ? "100%" : "0%"}
          bar="bg-emerald-500"
          track="bg-slate-100 dark:bg-slate-800"
        />

        <Meter
          name="زمن استجابة قاعدة البيانات"
          value={<b>{ok ? ms + " مللي ثانية" : "-"}</b>}
          width={ok ? Math.max(10, 100 - ms / 10) + "%" : "0%"}
          bar="bg-sky-500"
          track="bg-sky-100 dark:bg-sky-500/15"
        />
      </div>

      <div className="border-t border-slate-100 dark:border-slate-800 mt-4 pt-3 flex justify-between text-[10px] text-slate-600 dark:text-slate-400">
        <span>مدة التشغيل منذ آخر إعادة تشغيل</span>

        <b className="text-sky-700 dark:text-sky-400">{system?.uptime || "-"}</b>
      </div>
    </div>);

};
export { Verify, Stability };
export default Stats;