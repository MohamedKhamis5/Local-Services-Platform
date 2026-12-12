import { LuLightbulb } from "react-icons/lu";

// كارت "كيف تضمن قبول عرضك؟" + نسبة فرصة القبول
const TipsCard = ({ budgetMin, budgetMax, total, currency, chance }) => {
  const tips = [
    {
      title: "سعر منافس ومطابق لميزانية العميل",
      text:
        "العميل اقترح " + budgetMin + " - " + budgetMax + " " + currency +
        ". عرضك الحالي (" + total + " " + currency + ")" +
        (total >= budgetMin && total <= budgetMax ? " يقع في النطاق المثالي." : " خارج النطاق المقترح."),
    },
    {
      title: "الالتزام بموعد الحضور المحدد",
      text: "تأكيد توفرك في الموعد المطلوب يمنحك أولوية الظهور في قائمة العروض للعميل.",
    },
    {
      title: "تفصيل ما يشمله السعر كتابيا",
      text: "ذكر جودة قطع الغيار وفحص ضغط الماء يزيل أي شكوك لدى العميل بوجود تكاليف مخفية.",
    },
    {
      title: "تقديم ضمان صيانة ملموس",
      text: "العروض التي تشتمل على ضمان 30 يوما أو أكثر تحقق نسبة موافقة تفوق 85%.",
    },
  ];

  let label = "ضعيفة";
  if (chance >= 80) label = "ممتازة";
  else if (chance >= 60) label = "جيدة";

  return (
    <div className="bg-white rounded-3xl shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00658f] flex items-center justify-center text-xl">
          <LuLightbulb />
        </div>
        <div>
          <div className="font-bold text-slate-800">كيف تضمن قبول عرضك؟</div>
          <div className="text-[11px] text-slate-500">معايير اختيار العملاء في مهارتي</div>
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-5">
        {tips.map((t, i) => (
          <div key={t.title} className="flex gap-2">
            <span className="w-5 h-5 rounded-full bg-sky-50 text-[#00658f] text-[11px] font-bold flex items-center justify-center shrink-0">
              {i + 1}
            </span>
            <div>
              <div className="text-sm font-bold text-slate-800">{t.title}</div>
              <p className="text-[11px] text-slate-500 leading-relaxed">{t.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#F0F3FF] rounded-xl p-3">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-600">فرصة قبول هذا العرض:</span>
          <span className="font-bold text-[#00658f]">
            {label} ({chance}%)
          </span>
        </div>
        <div className="h-2 rounded-full bg-white overflow-hidden">
          <div className="h-2 rounded-full bg-sky-500" style={{ width: chance + "%" }}></div>
        </div>
      </div>
    </div>
  );
};

export default TipsCard;
