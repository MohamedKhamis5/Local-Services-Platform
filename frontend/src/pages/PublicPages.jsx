import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  LuWrench,
  LuZap,
  LuSnowflake,
  LuHammer,
  LuPaintbrush,
  LuShieldCheck,
  LuCircleCheck,
  LuArrowLeft,
} from "react-icons/lu";

const ALL_SERVICES = [
  {
    slug: "plumbing",
    title: "السباكة والتمديدات الصحية",
    desc: "كشف تسربات المياه، صيانة السخانات، تركيب الأدوات الصحية وتأسيس الشبكات.",
    icon: <LuWrench className="text-2xl text-sky-600" />,
  },
  {
    slug: "electricity",
    title: "الكهرباء والإنارة الذكية",
    desc: "إصلاح الأعطال المفاجئة، صيانة لوحات القواطع، وتركيب وحدات الإضاءة.",
    icon: <LuZap className="text-2xl text-amber-500" />,
  },
  {
    slug: "ac",
    title: "التكييف والتبريد",
    desc: "تنظيف وغسيل الوحدات، شحن الفريون، وصيانة أعطال التبريد لجميع الماركات.",
    icon: <LuSnowflake className="text-2xl text-cyan-600" />,
  },
  {
    slug: "carpentry",
    title: "النجارة والأثاث المنزلي",
    desc: "فك وتركيب الغرف، إصلاح الأبواب والنوافذ، وصيانة المطابخ الخشبية.",
    icon: <LuHammer className="text-2xl text-orange-600" />,
  },
  {
    slug: "paint",
    title: "الدهانات والديكورات",
    desc: "تجديد طلاء الحوائط، معالجة الرطوبة، وتنفيذ التشطيبات الحديثة.",
    icon: <LuPaintbrush className="text-2xl text-purple-600" />,
  },
  {
    slug: "devices",
    title: "صيانة الأجهزة المنزلية",
    desc: "صيانة الغسالات، الثلاجات، الأفران، والبوتاجازات بقطع غيار معتمدة.",
    icon: <LuWrench className="text-2xl text-emerald-600" />,
  },
];

export const ServicesExplorePage = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim().toLowerCase();

  const filtered = ALL_SERVICES.filter((srv) => {
    if (category && category !== "cooling") {
      if (srv.slug !== category) return false;
    } else if (category === "cooling" && srv.slug !== "ac") {
      return false;
    }
    if (query) {
      return (
        srv.title.toLowerCase().includes(query) ||
        srv.desc.toLowerCase().includes(query)
      );
    }
    return true;
  });

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="w-[92%] max-w-6xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              استكشاف خدمات الصيانة المنزلية
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              اختر التخصص المطلوب وابدأ باستقبال عروض الأسعار من فنيين معتمدين.
            </p>
          </div>
          {category && (
            <Link
              to="/services"
              className="text-xs font-bold text-[#0284c7] hover:underline"
            >
              عرض كل التخصصات
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((srv) => (
            <div
              key={srv.slug}
              className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center">
                  {srv.icon}
                </div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {srv.title}
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {srv.desc}
                </p>
              </div>
              <Link
                to="/create-request"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#025988] hover:bg-[#0369a1] text-white text-xs font-bold transition"
              >
                <span>اطلب الخدمة الآن</span>
                <LuArrowLeft />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AboutPage = () => (
  <div dir="rtl" className="min-h-screen bg-[#F8FAFC] py-12">
    <div className="w-[92%] max-w-4xl mx-auto bg-white rounded-3xl border border-slate-100 p-8 shadow-xs space-y-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284c7] text-xs font-bold">
        <LuShieldCheck />
        <span>منصة مهارتي للصيانة والخدمات المنزلية</span>
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
        نربطك بأمهر الفنيين المعتمدين بكل شفافية وأمان
      </h1>
      <p className="text-sm text-slate-600 leading-relaxed">
        توفر منصة مهارتي تجربة متكاملة لطلب خدمات الصيانة المنزلية، مقارنة
        عروض الأسعار التنافسية، وحجز المواعيد المناسبة مع تغطية الضمان الذهبي
        لمدة 30 يوماً على جودة التنفيذ.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {[
          "فنيون تم التحقق من هويتهم وخبرتهم",
          "عروض أسعار واضحة بدون رسوم خفية",
          "ضمان ذهبي 30 يوماً على الصيانة",
        ].map((item, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5 text-xs font-bold text-slate-800"
          >
            <LuCircleCheck className="text-emerald-600 text-base shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const JoinCraftsmanPage = () => (
  <div dir="rtl" className="min-h-screen bg-[#F8FAFC] py-12">
    <div className="w-[92%] max-w-3xl mx-auto bg-white rounded-3xl border border-slate-100 p-8 shadow-xs text-center space-y-5">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
        انضم كمهني معتمد وزد دخلك مع مهارتي
      </h1>
      <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
        استقبل طلبات الصيانة القريبة من منطقتك، قدّم عروض أسعارك بحرية، وابنِ
        ملف أعمال وتقييمات موثقة تجذب المزيد من العملاء.
      </p>
      <div className="pt-2">
        <Link
          to="/signup"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#ff6b00] hover:bg-[#e55f00] text-white text-sm font-extrabold transition"
        >
          <span>أنشئ حساب مهني الآن</span>
          <LuArrowLeft />
        </Link>
      </div>
    </div>
  </div>
);

export const FaqTermsPage = ({ mode = "faq" }) => (
  <div dir="rtl" className="min-h-screen bg-[#F8FAFC] py-12">
    <div className="w-[92%] max-w-4xl mx-auto bg-white rounded-3xl border border-slate-100 p-8 shadow-xs space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-900">
        {mode === "terms"
          ? "الشروط والأحكام وسياسة الضمان"
          : "الأسئلة الشائعة"}
      </h1>
      <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
        <div className="p-4 rounded-2xl bg-slate-50">
          <h3 className="font-extrabold text-slate-900 mb-1">
            كيف يعمل الضمان الذهبي لمدة 30 يوماً؟
          </h3>
          <p className="text-xs">
            في حال تكرار نفس العطل خلال 30 يوماً من إتمام الخدمة عبر المنصة،
            تلتزم مهارتي بإعادة فحص المشكلة وإصلاحها دون تكلفة إضافية.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50">
          <h3 className="font-extrabold text-slate-900 mb-1">
            متى يتم دفع قيمة الخدمة؟
          </h3>
          <p className="text-xs">
            تختار وسيلة الدفع المناسبة لك أثناء تأكيد الحجز، ولا يتم اعتماد
            اكتمال الطلب إلا بعد معاينتك للعمل وتأكيد الرضا.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const NotFoundPage = () => (
  <div
    dir="rtl"
    className="min-h-[70vh] bg-[#F8FAFC] flex flex-col items-center justify-center gap-4 p-6 text-center"
  >
    <h1 className="text-4xl font-extrabold text-[#025988]">404</h1>
    <p className="text-sm text-slate-600">عذراً، الصفحة المطلوبة غير موجودة.</p>
    <Link
      to="/"
      className="px-6 py-2.5 rounded-xl bg-[#025988] text-white text-xs font-bold"
    >
      العودة للرئيسية
    </Link>
  </div>
);