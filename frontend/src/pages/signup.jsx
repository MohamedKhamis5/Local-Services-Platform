import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LuUser, LuPhone, LuMail, LuCalendar, LuMapPin, LuHouse, LuHardHat, LuCircleCheck, LuShieldCheck, LuBellRing, LuArrowLeft } from "react-icons/lu";
import AuthLayout, { SocialLogin } from "../components/auth/AuthLayout";
import { AuthField, AuthSelect, PasswordField, SubmitButton, FormError } from "../components/auth/AuthFields";
import { api, errorMessage } from "../lib/api";
import { CITIES, CITY_NAMES, PHONE_PLACEHOLDER, isEgyptianMobile, normalizePhone } from "../config/locale";

const ROLES = [
  { key: "customer", icon: LuHouse, title: "عميل (مستخدم)", text: "اطلب خدمات الصيانة واستقبل عروض أسعار من مهنيين معتمدين." },
  { key: "worker", icon: LuHardHat, title: "مهني (عامل)", text: "استقبل طلبات قريبة منك، قدّم عروضك، وابنِ ملف أعمال وتقييمات." },
];

const EMPTY = {
  fname: "",
  lname: "",
  phone: "",
  email: "",
  bdate: "",
  city: "",
  district: "",
  address: "",
  password: "",
  confirmPassword: "",
};

// التحقق في الواجهة قبل الإرسال — رسالة تحت كل حقل
const validate = (f) => {
  const e = {};
  if (f.fname.trim().length < 2) e.fname = "أدخل الاسم الأول";
  if (f.lname.trim().length < 2) e.lname = "أدخل اسم العائلة";
  if (!isEgyptianMobile(f.phone)) e.phone = "أدخل رقم موبايل مصري صحيح (010 / 011 / 012 / 015)";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "أدخل بريدًا إلكترونيًا صحيحًا";
  if (f.bdate && new Date(f.bdate) > new Date()) e.bdate = "تاريخ الميلاد غير صحيح";
  if (!f.city) e.city = "اختر المحافظة";
  if (f.password.length < 6) e.password = "كلمة المرور 6 أحرف على الأقل";
  if (f.confirmPassword !== f.password) e.confirmPassword = "كلمتا المرور غير متطابقتين";
  return e;
};

