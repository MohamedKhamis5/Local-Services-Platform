import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LuAtSign, LuArrowLeft } from "react-icons/lu";
import AuthLayout, { SocialLogin } from "../components/auth/AuthLayout";
import { AuthField, PasswordField, SubmitButton, FormError } from "../components/auth/AuthFields";
import ComingSoonButton from "../components/common/ComingSoonButton";
import { api, errorMessage, homeForRole, needsOnboarding } from "../lib/api";
import { PHONE_PLACEHOLDER } from "../config/locale";

// تسجيل الدخول (شاشة 5) — بالبريد أو الموبايل المصري + "تذكرني 30 يومًا"
const Login = ({ onLoginSuccess }) => {
  const [form, setForm] = useState({ identifier: "", password: "", remember: false });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const location = useLocation();
  const justRegistered = location.state?.registered;

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
    setError("");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!form.identifier.trim() || !form.password) {
      setError("أدخل البريد الإلكتروني أو رقم الموبايل وكلمة المرور");
      return;
    }
    setBusy(true);
    const res = await api("/api/user/login", {
      method: "POST",
      body: { identifier: form.identifier.trim(), password: form.password, remember: form.remember },
    });
    if (!res.ok) {
      setBusy(false);
      setError(res.status === 0 ? "تعذر الاتصال بالسيرفر، حاول مرة أخرى" : errorMessage(res, "بيانات الدخول غير صحيحة"));
      return;
    }
    if (onLoginSuccess) await onLoginSuccess();
    // يرجع للصفحة المحمية اللي كان رايح لها، أو لمعالج الاعتماد (مهني جديد)، أو للصفحة الرئيسية لدوره
    nav(location.state?.from || (needsOnboarding(res.data) ? "/pro/onboarding" : homeForRole(res.data.role)), { replace: true });
  };

  return (
    <AuthLayout active="login">
      {justRegistered && (
        <p role="status" className="mb-5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 rounded-xl px-3.5 py-2.5">
          تم إنشاء حسابك بنجاح! سجّل الدخول للمتابعة.
          {justRegistered === "worker" && " بعدها كمّل ملفك المهني وارفع صورة الهوية عشان فريق مهارتي يعتمد حسابك."}
        </p>
      )}

      <form onSubmit={submitHandler} className="space-y-5" noValidate>
        <AuthField
          id="identifier"
          label="البريد الإلكتروني أو رقم الموبايل"
          icon={LuAtSign}
          type="text"
          autoComplete="username"
          dir="auto"
          value={form.identifier}
          onChange={set("identifier")}
          placeholder={`name@example.com أو ${PHONE_PLACEHOLDER}`}
        />

        <PasswordField
          autoComplete="current-password"
          value={form.password}
          onChange={set("password")}
          placeholder="••••••••"
          labelExtra={
            <ComingSoonButton message="استعادة كلمة المرور قريبًا — تواصل مع الدعم" className="text-xs font-semibold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer">
              نسيت كلمة المرور؟
            </ComingSoonButton>
          }
        />

        <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer w-fit">
          <input type="checkbox" checked={form.remember} onChange={set("remember")} className="w-4 h-4 accent-[#006591] dark:accent-sky-500 cursor-pointer" />
          تذكر هذا الجهاز لمدة 30 يومًا
        </label>

        <FormError message={error} />

        <SubmitButton busy={busy} busyText="جاري تسجيل الدخول...">
          تسجيل الدخول <LuArrowLeft />
        </SubmitButton>
      </form>

      <div className="mt-6">
        <SocialLogin />
      </div>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
        ليس لديك حساب بعد؟{" "}
        <Link to="/signup" className="font-bold text-[#006591] dark:text-sky-400 hover:underline">
          إنشاء حساب جديد
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
