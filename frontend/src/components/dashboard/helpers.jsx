import { useState, useCallback } from "react";

const num = (v) => {
  if (v === undefined || v === null || v === "") return "-";

  return Number(v).toLocaleString("en-US");
};

const dash = (v) => {
  if (v === undefined || v === null || v === "") return "-";

  return v;
};

const useToast = () => {
  const [msg, setMsg] = useState("");

  const show = useCallback((text) => {
    setMsg(text);

    setTimeout(() => setMsg(""), 2500);
  }, []);

  const box = msg ? (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-sm rounded-xl px-5 py-3 z-[70]">
      {msg}
    </div>
  ) : null;

  return [box, show];
};

export { num, dash, useToast };
