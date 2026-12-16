import { Load } from "./Market";
import { api } from "../services/api";
import { asOrder } from "../services/orders";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import OrderSummary from "../components/submit-quote/OrderSummary";
import PriceSection from "../components/submit-quote/PriceSection";
import ScheduleSection from "../components/submit-quote/ScheduleSection";
import WarrantySection from "../components/submit-quote/WarrantySection";
import MessageSection from "../components/submit-quote/MessageSection";
import SubmitBar from "../components/submit-quote/SubmitBar";
import PaymentProtection from "../components/submit-quote/PaymentProtection";

import { currency } from "../data/orders";

const FEE = 0; // عمولة المنصة %

const template =
  "جاهز لتنفيذ العمل في الموعد المحدد وفق التفاصيل المتفق عليها.";

const emptyForm = {
  labor: "",
  parts: 0,
  invoice: false,
  slot: "later",
  time: "16:30",
  duration: "45",
  warranty: 30,
  message: "",
  images: [],
};

function SubmitQuote({ user }) {
  const { id } = useParams();
  return (
    <Load paths={["services/" + id]}>
      {(s) => <Quote user={user} order={asOrder(s)} />}
    </Load>
  );
}
const Quote = ({ order, user }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const draftKey = "quote-draft-" + user._id + id;

  // لو فيه مسودة محفوظة نبدأ بيها
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem(draftKey);
    return saved
      ? { ...emptyForm, ...JSON.parse(saved), images: [] }
      : { ...emptyForm, time: order.time.split(" • ")[1], slot: "" };
  });
  const [error, setError] = useState("");

  const change = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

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

  const orderNumber = "MR-" + order.id.slice(-6);
  const total = (Number(form.labor) || 0) + (Number(form.parts) || 0);

  const saveDraft = () => {
    // الصور مش بتتحفظ في المسودة
    const draft = { ...form, images: [] };
    localStorage.setItem(draftKey, JSON.stringify(draft));
    setError("تم حفظ العرض كمسودة");
  };

  const send = async () => {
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
    try {
      const data = new FormData();
      for (const [key, value] of Object.entries({
        duration: form.duration,
        invoice: form.invoice,
        labor: form.labor,
        parts: form.parts,
        serviceId: id,
        price: total,
        message: form.message,
        date: form.date || order.date,
        time: form.time,
        warrantyDays: form.warranty,
      }))
        data.set(key, value);
      for (const img of form.images) data.append("image", img.file);
      await api("offers", "POST", data);
      localStorage.removeItem(draftKey);
      setError("تم إرسال عرضك");
      setTimeout(() => navigate("/browse-orders"), 600);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-5">
        <OrderSummary
          order={order}
          orderNumber={orderNumber}
          currency={currency}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
          {/* الفورم */}
          <div className="flex flex-col gap-5">
            <PriceSection
              form={form}
              onChange={change}
              currency={currency}
              fee={FEE}
            />
            <label>
              تاريخ الزيارة{" "}
              <input
                type="date"
                value={form.date || order.date.slice(0, 10)}
                onChange={(e) => change("date", e.target.value)}
              />
            </label>
            <ScheduleSection form={form} onChange={change} />
            <WarrantySection value={form.warranty} onChange={change} />
            <MessageSection form={form} onChange={change} template={template} />
            <SubmitBar onDraft={saveDraft} onSend={send} error={error} />
          </div>

          {/* الجنب */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-20">
            <div className="bg-white p-5 rounded-xl">
              إجمالي عرضك {total} ج.م
            </div>
            <PaymentProtection />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SubmitQuote;
