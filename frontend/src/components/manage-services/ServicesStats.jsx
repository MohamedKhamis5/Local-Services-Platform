export default function ServicesStats({ stats, currency }) {
  return (
    <section className="grid sm:grid-cols-3 gap-4">
      {[
        ["الخدمات المنشورة", stats.active],
        ["حجوزات مكتملة", stats.bookings],
        ["التحصيل النقدي", stats.earnings + " " + currency],
      ].map(([label, value]) => (
        <article className="rounded-2xl p-5 bg-white" key={label}>
          {label}
          <p className="font-bold text-2xl text-sky-700">{value}</p>
        </article>
      ))}
    </section>
  );
}
