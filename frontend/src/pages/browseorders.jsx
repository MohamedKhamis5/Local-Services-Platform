import { Load } from "./Market";
import { asOrder } from "../services/orders";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuCircleChevronDown } from "react-icons/lu";

import WelcomeBar from "../components/browse-orders/WelcomeBar";
import OrdersTabs from "../components/browse-orders/OrdersTabs";
import OrdersFilters from "../components/browse-orders/OrdersFilters";
import OrderCard from "../components/browse-orders/OrderCard";
import WalletCard from "../components/browse-orders/WalletCard";
import ProStats from "../components/browse-orders/ProStats";
import SupportCard from "../components/browse-orders/SupportCard";

import { tabs, categories, currency } from "../data/orders";

const firstFilters = {
  search: "",
  category: "all",
  distance: 10,
  sort: "newest",
};

const PAGE_SIZE = 3;

// هل الطلب ده تبع التاب المختار؟
const matchTab = (order, tab) => {
  if (tab === "all") return true;
  if (tab === "urgent") return order.urgent;
  if (tab === "near") return order.distance < 5;
  return order.category === tab;
};

const BrowseOrders = ({ user }) => (
  <Load
    paths={[
      "services/get?status=open,quoted",
      "bookings/mine",
      "offers/mine",
      "reviews/provider/" + user._id,
    ]}
  >
    {({ services }, bookings, offers, reviews) => (
      <Board
        reviews={reviews}
        user={user}
        orders={services.map((s) => asOrder(s, user.city))}
        bookings={bookings}
        offers={offers}
      />
    )}
  </Load>
);
function Board({ reviews, user, orders, bookings, offers }) {
  const [now] = useState(Date.now);
  const done = bookings.filter(
    (b) => b.status === "completed" && b.paymentStatus === "paid",
  );
  const sum = (items) => items.reduce((a, b) => a + b.price, 0);
  const wallet = {
    balance: sum(done),
    weekEarnings: sum(
      done.filter((b) => now - new Date(b.updatedAt) < 604800000),
    ),
    activeOffers: offers.filter((o) => o.status === "pending").length,
    offersUsed: offers.length,
    offersLimit: Math.max(10, offers.length),
  };
  const proStats = {
    rating: reviews.reviews.length ? reviews.average.toFixed(1) : "—",
    jobs: done.length,
    acceptance: offers.length
      ? Math.round(
          (100 * offers.filter((o) => o.status === "accepted").length) /
            offers.length,
        )
      : 0,
    level:
      "الحجوزات النشطة " +
      bookings.filter((b) => b.status === "confirmed").length,
  };

  const [tab, setTab] = useState("all");
  const [filters, setFilters] = useState(firstFilters);
  const [visible, setVisible] = useState(PAGE_SIZE);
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
    window.location.reload();
    setTab("all");
    setFilters(firstFilters);
    setVisible(PAGE_SIZE);
  };

  const quote = (order) => {
    navigate("/submit-quote/" + order.id);
  };

  // عدد الطلبات في كل تاب
  const counts = {};
  tabs.forEach((t) => {
    counts[t.key] = orders.filter((o) => matchTab(o, t.key)).length;
  });

  // الفلترة
  const word = filters.search.trim().toLowerCase();
  const filtered = orders.filter((o) => {
    if (!matchTab(o, tab)) return false;
    if (filters.category !== "all" && o.category !== filters.category)
      return false;
    if (o.distance > filters.distance) return false;

    const text = (
      o.title +
      " " +
      o.description +
      " " +
      o.location
    ).toLowerCase();
    return text.includes(word);
  });

  // الترتيب
  const sorted = [...filtered].sort((a, b) => {
    if (filters.sort === "budget") return b.budgetMax - a.budgetMax;
    if (filters.sort === "nearest") return a.distance - b.distance;
    return a.minutesAgo - b.minutesAgo;
  });

  const shown = sorted.slice(0, visible);
  const remaining = sorted.length - shown.length;

  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-5">
        <WelcomeBar
          available={user.available}
          acceptance={proStats.acceptance}
          city={user.city}
          name={user.fname}
          count={orders.length}
        />

        <OrdersTabs
          tabs={tabs}
          active={tab}
          counts={counts}
          onChange={changeTab}
        />

        <OrdersFilters
          filters={filters}
          categories={categories}
          onChange={changeFilter}
          resultsCount={sorted.length}
          onRefresh={refresh}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
          {/* قايمة الطلبات */}
          <div className="flex flex-col gap-5">
            {shown.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                currency={currency}
                onQuote={quote}
              />
            ))}

            {sorted.length === 0 && (
              <div className="bg-white rounded-3xl p-10 text-center text-slate-500">
                لا توجد طلبات تطابق البحث الحالي
              </div>
            )}

            {remaining > 0 && (
              <button
                type="button"
                onClick={() => setVisible(visible + PAGE_SIZE)}
                className="mx-auto flex items-center gap-2 bg-sky-100 text-[#00658f] font-bold text-sm px-8 py-3 rounded-xl cursor-pointer hover:bg-sky-200"
              >
                <LuCircleChevronDown />
                تحميل المزيد من الطلبات ({remaining} طلبا متبقيا)
              </button>
            )}
          </div>

          {/* الجنب */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-20">
            {bookings.map((b) => (
              <a
                className="block p-3 bg-white rounded-xl text-sky-700"
                key={b._id}
                href={"/booking/" + b._id}
              >
                {b.serviceId?.title} • {b.price} ج.م
              </a>
            ))}
            <WalletCard wallet={wallet} currency={currency} />
            <ProStats stats={proStats} />
            <SupportCard />
          </aside>
        </div>
      </div>
    </div>
  );
}

export default BrowseOrders;
