/*
 * المكون (Component): ControlPanalMain
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): props: ControlPanalMain(user)؛ hooks: useNavigate, useApi, useState؛ API: /api/dashboard/customer؛ مكونات: Bannar, MainCards, ActiveRequests, CraftsmanOffers, QuickActions, GoldenGuarantee؛ تفاعلات: onRetry, onEdit, onAcceptOffer, onClose.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Bannar from "./Bannar";
import MainCards from "./MainCards";
import ActiveRequests from "./ActiveRequests";
import CraftsmanOffers from "./CraftsmanOffers";
import QuickActions from "./QuickActions";
import GoldenGuarantee from "./GoldenGuarantee";
import MaintenanceTips from "./MaintenanceTips";
import EditRequestModal from "./EditRequestModal";
import { ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";


const ControlPanalMain = ({ user }) => {
  const navigate = useNavigate();
  const { data, loading, error, reload } = useApi("/api/dashboard/customer", "تعذر تحميل لوحة التحكم");
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");

  const stats = data?.stats;
  const requests = data?.activeRequests || [];
  const offers = data?.pendingOffers || [];


  const handleAcceptOffer = (offerId) => {
    const offer = offers.find((o) => String(o._id) === String(offerId));
    if (offer?.serviceId) navigate(`/checkout/${offer.serviceId}/${offerId}`);
  };

  return (
    <div className="min-h-fit bg-[#F8FAFC] dark:bg-slate-950 pb-12">
      <Bannar user={user} stats={stats} area={data?.area} loading={loading} />

      {error ?
      <div dir="rtl" className="w-[92%] mx-auto mt-8">
          <ErrorState message={error} onRetry={reload} />
        </div> :

      <>
          <MainCards stats={stats} loading={loading} />

          {notice &&
        <p dir="rtl" role="status" className="w-[92%] mx-auto mt-6 text-sm font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/25 rounded-2xl px-4 py-3">
              {notice}
            </p>
        }

          <div dir="rtl" className="w-[92%] mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6 min-w-0">
              <ActiveRequests requests={requests} loading={loading} onEdit={setEditing} />
              <CraftsmanOffers offers={offers} onAcceptOffer={handleAcceptOffer} loading={loading} />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <QuickActions area={data?.area} />
              <GoldenGuarantee />
              <MaintenanceTips />
            </aside>
          </div>
        </>
      }

      {editing &&
      <EditRequestModal
        order={editing}
        onClose={() => setEditing(null)}
        onSaved={(msg) => {
          setEditing(null);
          setNotice(msg);
          setTimeout(() => setNotice(""), 4000);
          reload();
        }}
      />
      }
    </div>);

};

export default ControlPanalMain;