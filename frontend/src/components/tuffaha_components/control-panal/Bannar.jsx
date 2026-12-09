import { FaHistory } from "react-icons/fa";
import { CiCirclePlus } from "react-icons/ci";
// بصمه
// user => (city, email, fname, lname, phone)
// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش
// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش
// لسه الداتا مش مبروطه لحين الاكتمال كان معكم حسن تفاحه

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش


const Bannar = ({ user, log }) => {
  return (
    <div
      dir="rtl"
      className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 w-[92%] mx-auto mt-10 px-8 py-10 md:px-12 md:py-12 rounded-3xl overflow-hidden shadow-xl bg-[radial-gradient(circle_at_55%_40%,#0ea5e9_0%,#0369a1_70%,#025988_100%)]"
    >
      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-[32%] w-48 h-48 rounded-full bg-emerald-200/65 blur-3xl" />

      <div className="relative z-10 flex flex-col items-start text-right max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/10 text-xs sm:text-sm text-white/95 mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span>حساب عميل موثق</span>
          {log && user?.city && (
            <>
              <span className="w-1 h-1 rounded-full bg-white/70 shrink-0" />
              <span>{user.city}</span>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
          مرحباً بك،{" "}
          {log && user
            ? `${user.fname} ${user?.lname ?? ""}`.trim()
            : "يا فندم"}{" "}
          👋
        </h1>

        <p className="text-sm sm:text-base text-white/90 leading-relaxed">
          لديك{" "}
          <span className="font-bold text-white underline decoration-orange-400 decoration-2 underline-offset-4">
            3 طلبات نشطة
          </span>{" "}
          و <span className="font-bold text-white">5 عروض أسعار جديدة</span>{" "}
          تنتظر مراجعتك اليوم. فنيونا المعتمدون جاهزون لخدمتك فوراً.
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
        <button
          type="button"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#ff6b00] hover:bg-[#e55f00] text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-950/20 transition cursor-pointer"
        >
          <CiCirclePlus className="text-2xl stroke-[1.2]" />
          <span>طلب خدمة صيانة جديدة</span>
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/15 text-white font-semibold text-sm sm:text-base transition cursor-pointer"
        >
          <FaHistory className="text-base" />
          <span>سجل المعاملات</span>
        </button>
      </div>
    </div>
  );
};



// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش
// لسه الداتا مش مبروطه لحين الاكتمال كان معكم حسن تفاحه

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش
// لسه الداتا مش مبروطه لحين الاكتمال كان معكم حسن تفاحه

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش




// بصمه
export default Bannar;