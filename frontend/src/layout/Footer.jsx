import { Link } from "react-router-dom";
import {
  IoShieldCheckmarkOutline,
  IoHeadsetOutline,
  IoChatboxOutline,
  IoMailOutline,
  IoCardOutline,
  IoWalletOutline,
  IoCashOutline } from
"react-icons/io5";
import logo from "../assets/logo.webp";
import { CATEGORIES } from "../config/categories";
import { SUPPORT_PHONE, SUPPORT_WHATSAPP, SUPPORT_EMAIL, PHONE_URL, WHATSAPP_URL } from "../config/contact";
const date = new Date();

const servicesLinks = CATEGORIES.filter((c) =>
["plumbing", "electricity", "cooling", "paint"].includes(c.key)
).map((c) => ({ to: `/services/${c.key}`, label: c.label }));

const quickLinks = [
{ to: "/about", label: "عن المنصة" },
{ to: "/faq", label: "الأسئلة الشائعة" },
{ to: "/terms", label: "الشروط والأحكام والخصوصية" },
{ to: "/join", label: "انضم إلينا كمهني" }];


function Footer() {
  return (
    <footer dir="rtl" className="w-full bg-[#F2F5FC] dark:bg-slate-950 text-slate-600 dark:text-slate-300 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 pb-8">
          <div className="sm:col-span-2 lg:col-span-1 space-y-4 min-w-0">
            <Link to="/" className="flex items-center gap-2.5 w-fit">
              <img src={logo} alt="" width="192" height="184" loading="lazy" className="w-9 h-9 object-contain dark:bg-[radial-gradient(circle_closest-side_at_50%_46%,#e2e8f0_56%,transparent_60%)]" />
              <span className="text-2xl font-bold text-[#006B96] dark:text-sky-400">مهارتي</span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              مهارتي هي المنصة الرائدة لحجز أمهر الحرفيين ومقدمي الخدمات المحلية
              الموثوقين في منطقتك بسرعة وأمان وسهولة تامة.
            </p>

            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <IoShieldCheckmarkOutline size={18} className="text-slate-700 dark:text-slate-300 shrink-0" />
              <span>ضمان جودة وأمان بنسبة 100%</span>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">الخدمات الشائعة</h2>
            <ul className="space-y-2.5 text-sm">
              {servicesLinks.map((link) =>
              <li key={link.to}>
                  <Link to={link.to} className="hover:text-[#006B96] dark:hover:text-sky-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">روابط سريعة</h2>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) =>
              <li key={link.to}>
                  <Link to={link.to} className="hover:text-[#006B96] dark:hover:text-sky-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1 min-w-0">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">تواصل معنا</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start sm:items-center gap-2 min-w-0">
                <IoHeadsetOutline size={18} className="text-slate-700 dark:text-slate-300 shrink-0" />
                <a href={PHONE_URL} className="min-w-0 break-words hover:text-[#006B96] dark:hover:text-sky-300 transition-colors">دعم العملاء: <bdi dir="ltr">{SUPPORT_PHONE}</bdi></a>
              </li>
              <li className="flex items-start sm:items-center gap-2 min-w-0">
                <IoChatboxOutline size={18} className="text-slate-700 dark:text-slate-300 shrink-0" />
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="min-w-0 break-words hover:text-[#006B96] dark:hover:text-sky-300 transition-colors">واتساب: <bdi dir="ltr">{SUPPORT_WHATSAPP}</bdi></a>
              </li>
              <li className="flex items-start sm:items-center gap-2 min-w-0">
                <IoMailOutline size={18} className="text-slate-700 dark:text-slate-300 shrink-0" />
                <a href={`mailto:${SUPPORT_EMAIL}`} className="min-w-0 break-all hover:text-[#006B96] dark:hover:text-sky-300 transition-colors">
                  <bdi dir="ltr">{SUPPORT_EMAIL}</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200/80 dark:border-slate-700 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span>وسائل الدفع المعتمدة:</span>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <IoCardOutline size={20} />
              <IoWalletOutline size={20} />
              <IoCashOutline size={20} />
            </div>
          </div>
          <p>© {date.getFullYear()} مهارتي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>);

}
export default Footer;