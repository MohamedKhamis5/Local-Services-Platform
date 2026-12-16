import {useState} from "react";
export function useAction() {
  const [msg, set] = useState(""),
    [busy, lock] = useState(false);
  async function run(fn, success) {
    if (busy) return;
    lock(true);
    set("");
    try {
      await fn();
      set(success || "");
    } catch (e) {
      set(e.message);
    } finally {
      lock(false);
    }
  }
  return {
    run,
    busy,
    notice: msg && (
      <p role="status" className="bg-sky-50 p-4 text-slate-800">
        {msg}
      </p>
    ),
  };
}
