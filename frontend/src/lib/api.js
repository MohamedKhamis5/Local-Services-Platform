


const configuredApiUrl = import.meta.env.VITE_API_URL;
const developmentApiUrl = import.meta.env.DEV ? "http://localhost:3000" : "";
export const API_BASE = (configuredApiUrl || developmentApiUrl).replace(/\/+$/, "");

export async function api(path, { method = "GET", body, form } = {}) {
  try {
    const res = await fetch(API_BASE + path, {
      method,
      credentials: "include",
      headers: body && !form ? { "Content-Type": "application/json" } : undefined,
      body: form || (body !== undefined ? JSON.stringify(body) : undefined)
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


export const logout = () => api("/api/user/logout");


export const isProRole = (role) => role === "worker" || role === "craftsman";

export const needsOnboarding = (user) =>
isProRole(user?.role) && user.status === "pending" && user.onboardingStatus !== "submitted";
export const homeForRole = (role) =>
role === "admin" ? "/admin" : isProRole(role) ? "/browse-orders" : role ? "/dashboard" : "/";