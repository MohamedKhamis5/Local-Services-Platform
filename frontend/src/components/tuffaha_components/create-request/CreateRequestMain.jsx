/*
 * المكون (Component): CreateRequestMain
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /create-request
 * نقاط مهمة للشرح (Key Notes): props: CreateRequestMain(user)؛ hooks: useNavigate, useSearchParams, useState, useRef, useApi, useEffect؛ API: /api/user/addresses, /api/services/post؛ مكونات: Step1TitleCategory, Step2ProblemDetails, Step3BudgetScheduleLocation, RequestSummarySidebar؛ تفاعلات: onAddressSaved, onClick.
 */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LuArrowRight, LuInfo, LuSend, LuBadgeCheck } from "react-icons/lu";
import Step1TitleCategory from "./Step1TitleCategory";
import Step2ProblemDetails from "./Step2ProblemDetails";
import Step3BudgetScheduleLocation from "./Step3BudgetScheduleLocation";
import RequestSummarySidebar from "./RequestSummarySidebar";
import { CATEGORY_KEYS } from "../../../config/categories";
import { BUDGET_PRESETS, budgetLabel, budgetPayload, slotLabel } from "../../../config/requests";
import { formatDate } from "../../../config/locale";
import { api, errorMessage } from "../../../lib/api";
import { useApi } from "../../../lib/useApi";


const todayLocal = () => new Date().toLocaleDateString("en-CA");
const DEFAULT_BUDGET = BUDGET_PRESETS.find((p) => p.key === "300-700");


