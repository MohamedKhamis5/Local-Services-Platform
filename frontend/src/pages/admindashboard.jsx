import { useState } from "react";
import AdminShell, { RequireLogin } from "../components/admin/shell.jsx";
import DashboardTitle from "../components/admin/dashHeader.jsx";
import DashboardStats, {
  VerifyCard,
  StabilityCard,
} from "../components/admin/dashCards.jsx";
import RevenueChart, {
  ServicesChart,
} from "../components/admin/dashCharts.jsx";
import OrdersTable from "../components/admin/dashOrders.jsx";
import "./admindashboard.css";

const AdminDashboard = ({
  data = {},
  user = {},
  log = false,
  routes = {},
  onLogout,
  onRangeChange,
  onOrderView,
  onNotificationClick,
}) => {
  const [search, setSearch] = useState("");
  const [days, setDays] = useState(30);

  const changeDays = (d) => {
    setDays(d);
    if (onRangeChange) onRangeChange(d);
  };

  const system = data.system || {};
  const currency = data.currency || "";

  const text = search.trim().toLowerCase();
  const orders = (data.orders || []).filter((o) => {
    if (!text) return true;
    return [o.id, o.client, o.pro, o.job]
      .join(" ")
      .toLowerCase()
      .includes(text);
  });

  if (!log) {
    return <RequireLogin />;
  }

  return (
    <AdminShell
      system={system}
      routes={routes}
      onLogout={onLogout}
      active="overview"
      user={user}
      search={search}
      onSearch={setSearch}
      notifications={data.notifications}
      messages={data.messages}
      onItemClick={onNotificationClick}
    >
      <DashboardTitle days={days} setDays={changeDays} />
      <DashboardStats stats={data.stats || {}} currency={currency} />

      <div className="grid grid-cols-[3fr_2fr] gap-4">
        <RevenueChart chart={data.chart || {}} />
        <ServicesChart services={data.services || []} />
      </div>

      <div className="grid grid-cols-[3fr_2fr] gap-4">
        <OrdersTable
          orders={orders}
          total={data.totalOrders}
          currency={currency}
          ordersRoute={routes.orders}
          onView={onOrderView}
        />
        <div className="flex flex-col gap-4">
          <VerifyCard
            count={data.pendingPros}
            usersRoute={routes.users || "/admin/users"}
          />
          <StabilityCard system={system} />
        </div>
      </div>
    </AdminShell>
  );
};

export default AdminDashboard;
