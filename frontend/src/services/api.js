export const base = import.meta.env.VITE_API_URL || "http://localhost:3000";
export async function api(path, method = "GET", data) {
  const form = data instanceof FormData;
  const res = await fetch(base + "/api/" + path, {
    method,
    credentials: "include",
    headers: form ? {} : { "Content-Type": "application/json" },
    body: form ? data : JSON.stringify(data),
  }).catch(() => {
    throw Error("تعذر الاتصال بالخادم");
  });
  const result = await res.json();
  if (!res.ok) throw Error(result.message);
  return result;
}
