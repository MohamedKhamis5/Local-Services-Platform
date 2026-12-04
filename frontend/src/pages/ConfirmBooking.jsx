import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  IoArrowBack,
  IoBusinessOutline,
  IoCalendarOutline,
  IoCardOutline,
  IoCashOutline,
  IoCheckmarkCircle,
  IoCheckmarkCircleOutline,
  IoClose,
  IoExpandOutline,
  IoHeadsetOutline,
  IoIdCardOutline,
  IoInformationCircleOutline,
  IoLocationOutline,
  IoLockClosedOutline,
  IoLogoApple,
  IoNavigateOutline,
  IoRefreshOutline,
  IoShieldCheckmarkOutline,
  IoStar,
  IoSwapHorizontalOutline,
  IoTimeOutline,
  IoWalletOutline,
} from "react-icons/io5";

const DEFAULT_ORDER = {
  id: "MR-84920",
  title:
    "إصلاح تسريب صنبور المغسلة وتغيير الليات التالفة مع فحص ضغط المياه بالشبكة",
  location: "الرياض، حي النرجس",
  addressTitle: "المنزل الرئيسي",
  addressDetails:
    "شارع أنس بن مالك، تقاطع طريق عثمان بن عفان، فيلا 42، الدور الأرضي",
  districtTag: "شمال الرياض",
};

const DEFAULT_OFFER = {
  id: "offer-1",
  name: "م. أحمد منصور",
  role: "فني سباكة وتمديدات صحية معتمد",
  rating: 4.94,
  completedJobs: "186 خدمة منجزة",
  price: 120,
  distance: "يبعد الفني 6.2 كم",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",
};

const TIME_WINDOWS = [
  "بين 09:00 ص إلى 10:00 ص",
  "بين 01:00 م إلى 02:00 م",
  "بين 04:30 م إلى 05:30 م",
  "بين 07:00 م إلى 08:00 م",
];

const PAYMENT_METHODS = [
  {
    id: "mada",
    title: "بطاقة مدى البنكية",
    subtitle: "الخصم المباشر الآمن",
    type: "mada",
  },
  {
    id: "apple_pay",
    title: "Apple Pay",
    subtitle: "دفع سريع بلمسة واحدة",
    type: "apple",
  },
  {
    id: "credit_card",
    title: "بطاقة ائتمانية",
    subtitle: "Visa / MasterCard",
    type: "card",
  },
  {
    id: "cash",
    title: "الدفع بعد إتمام العمل",
    subtitle: "نقداً أو جهاز نقاط البيع",
    type: "cash",
  },
];

function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().split("T")[0];
}

function getDateParts(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (Number.isNaN(date.getTime())) {
    return {
      month: "مايو",
      day: "19",
      fullLabel: "غداً الأربعاء، 19 مايو 2025",
    };
  }
  const month = new Intl.DateTimeFormat("ar-EG", {
    month: "long",
    calendar: "gregory",
  }).format(date);
  const fullLabel = new Intl.DateTimeFormat("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    calendar: "gregory",
  }).format(date);

  return { month, day: String(d), fullLabel };
}

