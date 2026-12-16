import { base } from "../../../services/api";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowRight, LuSend, LuInfo } from "react-icons/lu";
import Step1TitleCategory from "./Step1TitleCategory";
import Step2ProblemDetails from "./Step2ProblemDetails";
import Step3BudgetScheduleLocation from "./Step3BudgetScheduleLocation";
import RequestSummarySidebar from "./RequestSummarySidebar";

const CreateRequestMain = ({ user, log }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("plumbing");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [budget, setBudget] = useState("180");
  const [date, setDate] = useState(() => new Date(Date.now()+86400000).toISOString().split("T")[0]);
  const [timeSlot, setTimeSlot] = useState("صباحاً (8 ص - 12 م)");
  const [isUrgent, setIsUrgent] = useState(false);
  const [location, setLocation] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (user?.city && !location) {
      setLocation(`${user.city} - العنوان الرئيسي`);
    }
  }, [user, location]);

  const calculateCompletion = () => {
    let score = 20;
    if (title.trim().length >= 5) score += 25;
    if (description.trim().length >= 15) score += 25;
    if (budget) score += 10;
    if (location.trim()) score += 10;
    if (images.length > 0) score += 10;
    return Math.min(100, score);
  };

  const completion = calculateCompletion();

  const handleSubmitRequest = async (e, isPublished = true) => {
    if (e) e.preventDefault();
    setErrorMsg("");

    if (!log || !user?._id) {
      navigate("/login");
      return;
    }

    if (!title.trim() || !description.trim()) {
      setErrorMsg("يرجى إدخال عنوان الطلب ووصف المشكلة أولاً.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("category", category);
      formData.append("description", description.trim());
      formData.append("budget", budget || "150");
      formData.append("date", date);
      formData.append("time", isUrgent ? "23:59" : timeSlot.startsWith("ص") ? "08:00" : timeSlot.startsWith("ظ") ? "12:00" : "16:00");
      formData.append("location", location || user?.city || "غير محدد");
      formData.append("isPublished", String(isPublished));
      formData.append("isUrgent", String(isUrgent));

      images.slice(0, 3).forEach((img) => {
        if (img?.file) {
          formData.append("images", img.file);
        }
      });

      const res = await fetch(base + "/api/services/post", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await res.json();
      if (res.ok) {
        navigate("/dashboard");
      } else {
        setErrorMsg(data.message || "حدث خطأ أثناء إرسال الطلب.");
      }
    } catch (err) {
      setErrorMsg("تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك إند.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] pb-14 pt-8">
      <div className="w-[92%] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="text-right space-y-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-[#0284c7] text-xs font-bold hover:bg-sky-100 transition"
            >
              <LuArrowRight className="text-sm" />
              <span>العودة إلى لوحة التحكم</span>
            </Link>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              تقديم طلب خدمة وصيانة جديدة
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
              صف تفاصيل العطل وسنربطك بأفضل الفنيين المتخصصين في منطقتك لتلقي
              عروض أسعار تنافسية خلال دقائق.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 px-5 py-3.5 shadow-xs flex items-center gap-3.5 shrink-0 self-start lg:self-center">
            <div className="w-12 h-12 rounded-full border-4 border-[#0284c7] bg-sky-50/60 flex items-center justify-center text-xs font-extrabold text-[#025988]">
              {completion}%
            </div>
            <div className="text-right">
              <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                اكتمال تفاصيل الطلب
              </div>
              <div className="text-[11px] text-slate-400">
                يزيد وضوح الطلب من دقة العروض
              </div>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={(e) => handleSubmitRequest(e, true)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-8 space-y-6">
            <Step1TitleCategory
              title={title}
              setTitle={setTitle}
              category={category}
              setCategory={setCategory}
            />

            <Step2ProblemDetails
              description={description}
              setDescription={setDescription}
              images={images}
              setImages={setImages}
            />

            <Step3BudgetScheduleLocation
              budget={budget}
              setBudget={setBudget}
              date={date}
              setDate={setDate}
              timeSlot={timeSlot}
              setTimeSlot={setTimeSlot}
              setIsUrgent={setIsUrgent}
              location={location}
              setLocation={setLocation}
              userCity={user?.city}
            />

            <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500 text-right">
                <LuInfo className="text-amber-500 text-base shrink-0" />
                <span>
                  لن يتم خصم أي مبالغ الآن. الدفع يتم فقط بعد اعتمادك للعمل
                  وتنفيذه.
                </span>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSubmitRequest(null, false)}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  حفظ كمسودة
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#ff6b00] hover:bg-[#e55f00] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-orange-500/20 transition cursor-pointer"
                >
                  <span>
                    {submitting
                      ? "جاري نشر الطلب..."
                      : "نشر الطلب واستقبال العروض"}
                  </span>
                  <LuSend className="text-base" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <RequestSummarySidebar
              budget={budget}
              date={date}
              timeSlot={timeSlot}
              category={category}
              location={location}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRequestMain;