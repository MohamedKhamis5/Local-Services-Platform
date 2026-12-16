import { api } from "../../services/api";
import { useState } from "react";
import { LuMapPin } from "react-icons/lu";

// الكارت اللي فوق: الترحيب + زرار استقبال الطلبات + الإحصائيات
const WelcomeBar = ({ name, count, city, available, acceptance }) => {
  const [online, setOnline] = useState(available !== false);

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <div className="flex flex-wrap gap-2 mb-3 text-xs">
          <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            حساب مهني
          </span>
          <span className="flex items-center gap-1 bg-sky-50 text-[#006591] px-3 py-1 rounded-full">
            <LuMapPin />
            {city}
          </span>
        </div>

        <h1 className="text-2xl lg:text-3xl font-extrabold text-[#111C2D] mb-2">
          مرحبا يا م. {name} 👋
        </h1>

        <p className="text-slate-600">
          يتوفر حاليا{" "}
          <span className="font-bold text-[#006591]">{count} طلبا جديدا</span>{" "}
          بانتظار عروض أسعار تنافسية بالقرب منك.
        </p>
      </div>

      <div className="flex items-center gap-6 bg-[#F0F3FF] rounded-2xl p-4">
        <button
          type="button"
          onClick={async () => {
            try {
              await api("user/profile", "PATCH", { available: !online });
              setOnline(!online);
            } catch (e) {
              alert(e.message);
            }
          }}
          className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 cursor-pointer"
        >
          <span
            className={
              "w-2.5 h-2.5 rounded-full " +
              (online ? "bg-emerald-500" : "bg-slate-400")
            }
          ></span>
          <span className="text-sm font-semibold text-slate-700">
            استقبال الطلبات الفورية
          </span>
          <span
            className={
              "w-11 h-6 rounded-full p-0.5 flex transition-colors " +
              (online
                ? "bg-emerald-500 justify-end"
                : "bg-slate-300 justify-start")
            }
          >
            <span className="w-5 h-5 rounded-full bg-white shadow"></span>
          </span>
        </button>

        <div className="text-center">
          <div className="text-xs text-slate-500">العروض المقبولة</div>
          <div className="text-xl font-bold text-[#006591]">{acceptance}%</div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBar;
