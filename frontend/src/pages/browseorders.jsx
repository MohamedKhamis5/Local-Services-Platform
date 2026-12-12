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

import orders, { tabs, categories, currency } from "../data/orders";

// بيانات تجريبية للمحفظة والإحصائيات
const wallet = {
  balance: 1450,
  weekEarnings: 3280,
  activeOffers: 4,
  offersUsed: 4,
  offersLimit: 10,
};

const proStats = {
  rating: 4.94,
  jobs: 850,
  acceptance: 96,
  level: "مستوى النخبة",
};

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

const BrowseOrders = ({ user }) => {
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
    if (filters.category !== "all" && o.category !== filters.category) return false;
    if (o.distance > filters.distance) return false;

    const text = (o.title + " " + o.description + " " + o.location).toLowerCase();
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
        <WelcomeBar name={user?.fname || "أحمد منصور"} count={orders.length} />

        <OrdersTabs tabs={tabs} active={tab} counts={counts} onChange={changeTab} />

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
            <WalletCard wallet={wallet} currency={currency} />
            <ProStats stats={proStats} />
            <SupportCard />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BrowseOrders;
