/*
 * المكون (Component): AuthField, AuthSelect, PasswordField, SubmitButton, FormError
 * الوصف (Purpose): يوفر حقول الإدخال والأزرار وحالات الأخطاء المستخدمة في تسجيل الدخول والتسجيل.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /login, /signup
 * نقاط مهمة للشرح (Key Notes): props: AuthField(id,label,icon,hint,error,optional,children,…); AuthSelect(id,value,onChange,error,children,...rest); PasswordField(id,label,error,labelExtra,...input); SubmitButton(busy,children,busyText); FormError(message)؛ hooks: useState؛ تفاعلات: onChange, onClick.
 */
import { useState } from "react";
import { LuEye, LuEyeOff, LuLock } from "react-icons/lu";

const inputCls =
"w-full bg-slate-100/80 dark:bg-slate-800 border border-transparent focus:border-[#006591]/40 dark:focus:border-sky-500/40 focus:bg-white dark:focus:bg-slate-800 rounded-xl py-3 pr-10 pl-3.5 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-500 outline-none transition-all aria-[invalid=true]:border-rose-300 dark:aria-[invalid=true]:border-rose-500/50 aria-[invalid=true]:bg-rose-50/50 dark:aria-[invalid=true]:bg-rose-500/10";


export function AuthField({ id, label, icon: Icon, hint, error, optional, children, ...input }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
        {optional && <span className="text-slate-600 dark:text-slate-400 font-normal">(اختياري)</span>}
      </label>
      <div className="relative flex items-center">
        {Icon &&
        <span className="absolute right-3.5 text-slate-600 dark:text-slate-400 pointer-events-none">
            <Icon />
          </span>
        }
        {children ||
        <input id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-err` : undefined} className={inputCls} {...input} />
        }
      </div>
      {error ?
      <p id={`${id}-err`} className="mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400">{error}</p> :

      hint && <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">{hint}</p>
      }
    </div>);

}

export function AuthSelect({ id, value, onChange, error, children, ...rest }) {
  return (
    <select
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      aria-invalid={Boolean(error)}
      className={`${inputCls} cursor-pointer appearance-none`}
      {...rest}
    >
      {children}
    </select>);

}


export function PasswordField({ id = "password", label = "كلمة المرور", error, labelExtra, ...input }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label htmlFor={id} className="text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</label>
        {labelExtra}
      </div>
      <div className="relative flex items-center">
        <span className="absolute right-3.5 text-slate-600 dark:text-slate-400 pointer-events-none">
          <LuLock />
        </span>
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          aria-invalid={Boolean(error)}
          className={`${inputCls} pl-10`}
          {...input}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute left-1.5 p-2 text-slate-600 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
          aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        >
          {show ? <LuEyeOff /> : <LuEye />}
        </button>
      </div>
      {error && <p className="mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400">{error}</p>}
    </div>);

}


export function SubmitButton({ busy, children, busyText = "جاري التنفيذ..." }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-wait"
    >
      {busy && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden="true" />}
      {busy ? busyText : children}
    </button>);

}

export function FormError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-xs font-medium text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 rounded-xl px-3.5 py-2.5">
      {message}
    </p>);

}