import { Link } from "react-router-dom";
export default function SupportCard() {
  return (
    <section className="bg-white p-6 rounded-3xl">
      <h2 className="font-bold">مساعدة وحل النزاعات</h2>
      <p>افتح الحجز واضغط على الإبلاغ عن مشكلة لإرسال التفاصيل للإدارة.</p>
      <Link className="text-sky-700" to="/provider-setup">
        عرض الحجوزات
      </Link>
    </section>
  );
}
