import { useState } from "react";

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

const StatTile = ({
  icon: Icon,color,title,value,note,noteColor,}) => {
  const hasNote = note !== undefined;



  return (
    <div className="card p-4 flex items-center gap-3">
      <div
        className={
          "w-11 h-11 rounded-xl flex items-center justify-center text-xl " +
          color
        }
      >
        <Icon />
      </div>

      <div className={hasNote ? "flex-1" : undefined}>
        <div className="text-[11px] text-slate-500">
          {title}
        </div>

        {hasNote ? (
          <div className="flex items-end justify-between gap-2">
            <span className="text-3xl font-extrabold leading-9">
              {value}
            </span>

            <span className={"text-[10px] " + noteColor}>
              {note}
            </span>
          </div>
        ) : (
          <div className="text-3xl font-extrabold leading-9">
            {value}
          </div>
        )}
      </div>
    </div>
  );
};

const Modal = ({ onClose, card, children }) => {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className={card}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};
export { num, dash, useToast, StatTile, Modal };