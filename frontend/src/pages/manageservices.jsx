import { useState } from "react";

import ServicesHeader from "../components/manage-services/ServicesHeader";
import ServicesStats from "../components/manage-services/ServicesStats";
import SmartTip from "../components/manage-services/SmartTip";
import ServicesToolbar from "../components/manage-services/ServicesToolbar";
import FixedServiceCard from "../components/manage-services/FixedServiceCard";
import ServiceFormModal from "../components/manage-services/ServiceFormModal";

import fixedServices, { serviceCategories } from "../data/fixedServices";
import { currency } from "../data/orders";

const ManageServices = () => {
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
    bookings: services.reduce((sum, s) => sum + s.bookings, 0),
    earnings: services.reduce((sum, s) => sum + s.price * s.bookings, 0),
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

    const text = (s.title + " " + s.description + " " + s.includes.join(" ")).toLowerCase();
    return text.includes(word);
  });

  const toggle = (id) => {
    setServices(
      services.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const remove = (service) => {
    if (!window.confirm("متأكد إنك عايز تحذف خدمة: " + service.title + "؟")) return;
    setServices(services.filter((s) => s.id !== service.id));
  };

  const save = (form) => {
    if (editing === "new") {
      const newService = { ...form, id: Date.now(), bookings: 0, active: true };
      setServices([newService, ...services]);
    } else {
      setServices(services.map((s) => (s.id === form.id ? form : s)));
    }
    setEditing(null);
  };

  // النصيحة الذكية: أي خدمة ضمانها أقل من 30 يوم نخليه 30
  const applyTip = () => {
    const count = services.filter((s) => s.warranty < 30).length;
    if (count === 0) {
      alert("كل خدماتك عليها ضمان 30 يوما أو أكثر بالفعل 👌");
      return;
    }
    setServices(
      services.map((s) => (s.warranty < 30 ? { ...s, warranty: 30 } : s))
    );
    alert("تم رفع الضمان إلى 30 يوما في " + count + " خدمة");
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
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
              service={s}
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
};

export default ManageServices;
