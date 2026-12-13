// بيانات تجريبية لصفحة إدارة الخدمات الثابتة (لحد ما نربطها بالباك إند)

export const serviceCategories = [
  { key: "cooling", name: "تكييف وتبريد" },
  { key: "plumbing", name: "سباكة وصحية" },
  { key: "electricity", name: "كهرباء وإنارة" },
];

const fixedServices = [
  {
    id: 1,
    title: "تنظيف وصيانة مكيف سبليت 24 وحدة مع فحص الفريون",
    description:
      "غسيل كيميائي داخلي وخارجي كامل بالضغط العالي، فحص ضغط غاز الفريون، تعقيم الفلاتر وإزالة الروائح العالقة.",
    category: "cooling",
    price: 180,
    duration: 45,
    warranty: 30,
    bookings: 24,
    includes: ["أجور اليد الفنية", "غسيل الفلاتر المعقم", "قياس ضغط الغاز"],
    active: true,
  },
  {
    id: 2,
    title: "كشف وإصلاح تسريب مياه الصنبور وتغيير الليات",
    description:
      "معالجة تسريبات خلاطات المطابخ والمغاسل، استبدال ليات التوصيل المرنة بقطع إيطالية معتمدة مع العزل الحراري والمائي.",
    category: "plumbing",
    price: 120,
    duration: 30,
    warranty: 30,
    bookings: 15,
    includes: ["فحص مصادر التسريب", "تركيب الليات الجديدة", "شريط التيفلون العازل"],
    active: true,
  },
  {
    id: 3,
    title: "فحص وتغيير قاطع كهربائي رئيسي",
    description:
      "فحص الأحمال الكهربائية للوحة التوزيع، استبدال القواطع التالفة بقواطع أصلية معتمدة من هيئة المواصفات.",
    category: "electricity",
    price: 150,
    duration: 40,
    warranty: 60,
    bookings: 9,
    includes: ["كشف الحمل الأمبيري", "تركيب وتثبيت القاطع", "فحص التأريض الآمن"],
    active: true,
  },
  {
    id: 4,
    title: "تأسيس نقطة غسالة ملابس جديدة مع التوصيلات",
    description:
      "تمديد خط تغذية مياه باردة، ومخرج تصريف عازل للروائح الكريهة مع محبس زاوية نحاسي عالي الجودة.",
    category: "plumbing",
    price: 250,
    duration: 90,
    warranty: 30,
    bookings: 0,
    includes: ["تركيب محبس زاوية", "توصيل مجرى الصرف", "تجربة ضغط المياه"],
    active: false,
  },
  {
    id: 5,
    title: "تركيب مكيف سبليت جديد حتى 24 ألف وحدة",
    description:
      "تركيب الوحدة الداخلية والخارجية مع تمديد مواسير النحاس حتى 3 متر، وتفريغ الهواء وتشغيل تجريبي.",
    category: "cooling",
    price: 350,
    duration: 120,
    warranty: 90,
    bookings: 11,
    includes: ["تركيب الوحدتين", "مواسير نحاس 3 متر", "تشغيل تجريبي"],
    active: true,
  },
  {
    id: 6,
    title: "تسليك مجاري المطبخ والحمام بالماكينة",
    description:
      "تسليك الانسدادات الكاملة والجزئية بماكينة سوستة احترافية مع تنظيف المواسير من الدهون المتراكمة.",
    category: "plumbing",
    price: 100,
    duration: 45,
    warranty: 15,
    bookings: 19,
    includes: ["تسليك بالماكينة", "تنظيف الجيوب", "اختبار التصريف"],
    active: true,
  },
];

export default fixedServices;
