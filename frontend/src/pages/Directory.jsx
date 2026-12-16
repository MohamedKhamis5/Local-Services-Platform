import { useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Load, Shell } from "./Market";
import { api, base } from "../services/api";
import { categories } from "../services/orders";
import { useAction } from "../services/useAction";
const full = (u) => (u ? u.fname + " " + u.lname : "حساب محذوف");
export function Directory({ home = false }) {
  const [params, set] = useSearchParams(),
    q = params.get("q") || "",
    category = params.get("category") || "";
  const city = params.get("city") || "",
    budget = params.get("budget") || "";
  const update = (key, value) =>
    set({ ...Object.fromEntries(params), [key]: value }, { replace: true });
  return (
    <Shell title={home ? "تصفح الخدمات حسب التخصص" : "استكشاف الخدمات"}>
      <div className="grid gap-3 md:grid-cols-3 bg-white rounded-2xl shadow-sm p-5 mb-6">
        <label>
          الخدمة المطلوبة
          <input
            aria-label="بحث في الخدمات"
            type="search"
            value={q}
            onChange={(e) => update("q", e.target.value)}
            placeholder="ابحث عن خدمة أو مهني أو مدينة"
          />
        </label>
        <label>
          المدينة
          <input
            placeholder="مثال: دمياط"
            value={city}
            onChange={(e) => update("city", e.target.value)}
          />
        </label>
        <label>
          الحد الأقصى بالسعر (ج.م)
          <input
            type="number"
            min="1"
            value={budget}
            onChange={(e) => update("budget", e.target.value)}
          />
        </label>
      </div>
      <button onClick={() => set({})}>مسح الفلاتر</button>
      <button
        className={!category ? "" : "secondary"}
        onClick={() => update("category", "")}
      >
        الكل
      </button>
      {Object.entries(categories).map(([key, title]) => (
        <button
          className={category === key ? "" : "secondary"}
          key={key}
          onClick={() => update("category", key)}
        >
          {title}
        </button>
      ))}
      <Load paths={["providers"]}>
        {(people) => {
          const filtered = people.filter(
            (p) =>
              (!city ||
                [p.city, p.serviceArea].join(" ").includes(city.trim())) &&
              (!budget ||
                p.services.some(
                  (f) =>
                    f.price <= Number(budget) &&
                    (!category || f.category === category),
                )) &&
              (!category ||
                p.profession?.includes(categories[category]) ||
                p.services.some((f) => f.category === category)) &&
              [
                full(p),
                p.profession,
                p.city,
                p.serviceArea,
                ...p.services.map(
                  (f) => f.title + " " + categories[f.category],
                ),
              ]
                .join(" ")
                .toLowerCase()
                .includes(q.trim().toLowerCase()),
          );
          return (
            <>
              <p>عدد النتائج {filtered.length}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {filtered.map((p) => (
                  <article key={p._id}>
                    <h2>
                      {full(p)} {p.verified && "✓"}
                    </h2>
                    {p.city} • {p.profession || "مهني"}{" "}
                    {p.rating && <span>★ {p.rating.toFixed(1)}</span>}
                    {p.services
                      .filter(
                        (f) =>
                          (!budget || f.price <= Number(budget)) &&
                          (!category || category === f.category),
                      )
                      .map((f) => (
                        <p key={f._id}>
                          {f.title} • {f.price} ج.م
                        </p>
                      ))}
                    <Link to={"/providers/" + p._id}>الملف والخدمات</Link>
                  </article>
                ))}
              </div>
              {!filtered.length && <p>لا توجد نتائج مطابقة</p>}
            </>
          );
        }}
      </Load>
    </Shell>
  );
}
export function Professional({ user, reviews = false }) {
  const { id } = useParams(),
    nav = useNavigate(),
    { run, busy, notice } = useAction();
  function reserve(e, f) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    run(async () => {
      const b = await api("catalog/" + f._id + "/book", "POST", data);
      nav("/booking/" + b._id);
    });
  }
  return (
    <Shell title={reviews ? "تقييمات العملاء" : "الملف المهني"}>
      <Load paths={["providers/" + id, "reviews/provider/" + id]}>
        {({ user: p, services, projects }, ratings) => (
          <>
            <article>
              <h2>{full(p)}</h2>
              {p.profession} • {p.city} {p.serviceArea}
              <p>{p.bio}</p>
              {p.experienceYears != null && (
                <p>سنوات الخبرة {p.experienceYears}</p>
              )}
              <Link to={"/providers/" + id + (reviews ? "" : "/reviews")}>
                {reviews
                  ? "الخدمات والمعرض"
                  : "التقييمات • " +
                    (ratings.average
                      ? ratings.average.toFixed(1) + " ★"
                      : "لا يوجد بعد")}
              </Link>
            </article>
            {reviews ? (
              ratings.reviews.length ? (
                ratings.reviews.map((x) => (
                  <article key={x._id}>
                    {"★".repeat(x.rating)} <p>{x.comment}</p>
                    {x.createdAt.slice(0, 10)}
                  </article>
                ))
              ) : (
                <p>لا توجد تقييمات بعد</p>
              )
            ) : (
              <>
                <h2>خدمات بسعر ثابت</h2>
                {!services.length && <p>لا توجد خدمات منشورة</p>}
                {services.map((f) => (
                  <article key={f._id}>
                    <h2>
                      {f.title} • {f.price} ج.م
                    </h2>
                    <p>{f.description}</p>
                    <p>{f.includes?.join("، ")}</p>
                    {f.warranty > 0 && <p>الضمان {f.warranty} يوم</p>}
                    {p.available === false ? (
                      <p>الحجز متوقف مؤقتًا</p>
                    ) : !user._id ? (
                      <Link to="/login">سجل الدخول للحجز</Link>
                    ) : (
                      user.role === "customer" && (
                        <details>
                          <summary className="cursor-pointer text-sky-700">
                            احجز الخدمة
                          </summary>
                          <form onSubmit={(e) => reserve(e, f)}>
                            <label>
                              العنوان
                              <input name="location" required />
                            </label>
                            <label>
                              التاريخ
                              <input name="date" type="date" required />
                            </label>
                            <label>
                              الوقت
                              <input name="time" type="time" required />
                            </label>
                            <p>
                              الدفع نقدًا بعد التنفيذ. اتفق على الموعد مع المهني.
                            </p>
                            <button disabled={busy}>تأكيد الحجز</button>
                            {notice}
                          </form>
                        </details>
                      )
                    )}
                  </article>
                ))}
                <h2>معرض الأعمال</h2>
                {!projects.length && <p>لا توجد أعمال منشورة</p>}
                {projects.map((x) => (
                  <article key={x._id}>
                    <h2>{x.title}</h2>
                    {x.location}
                    <p>{x.description}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {x.images.map((url) => (
                        <img
                          key={url}
                          src={base + url}
                          alt={x.title}
                          className="rounded-xl"
                        />
                      ))}
                    </div>
                  </article>
                ))}
              </>
            )}
          </>
        )}
      </Load>
    </Shell>
  );
}
export function Inbox({ user }) {
  const [rev, set] = useState(0),
    { run, notice } = useAction();
  const admin = user.role === "admin",
    pro = user.role === "provider";
  const paths = admin
    ? ["disputes"]
    : [
        "messages",
        "bookings/mine",
        pro ? "offers/mine" : "services/getbyuser/" + user._id,
      ];
  return (
    <Shell title="الإشعارات والرسائل">
      <button onClick={() => set(rev + 1)}>تحديث</button>
      {notice}
      <Load key={rev} paths={paths}>
        {(msgs, bookings, list) =>
          admin ? (
            <Link to="/admin/disputes">
              بلاغات مفتوحة {msgs.filter((d) => d.status === "open").length}
            </Link>
          ) : (
            <>
              {!msgs.length &&
                !bookings.length &&
                !(pro ? list : list.services).length && (
                  <p>لا توجد تحديثات بعد</p>
                )}
              {msgs.map((m) => {
                const sent = m.sender?._id === user._id;
                return (
                  <article key={m._id}>
                    <strong>
                      {sent
                        ? "إلى " + full(m.recipient)
                        : "من " + full(m.sender)}
                    </strong>{" "}
                    • {m.serviceId?.title}
                    <p>{m.text}</p>
                    {!sent && m.sender && (
                      <button
                        onClick={() => {
                          const text = prompt("اكتب الرد");
                          if (text)
                            run(async () => {
                              await api("messages", "POST", {
                                text,
                                recipient: m.sender._id,
                                serviceId: m.serviceId._id,
                              });
                              set(rev + 1);
                            });
                        }}
                      >
                        رد
                      </button>
                    )}
                  </article>
                );
              })}
              {bookings.map((b) => (
                <p key={b._id}>
                  <Link to={"/booking/" + b._id}>
                    {b.serviceId?.title} •{" "}
                    {b.status === "cancelled"
                      ? "ملغي"
                      : b.status === "completed"
                        ? "مكتمل"
                        : b.paymentStatus === "reported"
                          ? "بانتظار تأكيد الاستلام"
                          : b.paymentStatus === "paid"
                            ? "تم التحصيل"
                            : "حجز مؤكد"}
                  </Link>
                </p>
              ))}
              {pro
                ? list.map((o) => (
                    <p key={o._id}>
                      عرض {o.price} ج.م •{" "}
                      {
                        {
                          pending: "بانتظار الرد",
                          accepted: "مقبول",
                          rejected: "مرفوض",
                        }[o.status]
                      }
                    </p>
                  ))
                : list.services.map((s) => (
                    <p key={s._id}>
                      <Link to={"/my-requests/" + s._id}>
                        {s.title} •{" "}
                        {s.status === "quoted" ? "وصلتك عروض" : "تفاصيل الطلب"}
                      </Link>
                    </p>
                  ))}
            </>
          )
        }
      </Load>
    </Shell>
  );
}
