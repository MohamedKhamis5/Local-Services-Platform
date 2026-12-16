import { base } from "../services/api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = ({ onLoginSuccess }) => {
  const [error, setError] = useState("");
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const submitHandler = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const entries = Object.fromEntries(formData.entries());
    if (entries.password.length < 8)
      return setError("كلمة المرور ٨ أحرف على الأقل");
    if (entries.password !== entries.confirmPassword)
      return setError("كلمتا المرور غير متطابقتين");
    const Payload = {
      fname: entries.fname,
      lname: entries.lname,
      address: entries.address,
      phone: entries.phone,
      city: entries.city,
      email: entries.email,
      bdate: entries.bdate,
      password: entries.password,
      role: entries.role,
    };
    fetch(base + "/api/user/register", {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(Payload),
    })
      .then(async (response) => {
        try {
          const data = await response.json();
          if (response.ok) {
            const session = await fetch(base + "/api/user/login", {
              credentials: "include",
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: entries.email.trim(),
                password: entries.password,
              }),
            });
            if (session.ok) await onLoginSuccess();
            else navigate("/login", { replace: true });
          } else {
            setError(data.message);
          }
        } catch {
          setError("تعذر إنشاء الحساب");
        }
      })
      .catch(() => setError("تعذر الاتصال بالخادم"));
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-[#f3f7fa] to-[#edf3f7] py-8 px-4 font-sans text-slate-800"
    >
      <div className="max-w-2xl mx-auto text-center mb-6">
        <div className="inline-flex items-center justify-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-xl bg-[#006699] flex items-center justify-center shadow-sm text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            مهارتي
          </h1>
        </div>
        <p className="text-sm text-slate-500">
          بوابتك الموثوقة لأفضل الكفاءات والخدمات المهنية في المملكة
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sm:p-8">
        <div className="bg-slate-100/90 p-1 rounded-xl grid grid-cols-2 gap-1 mb-7">
          <button
            onClick={() => document.querySelector("input[name=fname]")?.focus()}
            type="button"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white text-[#006699] font-semibold text-sm shadow-xs cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
              />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
            <span>حساب جديد</span>
          </button>

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-slate-600 hover:text-slate-800 font-medium text-sm transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
              />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            <span>تسجيل الدخول</span>
          </Link>
        </div>

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-bold text-slate-800">
                اختر نوع الحساب <span className="text-red-500">*</span>
              </label>
              <span className="text-xs text-slate-400">
                حدد دورك في منصة مهارتي
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`relative flex items-start gap-3 p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                  role === "customer"
                    ? "border-[#006699] bg-[#f0f7fa] ring-1 ring-[#006699]/20"
                    : "border-slate-200 bg-slate-50/60 hover:bg-slate-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    role === "customer"
                      ? "bg-[#006699] text-white"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>

                <div className="flex-1 pl-5">
                  <div className="text-sm font-bold text-slate-900">
                    عميل (مستخدم)
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    طلب خدمات الصيانة والمهن المنزلية بسهولة
                  </p>
                </div>

                <span
                  className={`absolute top-3.5 left-3.5 w-4 h-4 rounded-full flex items-center justify-center ${
                    role === "customer"
                      ? "bg-[#006699] text-white"
                      : "border border-slate-400 bg-white"
                  }`}
                >
                  {role === "customer" && (
                    <svg
                      className="w-2.5 h-2.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </span>
              </button>

              {/* Worker Option */}
              <button
                type="button"
                onClick={() => setRole("provider")}
                className={`relative flex items-start gap-3 p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                  role === "provider"
                    ? "border-[#006699] bg-[#f0f7fa] ring-1 ring-[#006699]/20"
                    : "border-slate-200 bg-slate-50/60 hover:bg-slate-50"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    role === "provider"
                      ? "bg-[#006699] text-white"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                    />
                    <circle cx="9" cy="7" r="4" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M22 21v-2a4 4 0 0 0-3-3.87"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 3.13a4 4 0 0 1 0 7.75"
                    />
                  </svg>
                </div>

                <div className="flex-1 pl-5">
                  <div className="text-sm font-bold text-slate-900">
                    مهني (عامل)
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    انضم كمهني واستقبل طلبات العملاء
                  </p>
                </div>

                <span
                  className={`absolute top-3.5 left-3.5 w-4 h-4 rounded-full flex items-center justify-center ${
                    role === "provider"
                      ? "bg-[#006699] text-white"
                      : "border border-slate-400 bg-white"
                  }`}
                >
                  {role === "provider" && (
                    <svg
                      className="w-2.5 h-2.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Section Header */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <svg
                className="w-4 h-4 text-[#006699]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="9" cy="10" r="2" />
                <path d="M15 8h2M15 12h2M7 16h10" />
              </svg>
              <span>البيانات الشخصية والاتصال</span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#006699] bg-sky-50 px-3 py-1 rounded-full">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              بيانات مشفرة
            </span>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label
                htmlFor="fname"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                الاسم الأول <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="fname"
                  name="fname"
                  type="text"
                  required
                  placeholder="اسمك الاول"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* Last Name */}
            <div>
              <label
                htmlFor="lname"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                اسم العائلة <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                    />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <input
                  id="lname"
                  name="lname"
                  type="text"
                  required
                  placeholder="اسمك التاني"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="phone"
                  className="text-xs font-semibold text-slate-700"
                >
                  رقم الجوال <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] font-medium text-[#006699]">
                  الدفع نقدًا بعد تنفيذ الخدمة
                </span>
              </div>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  dir="ltr"
                  placeholder="+2012345678"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-right text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                البريد الإلكتروني <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  dir="ltr"
                  placeholder="example@gmail.com"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-right text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* Birth Date */}
            <div>
              <label
                htmlFor="bdate"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                تاريخ الميلاد{" "}
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <input
                  id="bdate"
                  name="bdate"
                  type="date"
                  required
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* City */}
            <div>
              <label
                htmlFor="city"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                المدينة والحي <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  placeholder="المدينة - الحي"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* Main Address (Full Width) */}
            <div className="sm:col-span-2">
              <label
                htmlFor="address"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                العنوان الرئيسي (الشارع، رقم المبنى، الرمز البريدي)
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </span>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="الشارع - رقم المبنى - الرمز البريدي "
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">
                يستخدم لتسهيل سرعة وصول المهنيين لعنوانك الافتراضي
              </p>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                كلمة المرور <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute left-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={
                    showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                  }
                >
                  {showPassword ? (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                تأكيد كلمة المرور <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-slate-400 pointer-events-none">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <rect x="9" y="11" width="6" height="5" rx="1" />
                  </svg>
                </span>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-2.5 pr-10 pl-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute left-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={
                    showConfirmPassword
                      ? "إخفاء تأكيد كلمة المرور"
                      : "إظهار تأكيد كلمة المرور"
                  }
                >
                  {showConfirmPassword ? (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-red-600">
              {error}
            </p>
          )}
          <input type="hidden" name="role" value={role} />

          <button
            type="submit"
            className="w-full bg-[#b44d00] hover:bg-[#994100] text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <span>إنشاء الحساب</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
