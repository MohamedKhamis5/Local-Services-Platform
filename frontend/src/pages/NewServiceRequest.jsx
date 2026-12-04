import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  IoAlertCircleOutline,
  IoBrushOutline,
  IoBuildOutline,
  IoBulbOutline,
  IoCalendarOutline,
  IoCameraOutline,
  IoCashOutline,
  IoCheckmarkCircle,
  IoCheckmarkCircleOutline,
  IoClose,
  IoCreateOutline,
  IoCubeOutline,
  IoDocumentTextOutline,
  IoFlashOutline,
  IoHammerOutline,
  IoHeadsetOutline,
  IoImageOutline,
  IoInformationCircleOutline,
  IoLocationOutline,
  IoPaperPlaneOutline,
  IoReceiptOutline,
  IoRibbonOutline,
  IoShieldCheckmarkOutline,
  IoSnowOutline,
  IoSpeedometerOutline,
  IoVideocamOutline,
} from "react-icons/io5";

const CATEGORIES = [
  {
    id: "plumbing",
    title: "سباكة وصحية",
    subtitle: "تسريبات، مضخات",
    icon: IoBuildOutline,
  },
  {
    id: "electricity",
    title: "كهرباء وإنارة",
    subtitle: "قواطع، أفياش، إنارة",
    icon: IoFlashOutline,
  },
  {
    id: "ac",
    title: "تكييف وتبريد",
    subtitle: "تنظيف، فريون، صيانة",
    icon: IoSnowOutline,
  },
  {
    id: "carpentry",
    title: "نجارة وأثاث",
    subtitle: "أبواب، خزائن، تركيب",
    icon: IoHammerOutline,
  },
  {
    id: "painting",
    title: "دهان وتشطيبات",
    subtitle: "معالجة رطوبة، بوية",
    icon: IoBrushOutline,
  },
  {
    id: "appliances",
    title: "أجهزة منزلية",
    subtitle: "غسالات، أفران، ثلاجات",
    icon: IoCubeOutline,
  },
];

const BUDGET_OPTIONS = [
  "أقل من 100 ر.س",
  "100 - 300 ر.س",
  "300 - 600 ر.س",
  "معاينة أولاً",
];

const TIME_SLOTS = [
  { id: "morning", label: "صباحاً", range: "9 ص - 12 م", urgent: false },
  { id: "noon", label: "ظهراً", range: "1 م - 4 م", urgent: false },
  { id: "evening", label: "مساءً", range: "5 م - 9 م", urgent: false },
  { id: "urgent", label: "طارئة", range: "فورية خلال 60 د", urgent: true },
];

const INITIAL_ADDRESSES = [
  {
    id: "home",
    title: "المنزل الرئيسي",
    isDefault: true,
    cityLine: "الرياض، حي النرجس، شارع أنس بن مالك",
    shortArea: "حي النرجس، الرياض",
    details: "فيلا رقم 42، الدور الأرضي",
    coverageText:
      "تم تحديد الموقع بدقة في حي النرجس (ضمن نطاق تغطية 84 حرفي متاح)",
  },
  {
    id: "rest",
    title: "استراحة العائلة",
    isDefault: false,
    cityLine: "الرياض، حي الرمال، طريق الثمامة",
    shortArea: "حي الرمال، الرياض",
    details: "بوابة رقم 3 الشرقية",
    coverageText:
      "تم تحديد الموقع بدقة في حي الرمال (ضمن نطاق تغطية 62 حرفي متاح)",
  },
];

const TIPS = [
  {
    title: "صف المشكلة بدقة:",
    text: "ذكر الماركة ونوع العطل بدقة يقلل سوء الفهم في التسعير.",
  },
  {
    title: "صورة واضحة تكفي:",
    text: "تصوير العطل مع جزء من محيطه يساعد الفني على تخمين الأدوات المطلوبة.",
  },
  {
    title: "المرونة في الوقت:",
    text: "اختيار وقت زيارة متاح يمنحك عدداً أكبر من عروض الأسعار التنافسية.",
  },
];

const MAX_FILES = 5;
const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB
const DRAFT_KEY = "maharati_order_draft";

function getTodayDate() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split("T")[0];
}

