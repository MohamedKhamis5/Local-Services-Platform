import { useState } from "react";
import { FiSearch, FiMapPin, FiCalendar } from "react-icons/fi";

const SearchBar = () => {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [schedule, setSchedule] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setService("");
    setLocation("");
    setSchedule("");
    console.log({ service, location, schedule });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto bg-white rounded-3xl p-3 shadow-xl shadow-slate-200/60"
    >
      <div className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-8">
        <label className="flex items-center gap-3 bg-[#f1f5fb] rounded-2xl px-4 py-3 lg:flex-[1.3] cursor-text focus-within:ring-2 focus-within:ring-sky-600/20 transition">
          <FiSearch className="w-5 h-5 text-[#0c6c8d] shrink-0" />
          <div className="flex flex-col w-full text-right">
            <span className="text-xs font-medium text-slate-500">
              الخدمة المطلوبة
            </span>
            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              placeholder="سباكة، كهربائي، تكييف..."
              className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none mt-0.5"
            />
          </div>
        </label>

        <label className="flex items-center gap-3 bg-[#f1f5fb] rounded-2xl px-4 py-3 lg:flex-1 cursor-text focus-within:ring-2 focus-within:ring-sky-600/20 transition">
          <FiMapPin className="w-5 h-5 text-[#0c6c8d] shrink-0" />
          <div className="flex flex-col w-full text-right">
            <span className="text-xs font-medium text-slate-500">
              المدينة أو الحي
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="دمياط - السنانية"
              className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none mt-0.5"
            />
          </div>
        </label>

        <label className="flex items-center gap-3 bg-[#f1f5fb] rounded-2xl px-4 py-3 lg:flex-1 cursor-text focus-within:ring-2 focus-within:ring-sky-600/20 transition">
          <FiCalendar className="w-5 h-5 text-[#0c6c8d] shrink-0" />
          <div className="flex flex-col w-full text-right">
            <span className="text-xs font-medium text-slate-500">
              الموعد المحدد
            </span>
            <input
              type="date"
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              placeholder="اليوم - في أقرب وقت"
              className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none mt-0.5 opacity-20"
            />
          </div>
        </label>

        <button
          type="submit"
          className="w-full lg:w-auto lg:px-8 py-4 lg:py-0 bg-[#f97316] hover:bg-[#ea580c] active:scale-[0.99] text-white font-bold text-base rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
        >
          <FiSearch className="w-5 h-5" />
          <span>ابحث الآن</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
