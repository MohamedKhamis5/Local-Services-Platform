/*
 * المكون (Component): BrowseOrders
 * الوصف (Purpose): يجلب الطلبات المتاحة للمهني ويعرض مرشحاتها وعروضها وإحصاءات الحساب.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /browse-orders
 * نقاط مهمة للشرح (Key Notes): props: BrowseOrders(user,onUserUpdate)؛ hooks: useApi, useMemo, useState, useNavigate؛ API: /api/services/get, /api/pro/dashboard, /api/pro/availability؛ مكونات: WelcomeBar, OrdersTabs, OrdersFilters, OrderCard, WalletCard, ProStats؛ تفاعلات: onToggle, onEditProfile, onChange, onRefresh.
 */
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { LuCircleChevronDown } from "react-icons/lu";

import WelcomeBar from "./WelcomeBar";
import OrdersTabs from "./OrdersTabs";
import OrdersFilters from "./OrdersFilters";
import OrderCard from "./OrderCard";
import WalletCard from "./WalletCard";
import ProStats from "./ProStats";
import SupportCard from "./SupportCard";
import EditProfileModal from "./EditProfileModal";

import { tabs, categories, currency } from "../../../data/orders";
import { ErrorState } from "../../common/States";
import { api } from "../../../lib/api";
import { useApi } from "../../../lib/useApi";
import { normalizeService } from "../../../lib/orders";
import { DAILY_OFFERS_LIMIT } from "../../../config/locale";

const emptyWallet = {
  balance: 0,
  pending: 0,
  weekEarnings: 0,
  activeOffers: 0,
  offersUsed: 0,
  offersLimit: DAILY_OFFERS_LIMIT
};

const firstFilters = {
  search: "",
  category: "all",
  city: "all",
  sort: "newest"
};

const PAGE_SIZE = 3;

const matchTab = (order, tab) => {
  if (tab === "all") return true;
  if (tab === "urgent") return order.urgent;
  return order.category === tab;
};

const BrowseOrders = ({ user, onUserUpdate }) => {
  const services = useApi("/api/services/get", "تعذر تحميل الطلبات");
  const { data: dashboard, setData: setDashboard, reload: reloadDashboard } = useApi("/api/pro/dashboard");
  const { loading } = services;
  const ordersList = useMemo(
    () => (services.data?.services || []).map(normalizeService),
    [services.data]
  );
  const [tab, setTab] = useState("all");
  const [filters, setFilters] = useState(firstFilters);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [toggling, setToggling] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  const changeFilter = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setVisible(PAGE_SIZE);
  };

  const changeTab = (key) => {
    setTab(key);
    setVisible(PAGE_SIZE);
  };

  const refresh = () => {
    setTab("all");
    setFilters(firstFilters);
    setVisible(PAGE_SIZE);
    services.reload();
    reloadDashboard();
  };

  const toggleAvailability = async () => {
    if (!dashboard) return;
    setToggling(true);
    const next = !dashboard.profile.acceptingInstant;
    const res = await api("/api/pro/availability", {
      method: "PATCH",
      body: { acceptingInstant: next }
    });
    if (res.ok) {
      setDashboard({
        ...dashboard,
        profile: { ...dashboard.profile, acceptingInstant: res.data.acceptingInstant }
      });
    }
    setToggling(false);
  };

  const quote = (order) => {
    navigate("/submit-quote/" + (order._id || order.id));
  };

  const profileSaved = (updatedUser) => {
    onUserUpdate?.(updatedUser);
    setDashboard((current) => current ? {
      ...current,
      profile: { ...current.profile, city: updatedUser.city }
    } : current);
    setProfileOpen(false);
    setToast("تم تحديث بيانات الملف الشخصي بنجاح");
    window.setTimeout(() => setToast(""), 3200);
    reloadDashboard();
  };

  const counts = {};
  tabs.forEach((t) => {
    counts[t.key] = ordersList.filter((o) => matchTab(o, t.key)).length;
  });

  const word = filters.search.trim().toLowerCase();
  const filtered = ordersList.filter((o) => {
    if (!matchTab(o, tab)) return false;
    if (filters.category !== "all" && o.category !== filters.category) return false;
    if (filters.city !== "all" && !o.location.includes(filters.city)) return false;

    const text = (o.title + " " + o.description + " " + o.location).toLowerCase();
    return text.includes(word);
  });

  const sorted = [...filtered].sort((a, b) => {
    if (filters.sort === "budget") return b.budgetValue - a.budgetValue;
    if (filters.sort === "fewest") return a.offers - b.offers;
    return a.minutesAgo - b.minutesAgo;
  });

  const shown = sorted.slice(0, visible);
  const remaining = sorted.length - shown.length;

  const profile = dashboard?.profile || { status: user?.status, city: user?.city, acceptingInstant: true };

  const canQuote = ["active", "warning"].includes(profile.status);
  const stats = dashboard?.stats || {
    rating: user?.rating || 0,
    jobs: 0,
    acceptance: null,
    level: "مهني جديد"
  };

  return (
    <div dir="rtl" className="w-full min-w-0 overflow-x-clip bg-[#F7F9FC] dark:bg-slate-950 min-h-screen px-3 sm:px-4 py-4 sm:py-6">
      <div className="max-w-7xl mx-auto flex min-w-0 flex-col gap-4 sm:gap-5">
        <WelcomeBar
          name={[user?.fname, user?.lname].filter(Boolean).join(" ")}
          count={ordersList.length}
          city={profile.city}
          status={profile.status}
          onboardingStatus={user?.onboardingStatus}
          acceptance={stats.acceptance}
          online={profile.acceptingInstant !== false}
          onToggle={toggleAvailability}
          toggling={toggling}
          onEditProfile={() => setProfileOpen(true)}
        />

        <OrdersTabs tabs={tabs} active={tab} counts={counts} onChange={changeTab} />

        <OrdersFilters
          filters={filters}
          categories={categories}
          onChange={changeFilter}
          resultsCount={sorted.length}
          onRefresh={refresh}
        />

        <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-4 sm:gap-5 items-start">
          <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
            {loading ?
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
                جاري تحميل الطلبات المتاحة...
              </div> :

            shown.map((order) =>
            <OrderCard
              key={order._id || order.id}
              order={order}
              onQuote={quote}
              canQuote={canQuote}
            />
            )
            }

            {services.error && <ErrorState message={services.error} onRetry={refresh} />}

            {!loading && !services.error && sorted.length === 0 &&
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center text-slate-600 dark:text-slate-400">
                لا توجد طلبات تطابق البحث الحالي
              </div>
            }

            {remaining > 0 &&
            <button
              type="button"
              onClick={() => setVisible(visible + PAGE_SIZE)}
              className="mx-auto flex items-center gap-2 bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 font-bold text-sm px-8 py-3 rounded-xl cursor-pointer hover:bg-sky-200 dark:hover:bg-sky-500/30"
            >
                <LuCircleChevronDown />
                تحميل المزيد من الطلبات ({remaining} طلبًا متبقيًا)
              </button>
            }
          </div>

          <aside className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:sticky lg:top-20">
            <WalletCard wallet={dashboard?.wallet || emptyWallet} currency={currency} />
            <ProStats stats={stats} />
            <SupportCard />
          </aside>
        </div>
      </div>
      {profileOpen && <EditProfileModal user={user} onClose={() => setProfileOpen(false)} onSaved={profileSaved} />}
      {toast && <div role="status" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 z-[70] rounded-xl bg-emerald-700 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg">{toast}</div>}
    </div>);

};

export default BrowseOrders;