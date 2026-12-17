// استدعاءات الـ API مع الكوكي — يرجّع { ok, status, data } بدل رمي استثناء

// عنوان الباك إند: VITE_API_URL من ملف .env (أو إعدادات الاستضافة وقت الـ build)، والافتراضي المحلي
export const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");

export async function api(path, { method = "GET", body, form } = {}) {
  try {
    const res = await fetch(API_BASE + path, {
      method,
      credentials: "include",
      headers: body && !form ? { "Content-Type": "application/json" } : undefined,
      body: form || (body !== undefined ? JSON.stringify(body) : undefined),
    });
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { message: "تعذر الاتصال بالسيرفر" } };
  }
}

export const errorMessage = (res, fallback = "حدث خطأ، حاول مرة أخرى") =>
  res?.data?.message || fallback;

// تسجيل الخروج من أي مكان (الهيدر أو شريط الأدمن)
export const logout = () => api("/api/user/logout");

// الصفحة الافتراضية لكل دور بعد الدخول
export const isProRole = (role) => role === "worker" || role === "craftsman";
// مهني لسه مكمّلش ملف الاعتماد (أو اترفض ومحتاج يعدّل)
export const needsOnboarding = (user) =>
  isProRole(user?.role) && user.status === "pending" && user.onboardingStatus !== "submitted";
export const homeForRole = (role) =>
  role === "admin" ? "/admin" : isProRole(role) ? "/browse-orders" : role ? "/dashboard" : "/";
