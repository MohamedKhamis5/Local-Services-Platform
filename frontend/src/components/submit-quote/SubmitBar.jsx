import { LuShieldCheck, LuSend } from "react-icons/lu";

// الشريط الأخير: حفظ كمسودة + إرسال
const SubmitBar = ({ onDraft, onSend, error }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-5">
      {error && (
        <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 mb-4">
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-between items-center gap-4">
        <span className="flex items-center gap-1.5 text-xs text-slate-600">
          <LuShieldCheck className="text-[#00658f]" />
          عرضك ملزم فقط بعد قبول العميل واعتماد الزيارة رسميا
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onDraft}
            className="bg-[#F0F3FF] text-slate-700 text-sm font-bold px-5 py-3 rounded-xl cursor-pointer hover:bg-sky-100"
          >
            حفظ كمسودة
          </button>
          <button
            type="button"
            onClick={onSend}
            className="flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-bold px-6 py-3 rounded-xl cursor-pointer"
          >
            <LuSend />
            إرسال عرض السعر للعميل الآن
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubmitBar;
