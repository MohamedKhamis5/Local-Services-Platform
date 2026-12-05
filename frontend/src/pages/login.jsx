import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = ({ onLoginSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();
  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.target);
    const entries = Object.fromEntries(formData.entries());
    try {
      const response = await fetch("http://localhost:3000/api/user/login", {
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        method: "POST",
        body: JSON.stringify(entries),
      });
      const data = await response.json();
      if (response.ok) {
        if (onLoginSuccess) {
          await onLoginSuccess();
        }
        nav("/");
      } else {
        setError(data.message || "بيانات الدخول غير صحيحة");
      }
    } catch (err) {
      console.log(err);
      setError("حدث خطأ أثناء الاتصال بالخادم");
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-linear-to-b from-[#f3f7fa] to-[#edf3f7] py-8 px-4 font-sans text-slate-800"
    >
      {/* Header / Brand */}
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
          بوابتك الموثوقة لأفضل الكفاءات والخدمات المهنية
        </p>
      </div>

      {/* Main Card */}
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sm:p-8">
        {/* Top Tabs */}
        <div className="bg-slate-100/90 p-1 rounded-xl grid grid-cols-2 gap-1 mb-7">
          <Link
            to="/signup"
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
                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
              />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
            <span>حساب جديد</span>
          </Link>
          <Link
            to="/login"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white text-[#006699] font-semibold text-sm shadow-xs"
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

        <form onSubmit={submitHandler} className="space-y-5">
          {/* Email or Phone */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              البريد الإلكتروني أو رقم الجوال
            </label>
            <div className="relative flex items-center">
              <span className="absolute right-3.5 text-slate-500 pointer-events-none">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
                </svg>
              </span>
              <input
                id="email"
                name="email"
                type="text"
                required
                placeholder="البريد الإلكتروني أو (+966) 5xxxxxxx"
                className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-3 pr-10 pl-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="password"
                className="text-xs font-semibold text-slate-700"
              >
                كلمة المرور
              </label>
            </div>
            <div className="relative flex items-center">
              <span className="absolute right-3.5 text-slate-500 pointer-events-none">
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
                className="w-full bg-slate-100/80 border border-transparent focus:border-[#006699]/40 focus:bg-white rounded-xl py-3 pr-10 pl-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute left-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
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

          {error && (
            <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#f05a00] hover:bg-[#d94e00] text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <span>تسجيل الدخول</span>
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

export default Login;
