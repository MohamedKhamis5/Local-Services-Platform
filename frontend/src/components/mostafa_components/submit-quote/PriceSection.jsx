/*
 * المكون (Component): PriceSection
 * الوصف (Purpose): يعرض خيارات إدخال سعر العرض الذي يقدمه المهني للطلب.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: PriceSection(form,onChange,currency,fee)؛ مكونات: SectionTitle؛ تفاعلات: onChange.
 */
import { LuWrench, LuPackage, LuReceipt } from "react-icons/lu";
import SectionTitle from "./SectionTitle";


const PriceSection = ({ form, onChange, currency, fee }) => {
  const labor = Number(form.labor) || 0;
  const parts = Number(form.parts) || 0;
  const total = labor + parts;
  const net = total - total * fee / 100;

  const input =
  "bg-transparent outline-none w-full text-lg font-bold text-slate-800 dark:text-slate-200";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-6">
      <SectionTitle
        num="1"
        title="تسعير العرض وتفصيل التكاليف"
        subtitle="حدد أجور يدك بوضوح وتكلفة المواد إن لزم الأمر لزيادة فرص قبول العرض"
      >
        <span className="text-[11px] bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 px-2.5 py-1 rounded-full shrink-0">
          عمولة {fee}% على العميل
        </span>
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="flex justify-between text-sm mb-1.5">
            <label className="font-bold text-slate-800 dark:text-slate-200">
              أجور اليد والفحص ({currency}) <span className="text-red-500 dark:text-red-400">*</span>
            </label>
            <span className="text-xs text-slate-600 dark:text-slate-400">الجهد والصيانة</span>
          </div>
          <div className="flex items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3">
            <LuWrench className="text-slate-500 dark:text-slate-400" />
            <input aria-label="أجور اليد والفحص"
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
            <label className="font-bold text-slate-800 dark:text-slate-200">
              تكلفة قطع الغيار التقديرية (اختياري)
            </label>
            <span className="text-xs text-slate-600 dark:text-slate-400">أصلية بالفاتورة</span>
          </div>
          <div className="flex items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3">
            <LuPackage className="text-slate-500 dark:text-slate-400" />
            <input aria-label="تكلفة قطع الغيار التقديرية (اختياري)"
            type="number"
            min="0"
            value={form.parts}
            onChange={(e) => onChange("parts", e.target.value)}
            className={input}
            />
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-300 mb-4 cursor-pointer">
        <input
          type="checkbox"
          checked={form.invoice}
          onChange={(e) => onChange("invoice", e.target.checked)}
          className="w-4 h-4 cursor-pointer"
        />
        أتعهد بتقديم الفواتير الرسمية لقطع الغيار المشتراة وضمان أصالتها عند طلب العميل
      </label>

      <div className="flex flex-wrap justify-between items-center gap-4 bg-sky-50 dark:bg-sky-500/10 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#00658f] dark:bg-[#0077a8] text-white flex items-center justify-center text-xl">
            <LuReceipt />
          </div>
          <div>
            <div className="text-xs text-slate-600 dark:text-slate-400">المجموع النهائي المعروض للعميل</div>
            <div>
              <span className="text-4xl font-extrabold text-[#111C2D] dark:text-slate-100">{total}</span>{" "}
              <span className="text-sm font-bold text-[#00658f] dark:text-sky-400">{currency}</span>
            </div>
          </div>
        </div>

        <div className="text-left">
          <div className="text-xs text-slate-600 dark:text-slate-400">صافي مستحقاتك بعد إتمام العمل:</div>
          <div className="text-xs text-slate-600 dark:text-slate-400">
            <span className="text-lg font-bold text-orange-700 dark:text-orange-400">{net.toFixed(2)}</span>{" "}
            (رسوم خدمة {fee}%)
          </div>
        </div>
      </div>
    </div>);

};

export default PriceSection;