// إنشاء حساب جديد (شاشة 8) — POST /api/user/register
const Signup = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [role, setRole] = useState(params.get("role") === "worker" ? "worker" : "customer");
  const [form, setForm] = useState(EMPTY);
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value, ...(key === "city" && { district: "" }) }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setError("");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      setError("راجع الحقول المظللة بالأحمر");
      return;
    }
    setBusy(true);
    const res = await api("/api/user/register", {
      method: "POST",
      body: {
        fname: form.fname.trim(),
        lname: form.lname.trim(),
        phone: normalizePhone(form.phone),
        email: form.email.trim(),
        bdate: form.bdate || undefined,
        city: form.city,
        district: form.district,
        address: [form.district, form.address.trim()].filter(Boolean).join(" - "),
        password: form.password,
        role,
        notifyEnabled,
      },
    });
    setBusy(false);
    if (!res.ok) {
      setError(res.status === 0 ? "تعذر الاتصال بالسيرفر، حاول مرة أخرى" : errorMessage(res, "تعذر إنشاء الحساب، تأكد من البيانات"));
      if (res.status === 409) setErrors((er) => ({ ...er, email: errorMessage(res) }));
      return;
    }
    navigate("/login", { state: { registered: role } });
  };

  return (
    <AuthLayout active="signup" width="max-w-2xl">
      <form onSubmit={submitHandler} className="space-y-7" noValidate>
        <fieldset>
          <legend className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-3">اختر نوع الحساب</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup">
            {ROLES.map(({ key, icon: Icon, title, text }) => {
              const active = role === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRole(key)}
                  className={`relative text-right rounded-2xl border-2 p-4 transition cursor-pointer ${
                    active ? "border-[#006591] dark:border-sky-500 bg-sky-50/60 dark:bg-sky-500/10" : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-600"
                  }`}
                >
                  <span className={`absolute top-4 left-4 w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? "border-[#006591] dark:border-sky-500" : "border-slate-300 dark:border-slate-600"}`}>
                    {active && <span className="w-2.5 h-2.5 rounded-full bg-[#006591] dark:bg-sky-500" />}
                  </span>
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3 ${active ? "bg-[#006591] dark:bg-[#0077a8] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>
                    <Icon />
                  </span>
                  <span className="block font-extrabold text-slate-900 dark:text-slate-100 text-sm">{title}</span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{text}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <div className="flex items-center justify-between">
            <legend className="text-sm font-extrabold text-slate-900 dark:text-slate-100">البيانات الشخصية والاتصال</legend>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2.5 py-1">
              <LuShieldCheck /> بيانات مشفرة
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AuthField id="fname" label="الاسم الأول" icon={LuUser} autoComplete="given-name" value={form.fname} onChange={set("fname")} error={errors.fname} placeholder="أحمد" />
            <AuthField id="lname" label="اسم العائلة" icon={LuUser} autoComplete="family-name" value={form.lname} onChange={set("lname")} error={errors.lname} placeholder="مصطفى" />
            <AuthField
              id="phone"
              label="رقم الموبايل"
              icon={LuPhone}
              type="tel"
              dir="ltr"
              inputMode="numeric"
              autoComplete="tel"
              value={form.phone}
              onChange={set("phone")}
              error={errors.phone}
              placeholder={PHONE_PLACEHOLDER}
              hint="010 / 011 / 012 / 015 — هتقدر تسجّل دخول بيه"
            />
            <AuthField id="email" label="البريد الإلكتروني" icon={LuMail} type="email" dir="ltr" autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="name@example.com" />
            <AuthField id="bdate" label="تاريخ الميلاد" optional icon={LuCalendar} type="date" value={form.bdate} max={new Date().toISOString().split("T")[0]} onChange={set("bdate")} error={errors.bdate} />
            <AuthField id="city" label="المحافظة" icon={LuMapPin} error={errors.city}>
              <AuthSelect id="city" value={form.city} onChange={set("city")} error={errors.city}>
                <option value="">اختر المحافظة</option>
                {CITY_NAMES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </AuthSelect>
            </AuthField>
            <AuthField id="district" label="الحي / المنطقة" icon={LuMapPin}>
              <AuthSelect id="district" value={form.district} onChange={set("district")} disabled={!form.city}>
                <option value="">{form.city ? "اختر الحي" : "اختر المحافظة أولًا"}</option>
                {(CITIES[form.city] || []).map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </AuthSelect>
            </AuthField>
            <AuthField
              id="address"
              label="العنوان الرئيسي"
              optional
              icon={LuHouse}
              autoComplete="street-address"
              value={form.address}
              onChange={set("address")}
              placeholder="الشارع، رقم العمارة، الدور"
              hint="بيسهّل وصول المهنيين لعنوانك"
            />
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-1">كلمة المرور</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PasswordField autoComplete="new-password" value={form.password} onChange={set("password")} error={errors.password} placeholder="6 أحرف على الأقل" />
            <PasswordField id="confirmPassword" label="تأكيد كلمة المرور" autoComplete="new-password" value={form.confirmPassword} onChange={set("confirmPassword")} error={errors.confirmPassword} placeholder="أعد كتابة كلمة المرور" />
          </div>
        </fieldset>

        <label className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 dark:bg-slate-800 p-4 cursor-pointer">
          <span className="flex items-start gap-3">
            <LuBellRing className="text-xl text-[#006591] dark:text-sky-400 mt-0.5 shrink-0" />
            <span>
              <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">التنبيه المباشر بحالة الطلبات والزيارات</span>
              <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">إشعار فوري بالعروض الجديدة ومواعيد وصول الفني</span>
            </span>
          </span>
          <input type="checkbox" className="sr-only peer" checked={notifyEnabled} onChange={(e) => setNotifyEnabled(e.target.checked)} />
          <span className="relative w-11 h-6 rounded-full bg-slate-300 dark:bg-slate-600 peer-checked:bg-[#006591] dark:peer-checked:bg-sky-500 transition shrink-0 after:absolute after:top-0.5 after:right-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" aria-hidden="true" />
        </label>

        <FormError message={error} />

        <SubmitButton busy={busy} busyText="جاري إنشاء الحساب...">
          <LuCircleCheck /> إنشاء الحساب {role === "worker" ? "المهني" : ""} <LuArrowLeft />
        </SubmitButton>
      </form>

      <div className="mt-6">
        <SocialLogin />
      </div>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
        لديك حساب بالفعل؟{" "}
        <Link to="/login" className="font-bold text-[#006591] dark:text-sky-400 hover:underline">
          تسجيل الدخول
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