export default function ConfirmBooking({ orders = [], onAcceptOffer }) {
  const { orderId } = useParams();
  const location = useLocation();

  const order = useMemo(() => {
    const found =
      location.state?.order || orders.find((o) => o.id === orderId) || null;
    if (!found) return DEFAULT_ORDER;

    return {
      ...DEFAULT_ORDER,
      id: found.id || DEFAULT_ORDER.id,
      title: found.title || DEFAULT_ORDER.title,
      location: found.location || DEFAULT_ORDER.location,
      addressDetails: found.addressDetails || DEFAULT_ORDER.addressDetails,
    };
  }, [location.state, orders, orderId]);

  const offer = useMemo(() => {
    const picked = location.state?.offer;
    if (!picked) return DEFAULT_OFFER;
    return {
      ...DEFAULT_OFFER,
      id: picked.id || DEFAULT_OFFER.id,
      name: picked.name || DEFAULT_OFFER.name,
      role: picked.role || DEFAULT_OFFER.role,
      rating: picked.rating || DEFAULT_OFFER.rating,
      completedJobs: picked.completedJobs || DEFAULT_OFFER.completedJobs,
      price: Number(picked.price) || DEFAULT_OFFER.price,
      distance: picked.distanceText || DEFAULT_OFFER.distance,
      avatar: picked.avatar || DEFAULT_OFFER.avatar,
    };
  }, [location.state]);

  const [visitDate, setVisitDate] = useState(getTomorrowIso);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[2]);
  const [editingTime, setEditingTime] = useState(false);

  const [notes, setNotes] = useState("");

  const [addressCity, setAddressCity] = useState(order.location);
  const [addressDetails, setAddressDetails] = useState(order.addressDetails);
  const [editingAddress, setEditingAddress] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("mada");
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const dateParts = getDateParts(visitDate);

  const laborCost = Math.round(offer.price * 0.75);
  const partsCost = Math.max(0, offer.price - laborCost);

  const handleConfirmBooking = () => {
    if (onAcceptOffer) {
      onAcceptOffer(order.id, {
        ...offer,
        visitDate,
        timeWindow,
        notes,
        addressCity,
        addressDetails,
        paymentMethod,
      });
    }
    setConfirmed(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F7FA] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs px-5 py-4">
          <ol className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <li className="flex items-center gap-3 shrink-0">
              <span className="w-9 h-9 rounded-full bg-[#E6F4FB] text-[#006B96] flex items-center justify-center shrink-0">
                <IoCheckmarkCircle size={22} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-medium text-slate-400">
                  الخطوة 1
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-800">
                  اختيار العرض الفني
                </p>
              </div>
            </li>

            <div className="hidden sm:block flex-1 h-px bg-[#0095CE]/30 mx-2" />

            <li className="flex items-center gap-3 shrink-0">
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 transition-colors ${
                  confirmed
                    ? "bg-[#E6F4FB] text-[#006B96]"
                    : "bg-[#0095CE] text-white shadow-xs ring-4 ring-[#0095CE]/15"
                }`}
              >
                {confirmed ? <IoCheckmarkCircle size={22} /> : "2"}
              </span>
              <div className="leading-tight">
                <p
                  className={`text-[11px] font-bold ${
                    confirmed ? "text-slate-400" : "text-[#0095CE]"
                  }`}
                >
                  {confirmed ? "الخطوة 2" : "الخطوة الحالية"}
                </p>
                <p
                  className={`text-xs sm:text-sm font-extrabold ${
                    confirmed ? "text-slate-800" : "text-[#006B96]"
                  }`}
                >
                  تأكيد الموعد والعنوان
                </p>
              </div>
            </li>

            <div
              className={`hidden sm:block flex-1 h-px mx-2 ${
                confirmed ? "bg-emerald-400/50" : "bg-slate-200"
              }`}
            />

            <li className="flex items-center gap-3 shrink-0">
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 transition-colors ${
                  confirmed
                    ? "bg-emerald-500 text-white shadow-xs ring-4 ring-emerald-500/15"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {confirmed ? <IoCheckmarkCircle size={22} /> : "3"}
              </span>
              <div className="leading-tight">
                <p
                  className={`text-[11px] font-medium ${
                    confirmed ? "text-emerald-600 font-bold" : "text-slate-400"
                  }`}
                >
                  {confirmed ? "مكتملة" : "الخطوة 3"}
                </p>
                <p
                  className={`text-xs sm:text-sm font-bold ${
                    confirmed ? "text-emerald-700" : "text-slate-400"
                  }`}
                >
                  اكتمال الحجز والإشعار
                </p>
              </div>
            </li>
          </ol>
        </section>

        {confirmed ? (
          <section className="bg-white rounded-3xl border border-emerald-200/80 shadow-xs p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <IoCheckmarkCircle size={40} />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                تم تأكيد الحجز وحماية المبلغ بنجاح!
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                تم إشعار الفني{" "}
                <strong className="text-slate-900">{offer.name}</strong> بالموعد
                المعتمد ({dateParts.fullLabel} • {timeWindow})، ومبلغ{" "}
                <strong className="text-[#006B96]">{offer.price} ر.س</strong>{" "}
                محفوظ في حساب الضمان حتى اكتمال العمل بنجاح.
              </p>
            </div>

            <div className="bg-[#F4F7FA] rounded-2xl p-4 text-xs sm:text-sm grid grid-cols-1 sm:grid-cols-2 gap-3 text-right">
              <div>
                <p className="text-slate-400 text-[11px]">رقم الطلب</p>
                <p className="font-extrabold text-[#006B96]" dir="ltr">
                  #{order.id}
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">طريقة الدفع</p>
                <p className="font-bold text-slate-800">
                  {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-slate-400 text-[11px]">العنوان المؤكد</p>
                <p className="font-bold text-slate-800">
                  {addressCity} — {addressDetails}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to={`/orders/${order.id}`}
                className="inline-flex items-center gap-2 bg-[#006B96] hover:bg-[#00557A] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition-colors"
              >
                <span>متابعة تفاصيل الطلب</span>
                <IoArrowBack size={16} />
              </Link>

              <Link
                to="/orders"
                className="inline-flex items-center gap-2 bg-[#F1F5F9] hover:bg-slate-200/80 text-slate-700 text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition-colors"
              >
                <span>الانتقال إلى طلباتي</span>
              </Link>
            </div>
          </section>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6">
              <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#E6F4FB] text-[#006B96] flex items-center justify-center shrink-0">
                      <IoCalendarOutline size={19} />
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      تفاصيل الموعد والوصول
                    </h2>
                  </div>

                  <span className="bg-[#E6F4FB] text-[#006B96] text-[11px] font-bold px-3 py-1 rounded-full">
                    تأكيد فوري
                  </span>
                </div>

                <div className="bg-[#EEF5FA] border border-[#DCEBF5] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-14 rounded-xl bg-white border border-slate-200/70 shadow-2xs flex flex-col items-center justify-center shrink-0 leading-tight">
                      <span className="text-[11px] font-bold text-[#0095CE]">
                        {dateParts.month}
                      </span>
                      <span className="text-lg font-extrabold text-[#006B96]">
                        {dateParts.day}
                      </span>
                    </div>

                    <div className="min-w-0 space-y-1">
                      <p className="text-sm sm:text-base font-extrabold text-slate-900">
                        {dateParts.fullLabel}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <IoTimeOutline
                          size={15}
                          className="text-[#0095CE] shrink-0"
                        />
                        <span>نافذة الوصول المعتمدة: {timeWindow}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingTime((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006B96] hover:text-[#004E71] transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                  >
                    <span>{editingTime ? "حفظ الوقت" : "طلب تعديل الوقت"}</span>
                    <IoCalendarOutline size={15} />
                  </button>
                </div>

                {editingTime && (
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">
                        تاريخ الزيارة
                      </label>
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0095CE]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">
                        نافذة الوصول
                      </label>
                      <select
                        value={timeWindow}
                        onChange={(e) => setTimeWindow(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0095CE]"
                      >
                        {TIME_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* تنبيه التزام الفني */}
                <div className="bg-[#F4F8FC] border border-slate-200/60 rounded-xl px-4 py-3 flex items-center gap-2.5 text-xs text-slate-600">
                  <IoCheckmarkCircleOutline
                    size={17}
                    className="text-[#0095CE] shrink-0"
                  />
                  <span>
                    يلتزم الفني بالحضور خلال نافذة الوقت المحددة؛ ستتلقى تنبيهاً
                    مباشراً عبر التطبيق فور انطلاقه إليك.
                  </span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="arrival-notes"
                      className="text-xs sm:text-sm font-bold text-slate-800"
                    >
                      ملاحظات إضافية للفني عند الوصول
                    </label>
                    <span className="text-[11px] font-medium text-slate-400">
                      اختياري
                    </span>
                  </div>

                  <textarea
                    id="arrival-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: فيلا رقم 42، الباب الجانبي المقابل للمسجد، يرجى الاتصال قبل الدخول أو استخدام الجرس الذكي..."
                    className="w-full bg-[#F8FAFC] border border-slate-200/90 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0095CE] focus:ring-2 focus:ring-[#0095CE]/15 transition-all resize-none"
                  />
                </div>
              </section>

              {/* 2. كارت موقع الصيانة وتأكيد العنوان */}
              <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#E6F4FB] text-[#006B96] flex items-center justify-center shrink-0">
                      <IoLocationOutline size={19} />
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      موقع الصيانة وتأكيد العنوان
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingAddress((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0095CE] hover:text-[#006B96] transition-colors cursor-pointer"
                  >
                    <span>{editingAddress ? "حفظ العنوان" : "تغيير العنوان"}</span>
                    <IoSwapHorizontalOutline size={16} />
                  </button>
                </div>

                {editingAddress && (
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={addressCity}
                      onChange={(e) => setAddressCity(e.target.value)}
                      placeholder="المدينة والحي"
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0095CE]"
                    />
                    <input
                      type="text"
                      value={addressDetails}
                      onChange={(e) => setAddressDetails(e.target.value)}
                      placeholder="اسم الشارع ورقم المبنى والدور"
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0095CE]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#E6F4FB] text-[#006B96] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        {order.addressTitle}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        عنوان افتراضي
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900">
                      {addressCity}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {addressDetails}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <IoBusinessOutline
                          size={14}
                          className="text-slate-400"
                        />
                        {order.districtTag}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <IoNavigateOutline
                          size={14}
                          className="text-[#0095CE]"
                        />
                        {offer.distance}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-5 relative h-36 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                    <iframe
                      title="موقع الصيانة المؤكد"
                      src="https://www.openstreetmap.org/export/embed.html?bbox=46.6100%2C24.8000%2C46.7100%2C24.8600&layer=mapnik"
                      className="w-full h-full border-0 pointer-events-none"
                      loading="lazy"
                    />

                    <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 bg-white/95 text-slate-800 text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                        نقطة الخدمة المعتمدة
                      </span>

                      <button
                        type="button"
                        onClick={() => setMapModalOpen(true)}
                        className="inline-flex items-center gap-1 bg-slate-900/75 hover:bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                      >
                        <IoExpandOutline size={11} />
                        <span>تكبير الخريطة</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#E6F4FB] text-[#006B96] flex items-center justify-center shrink-0">
                      <IoWalletOutline size={19} />
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      طريقة الدفع والضمان المالي
                    </h2>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#006B96]">
                    <IoLockClosedOutline size={14} />
                    <span>تشفير مصرفي 256-bit</span>
                  </span>
                </div>

                <div className="bg-[#EAF3FA] border border-[#D4E6F4] rounded-2xl p-4 flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#0077B6] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <IoShieldCheckmarkOutline size={21} />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                      نظام الضمان المشروط والمحمي (مهارتي Escrow)
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      مبلغك مؤمّن ومحجوز مؤقتاً في حساب وسيط موثق، ولن يتم تسليم
                      المستحقات للفني إلا بعد إتمام المعاينة، وإصلاح العطل
                      بنجاح، وموافقتك واعتمادك الشخصي للخدمة.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PAYMENT_METHODS.map((method) => {
                    const active = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`rounded-2xl p-4 border text-right flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          active
                            ? "bg-[#EAF5FC] border-[#0095CE] shadow-2xs"
                            : "bg-[#F8FAFC] border-slate-200/80 hover:bg-slate-100/70"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              active ? "border-[#006B96]" : "border-slate-300"
                            }`}
                          >
                            {active && (
                              <span className="w-2 h-2 rounded-full bg-[#006B96]" />
                            )}
                          </span>

                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                              {method.title}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                              {method.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {method.type === "mada" && (
                            <span className="inline-flex items-center justify-center bg-white border border-slate-200/80 text-[#006B96] text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-2xs">
                              مدى
                            </span>
                          )}
                          {method.type === "apple" && (
                            <span className="inline-flex items-center gap-0.5 bg-white border border-slate-200/80 text-slate-900 text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-2xs">
                              <IoLogoApple size={14} />
                              <span>Pay</span>
                            </span>
                          )}
                          {method.type === "card" && (
                            <IoCardOutline
                              size={22}
                              className="text-slate-500"
                            />
                          )}
                          {method.type === "cash" && (
                            <IoCashOutline
                              size={22}
                              className="text-slate-500"
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-500">
                    ملخص الحجز والطلب
                  </span>
                  <span className="font-extrabold text-[#006B96]" dir="ltr">
                    #{order.id}
                  </span>
                </div>

                <div className="bg-[#F1F5F9] rounded-2xl p-3.5 flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src={offer.avatar}
                      alt={offer.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
                    />
                    <IoCheckmarkCircle
                      size={16}
                      className="absolute -bottom-0.5 -left-0.5 text-[#0095CE] bg-white rounded-full"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-slate-900 truncate">
                      {offer.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {offer.role}
                    </p>
                    <p className="text-[11px] text-slate-600 flex items-center gap-1 mt-1">
                      <IoStar size={12} className="text-amber-500 shrink-0" />
                      <strong className="text-slate-800">{offer.rating}</strong>
                      <span>• {offer.completedJobs}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-400">
                    الخدمة المطلوبة:
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                    {order.title}
                  </p>
                </div>

                <dl className="space-y-2.5 text-xs pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-600">
                      كشفية وأجور العمل المعتمدة
                    </dt>
                    <dd className="font-extrabold text-slate-800 whitespace-nowrap">
                      {laborCost} ر.س
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-600">
                      تكلفة القطع الاستهلاكية المعتمدة
                    </dt>
                    <dd className="font-extrabold text-slate-800 whitespace-nowrap">
                      {partsCost} ر.س
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="inline-flex items-center gap-1 text-slate-600">
                      <span>حماية الخدمة وضمان العمل</span>
                      <IoInformationCircleOutline
                        size={14}
                        className="text-[#0095CE]"
                      />
                    </dt>
                    <dd className="bg-[#E6F4FB] text-[#006B96] text-[11px] font-extrabold px-2 py-0.5 rounded-md whitespace-nowrap">
                      مجاناً (0 ر.س)
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                    <dt>ضريبة القيمة المضافة (15%)</dt>
                    <dd>مشمولة بالسعر</dd>
                  </div>
                </dl>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      الإجمالي المستحق
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      لا توجد رسوم خفية إضافية
                    </p>
                  </div>

                  <div className="text-left shrink-0">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#C2541A]">
                      {offer.price}
                    </span>{" "}
                    <span className="text-xs font-bold text-[#C2541A]">
                      ر.س
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-extrabold py-3.5 px-4 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <IoLockClosedOutline size={17} />
                  <span>تأكيد الحجز والدفع الآمن ({offer.price} ر.س)</span>
                </button>

                <ul className="space-y-2 pt-1 text-[11px] text-slate-500">
                  <li className="flex items-center gap-2">
                    <IoShieldCheckmarkOutline
                      size={15}
                      className="text-[#006B96] shrink-0"
                    />
                    <span>ضمان مهارتي الذهبي لمدة 30 يوماً على كافة الإصلاحات</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <IoRefreshOutline
                      size={15}
                      className="text-[#006B96] shrink-0"
                    />
                    <span>
                      استرداد كامل للمبلغ في حال عدم الرضا عن جودة الخدمة
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <IoIdCardOutline
                      size={15}
                      className="text-[#006B96] shrink-0"
                    />
                    <span>فنيون معتمدون ومفحوصون أمنياً وسلوكياً</span>
                  </li>
                </ul>
              </section>

              <section className="bg-[#EAF1F8] border border-[#D8E6F3] rounded-2xl p-4 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-white text-[#006B96] flex items-center justify-center shrink-0 shadow-xs">
                  <IoHeadsetOutline size={20} />
                </span>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                    تحتاج لمساعدة أو استفسار؟
                  </h3>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    فريق الدعم متاح معك طوال فترة الزيارة على{" "}
                    <strong className="text-slate-800" dir="ltr">
                      920000000
                    </strong>
                  </p>
                </div>
              </section>
            </aside>
          </div>
        )}
      </div>

      {mapModalOpen && (
        <div
          onClick={() => setMapModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <p className="text-sm font-extrabold text-slate-800">
                {addressCity} — {addressDetails}
              </p>
              <button
                type="button"
                onClick={() => setMapModalOpen(false)}
                aria-label="إغلاق"
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
              >
                <IoClose size={20} />
              </button>
            </div>
            <iframe
              title="خريطة مكبرة لموقع الصيانة"
              src="https://www.openstreetmap.org/export/embed.html?bbox=46.6100%2C24.8000%2C46.7100%2C24.8600&layer=mapnik"
              className="w-full h-[65vh] border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}