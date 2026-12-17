import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MdVerified } from "react-icons/md";
import { LuChevronLeft, LuBellRing, LuSettings2 } from "react-icons/lu";
import ProfileSideCard from "../components/customer-profile/ProfileSideCard";
import PersonalInfoForm from "../components/customer-profile/PersonalInfoForm";
import AddressesSection from "../components/customer-profile/AddressesSection";
import ToggleSwitch from "../components/common/ToggleSwitch";
import { useApi } from "../lib/useApi";
import { api, errorMessage } from "../lib/api";

// الملف الشخصي للعميل (شاشة 7) — /profile
export default function CustomerProfile({ user, onUserUpdate }) {
  const { data: summary, setData: setSummary } = useApi("/api/me/summary");
  const [me, setMe] = useState(user);
  const [notify, setNotify] = useState(user.notifyEnabled !== false);
  const [notifyBusy, setNotifyBusy] = useState(false);
  const [notifyError, setNotifyError] = useState("");

  // /profile#addresses من لوحة التحكم — React Router مش بينزل للقسم لوحده
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  const refreshUser = (next) => {
    setMe((m) => ({ ...m, ...next }));
    onUserUpdate?.();
  };

  const toggleNotify = async (value) => {
    setNotify(value);
    setNotifyBusy(true);
    setNotifyError("");
    const res = await api("/api/user/profile", { method: "PATCH", body: { notifyEnabled: value } });
    setNotifyBusy(false);
    if (!res.ok) {
      setNotify(!value);
      setNotifyError(errorMessage(res, "تعذر حفظ الإعداد"));
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 pb-16">
      <section className="bg-[#F0F3FF] dark:bg-slate-900/50 px-4 pt-6 pb-8">
        <div className="max-w-6xl mx-auto space-y-4">
          <nav className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400" aria-label="مسار التنقل">
            <Link to="/" className="hover:text-[#006591] dark:hover:text-sky-300">الرئيسية</Link>
            <LuChevronLeft />
            <Link to="/dashboard" className="hover:text-[#006591] dark:hover:text-sky-300">لوحة التحكم</Link>
            <LuChevronLeft />
            <span className="text-slate-800 dark:text-slate-200 font-bold">الملف الشخصي</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-900 text-[#006591] dark:text-sky-400 text-xs font-bold shadow-sm">
                <LuSettings2 /> إدارة الحساب الشاملة
              </span>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-[#111C2D] dark:text-slate-100 mt-2">الملف الشخصي والإعدادات</h1>
            </div>
            <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
              <MdVerified /> حساب موثق برقم موبايل مصري
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 mt-6 grid lg:grid-cols-[300px_1fr] gap-6 items-start">
        <ProfileSideCard user={me} summary={summary} onAvatarChange={(avatar) => refreshUser({ avatar })} />

        <div className="space-y-6 min-w-0">
          <PersonalInfoForm user={me} onSaved={refreshUser} />
          <AddressesSection city={me.city} onCountChange={(n) => setSummary((s) => s && { ...s, addresses: n })} />
          <section id="notifications" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-3 scroll-mt-24">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">إعدادات الإشعارات</h2>
            <ToggleSwitch
              icon={LuBellRing}
              checked={notify}
              disabled={notifyBusy}
              onChange={toggleNotify}
              label="التنبيه المباشر بحالة الطلبات والزيارات"
              description="إشعار فوري بالعروض الجديدة ومواعيد وصول الفني"
            />
            {notifyError && <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">{notifyError}</p>}
          </section>
        </div>
      </div>
    </div>
  );
}
