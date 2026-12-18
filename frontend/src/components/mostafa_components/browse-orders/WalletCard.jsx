/*
 * المكون (Component): WalletCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /browse-orders
 * نقاط مهمة للشرح (Key Notes): props: WalletCard(wallet,currency)؛ hooks: useState؛ تفاعلات: onClick.
 */
import { useState } from "react";
import { LuWallet } from "react-icons/lu";

const money = (n) => Number(n || 0).toLocaleString("ar-EG", { maximumFractionDigits: 2 });


const WalletCard = ({ wallet, currency }) => {
  const [note, setNote] = useState("");
  const percent = wallet.offersLimit ?
  Math.min(100, wallet.offersUsed / wallet.offersLimit * 100) :
  0;
  const soon = (text) => setNote(text);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-5">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 flex items-center justify-center text-xl">
            <LuWallet />
          </div>
          <div>
            <div className="font-bold text-slate-800 dark:text-slate-200">محفظتي وأرباحي</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              بعد خصم عمولة المنصة {wallet.feePercent ?? 5}%
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => soon("سجل المعاملات قريبًا")}
          className="text-xs text-[#00658f] dark:text-sky-400 cursor-pointer"
        >
          السجل
        </button>
      </div>

      <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-2xl p-4 mb-4">
        <div className="text-xs text-slate-600 dark:text-slate-400">الرصيد المتاح:</div>
        <div className="my-2">
          <span className="text-4xl font-extrabold text-[#111C2D] dark:text-slate-100">
            {money(wallet.balance)}
          </span>{" "}
          <span className="text-sm text-[#00658f] dark:text-sky-400">{currency}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400">أرباح هذا الأسبوع:</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
            + {money(wallet.weekEarnings)} {currency}
          </span>
        </div>
        {wallet.pending > 0 &&
        <div className="flex justify-between text-xs mt-1">
            <span className="text-slate-600 dark:text-slate-400">بانتظار تأكيد العملاء:</span>
            <span className="text-amber-700 dark:text-amber-400 font-semibold">
              {money(wallet.pending)} {currency}
            </span>
          </div>
        }
      </div>

      <div className="flex justify-between text-xs mb-2">
        <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          عروض أسعار نشطة بانتظار الرد:
        </span>
        <span className="font-bold text-orange-700 dark:text-orange-500">{wallet.activeOffers} عروض</span>
      </div>

      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
        <div
          className="h-2 rounded-full bg-orange-500"
          style={{ width: percent + "%" }}
        ></div>
      </div>

      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 mb-4">
        <span>
          الحد اليومي للعروض ({wallet.offersUsed} من {wallet.offersLimit})
        </span>
        
        <button
          type="button"
          onClick={() => soon("ترقية الحد اليومي قريبًا")}
          className="text-[#00658f] dark:text-sky-400 cursor-pointer"
        >
          ترقية الحد +
        </button>
      </div>

      <button
        type="button"
        onClick={() => soon("تحويل الرصيد للحساب البنكي أو المحفظة قريبًا")}
        className="w-full bg-[#00658f] dark:bg-[#0077a8] hover:bg-[#00537a] dark:hover:bg-[#00537a] text-white text-sm font-semibold py-3 rounded-xl cursor-pointer"
      >
        طلب تحويل الرصيد
      </button>

      {note && <p className="text-[11px] text-center text-orange-700 dark:text-orange-400 mt-2">{note}</p>}
    </div>);

};

export default WalletCard;