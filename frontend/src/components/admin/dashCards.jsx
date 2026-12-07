import {
  LuUsers,
  LuClipboardCheck,
  LuWallet,
  LuCircleCheck,
  LuStar,
  LuTrendingUp,
  LuIdCard,
  LuSlidersHorizontal,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import { num } from "./helpers.jsx";

const growth = (v) => {
  if (v === undefined || v === null) return null;
  return (v > 0 ? "+" : "") + v + "%";
};

const GrowthBadge = ({ v }) => {
  if (growth(v) === null) return <span></span>;
  return (
    <span className="text-[10px] bg-emerald-50 text-emerald-600 rounded-full px-2 py-1 flex items-center gap-1">
      <LuTrendingUp /> {growth(v)}
    </span>
  );
};

const UsersStatCard = ({ users = {} }) => {
  return (
    <div className="card p-4">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-sky-600 flex items-center justify-center text-xl">
          <LuUsers />
        </div>
        <GrowthBadge v={users.growth} />
      </div>
      <div className="text-xs text-slate-500 mt-4">
        إجمالي المستخدمين المسجلين
      </div>
      <div className="mt-1">
        <span className="text-3xl font-extrabold">{num(users.total)}</span>
      </div>
      <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
        <span>{num(users.clients)} عميل</span>
        <span>{num(users.pros)} حرفي معتمد</span>
      </div>
    </div>
  );
};

const OrdersStatCard = ({ orders = {} }) => {
  const total =
    (orders.inProgress || 0) +
    (orders.negotiating || 0) +
    (orders.waiting || 0);
  const part = (v) => (total ? ((v || 0) / total) * 100 : 0) + "%";

  return (
    <div className="card p-4">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-sky-600 flex items-center justify-center text-xl">
          <LuClipboardCheck />
        </div>
        <GrowthBadge v={orders.growth} />
      </div>
      <div className="text-xs text-slate-500 mt-4">الطلبات النشطة الحالية</div>
      <div className="mt-1">
        <span className="text-3xl font-extrabold">{num(orders.active)}</span>
      </div>
      <div className="flex h-1.5 rounded-full overflow-hidden mt-5 gap-0.5 bg-slate-100">
        <div
          className="bg-sky-500"
          style={{ width: part(orders.inProgress) }}
        ></div>
        <div
          className="bg-orange-500"
          style={{ width: part(orders.negotiating) }}
        ></div>
        <div
          className="bg-slate-300"
          style={{ width: part(orders.waiting) }}
        ></div>
      </div>
      <div className="flex justify-between text-[10px] text-slate-500 mt-2">
        <span>{num(orders.inProgress)} قيد التنفيذ</span>
        <span>{num(orders.negotiating)} تفاوض</span>
        <span>{num(orders.waiting)} انتظار</span>
      </div>
    </div>
  );
};

const RevenueStatCard = ({ revenue = {}, currency }) => {
  return (
    <div className="card p-4">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-orange-500 flex items-center justify-center text-xl">
          <LuWallet />
        </div>
        <GrowthBadge v={revenue.growth} />
      </div>
      <div className="text-xs text-slate-500 mt-4">
        إجمالي الإيرادات والعمولات
      </div>
      <div className="mt-1">
        <span className="text-3xl font-extrabold">{num(revenue.total)}</span>{" "}
        <span className="text-[10px] text-slate-400">{currency}</span>
      </div>
      <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
        <span>أموال الضمان المحجوزة:</span>
        <span className="font-bold text-sky-700">
          {num(revenue.escrow)} {currency}
        </span>
      </div>
    </div>
  );
};

const SatisfactionStatCard = ({ satisfaction = {} }) => {
  return (
    <div className="card p-4">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-sky-600 flex items-center justify-center text-xl">
          <LuCircleCheck />
        </div>
        <span className="text-[10px] text-amber-600 font-bold flex items-center gap-1">
          <LuStar /> {satisfaction.rating ?? "-"} / 5.0
        </span>
      </div>
      <div className="text-xs text-slate-500 mt-4">
        نسبة رضا العملاء وجودة الإنجاز
      </div>
      <div className="mt-1">
        <span className="text-3xl font-extrabold">
          {satisfaction.rate ?? "-"}%
        </span>
      </div>
      <div className="chip mt-4 px-3 py-2 text-[10px] flex justify-between text-slate-600">
        <span>متوسط حل الشكاوى:</span>
        <span className="font-bold text-sky-700">
          {satisfaction.avgResolve || "-"}
        </span>
      </div>
    </div>
  );
};

const DashboardStats = ({ stats = {}, currency }) => {
  return (
    <div className="grid grid-cols-4 gap-4">
      <UsersStatCard users={stats.users || {}} />
      <OrdersStatCard orders={stats.orders || {}} />
      <RevenueStatCard revenue={stats.revenue || {}} currency={currency} />
      <SatisfactionStatCard satisfaction={stats.satisfaction || {}} />
    </div>
  );
};

const VerifyCard = ({ count, usersRoute }) => {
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
      <h3 className="font-extrabold text-lg mt-3">توثيق هويات المهنيين</h3>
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

const StabilityCard = ({ system = {} }) => {
  const ms = Number(system.responseMs) || 0;
  const speed = Math.max(10, 100 - ms / 10) + "%";
  const up = system.uptime ?? 0;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-lg">مؤشر استقرار المنظومة</h3>
        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
      </div>
      <div className="flex flex-col gap-3 mt-4 text-[10px] text-slate-600">
        <div>
          <div className="flex justify-between mb-1">
            <span>جاهزية السيرفرات (Uptime)</span>
            <b>{system.uptime ?? "-"}%</b>
          </div>
          <div className="h-1.5 rounded-full bg-slate-100">
            <div
              className="h-1.5 rounded-full bg-emerald-500"
              style={{ width: up + "%" }}
            ></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>سرعة استجابة واجهة التطبيق</span>
            <b>{system.responseMs ?? "-"}ms</b>
          </div>
          <div className="h-1.5 rounded-full bg-sky-100">
            <div
              className="h-1.5 rounded-full bg-sky-500"
              style={{ width: speed }}
            ></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>بوابات الدفع الإلكتروني</span>
            <b
              className={
                system.paymentsOk ? "text-emerald-600" : "text-red-600"
              }
            >
              {system.paymentsOk ? "تعمل بنجاح" : "غير متاحة"}
            </b>
          </div>
          <div
            className={
              "h-1.5 rounded-full " +
              (system.paymentsOk ? "bg-emerald-500" : "bg-red-400")
            }
          ></div>
        </div>
      </div>
      <div className="border-t border-slate-100 mt-4 pt-3 flex justify-between text-[10px] text-slate-500">
        <span>{system.region || ""}</span>
        <b className="text-sky-700">{system.state || ""}</b>
      </div>
    </div>
  );
};

export { VerifyCard, StabilityCard };
export default DashboardStats;
