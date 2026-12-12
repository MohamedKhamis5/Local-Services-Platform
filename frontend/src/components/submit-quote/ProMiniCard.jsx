import { FaStar } from "react-icons/fa";

// كارت صغير ببيانات الفني اللي بيقدم العرض
const ProMiniCard = ({ name, rating, jobs }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-4 flex items-center gap-3">
      <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#00658f] font-bold text-lg flex items-center justify-center">
        {name.charAt(0)}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800">{name}</span>
          <span className="text-[10px] bg-sky-100 text-[#00658f] px-2 py-0.5 rounded">فني معتمد</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-500">
          التقييم: <FaStar className="text-amber-400" /> {rating} ({jobs} مهمة منجزة)
        </div>
        <button type="button" className="text-[11px] text-[#00658f] cursor-pointer">
          تعديل ملف الحرفي وسابقة الأعمال
        </button>
      </div>
    </div>
  );
};

export default ProMiniCard;
