import { FaHistory } from "react-icons/fa";
import { CiCirclePlus } from "react-icons/ci";
import { Link } from "react-router-dom";
import { formatDate } from "../../../config/locale";

// بانر الترحيب — النص الديناميكي من الأرقام الحقيقية
const Bannar = ({ user, stats, area, loading }) => {
  const activeCount = stats?.activeCount ?? 0;
  const offersCount = stats?.pendingOffersCount ?? 0;
  const next = stats?.nextAppointment;
  const place = [area?.city || user?.city, area?.district].filter(Boolean).join("، ");
  const name = [user?.fname, user?.lname].filter(Boolean).join(" ");

  return (
    <div
      dir="rtl"
      className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 w-[92%] mx-auto mt-8 sm:mt-10 px-6 py-8 sm:px-12 sm:py-12 rounded-3xl overflow-hidden shadow-xl bg-[radial-gradient(circle_at_55%_40%,#0a76ad_0%,#0369a1_70%,#025988_100%)]"
    >
      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-[32%] w-48 h-48 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="relative z-10 flex flex-col items-start text-right max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/10 text-xs sm:text-sm text-white/95 mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span>حساب عميل موثق</span>
          {place && (
            <>
              <span className="w-1 h-1 rounded-full bg-white/70 shrink-0" />
              <span>{place}</span>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
          مرحبًا بك، {name || "يا فندم"} 👋
        </h1>

        {loading ? (
          <span className="block w-72 max-w-full h-4 rounded bg-white/25 animate-pulse" aria-label="جاري التحميل" />
        ) : (
          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            {activeCount || offersCount ? (
              <>
                لديك{" "}
                <span className="font-bold text-white underline decoration-orange-400 decoration-2 underline-offset-4">
                  {activeCount} {activeCount === 1 ? "طلب نشط" : "طلبات نشطة"}
                </span>{" "}
                و <span className="font-bold text-white">{offersCount} عروض أسعار جديدة</span> تنتظر مراجعتك.
                {next && ` أقرب زيارة: ${formatDate(next.date, { weekday: "long", day: "numeric", month: "long" })} — ${next.time}.`}
              </>
            ) : (
              "مفيش طلبات نشطة دلوقتي. أي عطل في البيت؟ انشر طلبك واستقبل عروض من فنيين معتمدين خلال دقايق."
            )}
          </p>
        )}
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
        <Link
          to="/create-request"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-950/20 transition"
        >
          <CiCirclePlus className="text-2xl stroke-[1.2]" />
          <span>طلب خدمة صيانة جديدة</span>
        </Link>
        <Link
          to="/orders"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/15 text-white font-semibold text-sm sm:text-base transition"
        >
          <FaHistory className="text-base" />
          <span>سجل الطلبات</span>
        </Link>
      </div>
    </div>
  );
};

export default Bannar;
