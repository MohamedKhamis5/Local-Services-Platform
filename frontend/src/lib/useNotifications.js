import { useCallback, useEffect, useState } from "react";
import { loadNotifications } from "./notifications";

const REFRESH_MS = 2 * 60 * 1000;
const MAX_READ = 300;
const storageKey = (userId) => `maharty-notif-read:${userId}`;

const getRead = (userId) => {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey(userId)));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
};

// إشعارات المستخدم + المقروء منها (محفوظ في المتصفح لكل مستخدم)
// routeKey: أي تنقل بين الصفحات يحدّث القائمة
export function useNotifications(user, routeKey) {
  const [state, setState] = useState({ items: [], failed: false, loaded: false });
  const [readIds, setReadIds] = useState(() => getRead(user._id));
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let stale = false;
    loadNotifications(user).then(({ items, failed }) => {
      if (stale) return;
      // لو التحديث فشل نسيب آخر قائمة ظاهرة
      setState((s) => (failed && s.items.length ? s : { items, failed, loaded: true }));
    });
    return () => {
      stale = true;
    };
  }, [user, routeKey, tick]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) reload();
    }, REFRESH_MS);
    return () => clearInterval(timer);
  }, [reload]);

  const markRead = (ids) => {
    const next = [...new Set([...getRead(user._id), ...ids])].slice(-MAX_READ);
    setReadIds(next);
    try {
      localStorage.setItem(storageKey(user._id), JSON.stringify(next));
    } catch {
      // التخزين مقفول: القراءة تتحفظ للجلسة دي بس
    }
  };

  const read = new Set(readIds);
  const items = state.items.map((n) => ({ ...n, unread: !read.has(n.id) }));

  return {
    items,
    unreadCount: items.filter((n) => n.unread).length,
    loading: !state.loaded,
    failed: state.failed,
    reload,
    markRead,
    markAllRead: () => markRead(items.map((n) => n.id)),
  };
}
