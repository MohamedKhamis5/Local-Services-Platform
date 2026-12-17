import { useState, useEffect } from "react";

import ServicesHeader from "../components/manage-services/ServicesHeader";
import ServicesStats from "../components/manage-services/ServicesStats";
import SmartTip from "../components/manage-services/SmartTip";
import ServicesToolbar from "../components/manage-services/ServicesToolbar";
import FixedServiceCard from "../components/manage-services/FixedServiceCard";
import ServiceFormModal from "../components/manage-services/ServiceFormModal";

import { serviceCategories } from "../data/fixedServices";
import { CURRENCY } from "../config/locale";
import { ErrorState } from "../components/common/States";
import { api, errorMessage } from "../lib/api";
import { useApi } from "../lib/useApi";

const FIELDS = ["title", "category", "description", "price", "duration", "warranty", "includes"];
const pickFields = (form) => Object.fromEntries(FIELDS.map((k) => [k, form[k]]));

// إدارة الخدمات الثابتة — CRUD على /api/pro/fixed-services
const ManageServices = () => {
  const { data: dashboard } = useApi("/api/pro/dashboard");
  const [services, setServices] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  // null = النافذة مقفولة / "new" = إضافة / object = تعديل الخدمة دي
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    let alive = true;
    api("/api/pro/fixed-services").then((res) => {
      if (!alive) return;
      if (res.ok) setServices(res.data.services || []);
      else setLoadError(errorMessage(res, "تعذر تحميل الخدمات"));
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [attempt]);

  const retry = () => {
    setLoadError("");
    setLoading(true);
    setAttempt((n) => n + 1);
  };

  const replaceOne = (service) =>
    setServices((list) => list.map((s) => (s.id === service.id ? service : s)));

  const categoryName = (key) => {
    const c = serviceCategories.find((x) => x.key === key);
    return c ? c.name : key;
  };

  // الإحصائيات
  const stats = {
    active: services.filter((s) => s.active).length,
    bookings: services.reduce((sum, s) => sum + (s.bookings || 0), 0),
    earnings: services.reduce((sum, s) => sum + s.price * (s.bookings || 0), 0),
  };

  // التابات مع العدد (الكل + التصنيفات اللي فيها خدمات)
  const tabs = [{ key: "all", name: "جميع الخدمات", count: services.length }];
  serviceCategories.forEach((c) => {
    const count = services.filter((s) => s.category === c.key).length;
    if (count || category === c.key) tabs.push({ key: c.key, name: c.name, count });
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
      (s.description || "") +
      " " +
      (s.includes || []).join(" ")
    ).toLowerCase();
    return text.includes(word);
  });

  const toggle = async (id) => {
    const current = services.find((s) => s.id === id);
    if (!current) return;
    const res = await api(`/api/pro/fixed-services/${id}`, {
      method: "PATCH",
      body: { active: !current.active },
    });
    if (res.ok) replaceOne(res.data.service);
    else setNotice(errorMessage(res, "تعذر تغيير حالة الخدمة"));
  };

  const remove = async (service) => {
    if (!window.confirm("متأكد إنك عايز تحذف خدمة: " + service.title + "؟"))
      return;
    const res = await api(`/api/pro/fixed-services/${service.id}`, { method: "DELETE" });
    if (res.ok) setServices((list) => list.filter((s) => s.id !== service.id));
    else setNotice(errorMessage(res, "تعذر حذف الخدمة"));
  };

  // يرجّع رسالة خطأ للنافذة أو null
  const save = async (form) => {
    const isNew = editing === "new";
    const res = await api(
      isNew ? "/api/pro/fixed-services" : `/api/pro/fixed-services/${form.id}`,
      { method: isNew ? "POST" : "PATCH", body: pickFields(form) }
    );
    if (!res.ok) return errorMessage(res, "تعذر حفظ الخدمة");
    if (isNew) setServices((list) => [res.data.service, ...list]);
    else replaceOne(res.data.service);
    setEditing(null);
    setNotice(isNew ? "تمت إضافة الخدمة" : "تم حفظ التعديلات");
    return null;
  };

  // النصيحة الذكية (قرار 13): أي خدمة ضمانها أقل من 30 يوم نخليه 30
  const applyTip = async () => {
    const targets = services.filter((s) => s.warranty < 30);
    if (targets.length === 0) {
      setNotice("كل خدماتك عليها ضمان 30 يومًا أو أكثر بالفعل 👌");
      return;
    }
    const results = await Promise.all(
      targets.map((s) =>
        api(`/api/pro/fixed-services/${s.id}`, { method: "PATCH", body: { warranty: 30 } })
      )
    );
    const done = results.filter((r) => r.ok);
    done.forEach((r) => replaceOne(r.data.service));
    setNotice(
      done.length === targets.length
        ? `تم رفع الضمان إلى 30 يومًا في ${done.length} خدمة`
        : `تم التحديث في ${done.length} من ${targets.length} خدمة، حاول مرة أخرى للباقي`
    );
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {notice && (
          <div className="bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 text-sm rounded-2xl px-4 py-3 flex justify-between">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} className="cursor-pointer">
              ✕
            </button>
          </div>
        )}

        <ServicesHeader onAdd={() => setEditing("new")} />

        <ServicesStats stats={stats} acceptance={dashboard?.stats?.acceptance} currency={CURRENCY} />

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
              currency={CURRENCY}
              onToggle={toggle}
              onEdit={setEditing}
              onDelete={remove}
            />
          ))}
        </div>

        {loadError && <ErrorState message={loadError} onRetry={retry} />}

        {!loading && !loadError && shown.length === 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center text-slate-600 dark:text-slate-400">
            {services.length ? "لا توجد خدمات تطابق البحث الحالي" : "لسه مضفتش أي خدمة ثابتة — ابدأ بزرار الإضافة"}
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
