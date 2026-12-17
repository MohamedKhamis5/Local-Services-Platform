import { fileUrl } from "../../config/locale";

// صورة المهني، أو أول حرفين من الاسم لو مفيش صورة
export default function ProviderAvatar({ name = "", src, className = "w-16 h-16 text-lg" }) {
  if (src) {
    return <img loading="lazy" decoding="async" src={fileUrl(src)} alt={name} className={`${className} rounded-2xl object-cover`} />;
  }
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join(" ");
  return (
    <div
      className={`${className} rounded-2xl bg-linear-to-br from-[#006591] to-[#0ea5e9] text-white font-extrabold flex items-center justify-center shrink-0`}
      aria-label={name}
    >
      {initials || "م"}
    </div>
  );
}