function formatArabicDate(dateStr) {
  if (!dateStr) return "غير محدد";
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    calendar: "gregory",
  }).format(date);
}

export default function NewServiceRequest({ log, user, onAddOrder }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const today = getTodayDate();

  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");

  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("plumbing");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const [budget, setBudget] = useState("100 - 300 ر.س");
  const [customBudget, setCustomBudget] = useState("");
  const [visitDate, setVisitDate] = useState(today);
  const [timeSlotId, setTimeSlotId] = useState("morning");

  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [addressId, setAddressId] = useState("home");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    title: "",
    cityLine: "",
    details: "",
  });

  const [errors, setErrors] = useState({});
  const [fileError, setFileError] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (!saved) return;
      const draft = JSON.parse(saved);
      if (draft.title) setTitle(draft.title);
      if (draft.categoryId) setCategoryId(draft.categoryId);
      if (draft.description) setDescription(draft.description);
      if (draft.budget) setBudget(draft.budget);
      if (draft.customBudget) setCustomBudget(draft.customBudget);
      if (draft.visitDate && draft.visitDate >= today) {
        setVisitDate(draft.visitDate);
      }
      if (draft.timeSlotId) setTimeSlotId(draft.timeSlotId);
      if (draft.addressId) setAddressId(draft.addressId);
    } catch {
    }
  }, [today]);

  const selectedCategory = CATEGORIES.find((c) => c.id === categoryId);
  const selectedTimeSlot = TIME_SLOTS.find((t) => t.id === timeSlotId);
  const selectedAddress =
    addresses.find((a) => a.id === addressId) || addresses[0];

  const completedSteps = [
    Boolean(categoryId),
    Boolean(budget || customBudget),
    Boolean(visitDate && addressId),
    Boolean(title.trim().length >= 5 && description.trim().length >= 10),
  ].filter(Boolean).length;
  const progress = Math.round((completedSteps / 4) * 100);

  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (progress / 100) * ringCircumference;

  const remainingFiles = Math.max(0, MAX_FILES - files.length);

  const addPickedFiles = (pickedList) => {
    setFileError("");
    const picked = Array.from(pickedList || []);
    if (!picked.length) return;

    const validTypes = ["image/jpeg", "image/png", "video/mp4"];
    const validFiles = [];

    for (const file of picked) {
      if (!validTypes.includes(file.type)) {
        setFileError("بعض الملفات غير مدعومة. الصيغ المقبولة: JPG, PNG, MP4.");
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        setFileError("الحد الأقصى لحجم الملف الواحد هو 15 ميجابايت.");
        continue;
      }
      validFiles.push(file);
    }

    const allowed = validFiles.slice(0, remainingFiles).map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      name: file.name,
      type: file.type,
      preview: URL.createObjectURL(file),
    }));

    if (allowed.length) {
      setFiles((prev) => [...prev, ...allowed]);
    }
  };

  const handleFileChange = (e) => {
    addPickedFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (remainingFiles > 0) {
      addPickedFiles(e.dataTransfer.files);
    }
  };

  const removeFile = (id) => {
    setFiles((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleAddAddress = () => {
    if (!newAddr.title.trim() || !newAddr.cityLine.trim()) return;
    const created = {
      id: `addr-${Date.now()}`,
      title: newAddr.title.trim(),
      isDefault: false,
      cityLine: newAddr.cityLine.trim(),
      shortArea: newAddr.cityLine.trim(),
      details: newAddr.details.trim() || "عنوان مضاف حديثاً",
      coverageText: `تم تحديد الموقع في ${newAddr.cityLine.trim()} (متاح للتغطية)`,
    };
    setAddresses((prev) => [...prev, created]);
    setAddressId(created.id);
    setNewAddr({ title: "", cityLine: "", details: "" });
    setShowAddressForm(false);
  };

  const handleSaveDraft = () => {
    const draft = {
      title,
      categoryId,
      description,
      budget,
      customBudget,
      visitDate,
      timeSlotId,
      addressId,
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    setFeedback("تم حفظ الطلب كمسودة بنجاح، يمكنك استكماله في أي وقت.");
    setTimeout(() => setFeedback(""), 3500);
  };

  const validate = () => {
    const nextErrors = {};
    if (title.trim().length < 5) {
      nextErrors.title = "يرجى كتابة عنوان واضح للطلب (5 أحرف على الأقل).";
    }
    if (description.trim().length < 10) {
      nextErrors.description =
        "يرجى كتابة وصف كافٍ للمشكلة (10 أحرف على الأقل).";
    }
    if (!visitDate || visitDate < today) {
      nextErrors.visitDate = "يرجى اختيار تاريخ زيارة صحيح من اليوم أو لاحقاً.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const finalBudget = customBudget ? `${customBudget} ر.س` : budget;
    const orderNumber = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = {
      id: orderNumber,
      status: "open",
      createdAt: Date.now(),
      statusLabel: "مفتوح - بانتظار عروض الفنيين",
      statusBadgeClass:
        "bg-orange-50 text-orange-600 border border-orange-200/70",
      metaTime: `${formatArabicDate(visitDate)} • ${selectedTimeSlot?.label}`,
      categoryId,
      category: selectedCategory?.title || "صيانة عامة",
      title: title.trim(),
      description: description.trim(),
      location: selectedAddress?.cityLine || "",
      attachments:
        files.length > 0 ? `مرفق ${files.length} ملفات توضيحية` : "بدون مرفقات",
      budget: finalBudget,
      visitDate,
      timeSlot: selectedTimeSlot?.label || "",
      urgent: selectedTimeSlot?.urgent ? "طلب بأولوية عاجلة" : "",
      offersCount: 0,
      priceRange: `الميزانية المتوقعة: ${finalBudget}`,
      averagePrice: finalBudget,
      offerAvatars: [],
      client: {
        id: user?._id || user?.id || null,
        name: fullname || "عميل مهارتي",
        email: user?.email || "",
      },
      addressDetails: selectedAddress?.details || "",
      images: files
        .filter((f) => f.type.startsWith("image/"))
        .map((f) => f.preview),
    };

    if (onAddOrder) {
      onAddOrder(newOrder);
    }

    localStorage.removeItem(DRAFT_KEY);
    navigate(`/orders/${newOrder.id}`, { state: { order: newOrder } });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F7FA]">
      <div className="bg-linear-to-b from-[#EAF2F8] to-[#F4F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-[#DFF0FA] text-[#006B96] text-xs font-bold px-3 py-1 rounded-full">
                <IoDocumentTextOutline size={14} />
                نموذج طلب خدمة فوري ومعتمد
              </span>

              {log && fullname && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200/70">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  مرحباً، {fullname}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              تقديم طلب خدمة وصيانة جديدة
            </h1>

            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              حدد تفاصيل العطل وسنصلك بأفضل المهنيين المعتمدين في منطقتك لتلقي
              عروض أسعار تنافسية خلال دقائق.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs px-4 py-3 flex items-center gap-3.5 shrink-0 self-start md:self-center">
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="4.5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#0095CE"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute text-xs font-extrabold text-[#006B96]">
                {progress}%
              </span>
            </div>

            <div className="leading-snug">
              <p className="text-sm font-bold text-slate-800">
                اكتمال تفاصيل الطلب
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {progress === 100
                  ? "الطلب جاهز للنشر واستقبال العروض"
                  : "خطوة واحدة باقية لتلقي العروض"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {!log && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <div className="bg-amber-50 border border-amber-200/80 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-900">
            <span className="inline-flex items-center gap-2 font-medium">
              <IoAlertCircleOutline
                size={18}
                className="text-amber-600 shrink-0"
              />
              أنت تتصفح كزائر حالياً. يُفضّل تسجيل الدخول لربط الطلب بحسابك
              الشخصي.
            </span>
            <Link
              to="/login"
              className="font-bold text-[#006B96] hover:underline shrink-0"
            >
              تسجيل الدخول الآن
            </Link>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-5 sm:p-6 space-y-5">
            <div className="bg-[#F1F5F9] rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#006B96] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  عنوان وتصنيف العطل
                </h2>
                <p className="text-xs text-slate-500">
                  عرّف الحرفيين بنوعية الخدمة المطلوبة
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="order-title"
                className="block text-sm font-bold text-slate-800"
              >
                عنوان الطلب <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  id="order-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title)
                      setErrors((prev) => ({ ...prev, title: "" }));
                  }}
                  placeholder="مثال: صيانة تسريب مياه تحت حوض المطبخ وتركيب صمام جديد"
                  className={`w-full bg-[#F8FAFC] border rounded-xl py-3 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all ${
                    errors.title
                      ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                      : "border-slate-200 focus:border-[#0095CE] focus:ring-2 focus:ring-[#0095CE]/15"
                  }`}
                />
                <IoCreateOutline
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0095CE] pointer-events-none"
                />
              </div>

              {errors.title ? (
                <p className="text-xs font-semibold text-red-600">
                  {errors.title}
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  اكتب عنواناً دقيقاً وموجزاً يصف المشكلة الأساسية بوضوح.
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              <label className="block text-sm font-bold text-slate-800">
                التصنيف الرئيسي للخدمة <span className="text-red-500">*</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const active = cat.id === categoryId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryId(cat.id)}
                      className={`rounded-2xl p-4 flex flex-col items-center text-center gap-2 border transition-all cursor-pointer ${
                        active
                          ? "bg-[#E9F5FC] border-[#0095CE] shadow-xs"
                          : "bg-[#F4F7FA] border-slate-200/70 hover:bg-slate-100"
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                          active
                            ? "bg-[#0095CE] text-white"
                            : "bg-white text-[#006B96] shadow-xs"
                        }`}
                      >
                        <Icon size={20} />
                      </span>
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            active ? "text-[#006B96]" : "text-slate-800"
                          }`}
                        >
                          {cat.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-5 sm:p-6 space-y-5">
            <div className="bg-[#F1F5F9] rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#006B96] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                2
              </span>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  وصف تفاصيل المشكلة وتوثيقها
                </h2>
                <p className="text-xs text-slate-500">
                  الصور والوصف الدقيق يضمنان لك تسعيراً أكثر دقة بنسبة 95%
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="order-desc"
                  className="text-sm font-bold text-slate-800"
                >
                  وصف الأعراض والأثر الملاحظ{" "}
                  <span className="text-red-500">*</span>
                </label>
                <span className="text-xs font-medium text-slate-400">
                  {description.length} / 500 حرف
                </span>
              </div>

              <textarea
                id="order-desc"
                rows={4}
                required
                maxLength={500}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description)
                    setErrors((prev) => ({ ...prev, description: "" }));
                }}
                placeholder="صف المشكلة بدقة: متى بدأت؟ هل هناك أصوات غير اعتيادية أو روائح أو تسريب نشط؟ هل سبق إجراء إصلاحات سابقة لنفس المشكلة؟"
                className={`w-full bg-[#F4F7FA] border rounded-xl p-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all resize-none ${
                  errors.description
                    ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                    : "border-slate-200 focus:border-[#0095CE] focus:ring-2 focus:ring-[#0095CE]/15"
                }`}
              />

              {errors.description ? (
                <p className="text-xs font-semibold text-red-600">
                  {errors.description}
                </p>
              ) : (
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <IoInformationCircleOutline
                    size={15}
                    className="text-[#0095CE] shrink-0"
                  />
                  كلما كان الشرح مفصلاً، كلما استعد الفني بالأدوات وقطع الغيار
                  الصحيحة قبل الحضور.
                </p>
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-800">
                إرفاق صور أو مقطع فيديو للعطل (اختياري ولكن محبذ)
              </label>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,video/mp4"
                onChange={handleFileChange}
                className="hidden"
              />
              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4"
                onChange={handleFileChange}
                className="hidden"
              />

              <div
                onClick={() =>
                  remainingFiles > 0 && fileInputRef.current?.click()
                }
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-colors cursor-pointer space-y-2 ${
                  isDragging
                    ? "border-[#0095CE] bg-[#E9F5FC]"
                    : "border-slate-300 hover:border-[#0095CE] bg-[#F8FAFC] hover:bg-[#F0F9FF]"
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-white text-[#0095CE] shadow-xs flex items-center justify-center mx-auto">
                  <IoCameraOutline size={22} />
                </div>

                <p className="text-sm font-bold text-slate-700">
                  اسحب الصور هنا أو{" "}
                  <span className="text-[#0095CE] underline underline-offset-4">
                    اضغط للاختيار من جهازك
                  </span>
                </p>

                <p className="text-xs text-slate-400">
                  صيغ مقبولة: JPG, PNG, MP4 بحد أقصى 5 ملفات (حتى 15 ميجابايت)
                </p>
              </div>

              {fileError && (
                <p className="text-xs font-semibold text-red-600">
                  {fileError}
                </p>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="relative group h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
                  >
                    {file.type.startsWith("video/") ? (
                      <video
                        src={file.preview}
                        className="w-full h-full object-cover"
                        muted
                      />
                    ) : (
                      <img
                        src={file.preview}
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => removeFile(file.id)}
                      aria-label={`حذف ${file.name}`}
                      className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-slate-900/75 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <IoClose size={14} />
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-slate-900/65 px-2 py-1 text-[10px] text-white truncate text-center">
                      {file.name}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    remainingFiles > 0 && videoInputRef.current?.click()
                  }
                  disabled={remainingFiles === 0}
                  className="h-24 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] hover:border-[#0095CE] hover:text-[#006B96] text-slate-500 flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  <IoVideocamOutline size={20} />
                  <span>+ إضافة فيديو</span>
                </button>

                <div className="h-24 rounded-xl bg-[#F1F5F9] text-slate-400 flex flex-col items-center justify-center gap-1.5 text-xs font-medium">
                  <IoImageOutline size={20} />
                  <span>متبقي ({remainingFiles})</span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-5 sm:p-6 space-y-6">
            <div className="bg-[#F1F5F9] rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#006B96] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                3
              </span>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  الميزانية والجدول الزمني والموقع
                </h2>
                <p className="text-xs text-slate-500">
                  حدد الوقت والمكان المناسبين وميزانيتك المرنة
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-slate-800">
                  الميزانية المتوقعة للعمل (ر.س)
                </label>
                <span className="text-xs font-bold text-amber-600">
                  قابلة للتفاوض مع الحرفي
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BUDGET_OPTIONS.map((option) => {
                  const active = !customBudget && budget === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setBudget(option);
                        setCustomBudget("");
                      }}
                      className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#006B96] text-white shadow-xs"
                          : "bg-[#F1F5F9] text-slate-700 hover:bg-slate-200/70"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <input
                  type="number"
                  min="1"
                  value={customBudget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  placeholder="أو أدخل مبلغاً تقديرياً محدداً (مثال: 250)"
                  className="w-full bg-[#F4F7FA] border border-slate-200 rounded-xl py-2.5 pr-10 pl-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0095CE] transition-colors"
                />
                <IoCashOutline
                  size={18}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0095CE] pointer-events-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="visit-date"
                  className="block text-sm font-bold text-slate-800"
                >
                  تاريخ الزيارة المفضل
                </label>
                <div className="relative">
                  <input
                    id="visit-date"
                    type="date"
                    min={today}
                    value={visitDate}
                    onChange={(e) => {
                      setVisitDate(e.target.value);
                      if (errors.visitDate)
                        setErrors((prev) => ({ ...prev, visitDate: "" }));
                    }}
                    className="w-full bg-[#F4F7FA] border border-slate-200 rounded-xl py-3 pr-10 pl-4 text-sm font-semibold text-slate-700 focus:outline-none focus:bg-white focus:border-[#0095CE] transition-colors"
                  />
                  <IoCalendarOutline
                    size={18}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0095CE] pointer-events-none"
                  />
                </div>
                {errors.visitDate && (
                  <p className="text-xs font-semibold text-red-600">
                    {errors.visitDate}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-800">
                  الفترة الزمنية المفضلة
                </label>

                <div className="grid grid-cols-2 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot.id === timeSlotId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setTimeSlotId(slot.id)}
                        className={`rounded-xl px-3 py-2.5 border text-right flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          slot.urgent
                            ? active
                              ? "bg-orange-100 border-orange-500 text-orange-800"
                              : "bg-orange-50/90 border-orange-200 text-orange-700 hover:bg-orange-100/70"
                            : active
                              ? "bg-[#E9F5FC] border-[#0095CE] text-[#006B96]"
                              : "bg-[#F4F7FA] border-slate-200/70 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold flex items-center gap-1">
                            {slot.urgent && (
                              <IoFlashOutline
                                size={13}
                                className="text-orange-500 shrink-0"
                              />
                            )}
                            {slot.label}
                          </p>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              slot.urgent
                                ? "text-orange-600/80"
                                : "text-slate-500"
                            }`}
                          >
                            {slot.range}
                          </p>
                        </div>

                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active
                              ? slot.urgent
                                ? "border-orange-500"
                                : "border-[#0095CE]"
                              : "border-slate-300"
                          }`}
                        >
                          {active && (
                            <span
                              className={`w-2 h-2 rounded-full ${
                                slot.urgent ? "bg-orange-500" : "bg-[#0095CE]"
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-slate-800">
                  موقع تقديم الخدمة والعنوان
                </label>
                <button
                  type="button"
                  onClick={() => setShowAddressForm((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0095CE] hover:text-[#006B96] cursor-pointer"
                >
                  <IoLocationOutline size={15} />
                  <span>
                    {showAddressForm ? "إلغاء الإضافة" : "إضافة عنوان جديد"}
                  </span>
                </button>
              </div>

              {showAddressForm && (
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newAddr.title}
                      onChange={(e) =>
                        setNewAddr((p) => ({ ...p, title: e.target.value }))
                      }
                      placeholder="اسم العنوان (مثال: المكتب)"
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0095CE]"
                    />
                    <input
                      type="text"
                      value={newAddr.cityLine}
                      onChange={(e) =>
                        setNewAddr((p) => ({ ...p, cityLine: e.target.value }))
                      }
                      placeholder="المدينة والحي والشارع"
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0095CE]"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={newAddr.details}
                      onChange={(e) =>
                        setNewAddr((p) => ({ ...p, details: e.target.value }))
                      }
                      placeholder="تفاصيل إضافية (رقم الشقة أو الدور)"
                      className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0095CE]"
                    />
                    <button
                      type="button"
                      onClick={handleAddAddress}
                      className="bg-[#006B96] hover:bg-[#00557A] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
                    >
                      حفظ العنوان
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addresses.map((addr) => {
                  const active = addr.id === addressId;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => setAddressId(addr.id)}
                      className={`rounded-2xl p-4 border text-right transition-all cursor-pointer space-y-1.5 ${
                        active
                          ? "bg-[#E9F5FC]/70 border-[#0095CE]"
                          : "bg-[#F4F7FA] border-slate-200/70 hover:bg-slate-100"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              active ? "border-[#0095CE]" : "border-slate-300"
                            }`}
                          >
                            {active && (
                              <span className="w-2 h-2 rounded-full bg-[#0095CE]" />
                            )}
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {addr.title}
                          </span>
                        </div>

                        {addr.isDefault && (
                          <span className="text-[10px] font-bold bg-[#DFF0FA] text-[#006B96] px-2 py-0.5 rounded-full">
                            الافتراضي
                          </span>
                        )}
                      </div>

                      <p className="text-xs font-medium text-slate-700 pr-6">
                        {addr.cityLine}
                      </p>
                      <p className="text-[11px] text-slate-500 pr-6">
                        {addr.details}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="relative h-44 sm:h-48 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  title="خريطة موقع الخدمة"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=46.6100%2C24.8000%2C46.7100%2C24.8600&layer=mapnik"
                  className="w-full h-full border-0 pointer-events-none"
                  loading="lazy"
                />

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-[#006B96]/20 flex items-center justify-center">
                    <span className="w-4 h-4 rounded-full bg-[#006B96] border-2 border-white shadow" />
                  </div>
                </div>

                <div className="absolute inset-x-3 bottom-3 bg-slate-900/75 backdrop-blur-xs text-white rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] sm:text-xs font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                    {selectedAddress?.coverageText}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(true)}
                    className="bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-bold px-3 py-1 rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    تعديل العنوان
                  </button>
                </div>
              </div>
            </div>
          </section>

          {feedback && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-center gap-2">
              <IoCheckmarkCircle
                size={18}
                className="text-emerald-600 shrink-0"
              />
              <span>{feedback}</span>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500 flex items-center gap-2 leading-relaxed">
              <IoCheckmarkCircle
                size={18}
                className="text-amber-500 shrink-0"
              />
              <span>
                سيتم إرسال إشعار فوري لجميع الفنيين المعتمدين والمتاحين فور
                النشر.
              </span>
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-[#F1F5F9] hover:bg-slate-200/80 text-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                حفظ كمسودة
              </button>

              <button
                type="submit"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <IoPaperPlaneOutline size={17} />
                <span>نشر الطلب واستقبال العروض</span>
              </button>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <section className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <IoReceiptOutline size={18} className="text-[#006B96]" />
                <h2 className="text-base font-extrabold text-slate-900">
                  ملخص الطلب
                </h2>
              </div>
              <span className="text-[11px] font-bold bg-[#E9F5FC] text-[#006B96] px-2.5 py-0.5 rounded-full">
                معاينة حية
              </span>
            </div>

            <dl className="space-y-3 text-xs sm:text-sm">
              {fullname && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">مقدم الطلب:</dt>
                  <dd className="font-bold text-slate-800">{fullname}</dd>
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">الخدمة:</dt>
                <dd className="font-bold text-slate-800">
                  {selectedCategory?.title}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">الميزانية:</dt>
                <dd className="font-extrabold text-[#006B96]">
                  {customBudget ? `${customBudget} ر.س` : budget}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">الموعد:</dt>
                <dd className="font-bold text-slate-800 text-left">
                  {formatArabicDate(visitDate)} • {selectedTimeSlot?.label} (
                  {selectedTimeSlot?.range})
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">المنطقة:</dt>
                <dd className="font-bold text-slate-800">
                  {selectedAddress?.shortArea}
                </dd>
              </div>
            </dl>

            <div className="bg-[#EEF4FA] rounded-xl p-3 flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white text-[#0095CE] flex items-center justify-center shrink-0 shadow-xs">
                <IoSpeedometerOutline size={19} />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  متوسط سرعة الرد
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  خلال 4 إلى 12 دقيقة
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200/70 shadow-xs p-5 space-y-4">
            <div className="flex items-center gap-2">
              <IoBulbOutline size={19} className="text-amber-500" />
              <h2 className="text-base font-extrabold text-slate-900">
                كيف تضمن أفضل عرض سعر؟
              </h2>
            </div>

            <ul className="space-y-3">
              {TIPS.map((tip) => (
                <li
                  key={tip.title}
                  className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed"
                >
                  <IoCheckmarkCircleOutline
                    size={17}
                    className="text-[#0095CE] shrink-0 mt-0.5"
                  />
                  <span>
                    <strong className="text-slate-800">{tip.title}</strong>{" "}
                    {tip.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-[#E8F3FA] border border-[#CCE5F5] rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <IoShieldCheckmarkOutline
                size={20}
                className="text-amber-500 shrink-0"
              />
              <h2 className="text-base font-extrabold text-[#00557A]">
                ضمان مهارتي الذهبي
              </h2>
            </div>

            <p className="text-xs text-[#00557A]/85 leading-relaxed">
              مبلغ الصيانة محمي بالكامل في حساب وسيط آمن، لا يتم تحويل المستحقات
              للمهني إلا بعد انتهاء العمل ورضاك التام بنسبة 100%.
            </p>

            <div className="pt-2 border-t border-[#CCE5F5] flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#00557A]">
              <span className="inline-flex items-center gap-1">
                <IoShieldCheckmarkOutline size={14} />
                فحص الهوية والسجل الجنائي
              </span>
              <span className="inline-flex items-center gap-1">
                <IoRibbonOutline size={14} />
                ضمان عمل لمدة 14 يوماً
              </span>
            </div>
          </section>

          <div className="bg-[#EEF4FA] border border-slate-200/70 rounded-2xl px-4 py-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
              <IoHeadsetOutline size={17} className="text-[#006B96]" />
              تحتاج مساعدة في صياغة الطلب؟
            </span>

            <button
              type="button"
              className="text-xs font-extrabold text-[#006B96] hover:underline cursor-pointer shrink-0"
            >
              محادثة فورية
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
