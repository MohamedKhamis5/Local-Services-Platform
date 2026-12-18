/*
 * المكون (Component): AddressesSection
 * الوصف (Purpose): يدير عناوين العميل المحفوظة، بتحميلها وإتاحة إضافة عنوان أو تعديله.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /profile
 * نقاط مهمة للشرح (Key Notes): props: AddressesSection(city,onCountChange)؛ hooks: useApi, useState؛ API: /api/user/addresses, /api/user/addresses/${…}, /api/user/addresses/${…}/default؛ مكونات: AddressCard, AddressFormModal, MapView, LoadingState, EmptyState, ErrorState؛ تفاعلات: onClick, onRetry, onEdit, onDelete.
 */
import { useState } from "react";
import { LuPlus, LuMapPinOff } from "react-icons/lu";
import AddressCard from "../../addresses/AddressCard";
import AddressFormModal from "../../addresses/AddressFormModal";
import { MapView } from "../../maps/LazyMaps";
import { LoadingState, EmptyState, ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";
import { api, errorMessage } from "../../../lib/api";
import { hasPoint } from "../../../lib/addresses";


export default function AddressesSection({ city, onCountChange }) {
  const { data, loading, error, reload, setData } = useApi("/api/user/addresses", "تعذر تحميل العناوين");
  const [editing, setEditing] = useState(undefined);
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState("");
  const addresses = data?.addresses || [];

  const update = (list, msg) => {
    setData({ addresses: list });
    onCountChange(list.length);
    setNotice(msg || "");
  };

  const act = async (a, path, method, msg, confirmText) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusyId(a._id);
    const res = await api(path, { method });
    setBusyId(null);
    if (res.ok) update(res.data.addresses, msg);else
    setNotice(errorMessage(res, "تعذر تنفيذ العملية"));
  };

  return (
    <section id="addresses" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-5 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">العناوين المسجلة للمعاينة السريعة</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">اختار العنوان مرة واحدة واستخدمه في كل طلباتك الجاية</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(null)}
          disabled={loading || Boolean(error) || addresses.length >= 8}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#006591] dark:bg-[#0077a8] hover:bg-[#00507a] dark:hover:bg-[#00507a] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
        >
          <LuPlus /> إضافة عنوان جديد
        </button>
      </div>

      {notice && <p role="status" className="text-xs font-bold text-[#006591] dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 rounded-xl px-3 py-2">{notice}</p>}

      {loading ?
      <LoadingState text="جاري تحميل العناوين..." /> :
      error ?
      <ErrorState message={error} onRetry={reload} /> :
      !addresses.length ?
      <EmptyState
        icon={LuMapPinOff}
        title="مفيش عناوين محفوظة"
        text="ضيف عنوان بيتك وحدده على الخريطة عشان الفني يوصلك من غير مكالمات."
        action={
        <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold cursor-pointer">
              أضف أول عنوان
            </button>
        }
      /> :

      <>
          {addresses.some(hasPoint) &&
        <MapView
          city={city}
          height="h-56"
          points={addresses.map((a) => ({ id: a._id, lat: a.lat, lng: a.lng, label: a.label, active: a.isDefault }))}
        />
        }
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {addresses.map((a) =>
          <AddressCard
            key={a._id}
            address={a}
            busy={busyId === a._id}
            onEdit={setEditing}
            onDelete={(x) => act(x, `/api/user/addresses/${x._id}`, "DELETE", "تم حذف العنوان", `حذف عنوان "${x.label}"؟`)}
            onSetDefault={(x) => act(x, `/api/user/addresses/${x._id}/default`, "PATCH", `"${x.label}" بقى العنوان الافتراضي`)}
          />
          )}
          </div>
        </>
      }

      {editing !== undefined &&
      <AddressFormModal
        address={editing}
        defaultCity={city}
        onClose={() => setEditing(undefined)}
        onSaved={(list) => {
          update(list, editing ? "تم تعديل العنوان" : "تمت إضافة العنوان");
          setEditing(undefined);
        }}
      />
      }
    </section>);

}