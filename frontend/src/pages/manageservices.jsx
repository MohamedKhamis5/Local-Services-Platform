import { useAction } from "../services/useAction";
import { Load } from "./Market";
import { api } from "../services/api";
import { useState } from "react";

import ServicesHeader from "../components/manage-services/ServicesHeader";
import ServicesStats from "../components/manage-services/ServicesStats";
import SmartTip from "../components/manage-services/SmartTip";
import ServicesToolbar from "../components/manage-services/ServicesToolbar";
import FixedServiceCard from "../components/manage-services/FixedServiceCard";
import ServiceFormModal from "../components/manage-services/ServiceFormModal";

import { serviceCategories } from "../data/fixedServices";
import { currency } from "../data/orders";

const fixed = (s) => ({ ...s, id: s._id, active: s.isActive, bookings: 0 });
const ManageServices = () => (
  <Load paths={["fixed-services", "bookings/mine"]}>
    {(items, bookings) => (
      <Manager
        jobs={bookings.filter(
          (b) =>
            b.fixedId && b.status === "completed" && b.paymentStatus === "paid",
        )}
        fixedServices={items.map(fixed)}
      />
    )}
  </Load>
);
function Manager({ fixedServices, jobs }) {
  const { run, notice } = useAction();
  const [services, setServices] = useState(fixedServices);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  // null = النافذة مقفولة / "new" = إضافة / object = تعديل الخدمة دي
  const [editing, setEditing] = useState(null);

  const categoryName = (key) => {
    const c = serviceCategories.find((x) => x.key === key);
    return c ? c.name : key;
  };

  // الإحصائيات
  const stats = {
    active: services.filter((s) => s.active).length,
    bookings: jobs.length,
    earnings: jobs.reduce((sum, b) => sum + b.price, 0),
  };

  // التابات مع العدد
  const tabs = [{ key: "all", name: "جميع الخدمات", count: services.length }];
  serviceCategories.forEach((c) => {
    tabs.push({
      key: c.key,
      name: c.name,
      count: services.filter((s) => s.category === c.key).length,
    });
  });

  // الفلترة
  const word = search.trim().toLowerCase();
  const shown = services.filter((s) => {
    if (category !== "all" && s.category !== category) return false;
    if (status === "active" && !s.active) return false;
    if (status === "paused" && s.active) return false;

    const text = (
      s.title +
      " " +
      s.description +
      " " +
      s.includes.join(" ")
    ).toLowerCase();
    return text.includes(word);
  });

  const update = (id, data) =>
    api("fixed-services/" + id, "PATCH", data).then(fixed);
  const replace = (item) =>
    setServices(services.map((s) => (s.id === item.id ? item : s)));
  const toggle = (id) =>
    run(async () =>
      replace(
        await update(id, {
          isActive: !services.find((s) => s.id === id).active,
        }),
      ),
    );
  const remove = (s) =>
    run(async () => {
      if (confirm("حذف الخدمة؟")) {
        await api("fixed-services/" + s.id, "DELETE");
        setServices(services.filter((x) => x.id !== s.id));
      }
    });
  const save = (form) =>
    run(async () => {
      if (editing === "new")
        setServices([
          fixed(await api("fixed-services", "POST", form)),
          ...services,
        ]);
      else replace(await update(editing.id, form));
      setEditing(null);
    });
  const applyTip = () =>
    run(async () =>
      setServices(
        await Promise.all(
          services.map((s) =>
            s.warranty < 30 ? update(s.id, { warranty: 30 }) : s,
          ),
        ),
      ),
    );
  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {notice}
        <ServicesHeader onAdd={() => setEditing("new")} />

        <ServicesStats stats={stats} currency={currency} />

        <SmartTip onApply={applyTip} />

        <ServicesToolbar
          search={search}
          onSearch={setSearch}
          tabs={tabs}
          category={category}
          onCategory={setCategory}
          status={status}
          onStatus={setStatus}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {shown.map((s) => (
            <FixedServiceCard
              key={s.id}
              service={{
                ...s,
                bookings: jobs.filter((b) => b.fixedId === s.id).length,
              }}
              categoryName={categoryName(s.category)}
              currency={currency}
              onToggle={toggle}
              onEdit={setEditing}
              onDelete={remove}
            />
          ))}
        </div>

        {shown.length === 0 && (
          <div className="bg-white rounded-3xl p-10 text-center text-slate-500">
            لا توجد خدمات تطابق البحث الحالي
          </div>
        )}
      </div>

      {editing && (
        <ServiceFormModal
          service={editing === "new" ? null : editing}
          categories={serviceCategories}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

export default ManageServices;
