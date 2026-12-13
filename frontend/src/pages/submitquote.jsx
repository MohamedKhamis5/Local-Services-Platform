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

import mockOrders, { currency } from "../data/orders";

const FEE = 5;

const template =
  "جاهز للحضور في الموعد المحدد مع كامل المعدات وقطع الغيار الأصلية. العرض يشمل الفحص الشامل وتنفيذ الصيانة باحترافية مع ضمان 30 يوماً.";

const emptyForm = {
  labor: 90,
  parts: 30,
  invoice: true,
  slot: "later",
  time: "16:30",
  duration: "45",
  warranty: 30,
  message: template,
  images: [],
};

const getChance = (form, order) => {
  const total = (Number(form.labor) || 0) + (Number(form.parts) || 0);
  let chance = 40;
  if (total >= order.budgetMin && total <= order.budgetMax) chance += 25;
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
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem(draftKey);
    return saved ? { ...emptyForm, ...JSON.parse(saved), images: [] } : emptyForm;
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/orders/${id}`, {
          credentials: "include",
        });
        if (res.ok) {
          const data = await res.json();
          if (data.order) {
            const s = data.order;
            const numBudget =
              Number(String(s.budget || "").replace(/[^\d.]/g, "")) || 150;
            setOrder({
              id: s._id,
              _id: s._id,
              title: s.title,
              description: s.description,
              category: s.category || "plumbing",
              location: s.location || "غير محدد",
              distance: 3.2,
              budgetMin: Math.max(50, Math.round(numBudget * 0.85)),
              budgetMax: numBudget,
              urgent: Boolean(s.isUrgent),
              minutesAgo: 15,
              clientName: "عميل مهارتي",
            });
            setLoading(false);
            return;
          }
        }
      } catch {
        // fallback below
      }

      const fallback = mockOrders.find((o) => String(o.id) === String(id));
      setOrder(fallback || null);
      setLoading(false);
    };

    loadOrder();
  }, [id]);

  const change = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div dir="rtl" className="bg-[#F7F9FC] min-h-screen p-10 text-center text-slate-400">
        جاري تحميل تفاصيل الطلب...
      </div>
    );
  }

  if (!order) {
    return (
      <div dir="rtl" className="bg-[#F7F9FC] min-h-screen p-10 text-center">
        <p className="text-slate-600 mb-4">الطلب ده مش موجود</p>
        <Link to="/browse-orders" className="text-[#00658f] font-bold">
          الرجوع لتصفح الطلبات
        </Link>
      </div>
    );
  }

  const orderNumber = "MH-" + String(order._id || order.id).slice(-5).toUpperCase();
  const total = (Number(form.labor) || 0) + (Number(form.parts) || 0);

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

    try {
      const availability =
        form.slot === "now" ? "متاح فوراً" : `متاح الساعة ${form.time}`;

      const res = await fetch("http://localhost:3000/api/offers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          serviceId: order._id || order.id,
          price: total,
          labor: Number(form.labor) || 0,
          parts: Number(form.parts) || 0,
          warranty: Number(form.warranty) || 30,
          message: form.message.trim(),
          availability,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.removeItem(draftKey);
        navigate("/browse-orders");
      } else {
        setError(data.message || "تعذر إرسال العرض");
      }
    } catch {
      setError("تعذر الاتصال بالسيرفر");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-5">
        <OrderSummary order={order} orderNumber={orderNumber} currency={currency} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
          <div className="flex flex-col gap-5">
            <PriceSection form={form} onChange={change} currency={currency} fee={FEE} />
            <ScheduleSection form={form} onChange={change} />
            <WarrantySection value={form.warranty} onChange={change} />
            <MessageSection form={form} onChange={change} template={template} />
            <SubmitBar
              onDraft={saveDraft}
              onSend={send}
              error={error}
              submitting={submitting}
            />
          </div>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-20">
            <TipsCard
              budgetMin={order.budgetMin}
              budgetMax={order.budgetMax}
              total={total}
              currency={currency}
              chance={getChance(form, order)}
            />
            <PaymentProtection />
            <ProMiniCard
              name={user?.fname ? `${user.fname} ${user.lname || ""}` : "أحمد المهندس"}
              rating={user?.rating || 4.9}
              jobs={user?.reviewsCount || 142}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SubmitQuote;