import { useEffect, useState } from "react";
import AdminBar from "../components/dashboard/adminbar.jsx";


import { useToast }
from "../components/dashboard/helpers.jsx";

import UsersHead, {UsersStats,UsersFilters,} 
from "../components/users/usersheader.jsx";
import Table from "../components/users/userstable.jsx";

import { UserDetails, AddUser } 
from "../components/users/usersmodals.jsx";


import {
  tabList,actText,actResult,
  kindText, buildStats,exportUsers,} 
  from "../components/users/usersdata.js";

import "./admindashboard.css";

const first = {
  tab: "all",
  search: "",
  status: "all",
  area: "all",
};

const toUser = (u) => {
  const kind = u.role === "worker" ? "pros" : "clients";

  return {
    id: u._id,
    name: ((u.fname || "") + " " + (u.lname || "")).trim(),
    kind: kind,
    roleText: kindText[kind],
    job: "-",
    phone: u.phone,
    email: u.email,
    area: u.city,

    balance: 0,
    status: "نشط وفعال",
    statusType: "green",
    joined: u.createdAt? "انضم: " + new Date(u.createdAt).toLocaleDateString("ar-EG"): "-",
  };
};

const AdminUsers = () => {
  const [filters, setFilters] = useState(first);
  const [selected, setSelected] = useState([]);
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState(null);
  const [changes, setChanges] = useState({});
  const [extra, setExtra] = useState([]);
  const [server, setServer] = useState([]);
  const [toast, show] = useToast();

  useEffect(() => {
    fetch("http://localhost:3000/api/getusers", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setServer((data.users || []).map(toUser)))
      .catch(() => setServer([]));
  }, []);

  const currency = "ج.م";

  const all = extra
    .concat(server)
    .map((u) => Object.assign({}, u, changes[u.id]));

  const areas = Array.from(
    new Set(all.map((u) => u.area).filter(Boolean))
  );

  const word = filters.search.trim().toLowerCase()

    const filtered = all.filter((u) => {
    const text = [u.name, u.phone, u.email].join(" ").toLowerCase();

    if (filters.tab !== "all" && u.kind !== filters.tab) return false;
    if (filters.status !== "all" && u.statusType !== filters.status) {
      return false;
    }
    if (filters.area !== "all" && u.area !== filters.area) return false;

    return word ? text.includes(word) : true;
  });

  const tabs = { all: all.length };

  tabList.forEach((t) => {
    if (t.key !== "all") {
      tabs[t.key] = all.filter((u) => u.kind === t.key).length;
    }
  });

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const cur = Math.min(page, pages);
  const shown = filtered.slice((cur - 1) * perPage, cur * perPage);

  const change = (key, value) => {
    setFilters(Object.assign({}, filters, { [key]: value }));
    setPage(1);
    setSelected([]);
  };

  const goPage = (p) => {
    if (p >= 1 && p <= pages) setPage(p);
  };

  const toggle = (id) => {
    const next = selected.includes(id)? selected.filter((x) => x !== id): selected.concat(id);

    setSelected(next);
  };

  const toggleAll = () => {
    const ids = shown.map((u) => u.id);
    const every = ids.every((id) => selected.includes(id));

    setSelected(
      every? selected.filter((id) => ids.indexOf(id) === -1): Array.from(new Set(selected.concat(ids)))
    );
  };

  const changePerPage = (n) => {
    setPerPage(n);
    setPage(1);
    setSelected([]);
  };

  const exportCsv = () => {
    const list = selected.length
      ? filtered.filter((u) => selected.includes(u.id))
      : filtered;

    show("تم تنزيل " + exportUsers(list) + " صف");
  };

  const act = (action, u) => {
    if (!window.confirm(actText[action] + " " + u.name + "؟")) return;

    setChanges(
      Object.assign({}, changes, { [u.id]: actResult[action] })
    );

    show("تم تحديث حالة " + u.name);
  };

  const copy = async (u) => {
    try {
      await navigator.clipboard.writeText(u.phone || "");
      show("تم نسخ الرقم");
    } catch {
      show("مقدرتش أنسخ الرقم");
    }
  };

  const save = (form) => {
    const pros = form.kind === "pros";

    const local = {
      id: "new" + Date.now(),
      name: form.name,
      phone: form.phone,
      email: form.email,
      area: form.area || "-",
      kind: pros ? "pending" : form.kind,
      roleText: kindText[form.kind],
      job: "-",
      joined: "انضم: اليوم",
      balance: 0,
      status: pros ? "بانتظار الاعتماد" : "نشط وفعال",
      statusType: pros ? "amber" : "green",
    };

    setExtra([local].concat(extra));
    show("تمت إضافة " + form.name);
  };
  
  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex gap-4 items-start text-slate-800"
    >
      <AdminBar active="users" />

      <main className="flex-1 min-w-0 flex flex-col gap-4">
        <UsersStats stats={buildStats(all)} />

        <UsersHead
          onExport={exportCsv}
          onAdd={() => setAdding(true)}
          count={selected.length}
        />

        <UsersFilters
          tabs={tabs}
          areas={areas}
          filters={filters}
          onChange={change}
        />

        <Table
          users={shown}
          currency={currency}
          total={filtered.length}
          page={cur}
          pages={pages}
          perPage={perPage}
          setPerPage={changePerPage}
          goPage={goPage}
          selected={selected}
          onCheck={toggle}
          onCheckAll={toggleAll}
          onAct={act}
          onDetails={setPicked}
          onCopy={copy}
        />
      </main>

      {adding && (
        <AddUser
          onClose={() => setAdding(false)}
          onSave={save}
        />
      )}

      {picked && (
        <UserDetails
          u={picked}
          currency={currency}
          onClose={() => setPicked(null)}
        />
      )}

      {toast}
    </div>
  );
};
export default AdminUsers;
