import { useState } from "react";

const num = (v) => {
  if (v === undefined || v === null || v === "") return "-";
  return Number(v).toLocaleString("en-US");
};

const userName = (u) => {
  if (!u) return "-";
  const full = ((u.firstName || "") + " " + (u.lastName || "")).trim();
  return u.name || u.fullName || u.full_name || u.username || full || "-";
};

const userRole = (u) => {
  if (!u) return "-";
  return u.role || u.userType || u.type || "-";
};

const useToast = () => {
  const [msg, setMsg] = useState("");

  const show = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 2500);
  };

  const box = msg ? (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-sm rounded-xl px-5 py-3 z-[70]">
      {msg}
    </div>
  ) : null;

  return [box, show];
};

const downloadCsv = (filename, head, rows) => {
  const lines = [head, ...rows].map((r) =>
    r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(","),
  );
  const blob = new Blob(["\uFEFF" + lines.join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export { num, userName, userRole, useToast, downloadCsv };
