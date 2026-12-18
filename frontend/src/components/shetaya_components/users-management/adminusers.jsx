/*
 * المكون (Component): AdminUsers
 * الوصف (Purpose): يدير قائمة المستخدمين ومزودي الخدمات، بما يشمل البحث والتصفية والتصدير وإجراءات الحساب.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/users
 * نقاط مهمة للشرح (Key Notes): props: AdminUsers(user)؛ hooks: useState, useToast, useCallback, useEffect؛ API: /api/getusers, /api/admin/users/${…}/status, /api/admin/users/${…}, /api/admin/users؛ مكونات: AdminBar, UsersHead, UsersStats, UsersFilters, Table, UserDetails؛ تفاعلات: onExport, onAdd, onChange, onCheck.
 */
import { useCallback, useEffect, useState } from "react";
import AdminBar from "../shared/adminbar.jsx";
import { api, errorMessage } from "../../../lib/api";
import { CURRENCY } from "../../../config/locale";


import { useToast } from "./useToast.jsx";

import UsersHead, { UsersStats, UsersFilters } from
"./usersheader.jsx";
import Table from "./userstable.jsx";

import { UserDetails, AddUser, DeleteUser } from
"./usersmodals.jsx";


import {
  tabList, actText, actResult,
  kindText, buildStats, exportUsers } from
"../../users/usersdata.js";

import "../shared/admindashboard.css";

const first = {
  tab: "all",
  search: "",
  status: "all",
  area: "all"
};


const statusView = {
  active: { status: "نشط وفعال", statusType: "green" },
  pending: { status: "بانتظار الاعتماد", statusType: "amber" },
  warning: { status: "عليه عقوبة", statusType: "amber" },
  suspended: { status: "موقوف", statusType: "red" }
};


const actStatus = {
  suspend: "suspended",
  penalize: "warning",
  approve: "active",
  reject: "rejected",
  unban: "active"
};


const onboardingView = {
  submitted: { status: "جاهز للمراجعة", statusType: "amber" },
  rejected: { status: "مرفوض", statusType: "red" }
};

const toUser = (u) => {
  const isPro = u.role === "worker" || u.role === "craftsman";
  const kind =
  u.role === "admin" ?
  "supervisors" :
  isPro ?
  u.status === "pending" ?
  "pending" :
  "pros" :
  "clients";
  const activity = u.activity || {};


  const job = isPro ?
  `${u.specialty || "فني"} • ★ ${Number(u.rating || 0).toFixed(1)} • ${activity.completedJobs || 0} مهمة` :
  u.role === "admin" ?
  "إدارة المنصة" :
  `${activity.ordersCount || 0} طلب`;

  return {
    id: u._id,
    name: ((u.fname || "") + " " + (u.lname || "")).trim(),
    isAdmin: u.role === "admin",
    kind: kind,
    roleText: kindText[kind],
    job,
    phone: u.phone,
    email: u.email,
    area: u.city,
    balance: isPro ? activity.balance || 0 : activity.spent || 0,
    statusReason: u.statusReason || "",
    openDispute: u.openDispute,
    isPro,
    documents: u.documents || {},
    createdAt: u.createdAt,
    ...(u.status === "pending" && onboardingView[u.onboardingStatus] || statusView[u.status] || statusView.active),
    joined: u.createdAt ? "انضم: " + new Date(u.createdAt).toLocaleDateString("ar-EG") : "-"
  };
};

const AdminUsers = ({ user }) => {
  const [filters, setFilters] = useState(first);
  const [selected, setSelected] = useState([]);
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [changes, setChanges] = useState({});
  const [server, setServer] = useState([]);
  const [toast, show] = useToast();

  const loadUsers = useCallback(
    () =>
    api("/api/getusers").then((res) => {
      setServer(res.ok ? (res.data.users || []).map(toUser) : []);
      setChanges({});
    }),
    []
  );

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const currency = CURRENCY;

  const all = server.map((u) => Object.assign({}, u, changes[u.id]));

  const areas = Array.from(
    new Set(all.map((u) => u.area).filter(Boolean))
  );

  const word = filters.search.trim().toLowerCase();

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
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : selected.concat(id);

    setSelected(next);
  };

  const toggleAll = () => {
    const ids = shown.map((u) => u.id);
    const every = ids.every((id) => selected.includes(id));

    setSelected(
      every ? selected.filter((id) => ids.indexOf(id) === -1) : Array.from(new Set(selected.concat(ids)))
    );
  };

  const changePerPage = (n) => {
    setPerPage(n);
    setPage(1);
    setSelected([]);
  };

  const exportCsv = () => {
    const list = selected.length ?
    filtered.filter((u) => selected.includes(u.id)) :
    filtered;

    show("تم تنزيل " + exportUsers(list) + " صف");
  };

  const act = async (action, u) => {
    if (!window.confirm(actText[action] + " " + u.name + "؟")) return;


    const reason = ["suspend", "penalize", "reject"].includes(action) ?
    window.prompt("سبب الإجراء (اختياري):", "") || "" :
    "";

    const res = await api(`/api/admin/users/${u.id}/status`, {
      method: "PATCH",
      body: { status: actStatus[action], reason }
    });
    if (!res.ok) {
      show(errorMessage(res, "تعذر تحديث الحالة"));
      return;
    }
    setChanges((prev) =>
    Object.assign({}, prev, {
      [u.id]: Object.assign(
        {},
        actResult[action],
        { statusReason: res.data.user?.statusReason || "" },
        action === "approve" ? { kind: "pros", roleText: kindText.pros } : {}
      )
    })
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

  const confirmDelete = async () => {
    const res = await api(`/api/admin/users/${deleting.id}`, { method: "DELETE" });
    if (!res.ok) return errorMessage(res, "تعذر حذف الحساب");

    setServer((previous) => previous.filter((u) => u.id !== deleting.id));
    setChanges((previous) => {
      const next = Object.assign({}, previous);
      delete next[deleting.id];
      return next;
    });
    setSelected((previous) => previous.filter((id) => id !== deleting.id));
    show(res.data.warning ? res.data.message : `تم حذف حساب ${deleting.name}`);
    setDeleting(null);
    return "";
  };


  const save = async (form) => {
    const res = await api("/api/admin/users", { method: "POST", body: form });
    if (!res.ok) return errorMessage(res, "تعذر إضافة الحساب");
    await loadUsers();
    show("تمت إضافة " + form.name);
    return { tempPassword: res.data.tempPassword };
  };

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-4 flex flex-col lg:flex-row gap-4 lg:items-start text-slate-800 dark:text-slate-200"
    >
      <AdminBar active="users" />

      <main className="w-full flex-1 min-w-0 flex flex-col gap-4">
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
          onDelete={setDeleting}
          currentUserId={user?._id}
        />
      </main>

      {adding &&
      <AddUser
        onClose={() => setAdding(false)}
        onSave={save}
      />
      }

      {picked &&
      <UserDetails
        u={picked}
        currency={currency}
        onClose={() => setPicked(null)}
      />
      }

      {deleting &&
      <DeleteUser
        u={deleting}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
      }

      {toast}
    </div>);

};
export default AdminUsers;