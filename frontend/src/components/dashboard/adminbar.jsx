import { api } from "../../services/api";
import { Link } from "react-router-dom";
import { LuWrench, LuLayoutDashboard, LuUsers, LuGavel } from "react-icons/lu";

const menu = [
  {
    key: "overview",
    name: "نظرة عامة والتحليلات",
    to: "/admin",
    icon: LuLayoutDashboard,
  },

  {
    key: "users",
    name: "إدارة المستخدمين",
    to: "/admin/users",
    icon: LuUsers,
  },

  {
    key: "disputes",
    name: "بلاغات النزاعات",
    to: "/admin/disputes",
    icon: LuGavel,
  },
];

const AdminBar = ({ active }) => {
  const cls = (key) => {
    const on = key === active;

    return (
      "flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-bold w-full text-right " +
      (on ? "bg-sky-500 text-white" : "text-slate-700 hover:bg-slate-50")
    );
  };

  return (
    <aside
      className="print:hidden card w-[240px] shrink-0 p-4 sticky top-4 flex flex-col gap-3"
      style={{ minHeight: 560 }}
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center text-xl">
          <LuWrench />
        </div>

        <div>
          <div className="font-extrabold text-lg leading-5 text-sky-700">
            مهارتي
          </div>

          <div className="text-[10px] text-slate-400">لوحة الإدارة العليا</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1 mt-2">
        {menu.map((m) => (
          <Link key={m.key} to={m.to} className={cls(m.key)}>
            <m.icon />
            {m.name}
          </Link>
        ))}
      </nav>

      <button
        onClick={() =>
          api("user/logout")
            .then(() => location.assign("/login"))
            .catch((e) => alert(e.message))
        }
        className="mt-auto text-sm font-bold text-slate-500"
      >
        تسجيل الخروج
      </button>
    </aside>
  );
};

export default AdminBar;
