/*
 * المكون (Component): ProjectImage
 * الوصف (Purpose): يدير رفع الصور أو معاينتها ويمنح المستخدم أدوات اختيارها وإزالتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): props: ProjectImage(image,index,className).
 */
import { LuImage } from "react-icons/lu";
import { fileUrl } from "../../../config/locale";



const ProjectImage = ({ image, index, className }) => {

  const labelColor = index === 0 ? "bg-red-500" : "bg-[#00658f] dark:bg-[#0077a8]";

  return (
    <div className={"relative rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-700 " + className}>
      {image.url ?
      <img loading="lazy" decoding="async" src={fileUrl(image.url)} alt={image.label || "صورة المشروع"} className="w-full h-full object-cover" /> :

      <div className="w-full h-full flex items-center justify-center text-4xl text-slate-600 dark:text-slate-400">
          <LuImage />
        </div>
      }

      {image.label &&
      <span
        className={
        "absolute top-2 right-2 text-[10px] text-white px-2 py-0.5 rounded-md " + labelColor
        }
      >
          {image.label}
        </span>
      }
    </div>);

};

export default ProjectImage;