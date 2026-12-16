import { Link } from "react-router-dom";
export default function WalletCard({ wallet, currency }) {
  return (
    <aside className="bg-white rounded-3xl p-6 leading-loose">
      <h2 className="font-bold">إجمالي المحصّل للأعمال المكتملة</h2>
      <strong className="text-3xl text-sky-700">
        {wallet.balance} {currency}
      </strong>
      <p>
        آخر ٧ أيام • {wallet.weekEarnings} {currency}
      </p>
      <p>عروض بانتظار الرد • {wallet.activeOffers}</p>
      <Link className="text-orange-600" to="/notifications">
        سجل العروض والحجوزات
      </Link>
    </aside>
  );
}
