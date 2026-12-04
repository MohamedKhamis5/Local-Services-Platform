import { Link } from "react-router-dom";
import {
  IoShieldCheckmarkOutline,
  IoHeadsetOutline,
  IoChatboxOutline,
  IoMailOutline,
  IoCardOutline,
  IoWalletOutline,
  IoCashOutline,
} from "react-icons/io5";
import logo from "../../public/Modern Handyman Services Icon.png";
const date = new Date();
const servicesLinks = [
  { to: "/services/plumbing", label: "سباكة وتمديدات صحية" },
  { to: "/services/electricity", label: "كهرباء وإنارة منزلية" },
  { to: "/services/ac", label: "صيانة وتكييف الهواء" },
  { to: "/services/painting", label: "أعمال دهان وتشطيبات" },
];

const quickLinks = [
  { to: "/about", label: "عن المنصة" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/terms", label: "الشروط والأحكام والخصوصية" },
  { to: "/join", label: "انضم إلينا كمهني" },
];

function Footer() {
  return (
    <footer dir="rtl" className="w-full bg-[#F2F5FC] text-slate-600 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-8">
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 w-fit">
              <img src={logo} alt="مهارتي" className="w-9 h-9 object-contain" />
              <span className="text-2xl font-bold text-[#006B96]">مهارتي</span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-500">
              مهارتي هي المنصة الرائدة لحجز أمهر الحرفيين ومقدمي الخدمات المحلية
              الموثوقين في منطقتك بسرعة وأمان وسهولة تامة.
            </p>

            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <IoShieldCheckmarkOutline
                size={18}
                className="text-slate-700 shrink-0"
              />
              <span>ضمان جودة وأمان بنسبة 100%</span>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-800 mb-4">
              الخدمات الشائعة
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#006B96] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-800 mb-4">
              روابط سريعة
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#006B96] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              تواصل معنا
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <IoHeadsetOutline
                  size={18}
                  className="text-slate-700 shrink-0"
                />
                <span>دعم العملاء: 55555</span>
              </li>
              <li className="flex items-center gap-2">
                <IoChatboxOutline
                  size={18}
                  className="text-slate-700 shrink-0"
                />
                <span>واتساب: 20101010101+</span>
              </li>
              <li className="flex items-center gap-2">
                <IoMailOutline size={18} className="text-slate-700 shrink-0" />
                <a
                  href="mailto:support@maharty.com"
                  className="hover:text-[#006B96] transition-colors"
                >
                  tuffaha@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200/80 pt-5 flex flex-col lg:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2.5">
            <span>وسائل الدفع المعتمدة:</span>
            <div className="flex items-center gap-2 text-slate-700">
              <IoCardOutline size={20} />
              <IoWalletOutline size={20} />
              <IoCashOutline size={20} />
            </div>
          </div>

          <p>© {date.getFullYear()} مهارتي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
