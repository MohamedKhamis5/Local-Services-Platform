import { LuWrench, LuPackage, LuReceipt } from "react-icons/lu";
import SectionTitle from "./SectionTitle";

// القسم 1: تسعير العرض
const PriceSection = ({ form, onChange, currency, fee }) => {
  const labor = Number(form.labor) || 0;
  const parts = Number(form.parts) || 0;
  const total = labor + parts;
  const net = total - (total * fee) / 100;

  const input =
    "bg-transparent outline-none w-full text-lg font-bold text-slate-800";

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">
      <SectionTitle
        num="1"
        title="تسعير العرض وتفصيل التكاليف"
        subtitle="حدد أجور يدك بوضوح وتكلفة المواد إن لزم الأمر لزيادة فرص قبول العرض"
      >
        <span className="text-[11px] bg-sky-50 text-[#00658f] px-2.5 py-1 rounded-full shrink-0">
          عمولة {fee}% على العميل
        </span>
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="flex justify-between text-sm mb-1.5">
            <label className="font-bold text-slate-800">
              أجور اليد والفحص ({currency}) <span className="text-red-500">*</span>
            </label>
            <span className="text-xs text-slate-400">الجهد والصيانة</span>
          </div>
          <div className="flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3">
            <LuWrench className="text-slate-500" />
            <input
              type="number"
              min="0"
              value={form.labor}
              onChange={(e) => onChange("labor", e.target.value)}
              className={input}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1.5">
            <label className="font-bold text-slate-800">
              تكلفة قطع الغيار التقديرية (اختياري)
            </label>
            <span className="text-xs text-slate-400">أصلية بالفاتورة</span>
          </div>
          <div className="flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3">
            <LuPackage className="text-slate-500" />
            <input
              type="number"
              min="0"
              value={form.parts}
              onChange={(e) => onChange("parts", e.target.value)}
              className={input}
            />
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3 text-sm text-slate-700 mb-4 cursor-pointer">
        <input
          type="checkbox"
          checked={form.invoice}
          onChange={(e) => onChange("invoice", e.target.checked)}
          className="w-4 h-4 cursor-pointer"
        />
        أتعهد بتقديم الفواتير الرسمية لقطع الغيار المشتراة وضمان أصالتها عند طلب العميل
      </label>

      <div className="flex flex-wrap justify-between items-center gap-4 bg-sky-50 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#00658f] text-white flex items-center justify-center text-xl">
            <LuReceipt />
          </div>
          <div>
            <div className="text-xs text-slate-500">المجموع النهائي المعروض للعميل</div>
            <div>
              <span className="text-4xl font-extrabold text-[#111C2D]">{total}</span>{" "}
              <span className="text-sm font-bold text-[#00658f]">{currency}</span>
            </div>
          </div>
        </div>

        <div className="text-left">
          <div className="text-xs text-slate-500">صافي مستحقاتك بعد إتمام العمل:</div>
          <div className="text-xs text-slate-500">
            <span className="text-lg font-bold text-orange-600">{net.toFixed(2)}</span>{" "}
            (رسوم خدمة {fee}%)
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceSection;
