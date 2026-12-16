import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="bg-slate-950 text-white p-7 flex gap-6 justify-center flex-wrap"
    >
      <strong>مهارتي</strong>
      <Link to="/">الرئيسية</Link>
      <Link to="/services">استكشاف الخدمات</Link>
      <details>
        <summary>المساعدة والشكاوى</summary>
        <p>
          افتح تفاصيل الحجز واضغط على الإبلاغ عن مشكلة لإرسال بلاغ إلى الإدارة.
        </p>
        <p>يتم الدفع نقدًا للمهني ويؤكد الطرفان التحصيل داخل الحجز.</p>
      </details>
    </footer>
  );
}
