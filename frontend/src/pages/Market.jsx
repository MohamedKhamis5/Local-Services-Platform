import { useAction } from "../services/useAction";
import { categories } from "../services/orders";
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, base } from "../services/api";
import "./market.css";
const statuses = {
  open: "مفتوح",
  quoted: "وصلته عروض",
  booked: "محجوز",
  completed: "مكتمل",
  cancelled: "ملغي",
  confirmed: "مؤكد",
  pending: "قيد الانتظار",
  accepted: "مقبول",
  rejected: "مرفوض",
};
const schedule = (x) => [x.date?.slice(0, 10), x.time].join(" • ");
const name = (p) => (p ? p.fname + " " + p.lname : "حساب محذوف");
export function Load({ paths, children }) {
  const key = JSON.stringify(paths);
  const [result, set] = useState({});
  useEffect(() => {
    let active = true;
    Promise.all(JSON.parse(key).map((p) => api(p)))
      .then((data) => active && set({ key, data }))
      .catch((e) => active && set({ key, error: e.message }));
    return () => {
      active = false;
    };
  }, [key]);
  return result.key !== key ? (
    <p className="p-10 text-center">جار التحميل…</p>
  ) : result.error ? (
    <p className="p-10 text-center" role="alert">
      {result.error}
    </p>
  ) : (
    children(...result.data)
  );
}
export function Shell({ title, children }) {
  return (
    <main dir="rtl" className="market">
      <h1>{title}</h1>
      {children}
    </main>
  );
}
function Category() {
  return (
    <select required name="category">
      <option value="">اختر التخصص</option>
      {Object.entries(categories).map(([k, v]) => (
        <option key={k} value={k}>
          {v}
        </option>
      ))}
    </select>
  );
}
export function Create() {
  const [step, next] = useState(0),
    [d, set] = useState({});
  const { run, busy, notice } = useAction(),
    nav = useNavigate();
  function submit(e) {
    e.preventDefault();
    if (step < 2) return next(step + 1);
    const data = new FormData(e.target);
    if (!data.get("image").size) data.delete("image");
    run(async () => {
      await api("services/post", "POST", data);
      setTimeout(() => nav("/my-requests"), 650);
    }, "تم نشر طلبك بنجاح");
  }
  return (
    <Shell title="تقديم طلب خدمة وصيانة جديدة">
      <div className="grid gap-6 md:grid-cols-3">
        <form
          onInvalid={(e) => e.target.setCustomValidity("راجع هذا الحقل")}
          onInput={(e) => e.target.setCustomValidity("")}
          className="md:col-span-2"
          onSubmit={submit}
          onChange={(e) =>
            set({
              ...d,
              [e.target.name]: e.target.files?.[0]?.name || e.target.value,
            })
          }
        >
          <strong>الخطوة {step + 1} من 3</strong>
          <progress max="3" value={step + 1} />
          <fieldset hidden={step !== 0}>
            <label>
              عنوان الطلب
              <input
                required={step === 0}
                name="title"
                placeholder="مثال: إصلاح تسريب المياه"
              />
            </label>
            <Category />
          </fieldset>
          <fieldset hidden={step !== 1}>
            <label>
              وصف المشكلة
              <textarea required={step === 1} name="description" />
            </label>
            <label>
              صورة اختيارية
              <input
                type="file"
                name="image"
                accept="image/jpeg,image/png,image/webp"
              />
            </label>
          </fieldset>
          <fieldset hidden={step !== 2}>
            {["الميزانية (ج.م)", "التاريخ", "الوقت", "العنوان"].map((l, i) => (
              <label key={l}>
                {l}
                <input
                  required={step === 2}
                  name={["budget", "date", "time", "location"][i]}
                  type={["number", "date", "time", "text"][i]}
                  min={i === 0 ? 1 : undefined}
                />
              </label>
            ))}
          </fieldset>
          {step > 0 && (
            <button
              type="button"
              className="secondary"
              onClick={() => next(step - 1)}
            >
              السابق
            </button>
          )}
          <button disabled={busy}>{step === 2 ? "نشر الطلب" : "التالي"}</button>
          {notice}
        </form>
        <aside>
          <h2>ملخص الطلب</h2>
          <strong>{d.title}</strong>
          <p>{categories[d.category]}</p>
          <p>{d.description}</p>
          <p>{d.image}</p>
          <p>{d.location}</p>
          {d.budget && d.budget + " ج.م"}
          <p>{schedule(d)}</p>
        </aside>
      </div>
    </Shell>
  );
}
export function Requests({ user, stats }) {
  return (
    <Load paths={["services/getbyuser/" + user._id, "bookings/mine"]}>
      {({ services }, bookings) => (
        <Load paths={services.map((s) => "offers/service/" + s._id)}>
          {(...lists) => (
            <>
              {" "}
              {stats?.([
                services.filter((s) => s.status === "open").length,
                bookings.filter((b) => b.status === "confirmed").length,
                lists.flat().filter((o) => o.status === "pending").length,
                bookings.reduce(
                  (a, b) => a + (b.paymentStatus === "paid" ? b.price : 0),
                  0,
                ),
              ])}
              <Shell title="طلباتي">
                <Link to="/create-request">+ طلب خدمة جديدة</Link>
                {!services.length && <p>لا توجد طلبات بعد</p>}
                {services.map((s, i) => (
                  <article key={s._id}>
                    <span>{statuses[s.status]}</span>
                    <h2>{s.title}</h2>
                    {s.budget} ج.م • {schedule(s)} • عدد العروض{" "}
                    {lists[i].length}
                    <Link to={"/my-requests/" + s._id}>التفاصيل والعروض</Link>
                    {bookings
                      .filter((b) => b.serviceId?._id === s._id)
                      .map((b) => (
                        <Link key={b._id} to={"/booking/" + b._id}>
                          الحجز • {statuses[b.status]}
                        </Link>
                      ))}
                  </article>
                ))}
              </Shell>
            </>
          )}
        </Load>
      )}
    </Load>
  );
}
export function Details({ compare }) {
  const { id } = useParams(),
    nav = useNavigate(),
    [rev, reload] = useState(0);
  const { run, busy, notice } = useAction();
  function actions(o) {
    const choose = (act) =>
      run(async () => {
        const b = await api("offers/" + o._id + "/" + act, "PATCH");
        if (act === "accept") nav("/booking/" + b._id);
        else reload(rev + 1);
      });
    return o.status === "pending" ? (
      <>
        <button disabled={busy} onClick={() => choose("accept")}>
          قبول
        </button>
        <button
          disabled={busy}
          className="secondary"
          onClick={() => choose("reject")}
        >
          رفض
        </button>
      </>
    ) : (
      statuses[o.status]
    );
  }
  const rows = {
    "مقدم الخدمة": (o) => (
      <>
        {name(o.providerId)} <Rating provider={o.providerId} />
      </>
    ),
    السعر: (o) => o.price + " ج.م",
    الموعد: schedule,
    الضمان: (o) => o.warrantyDays + " يوم",
    الرسالة: (o) => (
      <>
        {o.message}
        {o.images?.map((url) => (
          <a key={url} href={base + url} target="_blank" rel="noreferrer">
            صورة العرض
          </a>
        ))}
      </>
    ),
    التفاصيل: (o) => (
      <>
        {o.duration && o.duration + " دقيقة "}
        {o.invoice && " • فاتورة"}
        {o.providerId && (
          <Link to={"/providers/" + o.providerId._id}>الملف والتقييمات</Link>
        )}
      </>
    ),
    الحالة: actions,
  };
  return (
    <Shell title={compare ? "مقارنة العروض" : "تفاصيل الطلب"}>
      {notice}
      <Load key={rev} paths={["services/" + id, "offers/service/" + id]}>
        {(s, offers) => (
          <>
            <article>
              {s.image && (
                <img src={base + s.image} className="max-h-56 rounded-xl" />
              )}
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              {s.location} • {schedule(s)} • {s.budget} ج.م
            </article>
            {!offers.length ? (
              <p>لا توجد عروض حتى الآن</p>
            ) : compare ? (
              <article className="overflow-auto">
                <table>
                  <tbody>
                    {Object.entries(rows).map(([k, fn]) => (
                      <tr key={k}>
                        <th>{k}</th>
                        {offers.map((o) => (
                          <td key={o._id}>{fn(o)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ) : (
              <>
                <Link to={"/compare/" + id}>مقارنة العروض</Link>
                {offers.map((o) => (
                  <article key={o._id}>
                    {Object.entries(rows).map(([k, fn]) => (
                      <div key={k}>
                        <strong>{k} </strong>
                        {fn(o)}
                      </div>
                    ))}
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
export function Booking({ user }) {
  const { id } = useParams(),
    [rev, reload] = useState(0);
  const { run, busy, notice } = useAction();
  function change(action) {
    run(async () => {
      await api("bookings/" + id + "/" + action, "PATCH");
      reload(rev + 1);
    }, "تم تحديث الحجز");
  }
  return (
    <Shell title="تأكيد الحجز">
      {notice}
      <Load key={rev} paths={["bookings/mine"]}>
        {(list) => {
          const b = list.find((x) => x._id === id);
          if (!b) return <p>الحجز غير موجود</p>;
          const paid = b.paymentStatus === "paid",
            owner = user._id === b.customerId;
          return (
            <article>
              <span>{statuses[b.status]}</span>
              <h2>{b.serviceId?.title}</h2>
              <p>
                {name(b.providerId)} • {schedule(b)}
              </p>
              <p>{b.location || b.serviceId?.location}</p>
              {b.notes && <p>{b.notes}</p>}
              <p>
                للتواصل مع {owner ? "المهني" : "العميل"}{" "}
                <a
                  href={
                    "tel:" + (owner ? b.providerId?.phone : b.customer?.phone)
                  }
                  dir="ltr"
                >
                  {owner ? b.providerId?.phone : b.customer?.phone}
                </a>
              </p>
              <strong>{b.price} ج.م</strong>
              <p>الدفع نقدًا للمهني بعد التنفيذ</p>
              {paid && <p>تم تأكيد استلام المبلغ</p>}
              {b.status === "confirmed" && (
                <>
                  {b.paymentStatus === "reported" &&
                    (owner ? (
                      <p>بانتظار تأكيد المهني لاستلام النقدية</p>
                    ) : (
                      <button disabled={busy} onClick={() => change("receive")}>
                        أؤكد استلام المبلغ نقدًا
                      </button>
                    ))}
                  {owner && b.paymentStatus === "pending" && (
                    <button disabled={busy} onClick={() => change("pay")}>
                      دفعت نقدًا للمهني
                    </button>
                  )}
                  {owner && paid && (
                    <button disabled={busy} onClick={() => change("complete")}>
                      تم إتمام الخدمة
                    </button>
                  )}
                  {b.paymentStatus === "pending" && (
                    <button
                      className="secondary"
                      onClick={() => change("cancel")}
                    >
                      إلغاء الحجز
                    </button>
                  )}
                </>
              )}
              {owner && b.status === "completed" && <Feedback booking={b} />}{" "}
              <button
                className="secondary"
                onClick={() => {
                  const reason = prompt("سبب البلاغ");
                  if (reason)
                    run(
                      () =>
                        api("disputes", "POST", { bookingId: b._id, reason }),
                      "تم تقديم البلاغ",
                    );
                }}
              >
                الإبلاغ عن مشكلة
              </button>
            </article>
          );
        }}
      </Load>
    </Shell>
  );
}
function Rating({ provider }) {
  return provider ? (
    <Load paths={["reviews/provider/" + provider._id]}>
      {({ average }) => (
        <span>{average ? average.toFixed(1) + " ★" : "جديد"}</span>
      )}
    </Load>
  ) : null;
}
function Feedback({ booking }) {
  const [rating, set] = useState(5),
    [sent, done] = useState(booking.reviewed);
  const { run, busy, notice } = useAction();
  if (sent) return <p>شكرًا لتقييمك</p>;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const comment = e.target.comment.value;
        run(async () => {
          await api("reviews", "POST", {
            bookingId: booking._id,
            rating,
            comment,
          });
          done(true);
        });
      }}
    >
      <h2>قيّم تجربتك</h2>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          aria-label={n + " نجوم"}
          key={n}
          type="button"
          onClick={() => set(n)}
        >
          {n <= rating ? "★" : "☆"}
        </button>
      ))}
      <textarea name="comment" placeholder="شاركنا رأيك" />
      <button disabled={busy}>إرسال التقييم</button>
      {notice}
    </form>
  );
}
export function Profile({ user, refresh }) {
  const navigate = useNavigate();
  const pro = user.role === "provider";
  const { run, busy, notice } = useAction();
  const fields = {
    fname: "الاسم الأول",
    lname: "اسم العائلة",
    phone: "رقم الهاتف (+20)",
    city: "المدينة",
    address: "العنوان",
    ...(pro && {
      profession: "المهنة",
      serviceArea: "نطاق الخدمة",
      experienceYears: "سنوات الخبرة",
      bio: "نبذة عنك",
    }),
  };
  function save(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    run(async () => {
      await api("user/profile", "PATCH", data);
      await refresh();
      if (pro && !user.profession)
        navigate("/browse-orders", { replace: true });
    }, "تم حفظ البيانات");
  }
  return (
    <Shell title={pro ? "إعداد حساب المهني" : "حسابي"}>
      <p>{user.email}</p>
      {pro && user.verified && <span>اعتمدت الإدارة الملف</span>}
      <form onSubmit={save}>
        {Object.entries(fields).map(([k, label]) => (
          <label key={k}>
            {label}
            <input
              required={k !== "address"}
              name={k}
              defaultValue={user[k]}
              type={k === "experienceYears" ? "number" : "text"}
              min="0"
            />
          </label>
        ))}
        <button disabled={busy}>حفظ البيانات</button>
        {notice}
      </form>
      <h2>حجوزاتي</h2>
      <Load paths={["bookings/mine"]}>
        {(list) =>
          list.length ? (
            list.map((b) => (
              <Link key={b._id} to={"/booking/" + b._id}>
                {b.serviceId?.title} • {statuses[b.status]}
              </Link>
            ))
          ) : (
            <p>لا توجد حجوزات</p>
          )
        }
      </Load>
    </Shell>
  );
}
