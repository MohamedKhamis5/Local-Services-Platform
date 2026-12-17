import { useCallback, useEffect, useState } from "react";
import { api, errorMessage } from "./api";

// تحميل بيانات GET مع حالات التحميل والخطأ — path = null يوقف التحميل
// يرجّع { data, loading, error, status, reload, setData }
// data القديمة بتفضل ظاهرة أثناء إعادة التحميل، ورد أي طلب قديم بيتجاهل لو المسار اتغير
export function useApi(path, fallbackError = "تعذر تحميل البيانات") {
  const [tick, setTick] = useState(0);
  const [state, setState] = useState({ key: null, data: null, error: "", status: undefined });
  const key = path ? `${tick}:${path}` : null;
  const loading = key !== null && state.key !== key;

  useEffect(() => {
    if (!path) return undefined;
    let stale = false;
    api(path).then((res) => {
      if (stale) return;
      const error = res.status === 0 ? "تعذر الاتصال بالسيرفر، تأكد من تشغيله وحاول مرة أخرى" : errorMessage(res, fallbackError);
      setState({ key, data: res.ok ? res.data : null, error: res.ok ? "" : error, status: res.status });
    });
    return () => {
      stale = true;
    };
  }, [path, key, fallbackError]);

  const reload = useCallback(() => setTick((t) => t + 1), []);

  const setData = useCallback((updater) => {
    setState((s) => ({ ...s, data: typeof updater === "function" ? updater(s.data) : updater }));
  }, []);

  return { data: state.data, loading, error: loading ? "" : state.error, status: state.status, reload, setData };
}
