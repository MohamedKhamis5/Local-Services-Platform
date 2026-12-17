import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import OrderSummary from "../components/submit-quote/OrderSummary";
import PriceSection from "../components/submit-quote/PriceSection";
import ScheduleSection from "../components/submit-quote/ScheduleSection";
import WarrantySection from "../components/submit-quote/WarrantySection";
import MessageSection from "../components/submit-quote/MessageSection";
import SubmitBar from "../components/submit-quote/SubmitBar";
import TipsCard from "../components/submit-quote/TipsCard";
import PaymentProtection from "../components/submit-quote/PaymentProtection";
import ProMiniCard from "../components/submit-quote/ProMiniCard";

import { currency } from "../data/orders";
import { quoteTemplate } from "../data/quoteTemplates";
import { ErrorState } from "../components/common/States";
import { api, errorMessage } from "../lib/api";
import { normalizeService, orderCode } from "../lib/orders";
import { PLATFORM_FEE_PERCENT } from "../config/locale";

const MAX_IMAGES = 3;

const emptyForm = {
  labor: "",
  parts: "",
  invoice: true,
  slot: "later",
  time: "16:30",
  duration: "45",
  warranty: 30,
  message: "",
  images: [],
};

const getChance = (form, order) => {
  const total = (Number(form.labor) || 0) + (Number(form.parts) || 0);
  let chance = 40;
  // ميزانية "معاينة أولاً" ليس لها نطاق سعر
  if (!order.budgetValue || total <= order.budgetValue) chance += 25;
  if (form.warranty >= 60) chance += 15;
  else chance += 10;
  if (form.message.length >= 50) chance += 10;
  if (form.images.length > 0) chance += 10;
  return Math.min(chance, 100);
};

const SubmitQuote = ({ user, log }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const draftKey = "quote-draft-" + id;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem(draftKey);
    return saved ? { ...emptyForm, ...JSON.parse(saved), images: [] } : emptyForm;
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrder = async () => {
      const res = await api(`/api/orders/${id}`);
      let loaded = null;
      if (res.ok && res.data.order) {
        loaded = normalizeService(res.data.order);
      } else if (res.status !== 404 && res.status !== 400) {
        setLoadError(errorMessage(res, "تعذر تحميل الطلب"));
      }
      setOrder(loaded);
      if (loaded) {
        // رسالة مقترحة حسب التصنيف لو مفيش مسودة محفوظة
        setForm((prev) =>
          prev.message ? prev : { ...prev, message: quoteTemplate(loaded.category, prev.warranty) }
        );
      }
      setLoading(false);
    };

    loadOrder();
  }, [id, attempt]);

  const retry = () => {
    setLoadError("");
    setLoading(true);
    setAttempt((n) => n + 1);
  };

  const change = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div dir="rtl" className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen p-10 text-center text-slate-600 dark:text-slate-400">
        جاري تحميل تفاصيل الطلب...
      </div>
    );
  }

  if (loadError) {
    return (
      <div dir="rtl" className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen px-4 py-10">
        <ErrorState message={loadError} onRetry={retry} className="max-w-2xl mx-auto" />
      </div>
    );
  }

  if (!order) {
    return (
      <div dir="rtl" className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen p-10 text-center">
        <h1 className="text-slate-600 dark:text-slate-300 mb-4">الطلب ده مش موجود أو لم يعد متاحًا</h1>
        <Link to="/browse-orders" className="text-[#00658f] dark:text-sky-400 font-bold">
          الرجوع لتصفح الطلبات
        </Link>
      </div>
    );
  }

  const orderNumber = orderCode(order._id || order.id);
  const total = (Number(form.labor) || 0) + (Number(form.parts) || 0);
  const template = quoteTemplate(order.category, form.warranty);

  const saveDraft = () => {
    const draft = { ...form, images: [] };
    localStorage.setItem(draftKey, JSON.stringify(draft));
    alert("تم حفظ العرض كمسودة");
  };

  const send = async () => {
    if (!log) {
      navigate("/login");
      return;
    }
    if (!(Number(form.labor) > 0)) {
      setError("لازم تكتب أجور اليد والفحص");
      return;
    }
    if (!form.time) {
      setError("لازم تحدد موعد الزيارة");
      return;
    }
    if (form.message.trim().length === 0) {
      setError("لازم تكتب رسالة العرض للعميل");
      return;
    }

    setError("");
    setSubmitting(true);

    // multipart عشان الصور — كل الحقول اللي بتتجمع في الفورم بتتبعت فعلًا
    const fd = new FormData();
    Object.entries({
      serviceId: order._id || order.id,
      price: total,
      labor: Number(form.labor) || 0,
      parts: Number(form.parts) || 0,
      warranty: Number(form.warranty) || 30,
      message: form.message.trim(),
      availability: form.slot === "now" ? "متاح فورًا" : `متاح الساعة ${form.time}`,
      visitTime: form.time,
      duration: Number(form.duration) || 0,
      commitInvoice: form.invoice ? "true" : "false",
    }).forEach(([k, v]) => fd.append(k, String(v)));
    form.images.slice(0, MAX_IMAGES).forEach((img) => fd.append("images", img.file));

    const res = await api("/api/offers", { method: "POST", form: fd });
    setSubmitting(false);
    if (res.ok) {
      localStorage.removeItem(draftKey);
      form.images.forEach((img) => URL.revokeObjectURL(img.url));
      navigate("/browse-orders");
    } else {
      setError(errorMessage(res, "تعذر إرسال العرض"));
    }
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen px-4 py-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-5">
        <OrderSummary order={order} orderNumber={orderNumber} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
          <div className="flex flex-col gap-5">
            <PriceSection form={form} onChange={change} currency={currency} fee={PLATFORM_FEE_PERCENT} />
            <ScheduleSection form={form} onChange={change} baseTime={order.rawTime} />
            <WarrantySection value={form.warranty} onChange={change} />
            <MessageSection
              form={form}
              onChange={change}
              template={template}
              maxImages={MAX_IMAGES}
            />
            <SubmitBar
              onDraft={saveDraft}
              onSend={send}
              error={error}
              submitting={submitting}
            />
          </div>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-20">
            <TipsCard
              budget={order.budgetValue}
              total={total}
              currency={currency}
              chance={getChance(form, order)}
            />
            <PaymentProtection />
            <ProMiniCard
              name={[user?.fname, user?.lname].filter(Boolean).join(" ")}
              rating={Number(user?.rating || 0).toFixed(1)}
              jobs={user?.reviewsCount || 0}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SubmitQuote;
