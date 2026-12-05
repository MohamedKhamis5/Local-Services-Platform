import { MdVerified, MdOutlineVerifiedUser } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import SearchBar from "./SearchBar";
const Banner = () => {
  return (
    <div className="bg-[#F0F3FF] flex flex-col gap-6 lg:gap-12 items-center w-full p-4 lg:p-12">
      <div className="flex gap-3 p-1.5 items-center text-[11px] w-[90%] lg:p-3 lg:text-[14px] lg:gap-6 bg-white rounded-3xl">
        <span>
          <MdVerified color="#FD761A" size={16} />
        </span>

        <p className="text-[#006591] font-semibold">
          المنصة الأولى المعتمدة لخدمات الصيانة والمهن المنزلية
        </p>
      </div>
      <div >
        <h1 className="text-[#111C2D] font-extrabold text-2xl lg:text-4xl text-center lg:mb-5">
          أفضل الحرفيين والمهنيين في مدينتك..
        </h1>
        <h2 className="text-[#006591] lg:text-4xl font-extrabold text-2xl text-center">
          بضغطة زر واحدة
        </h2>
      </div>
      <p className="text-[#3E4850] font-medium text-sm lg:text-lg text-center">
        احجز خدمات الصيانة المنزلية، السباكة، الكهرباء، والنجارة مع ضمان الجودة
        وسرعة الإنجاز والأسعار الشفافة عبر آلاف المهنيين المعتمدين.
      </p>
      <SearchBar />
      <div className="flex flex-col lg:flex-row  items-center lg:justify-center gap-4 lg:gap-8">
        {/* هنجيب هنا عدد المهنيين لما نعملهم الاسكيما */}
        <p className="flex gap-2 items-center">
          <span className="">
            <FaUserFriends color="#006591" size={18} />
          </span>
          <span className="text-[#111C2D] text-base">+15000</span>
          <span className="text-[#3E4850] text-sm"> مهني معتمد ومفحوص</span>
        </p>
        <p className="flex gap-2 items-center">
          <span className="">
            <FaStar color="#FD761A" size={18} />
          </span>
          <span className="text-[#111C2D] text-base">98%</span>
          <span className="text-[#3E4850] text-sm"> معدل رضا العملاء</span>
        </p>
        <p className="flex gap-2 items-center">
          <span className="">
            <MdOutlineVerifiedUser color="#006591" size={18} />
          </span>
          <span className="text-[#111C2D] text-base">ضمان مهارتي</span>{" "}
          <span className="text-[#3E4850] text-sm">
            {" "}
            لمدة 30 يوماً على العمل
          </span>
        </p>
      </div>
    </div>
  );
};

export default Banner;
