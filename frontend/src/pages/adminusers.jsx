import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import AdminShell, { RequireLogin } from "../components/admin/shell.jsx";
import { useToast } from "../components/admin/helpers.jsx";
import UsersHeader, {
  UsersStats,
  UsersFilters,
} from "../components/admin/usersHeader.jsx";
import UsersTable from "../components/admin/usersTable.jsx";
import {
  UserDetails,
  AddUserForm,
} from "../components/admin/usersModals.jsx";
import {
  tabList,
  actionText,
  actionResult,
  kindText,
  exportUsersCsv,
} from "../components/admin/usersData.js";
import "./admindashboard.css";

const AdminUsers = (props) => {
  const {
    data = {},
    user = {},
    log = false,
    routes = {},
    onLogout,
    onAddUser,
    onUserAction,
    onPageChange,
    onNotificationClick,
  } = props;
  const [params] = useSearchParams();
  const firstTab = tabList.some((t) => t.key === params.get("tab"))
    ? params.get("tab")
    : "all";

  const [tab, setTab] = useState(firstTab);
  const [search, setSearch] = useState("");
  const [statusF, setStatusF] = useState("all");
  const [areaF, setAreaF] = useState("all");
  const [selected, setSelected] = useState([]);
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState(null);
  const [changes, setChanges] = useState({});
  const [extra, setExtra] = useState([]);
  const [toast, show] = useToast();

  if (!log) {
    return <RequireLogin />;
  }

  const currency = data.currency || "";
  const server = Boolean(onPageChange);

  const all = [...extra, ...(data.users || [])].map((u) =>
    changes[u.id] ? { ...u, ...changes[u.id] } : u,
  );
  const areas = [...new Set(all.map((u) => u.area).filter(Boolean))];
  const text = search.trim().toLowerCase();

  const filtered = all.filter((u) => {
    if (tab !== "all" && u.kind !== tab) return false;
    if (statusF !== "all" && u.statusType !== statusF) return false;
    if (areaF !== "all" && u.area !== areaF) return false;
    if (!text) return true;
    return [u.name, u.phone, u.email].join(" ").toLowerCase().includes(text);
  });

  const tabs = { all: all.length };
  tabList.forEach((t) => {
    if (t.key !== "all")
      tabs[t.key] = all.filter((u) => u.kind === t.key).length;
  });
  const shownTabs = { ...tabs, ...(data.tabs || {}) };

  const perP = server ? data.perPage || filtered.length || 1 : perPage;
  const pages = server
    ? data.pages || 1
    : Math.max(1, Math.ceil(filtered.length / perP));
  const cur = server ? data.page || 1 : Math.min(page, pages);
  const shown = server
    ? filtered
    : filtered.slice((cur - 1) * perP, cur * perP);
  const total = server ? data.total : filtered.length;

  const wrap = (setter) => {
    return (v) => {
      setter(v);
      setPage(1);
      setSelected([]);
    };
  };

  const goPage = (p) => {
    if (p < 1 || p > pages) return;
    if (server) onPageChange(p);
    else setPage(p);
  };

  const check = (id) => {
    setSelected(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id],
    );
  };

  const checkAll = () => {
    const ids = shown.map((u) => u.id);
    const every = ids.every((id) => selected.includes(id));
    setSelected(
      every
        ? selected.filter((id) => !ids.includes(id))
        : [...new Set([...selected, ...ids])],
    );
  };

  const exportCsv = () => {
    const list = selected.length
      ? filtered.filter((u) => selected.includes(u.id))
      : filtered;
    show("تم تنزيل " + exportUsersCsv(list) + " صف");
  };

  const act = async (action, u) => {
    if (!window.confirm(actionText[action] + " " + (u.name || "") + "؟"))
      return;
    try {
      if (onUserAction) await onUserAction(action, u);
    } catch {
      show("حصل خطأ، حاول تاني");
      return;
    }
    setChanges({ ...changes, [u.id]: actionResult[action] });
    show(onUserAction ? "تم" : "تم محليا، لسه متحفظش في السيرفر");
  };

  const copy = async (u) => {
    try {
      await navigator.clipboard.writeText(u.phone || "");
      show("تم نسخ الرقم");
    } catch {
      show("مقدرتش أنسخ الرقم");
    }
  };

  const save = async (form) => {
    const created = onAddUser ? await onAddUser(form) : null;
    const local = {
      id: "new" + Date.now(),
      name: form.name,
      phone: form.phone,
      email: form.email,
      area: form.area,
      kind: form.kind === "pros" ? "pending" : form.kind,
      roleText: kindText[form.kind],
      joined: "انضم: اليوم",
      balance: 0,
      status: form.kind === "pros" ? "بانتظار الاعتماد" : "نشط وفعال",
      statusType: form.kind === "pros" ? "amber" : "green",
    };
    setExtra([{ ...local, ...(created || {}) }, ...extra]);
    show(onAddUser ? "تمت الإضافة" : "اتضاف محليا، لسه متحفظش في السيرفر");
  };

  const overlays = (
    <>
      {adding && <AddUserForm onClose={() => setAdding(false)} onSave={save} />}
      {picked && (
        <UserDetails
          u={picked}
          currency={currency}
          onClose={() => setPicked(null)}
        />
      )}
      {toast}
    </>
  );

  return (
    <AdminShell
      system={data.system || {}}
      routes={routes}
      onLogout={onLogout}
      active="users"
      user={user}
      search={search}
      onSearch={wrap(setSearch)}
      notifications={data.notifications}
      messages={data.messages}
      onItemClick={onNotificationClick}
      overlays={overlays}
    >
      <UsersStats stats={data.stats || {}} />
      <UsersHeader
        onExport={exportCsv}
        onAdd={() => setAdding(true)}
        count={selected.length}
      />
      <UsersFilters
        tabs={shownTabs}
        tab={tab}
        setTab={wrap(setTab)}
        search={search}
        setSearch={wrap(setSearch)}
        statusF={statusF}
        setStatusF={wrap(setStatusF)}
        areaF={areaF}
        setAreaF={wrap(setAreaF)}
        areas={areas}
      />
      <UsersTable
        users={shown}
        currency={currency}
        total={total}
        page={cur}
        pages={pages}
        perPage={perP}
        setPerPage={wrap(setPerPage)}
        server={server}
        goPage={goPage}
        selected={selected}
        onCheck={check}
        onCheckAll={checkAll}
        onAct={act}
        onDetails={setPicked}
        onCopy={copy}
      />
    </AdminShell>
  );
};

export default AdminUsers;
