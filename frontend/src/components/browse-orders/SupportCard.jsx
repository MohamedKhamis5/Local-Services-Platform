import { LuHeadset, LuMessageSquare, LuPhone } from "react-icons/lu";

// كارت الدعم الفني (آخر حاجة في الجنب)
const SupportCard = () => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-5">
      <div className="flex items-center gap-2 font-bold text-slate-800 mb-1">
        <LuHeadset className="text-[#00658f] text-lg" />
        محتاج مساعدة؟
      </div>
      <p className="text-xs text-slate-500 mb-4">
        فريق الدعم المخصص للشركاء متاح لمساعدتك فورا.
      </p>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="flex items-center justify-center gap-1.5 bg-sky-50 text-[#00658f] text-xs font-semibold py-2.5 rounded-xl cursor-pointer"
        >
          <LuMessageSquare />
          محادثة الدعم
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-1.5 bg-[#F0F3FF] text-slate-700 text-xs font-semibold py-2.5 rounded-xl cursor-pointer"
        >
          <LuPhone />
          الاتصال الهاتفي
        </button>
      </div>
    </div>
  );
};

export default SupportCard;
