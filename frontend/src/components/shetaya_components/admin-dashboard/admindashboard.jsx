/*
 * المكون (Component): AdminDashboard
 * الوصف (Purpose): يجمع مؤشرات الإدارة والرسوم والطلبات، مع إمكانية تغيير الفترة الزمنية المعروضة.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin
 * نقاط مهمة للشرح (Key Notes): props: AdminDashboard(routes,onRangeChange,onOrderView)؛ hooks: useState, useApi؛ API: /api/admin/dashboard?days=${…}؛ مكونات: Stats, Verify, Stability, RevenueChart, ServicesChart, Orders؛ تفاعلات: onRetry, onChange, onClick, onView.
 */
import { useState } from "react";
import {
  LuCalendar,
  LuChevronDown,
  LuFileText,
  LuSearch } from
"react-icons/lu";

import Stats, {
  Verify,
  Stability } from
"./dashcards.jsx";

import RevenueChart, {
  ServicesChart } from
"./dashcharts.jsx";

import Orders from "./dashorders.jsx";
import AdminBar from "../shared/adminbar.jsx";
import { ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";

import "../shared/admindashboard.css";

const AdminDashboard = ({ routes = {}, onRangeChange, onOrderView }) => {
  const [search, setSearch] = useState("");
  const [days, setDays] = useState(30);
  const { data: loaded, error, reload } = useApi(`/api/admin/dashboard?days=${days}`, "تعذر تحميل مؤشرات لوحة القيادة");
  const data = loaded || {};

  const changeDays = (d) => {
    setDays(d);
    if (onRangeChange) onRangeChange(d);
  };

  const system = data.system || {};
  const currency = data.currency || "ج.م";
  const text = search.trim().toLowerCase();

  const orders = (data.orders || []).filter((o) => {
    if (!text) return true;
    return [o.id, o.client, o.pro, o.job].
    join(" ").
    toLowerCase().
    includes(text);
  });

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-3 sm:p-4 flex flex-col lg:flex-row gap-4 lg:items-start text-slate-800 dark:text-slate-200"
    >
      <AdminBar active="overview" />

      <main className="w-full flex-1 min-w-0 flex flex-col gap-4">
        {error && <ErrorState message={error} onRetry={reload} />}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 px-2">
          <div className="max-w-[640px]">
            <div className="text-xs text-sky-700 dark:text-sky-400 flex items-center gap-1 mb-1">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              تحديث حي ومباشر للمنصة
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              لوحة القيادة والمؤشرات العامة
            </h1>

            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              متابعة أداء العمليات الميدانية، نمو المستخدمين، والتدفقات المالية
              لمنصة مهارتي في الوقت الفعلي.
            </p>
          </div>

          <div className="flex flex-col gap-3 items-start">
            <label className="card min-w-0 w-full px-3 sm:px-4 py-2 text-sm flex items-center gap-2">
              <LuSearch className="text-sky-600 dark:text-sky-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="بحث برقم الطلب أو العميل"
                placeholder="بحث برقم الطلب أو العميل"
                className="min-w-0 w-full bg-transparent outline-none"
              />
            </label>

            <label className="card max-w-full px-3 sm:px-4 py-2 text-sm flex items-center gap-2">
              <LuCalendar className="text-sky-600 dark:text-sky-400" />
              <select
                aria-label="الفترة الزمنية"
                value={days}
                onChange={(e) => changeDays(Number(e.target.value))}
                className="bg-transparent outline-none cursor-pointer"
              >
                <option value={7}>آخر 7 أيام</option>
                <option value={30}>آخر 30 يوما</option>
                <option value={90}>آخر 90 يوما</option>
              </select>
              <LuChevronDown />
            </label>

            <button
              onClick={() => window.print()}
              className="bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer print:hidden"
            >
              <LuFileText />
              تصدير التقرير الدوري (PDF)
            </button>
          </div>
        </div>

        <Stats stats={data.stats || {}} currency={currency} />

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
          <RevenueChart chart={data.chart || {}} />
          <ServicesChart services={data.services || []} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
          <Orders
            orders={orders}
            total={data.totalOrders}
            currency={currency}

            ordersRoute={routes.orders}
            onView={onOrderView}
          />

          <div className="flex flex-col gap-4">
            <Verify
              count={data.pendingPros}
              usersRoute={routes.users || "/admin/users"}
            />
            <Stability system={system} />
          </div>
        </div>
      </main>
    </div>);

};

export default AdminDashboard;