import { FaHistory } from "react-icons/fa";
import { CiCirclePlus } from "react-icons/ci";

const Bannar = () => {
  return (
    <div className="">
      <div className=""></div>
      <div className="right-banner">
        <div className="authontication">
          <span className=""></span>
          حساب عميل موثق
          <span className=""></span>
          دمياط الضهرة
        </div>
        <p className="">مرحبا بك حسن تفاحه 👋</p>
        <p className="">
          لديك 3طلبات نشطة و 5 عروض أسعار جديدة تنتظر مراجعتك اليوم فنيونا
          المعتمدون جاهزون لخدمتك فورا
        </p>
      </div>
      <div className="left-banner">
        <button className="">
          <CiCirclePlus />
          طلب خدمه صيانه جديده
        </button>
        <button className="">
          <FaHistory />
          سجل المعاملات
        </button>
      </div>
    </div>
  );
};

export default Bannar;
