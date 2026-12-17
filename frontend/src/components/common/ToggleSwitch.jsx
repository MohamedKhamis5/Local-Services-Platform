// مفتاح تشغيل/إيقاف (التنبيهات المباشرة — شاشتا 7 و8)
export default function ToggleSwitch({ checked, onChange, disabled, label, description, icon: Icon }) {
  return (
    <label className={`flex items-center justify-between gap-4 rounded-2xl bg-slate-50 dark:bg-slate-800 p-4 ${disabled ? "opacity-60" : "cursor-pointer"}`}>
      <span className="flex items-start gap-3">
        {Icon && <Icon className="text-xl text-[#006591] dark:text-sky-400 mt-0.5 shrink-0" />}
        <span>
          <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">{label}</span>
          {description && <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">{description}</span>}
        </span>
      </span>
      <input type="checkbox" className="sr-only peer" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span
        className="relative w-11 h-6 rounded-full bg-slate-300 dark:bg-slate-600 peer-checked:bg-[#006591] dark:peer-checked:bg-sky-500 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-400 transition shrink-0 after:absolute after:top-0.5 after:right-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5"
        aria-hidden="true"
      />
    </label>
  );
}
