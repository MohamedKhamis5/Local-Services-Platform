import { useState } from "react";
import AdminShell, { RequireLogin } from "../components/admin/shell.jsx";
import { useToast } from "../components/admin/helpers.jsx";
import DisputesHeader, {
  DisputesFilters,
} from "../components/admin/dispHeader.jsx";
import {
  DisputesList,
  DisputesPolicy,
} from "../components/admin/dispList.jsx";
import DisputeDetails, {
  DisputeConfirm,
  DisputePhoto,
} from "../components/admin/dispDetails.jsx";
import { exportDisputesCsv } from "../components/admin/dispData.js";
import "./admindashboard.css";

const AdminDisputes = (props) => {
  const {
    data = {},
    user = {},
    log = false,
    routes = {},
    onLogout,
    onResolve,
    onPolicyDownload,
    onNotificationClick,
  } = props;
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("new");
  const [pickedId, setPickedId] = useState(null);
  const [note, setNote] = useState("");
  const [asking, setAsking] = useState(null);
  const [busy, setBusy] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [changes, setChanges] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [toast, show] = useToast();

  if (!log) {
    return <RequireLogin />;
  }

  const currency = data.currency || "";
  const policy = data.policy || {};
  const all = (data.disputes || []).map((d) =>
    changes[d.id] ? { ...d, ...changes[d.id] } : d,
  );
  const text = search.trim().toLowerCase();

  const count = {
    all: all.length,
    investigating: all.filter((d) => d.status === "investigating").length,
    awaiting: all.filter((d) => d.status === "awaiting").length,
    urgent: all.filter((d) => d.urgent && d.status !== "closed").length,
    closed: all.filter((d) => d.status === "closed").length,
  };

  const stats = {
    open: all.filter((d) => d.status !== "closed").length,
    investigating: count.investigating,
    ...(data.stats || {}),
  };

  let list = all.filter((d) => {
    if (tab === "urgent" && !(d.urgent && d.status !== "closed")) return false;
    if (tab !== "all" && tab !== "urgent" && d.status !== tab) return false;
    if (!text) return true;
    return [
      d.code,
      d.title,
      d.requestNo,
      d.client && d.client.name,
      d.pro && d.pro.name,
    ]
      .join(" ")
      .toLowerCase()
      .includes(text);
  });
  if (sort === "amount")
    list = [...list].sort((a, b) => (b.amount || 0) - (a.amount || 0));

  const urgentList = list.filter((d) => d.urgent && d.status !== "closed");
  const shownUrgent = showAll ? list : urgentList.slice(0, 3);
  const current = all.find((d) => d.id === pickedId) || list[0] || null;

  const exportCsv = () => {
    exportDisputesCsv(list);
  };

  const ask = (a) => {
    if (!note.trim() && a.key !== "info") {
      show("اكتب أسباب القرار الأول");
      return;
    }
    setAsking(a);
  };

  const confirm = async () => {
    const a = asking;
    setBusy(true);
    try {
      if (onResolve) await onResolve(a.key, current, note);
      setChanges({
        ...changes,
        [current.id]: {
          status: a.key === "info" ? "awaiting" : "closed",
          resolution: a.done,
          note,
        },
      });
      show(onResolve ? a.done : a.done + " (محليا، لسه متحفظش في السيرفر)");
      setNote("");
      setAsking(null);
    } catch {
      show("حصل خطأ، حاول تاني");
    }
    setBusy(false);
  };

  const downloadPolicy = () => {
    if (onPolicyDownload) onPolicyDownload(policy);
    else if (policy.url) window.open(policy.url, "_blank");
    else show("مفيش ملف سياسة متوصل");
  };

  const pick = (id) => {
    setPickedId(id);
    setNote("");
  };

  const d = current;

  const overlays = (
    <>
      {asking && d && (
        <DisputeConfirm
          action={asking}
          d={d}
          note={note}
          busy={busy}
          onYes={confirm}
          onNo={() => setAsking(null)}
        />
      )}
      {photo && <DisputePhoto e={photo} onClose={() => setPhoto(null)} />}
      {toast}
    </>
  );

  return (
    <AdminShell
      system={data.system || {}}
      routes={routes}
      onLogout={onLogout}
      active="disputes"
      user={user}
      search={search}
      onSearch={setSearch}
      notifications={data.notifications}
      messages={data.messages}
      onItemClick={onNotificationClick}
      overlays={overlays}
    >
      <DisputesHeader stats={stats} />

      <DisputesFilters
        tab={tab}
        setTab={setTab}
        count={count}
        sort={sort}
        setSort={setSort}
        onExport={exportCsv}
      />

      <div className="flex gap-5 items-start">
        <aside className="w-[300px] shrink-0 flex flex-col gap-4">
          <DisputesList
            shownUrgent={shownUrgent}
            listCount={list.length}
            showAll={showAll}
            setShowAll={setShowAll}
            current={d}
            currency={currency}
            onPick={pick}
          />
          <DisputesPolicy policy={policy} onDownload={downloadPolicy} />
        </aside>

        <DisputeDetails
          d={d}
          currency={currency}
          note={note}
          setNote={setNote}
          onAsk={ask}
          onPhoto={setPhoto}
        />
      </div>
    </AdminShell>
  );
};

export default AdminDisputes;
