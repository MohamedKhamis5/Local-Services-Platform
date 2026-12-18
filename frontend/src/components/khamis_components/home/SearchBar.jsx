/*
 * المكون (Component): SearchBar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): hooks: useNavigate, useState؛ تفاعلات: onSubmit, onChange.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiMapPin, FiCalendar } from "react-icons/fi";
import { CITY_NAMES } from "../../../config/locale";

const today = () => new Date().toISOString().split("T")[0];


const SearchBar = () => {
  const navigate = useNavigate();
  const [service, setService] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (service.trim()) params.set("q", service.trim());
    if (city) params.set("city", city);
    if (date) params.set("date", date);
    const qs = params.toString();
    navigate(`/services${qs ? `?${qs}` : ""}`);
  };

  const field =
  "flex min-w-0 items-center gap-3 bg-[#f1f5fb] dark:bg-slate-800 rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 cursor-text focus-within:ring-2 focus-within:ring-sky-600/20 dark:focus-within:ring-sky-400/30 transition";
  const input =
  "min-w-0 w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:outline-none mt-0.5";

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="w-full max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-3 shadow-xl shadow-slate-200/60 dark:shadow-black/30"
    >
      <div className="flex flex-col lg:flex-row items-stretch gap-3">
        <label className={`${field} lg:flex-[1.3]`}>
          <FiSearch className="w-5 h-5 text-[#0c6c8d] dark:text-sky-400 shrink-0" />
          <span className="flex flex-col w-full text-right">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">الخدمة المطلوبة</span>
            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              placeholder="سباكة، كهربائي، تكييف..."
              className={input}
            />
          </span>
        </label>

        <label className={`${field} lg:flex-1`}>
          <FiMapPin className="w-5 h-5 text-[#0c6c8d] dark:text-sky-400 shrink-0" />
          <span className="flex flex-col w-full text-right">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">المدينة</span>
            <select value={city} onChange={(e) => setCity(e.target.value)} className={`${input} cursor-pointer`}>
              <option value="">كل المدن</option>
              {CITY_NAMES.map((c) =>
              <option key={c} value={c}>{c}</option>
              )}
            </select>
          </span>
        </label>

        <label className={`${field} lg:flex-1`}>
          <FiCalendar className="w-5 h-5 text-[#0c6c8d] dark:text-sky-400 shrink-0" />
          <span className="flex flex-col w-full text-right">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">الموعد المحدد</span>
            <input
              type="date"
              value={date}
              min={today()}
              onChange={(e) => setDate(e.target.value)}
              className={`${input} ${date ? "" : "text-slate-600 dark:text-slate-400"}`}
            />
          </span>
        </label>

        <button
          type="submit"
          className="w-full lg:w-auto lg:px-8 py-4 lg:py-0 bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold text-base rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
        >
          <FiSearch className="w-5 h-5" />
          <span>ابحث الآن</span>
        </button>
      </div>
    </form>);

};

export default SearchBar;