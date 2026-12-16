import { Link } from "react-router-dom";
import { Directory } from "./Directory";
export default function Home() {
  return (
    <div dir="rtl">
      <section className="bg-sky-50 text-center p-12 md:py-24">
        <h1 className="text-4xl font-bold leading-relaxed">
          أفضل الحرفيين والمهنيين في مدينتك
          <br />
          <span className="text-sky-600">بضغطة زر واحدة</span>
        </h1>
        <p className="my-5">اطلب صيانة، قارن العروض واحجز الموعد المناسب لك</p>
        <Link
          className="inline-block bg-orange-500 text-white font-bold rounded-xl px-6 py-3"
          to="/signup"
        >
          إنشاء حساب
        </Link>{" "}
        <Link className="p-4 text-sky-700" to="/login">
          تسجيل الدخول
        </Link>
      </section>
      <Directory home />
      <section className="text-center p-8">
        <h2 className="font-bold text-xl">كيف تعمل مهارتي؟</h2>
        <p>
          اختر خدمة بسعر ثابت أو انشر طلبًا • راجع التقييمات واتفق على الموعد •
          ادفع نقدًا وقيّم الخدمة
        </p>
      </section>
    </div>
  );
}
