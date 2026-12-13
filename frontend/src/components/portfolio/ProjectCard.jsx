import {
  LuMapPin,
  LuCalendar,
  LuTimer,
  LuPencil,
  LuTrash2,
  LuExternalLink,
} from "react-icons/lu";
import ProjectImage from "./ProjectImage";
import { badgeColors } from "../../data/portfolio";

// كارت المشروع في المعرض
const ProjectCard = ({ project, categoryName, onEdit, onDelete, onView }) => {
  // أول صورتين بس بيظهروا في الكارت
  const cover = project.images.slice(0, 2);

  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col">
      <div className="flex gap-1 p-1.5 bg-[#F0F3FF]">
        {cover.map((img, i) => (
          <ProjectImage key={i} image={img} index={cover.length === 1 ? 1 : i} className="flex-1 h-48" />
        ))}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="bg-sky-50 text-[#00658f] px-2.5 py-1 rounded-full">{categoryName}</span>
            <span className="flex items-center gap-1 text-slate-500">
              <LuMapPin />
              {project.location}
            </span>
          </div>
          {project.badge && (
            <span className={"px-2.5 py-1 rounded-full " + badgeColors[project.badge.color]}>
              {project.badge.text}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[#111C2D] mb-2">{project.title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-3">{project.description}</p>

        <div className="flex gap-4 text-[11px] text-slate-500 mb-4">
          <span className="flex items-center gap-1">
            <LuCalendar />
            منجز: {project.date}
          </span>
          <span className="flex items-center gap-1">
            <LuTimer />
            المدة: {project.duration}
          </span>
        </div>

        <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-auto">
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => onEdit(project)}
              title="تعديل"
              className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <LuPencil />
            </button>
            <button
              type="button"
              onClick={() => onDelete(project)}
              title="حذف"
              className="w-8 h-8 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 flex items-center justify-center cursor-pointer"
            >
              <LuTrash2 />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onView(project)}
            className="flex items-center gap-1 text-xs text-[#00658f] font-semibold cursor-pointer"
          >
            <LuExternalLink />
            استعراض الصور بالحجم الكامل
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
