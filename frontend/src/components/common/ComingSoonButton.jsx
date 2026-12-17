import { useEffect, useState } from "react";

// زر لميزة لم تُفعّل بعد (Google، المحادثة...) — يظهر "قريبًا" عند الضغط
export default function ComingSoonButton({ children, className = "", wrapperClass = "", message = "قريبًا", ...rest }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!shown) return undefined;
    const t = setTimeout(() => setShown(false), 2200);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <span className={`relative inline-flex ${wrapperClass}`}>
      <button type="button" onClick={() => setShown(true)} className={className} {...rest}>
        {children}
      </button>
      {shown && (
        <span
          role="status"
          className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-[11px] font-bold px-3 py-1.5 shadow-lg z-20"
        >
          {message}
        </span>
      )}
    </span>
  );
}
