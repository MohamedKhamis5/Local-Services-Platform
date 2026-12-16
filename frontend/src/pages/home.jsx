import { Link } from "react-router-dom";
import Banner from "../components/home components/Banner";
import ServicesSection from "../components/ServiceSection";
import HowWorks from "../components/home components/HowWorks";

export default function Home({ log, user }) {
  return (
    <div dir="rtl" className="mb-1 flex flex-col items-center">
      <Banner />
      <div className="flex gap-4 my-5 font-bold text-sky-700">
        {log ? (
          <Link
            to={
              user.role === "customer"
                ? "/create-request"
                : user.role === "provider"
                  ? "/browse-orders"
                  : "/admin"
            }
          >
            {user.role === "customer"
              ? "طلب خدمة جديدة"
              : user.role === "provider"
                ? "تصفح الطلبات"
                : "لوحة الإدارة"}
          </Link>
        ) : (
          <>
            <Link to="/signup">إنشاء حساب</Link>
            <Link to="/login">تسجيل الدخول</Link>
          </>
        )}
      </div>
      <ServicesSection />
      <HowWorks />
    </div>
  );
}
