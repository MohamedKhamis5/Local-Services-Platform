import { useState, useEffect, useCallback } from "react";
import {
  LuCalendar,
  LuChevronDown,
  LuFileText,
  LuSearch,
} from "react-icons/lu";

import Stats, {
  Verify,
  Stability,
} from "../components/dashboard/dashcards.jsx";

import RevenueChart, {
  ServicesChart,
} from "../components/dashboard/dashcharts.jsx";

import Orders from "../components/dashboard/dashorders.jsx";
import AdminBar from "../components/dashboard/adminbar.jsx";

import "./admindashboard.css";

const AdminDashboard = ({ routes = {}, onRangeChange, onOrderView }) => {
  const [search, setSearch] = useState("");
  const [days, setDays] = useState(30);
  const [data, setData] = useState({});

  const fetchAdminData = useCallback(async (rangeDays) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/admin/dashboard?days=${rangeDays}`,
        { credentials: "include" }
      );
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchAdminData(days);
  }, [days, fetchAdminData]);

  const changeDays = (d) => {
    setDays(d);
    if (onRangeChange) onRangeChange(d);
  };

  const system = data.system || {};
  const currency = data.currency || "ج.م";
  const text = search.trim().toLowerCase();

  const orders = (data.orders || []).filter((o) => {
    if (!text) return true;
    return [o.id, o.client, o.pro, o.job]
      .join(" ")
      .toLowerCase()
      .includes(text);
  });

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex gap-4 items-start text-slate-800"
    >
      <AdminBar active="overview" />

      <main className="flex-1 min-w-0 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4 px-2">
          <div className="max-w-[640px]">
            <div className="text-xs text-sky-700 flex items-center gap-1 mb-1">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              تحديث حي ومباشر للمنصة
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900">
              لوحة القيادة والمؤشرات العامة
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              متابعة أداء العمليات الميدانية، نمو المستخدمين، والتدفقات المالية
              لمنصة مهارتي في الوقت الفعلي.
            </p>
          </div>

          <div className="flex flex-col gap-3 items-start">
            <label className="card px-4 py-2 text-sm flex items-center gap-2">
              <LuSearch className="text-sky-600" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث برقم الطلب أو العميل"
                className="bg-transparent outline-none"
              />
            </label>

            <label className="card px-4 py-2 text-sm flex items-center gap-2">
              <LuCalendar className="text-sky-600" />
              <select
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
              className="bg-orange-500 text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer print:hidden"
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
            ordersRoute={routes.orders || "/orders"}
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
    </div>
  );
};

export default AdminDashboard;