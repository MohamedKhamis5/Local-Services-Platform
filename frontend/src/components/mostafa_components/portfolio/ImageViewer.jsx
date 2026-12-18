/*
 * المكون (Component): ImageViewer
 * الوصف (Purpose): يدير رفع الصور أو معاينتها ويمنح المستخدم أدوات اختيارها وإزالتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): props: ImageViewer(project,onClose)؛ مكونات: ProjectImage؛ تفاعلات: onClick.
 */
import { LuX } from "react-icons/lu";
import ProjectImage from "./ProjectImage";


const ImageViewer = ({ project, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl p-5 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-[#111C2D] dark:text-slate-100">{project.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
          >
            <LuX />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {project.images.map((img, i) =>
          <ProjectImage key={i} image={img} index={i} className="h-80" />
          )}
        </div>
      </div>
    </div>);

};

export default ImageViewer;