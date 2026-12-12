import { LuGavel, LuCircleCheck } from "react-icons/lu";

const points = [
  "لا داعي للقلق بشأن تحصيل الأموال نقدا",
  "فريق وساطة وحل نزاعات محلي متواجد 24/7",
  "تحويل بنكي فوري بعد الإنجاز",
];

// كارت حماية الدفع المضمون
const PaymentProtection = () => {
  return (
    <div className="bg-[#F0F3FF] rounded-3xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#00658f] text-white flex items-center justify-center text-xl">
          <LuGavel />
        </div>
        <div>
          <div className="font-bold text-slate-800">حماية الدفع المضمون</div>
          <div className="text-[11px] text-[#00658f]">ضمان حقوق الحرفي والعميل</div>
        </div>
      </div>

      <p className="text-sm text-slate-600 leading-7 mb-3">
        يدفع العميل المبلغ مسبقا في محفظة الضمان الآمنة للمنصة قبل حضورك. تستلم
        مستحقاتك في حسابك البنكي مباشرة فور انتهاء العمل وتأكيد الرضا دون أي تأخير.
      </p>

      <ul className="flex flex-col gap-2">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-1.5 text-xs text-slate-600">
            <LuCircleCheck className="text-orange-500 shrink-0" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaymentProtection;
