/*
 * المكون (Component): useToast
 * الوصف (Purpose): يوفر Hook لإدارة إشعار مؤقت يعرض رسالة ثم يخفيها تلقائيًا.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/users
 * نقاط مهمة للشرح (Key Notes): hooks: useState.
 */
import { useState } from "react";


const useToast = () => {
  const [msg, setMsg] = useState("");

  const show = (text) => {
    setMsg(text);

    setTimeout(() => setMsg(""), 2500);
  };

  const box = msg ?
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-slate-700 text-white text-sm rounded-xl px-5 py-3 z-[70]">
      {msg}
    </div> :
  null;

  return [box, show];
};

export { useToast };