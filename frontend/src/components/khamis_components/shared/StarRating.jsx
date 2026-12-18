/*
 * المكون (Component): StarRating
 * الوصف (Purpose): يتيح اختيار وتعديل تقييم نجوم تفاعليًا مع حالة التحويم.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id, /reviews, /orders
 * نقاط مهمة للشرح (Key Notes): props: StarRating(value,onChange,size,className,label)؛ hooks: useState؛ تفاعلات: onMouseEnter, onMouseLeave, onFocus, onBlur.
 */
import { useState } from "react";
import { FaStar, FaStarHalfStroke, FaRegStar } from "react-icons/fa6";
import { STAR_LABELS } from "../../../config/reviews";


export default function StarRating({ value = 0, onChange, size = "text-base", className = "", label }) {
  const [hover, setHover] = useState(0);
  const interactive = typeof onChange === "function";
  const shown = interactive ? hover || value : value;

  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`} dir="ltr" role={interactive ? "group" : "img"} aria-label={label || `${value} من 5`}>
      {[1, 2, 3, 4, 5].map((s) => {
        const Icon = shown >= s ? FaStar : shown >= s - 0.5 ? FaStarHalfStroke : FaRegStar;
        const icon = <Icon className={`${size} ${shown >= s - 0.5 ? "text-amber-400" : "text-slate-300 dark:text-slate-600"}`} />;
        return interactive ?
        <button
          key={s}
          type="button"
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          onFocus={() => setHover(s)}
          onBlur={() => setHover(0)}
          onClick={() => onChange(s)}
          aria-label={`${s} من 5 — ${STAR_LABELS[s]}`}
          className="p-0.5 cursor-pointer transition-transform hover:scale-110"
        >
            {icon}
          </button> :

        <span key={s}>{icon}</span>;

      })}
    </div>);

}