const CreateRequestMain = ({ user }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const today = todayLocal();


  const [title, setTitle] = useState(() => (searchParams.get("title") || "").slice(0, 120));
  const [category, setCategory] = useState(() => {
    const fromUrl = searchParams.get("category");
    return CATEGORY_KEYS.includes(fromUrl) ? fromUrl : "plumbing";
  });
  const [description, setDescription] = useState("");
  const [media, setMedia] = useState([]);
  const [budget, setBudget] = useState({ type: DEFAULT_BUDGET.type, min: DEFAULT_BUDGET.min, max: DEFAULT_BUDGET.max, amount: "" });
  const [negotiable, setNegotiable] = useState(true);
  const [pickedDate, setPickedDate] = useState(() => {
    const fromUrl = searchParams.get("date") || "";
    return /^\d{4}-\d{2}-\d{2}$/.test(fromUrl) && fromUrl >= today ? fromUrl : today;
  });
  const [timeSlot, setTimeSlot] = useState(searchParams.get("urgent") === "1" ? "urgent" : "morning");
  const [pickedAddress, setPickedAddress] = useState(null);
  const [submitting, setSubmitting] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const errorRef = useRef(null);

  const { data, loading, error, reload, setData } = useApi("/api/user/addresses", "تعذر تحميل عناوينك المحفوظة");
  const list = data?.addresses || [];

  const address = list.find((a) => a._id === pickedAddress) || list.find((a) => a.isDefault) || list[0];

  const urgent = timeSlot === "urgent";
  const date = urgent ? today : pickedDate;
  const budgetValid = budget.type !== "fixed" || Number(budget.amount) > 0;


  const mediaRef = useRef(media);
  useEffect(() => {
    mediaRef.current = media;
  }, [media]);
  useEffect(() => () => mediaRef.current.forEach((m) => URL.revokeObjectURL(m.url)), []);

  useEffect(() => {
    if (errorMsg) errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [errorMsg]);

  const completion =
  (title.trim().length >= 5 ? 20 : 0) + (
  description.trim().length >= 15 ? 20 : 0) + (
  media.length ? 15 : 0) + (
  budgetValid ? 15 : 0) + (
  date ? 15 : 0) + (
  address ? 15 : 0);

  const validate = (publish) => {
    if (title.trim().length < 5) return "اكتب عنوانًا واضحًا للطلب (5 أحرف على الأقل)";
    if (description.trim().length < (publish ? 15 : 1)) return publish ? "اوصف المشكلة في 15 حرفًا على الأقل" : "اكتب وصفًا ولو مختصرًا قبل حفظ المسودة";
    if (!budgetValid) return "اكتب مبلغ الميزانية أو اختر نطاقًا";
    if (!date || date < today) return "اختر تاريخ زيارة من النهارده فصاعدًا";
    if (!address) return loading ? "استنى لحظة لحد ما عناوينك تتحمل" : "أضف عنوان تقديم الخدمة";
    return "";
  };

  const submit = async (publish) => {
    if (submitting) return;
    setErrorMsg("");
    const problem = validate(publish);
    if (problem) {
      setErrorMsg(problem);
      return;
    }
    setSubmitting(publish ? "publish" : "draft");
    const form = new FormData();
    const fields = {
      title: title.trim(),
      category,
      description: description.trim(),
      ...budgetPayload(budget),
      negotiable: String(negotiable && budget.type !== "inspection"),
      date,
      timeSlot,
      addressId: address._id,
      isPublished: String(publish)
    };
    Object.entries(fields).forEach(([key, value]) => form.append(key, value));
    media.forEach((m) => form.append(m.kind === "video" ? "video" : "images", m.file));

    const res = await api("/api/services/post", { method: "POST", form });
    setSubmitting("");
    if (!res.ok) {
      setErrorMsg(res.status === 0 ? "تعذر الاتصال بالسيرفر، بياناتك لسه موجودة — حاول تاني" : errorMessage(res, "تعذر إرسال الطلب"));
      return;
    }
    navigate("/dashboard");
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pb-14 pt-8">
      <div className="w-[92%] max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="text-right space-y-2">
            <Link to="/dashboard" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 text-xs font-bold hover:bg-sky-100 dark:hover:bg-sky-500/25 transition">
              <LuArrowRight /> العودة إلى لوحة التحكم
            </Link>
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <LuBadgeCheck /> نموذج طلب خدمة فوري ومعتمد
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">تقديم طلب خدمة وصيانة جديدة</h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              صف تفاصيل العطل، وطلبك هيظهر للمهنيين المعتمدين عشان يقدّموا لك عروض أسعار.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 px-5 py-3.5 shadow-xs flex items-center gap-3.5 shrink-0 self-start lg:self-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: `conic-gradient(#0284c7 ${completion * 3.6}deg, var(--ring-track, #E0F2FE) 0deg)` }}
              role="progressbar"
              aria-valuenow={completion}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="اكتمال تفاصيل الطلب"
            >
              <span className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-xs font-extrabold text-[#025988] dark:text-sky-400">{completion}%</span>
            </div>
            <div className="text-right">
              <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">اكتمال تفاصيل الطلب</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400">يزيد وضوح الطلب من دقة العروض</div>
            </div>
          </div>
        </div>

        {errorMsg &&
        <div ref={errorRef} role="alert" className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-sm font-bold">
            {errorMsg}
          </div>
        }

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6 min-w-0">
            <Step1TitleCategory title={title} setTitle={setTitle} category={category} setCategory={setCategory} />
            <Step2ProblemDetails description={description} setDescription={setDescription} media={media} setMedia={setMedia} />
            <Step3BudgetScheduleLocation
              budget={budget}
              setBudget={setBudget}
              negotiable={negotiable}
              setNegotiable={setNegotiable}
              date={date}
              setDate={setPickedDate}
              minDate={today}
              timeSlot={timeSlot}
              setTimeSlot={setTimeSlot}
              addresses={{ list, loading, error, reload }}
              addressId={address?._id}
              setAddressId={setPickedAddress}
              onAddressSaved={(all, saved) => {
                setData({ addresses: all });
                if (saved?._id) setPickedAddress(saved._id);
              }}
              defaultCity={user?.city}
            />

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 text-right">
                <LuInfo className="text-amber-500 text-base shrink-0" />
                لن يتم خصم أي مبالغ الآن. الدفع بعد ما تختار العرض المناسب.
              </p>
              <div className="flex flex-col-reverse sm:flex-row items-stretch gap-2.5 w-full md:w-auto shrink-0">
                <button
                  type="button"
                  disabled={Boolean(submitting)}
                  onClick={() => submit(false)}
                  className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer disabled:opacity-60"
                >
                  {submitting === "draft" ? "جاري الحفظ..." : "حفظ كمسودة"}
                </button>
                <button
                  type="button"
                  disabled={Boolean(submitting)}
                  onClick={() => submit(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-orange-500/20 transition cursor-pointer"
                >
                  {submitting === "publish" ? "جاري نشر الطلب..." : "نشر الطلب واستقبال العروض"}
                  <LuSend className="text-base" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 min-w-0">
            <RequestSummarySidebar
              category={category}
              budgetText={budgetLabel(budget)}
              dateText={date ? formatDate(`${date}T12:00:00`, { weekday: "long", day: "numeric", month: "long" }) : ""}
              slotText={slotLabel(timeSlot)}
              addressText={address ? [address.city, address.district].filter(Boolean).join(" - ") : ""}
              urgent={urgent}
            />
          </div>
        </div>
      </div>
    </div>);

};

export default CreateRequestMain;