/*
 * المكون (Component): ProfileSideCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /profile
 * نقاط مهمة للشرح (Key Notes): props: ProfileSideCard(user,summary,onAvatarChange)؛ hooks: useRef, useState؛ API: /api/user/avatar؛ مكونات: ProviderAvatar؛ تفاعلات: onClick, onChange.
 */
import { useRef, useState } from "react";
import { MdVerified } from "react-icons/md";
import { LuCamera, LuUser, LuMapPin, LuCreditCard, LuBellRing, LuChevronLeft } from "react-icons/lu";
import ProviderAvatar from "../../khamis_components/shared/ProviderAvatar";
import { api, errorMessage } from "../../../lib/api";
import { formatDate } from "../../../config/locale";

const NAV = [
{ id: "personal", icon: LuUser, label: "البيانات الشخصية" },
{ id: "addresses", icon: LuMapPin, label: "العناوين والمواقع المحفوظة" },
{ id: "payments", icon: LuCreditCard, label: "طرق الدفع والبطاقات", soon: true },
{ id: "notifications", icon: LuBellRing, label: "إعدادات الإشعارات" }];



export default function ProfileSideCard({ user, summary, onAvatarChange }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const name = [user.fname, user.lname].filter(Boolean).join(" ");

  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return setError("الصورة أكبر من 5 ميجا");
    setUploading(true);
    setError("");
    const form = new FormData();
    form.append("avatar", file);
    const res = await api("/api/user/avatar", { method: "POST", form });
    setUploading(false);
    if (!res.ok) return setError(errorMessage(res, "تعذر رفع الصورة"));
    onAvatarChange(res.data.avatar);
  };

  const stats = [
  { label: "طلب مكتمل", value: summary?.completed },
  { label: "قيد التنفيذ", value: summary?.inProgress },
  { label: "عنوان مسجل", value: summary?.addresses }];


  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-6 text-center">
        <div className="relative w-fit mx-auto">
          <ProviderAvatar name={name} src={user.avatar} className="w-24 h-24 text-2xl" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            aria-label="تغيير الصورة الشخصية"
            className="absolute -bottom-1 -left-1 w-9 h-9 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white flex items-center justify-center border-4 border-white dark:border-slate-900 cursor-pointer disabled:opacity-60"
          >
            {uploading ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <LuCamera className="text-sm" />}
          </button>
          <input ref={fileRef} type="file" accept="image/png, image/jpeg, image/webp" className="hidden" onChange={upload} />
        </div>
        {error && <p className="mt-2 text-[11px] font-semibold text-rose-700 dark:text-rose-400">{error}</p>}
        <h2 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-slate-100">{name}</h2>
        <span className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2.5 py-1">
          <MdVerified /> عميل موثق
        </span>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">عضو منذ {formatDate(summary?.memberSince || user.createdAt, { month: "long", year: "numeric" })}</p>
        <dl className="grid grid-cols-3 gap-2 mt-5">
          {stats.map((s) =>
          <div key={s.label} className="rounded-2xl bg-slate-50 dark:bg-slate-800 py-3">
              <dd className="text-xl font-extrabold text-[#006591] dark:text-sky-400">
                {s.value ?? <span className="inline-block w-5 h-5 rounded bg-slate-200 dark:bg-slate-700 animate-pulse align-middle" />}
              </dd>
              <dt className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5">{s.label}</dt>
            </div>
          )}
        </dl>
      </section>

      <nav className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-2" aria-label="أقسام الحساب">
        {NAV.map(({ id, icon: Icon, label, soon }) =>
        <a
          key={id}
          href={soon ? undefined : `#${id}`}
          aria-disabled={soon || undefined}
          className={`flex items-center justify-between gap-2 px-4 py-3 rounded-2xl text-sm font-bold ${soon ? "text-slate-600 dark:text-slate-500 cursor-not-allowed" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}
        >
            <span className="flex items-center gap-2.5">
              <Icon className={soon ? "" : "text-[#006591] dark:text-sky-400"} /> {label}
              {id === "addresses" && summary?.addresses != null && <span className="text-xs text-slate-600 dark:text-slate-400">({summary.addresses})</span>}
            </span>
            {soon ? <span className="text-[10px] bg-slate-100 dark:bg-slate-800 rounded-full px-2 py-0.5">قريبًا</span> : <LuChevronLeft className="text-slate-300 dark:text-slate-500" />}
          </a>
        )}
      </nav>

      {summary?.month &&
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">نشاط الحساب هذا الشهر</h3>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{summary.month.level}</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-linear-to-l from-[#006591] to-[#0ea5e9]" style={{ width: `${summary.month.activity}%` }} />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {summary.month.created ?
          `نشرت ${summary.month.created} طلب هذا الشهر واكتمل منها ${summary.month.completed}.` :
          "مفيش طلبات الشهر ده لسه — أي عطل في البيت؟ اطلب فني في دقيقة."}
          </p>
        </section>
      }
    </aside>);

}