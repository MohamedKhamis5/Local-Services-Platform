import { LuWallet } from "react-icons/lu";

// كارت المحفظة والأرباح (في الجنب)
const WalletCard = ({ wallet, currency }) => {
  const percent = (wallet.offersUsed / wallet.offersLimit) * 100;

  return (
    <div className="bg-white rounded-3xl shadow-sm p-5">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00658f] flex items-center justify-center text-xl">
            <LuWallet />
          </div>
          <div>
            <div className="font-bold text-slate-800">محفظتي وأرباح اليوم</div>
            <div className="text-[11px] text-slate-500">محدثة بشكل لحظي</div>
          </div>
        </div>
        <button type="button" className="text-xs text-[#00658f] cursor-pointer">
          السجل
        </button>
      </div>

      <div className="bg-[#F0F3FF] rounded-2xl p-4 mb-4">
        <div className="text-xs text-slate-500">الرصيد المتاح للسحب الفوري:</div>
        <div className="my-2">
          <span className="text-4xl font-extrabold text-[#111C2D]">
            {wallet.balance.toLocaleString("en-US")}
          </span>{" "}
          <span className="text-sm text-[#00658f]">{currency}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">أرباح مهام هذا الأسبوع:</span>
          <span className="text-emerald-600 font-semibold">
            + {wallet.weekEarnings.toLocaleString("en-US")} {currency}
          </span>
        </div>
      </div>

      <div className="flex justify-between text-xs mb-2">
        <span className="flex items-center gap-1.5 text-slate-700">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          عروض أسعار نشطة قيد التفاوض:
        </span>
        <span className="font-bold text-orange-500">{wallet.activeOffers} عروض</span>
      </div>

      <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-2">
        <div
          className="h-2 rounded-full bg-orange-500"
          style={{ width: percent + "%" }}
        ></div>
      </div>

      <div className="flex justify-between text-[11px] text-slate-500 mb-4">
        <span>
          الحد اليومي للعروض ({wallet.offersUsed} من {wallet.offersLimit})
        </span>
        <button type="button" className="text-[#00658f] cursor-pointer">
          ترقية الحد +
        </button>
      </div>

      <button
        type="button"
        className="w-full bg-[#00658f] hover:bg-[#00537a] text-white text-sm font-semibold py-3 rounded-xl cursor-pointer"
      >
        طلب تحويل الرصيد إلى الحساب البنكي
      </button>
    </div>
  );
};

export default WalletCard;
