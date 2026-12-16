import { base } from "../../../services/api";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Bannar from "./Bannar";
import MainCards from "./MainCards";
import ActiveRequests from "./ActiveRequests";
import CraftsmanOffers from "./CraftsmanOffers";
import QuickActions from "./QuickActions";
import GoldenGuarantee from "./GoldenGuarantee";
import MaintenanceTips from "./MaintenanceTips";
import NewRequestModal from "./NewRequestModal";

const ControlPanalMain = ({ user, log }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchDashboard = useCallback(async () => {
    if (!log) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(base + "/api/dashboard/customer", {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setRequests(data.activeRequests);
        setOffers(data.pendingOffers);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [log]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleAcceptOffer = async (offerId) => {
    const targetOffer = offers.find((o) => String(o._id) === String(offerId));
    if (targetOffer?.serviceId) {
      navigate(`/checkout/${targetOffer.serviceId}/${offerId}`);
      return;
    }

    setAcceptingId(offerId);
    try {
      const res = await fetch(
        `${base}/api/offers/${offerId}/accept`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );
      if (res.ok) {
        await fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAcceptingId(null);
    }
  };

  return (
    <div className="min-h-fit bg-[#F8FAFC] pb-12">
      <Bannar
        log={log}
        user={user}
        stats={stats}
        onNewRequestClick={() => navigate("/create-request")}
      />
      <MainCards stats={stats} />

      <div
        dir="rtl"
        className="w-[92%] mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-8 space-y-6">
          <ActiveRequests
            requests={requests}
            loading={loading}
            onNewRequestClick={() => navigate("/create-request")}
          />
          <CraftsmanOffers
            offers={offers}
            onAcceptOffer={handleAcceptOffer}
            acceptingId={acceptingId}
          />
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <QuickActions user={user} log={log} />
          <GoldenGuarantee />
          <MaintenanceTips />
        </aside>
      </div>

      <NewRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={user}
        onSuccess={fetchDashboard}
      />
    </div>
  );
};

export default ControlPanalMain;