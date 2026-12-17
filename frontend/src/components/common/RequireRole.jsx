import { Navigate, useLocation } from "react-router-dom";
import { homeForRole, isProRole } from "../../lib/api";

// حماية المسارات حسب الدور: الزائر ← تسجيل الدخول، والدور الخطأ ← صفحته الرئيسية
// roles: "customer" | "pro" | "admin"
export default function RequireRole({ user, loading, roles, children }) {
  const location = useLocation();

  if (loading) {
    return (
      <div dir="rtl" className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-sky-200 dark:border-sky-500/25 border-t-[#006B96] dark:border-t-sky-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user?._id) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search + location.hash }} />;
  }

  const allowed = roles.some((r) => (r === "pro" ? isProRole(user.role) : r === user.role));
  if (!allowed) return <Navigate to={homeForRole(user.role)} replace />;

  return children;
}
