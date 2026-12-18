/*
 * المكون (Component): ProjectCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): props: ProjectCard(project,categoryName,onEdit,onDelete,onView)؛ مكونات: ProjectImage؛ تفاعلات: onClick.
 */
import {
  LuMapPin,
  LuCalendar,
  LuTimer,
  LuPencil,
  LuTrash2,
  LuExternalLink } from
"react-icons/lu";
import ProjectImage from "./ProjectImage";
import { badgeColors } from "../../../data/portfolio";


const ProjectCard = ({ project, categoryName, onEdit, onDelete, onView }) => {

  const cover = project.images.slice(0, 2);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm overflow-hidden flex flex-col">
      <div className="flex gap-1 p-1.5 bg-[#F0F3FF] dark:bg-slate-800">
        {cover.map((img, i) =>
        <ProjectImage key={i} image={img} index={cover.length === 1 ? 1 : i} className="flex-1 h-48" />
        )}
      </div>

      <div className="min-w-0 p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2 text-[11px]">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 px-2.5 py-1 rounded-full">{categoryName}</span>
            <span className="flex min-w-0 items-center gap-1 text-slate-600 dark:text-slate-400 break-words">
              <LuMapPin />
              {project.location}
            </span>
          </div>
          {project.badge &&
          <span className={"px-2.5 py-1 rounded-full " + badgeColors[project.badge.color]}>
              {project.badge.text}
            </span>
          }
        </div>

        <h3 className="text-lg font-bold text-[#111C2D] dark:text-slate-100 mb-2 break-words">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3 break-words">{project.description}</p>

        <div className="flex flex-wrap gap-3 sm:gap-4 text-[11px] text-slate-600 dark:text-slate-400 mb-4">
          <span className="flex items-center gap-1">
            <LuCalendar />
            منجز: {project.date}
          </span>
          <span className="flex items-center gap-1">
            <LuTimer />
            المدة: {project.duration}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-3 mt-auto">
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => onEdit(project)}
              title="تعديل"
              className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            >
              <LuPencil />
            </button>
            <button
              type="button"
              onClick={() => onDelete(project)}
              title="حذف"
              className="w-8 h-8 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/20 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 flex items-center justify-center cursor-pointer"
            >
              <LuTrash2 />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onView(project)}
            className="flex items-center gap-1 text-xs text-[#00658f] dark:text-sky-400 font-semibold cursor-pointer"
          >
            <LuExternalLink />
            استعراض الصور بالحجم الكامل
          </button>
        </div>
      </div>
    </div>);

};

export default ProjectCard;