import { NavLink } from "react-router-dom";
import logo from "../../public/Modern Handyman Services Icon.png";
import { IoMoonOutline, IoSearchOutline } from "react-icons/io5";
import { IoMdNotificationsOutline, IoMdArrowDropdown } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { useEffect,useState } from "react";
import {Link} from 'react-router-dom'
const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/services", label: "استكشاف الخدمات" },
  { to: "/about", label: "عن مهارتي" },
  { to: "/join", label: "انضم كمهني" },
];

 function Header({log,user}) {
  const navClass = ({ isActive }) =>
    `text-sm lg:text-[15px] whitespace-nowrap transition-colors ${
      isActive
        ? "font-bold text-[#006B96]"
        : "font-medium text-slate-700 hover:text-[#006B96]"
    }`;
  const fullname = user.fname + " " + user.lname;
  if(log){

  return (
    <header className="w-full bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-0 lg:h-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center justify-between lg:contents">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 shrink-0 lg:order-1"
          >
            <img src={logo} alt="مهارتي" className="w-18 h-18 object-contain" />
            <div className="leading-tight">
              <p className="text-xl lg:text-2xl font-bold text-[#006B96]">
                مهارتي
              </p>
              <p className="text-[11px] text-slate-500">
                خدمات الصيانة والمهن المنزلية
              </p>
            </div>
          </NavLink>

          <button className="flex items-center gap-2 shrink-0 cursor-pointer lg:order-4">
            <CgProfile size={20} color="gray" />
            <span className="text-sm font-semibold text-slate-700">{fullname}</span>
            <IoMdArrowDropdown size={13} />
          </button>
        </div>

        <nav className="flex items-center justify-between lg:justify-center lg:gap-8  lg:order-2">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-between lg:flex-row-reverse gap-4 lg:order-3">
          <button className="flex-1 lg:flex-none bg-[#00A8E8] hover:bg-[#0095CE] text-white font-semibold text-sm px-5 py-2.5 rounded-xl cursor-pointer">
            طلب خدمة سريعة
          </button>

          <div className="flex items-center gap-4 text-slate-600 lg:flex-row-reverse">
            <button className="relative cursor-pointer">
              <IoMdNotificationsOutline size={18} />
              <span className="absolute -top-0.5 -left-0.5 w-2 h-2 rounded-full bg-orange-500" />
            </button>

            <button className="cursor-pointer">
              <IoMoonOutline size={18} />
            </button>

            <button className="cursor-pointer">
              <IoSearchOutline size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}else{
  return(
    <header className="w-full bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-0 lg:h-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center justify-between lg:contents">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 shrink-0 lg:order-1"
          >
            <img src={logo} alt="مهارتي" className="w-18 h-18 object-contain" />
            <div className="leading-tight">
              <p className="text-xl lg:text-2xl font-bold text-[#006B96]">
                مهارتي
              </p>
              <p className="text-[11px] text-slate-500">
                خدمات الصيانة والمهن المنزلية
              </p>
            </div>
          </NavLink>

          <button className="flex items-center gap-2 shrink-0 cursor-pointer lg:order-4">
            <Link className="text-sm font-semibold text-slate-700" to='/login'>سجل دخول</Link>
          </button>
        </div>

        <nav className="flex items-center justify-between lg:justify-center lg:gap-8  lg:order-2">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-between lg:flex-row-reverse gap-4 lg:order-3">
          <button className="flex-1 lg:flex-none bg-[#00A8E8] hover:bg-[#0095CE] text-white font-semibold text-sm px-5 py-2.5 rounded-xl cursor-pointer">
            طلب خدمة سريعة
          </button>

          <div className="flex items-center gap-4 text-slate-600 lg:flex-row-reverse">
            <button className="relative cursor-pointer">
              <IoMdNotificationsOutline size={18} />
              <span className="absolute -top-0.5 -left-0.5 w-2 h-2 rounded-full bg-orange-500" />
            </button>

            <button className="cursor-pointer">
              <IoMoonOutline size={18} />
            </button>

            <button className="cursor-pointer">
              <IoSearchOutline size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
}
export default Header;