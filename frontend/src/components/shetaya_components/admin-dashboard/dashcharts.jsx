/*
 * المكون (Component): ServicesChart, RevenueChart
 * الوصف (Purpose): يعرض تمثيلًا بصريًا لبيانات الإيراد أو المقاييس والتوزيعات.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin
 * نقاط مهمة للشرح (Key Notes): props: ServicesChart(services); RevenueChart(chart)؛ hooks: useState؛ تفاعلات: onClick.
 */
import { useState } from "react";
import { LuChartPie, LuFlame } from "react-icons/lu";

const colors = [
"#1ea0e8",
"#f97316",
"#0b5f8a",
"#e09a1a",
"#10b981",
"#8b5cf6"];


const tabs = [
{ key: "revenue", name: "الإيرادات" },
{ key: "orders", name: "عدد الطلبات" },
{ key: "pros", name: "المرفقين الجدد" }];


const points = (values) => {
  const low = values.reduce((a, b) => b < a ? b : a, values[0]);
  const high = values.reduce((a, b) => b > a ? b : a, values[0]);

  const pts = values.map((v, i) => [
  i * 600 / (values.length - 1),
  190 - (v - low) / (high - low || 1) * 140]
  );

  let line = "";

  pts.forEach((p, i) => {
    if (i === 0) {
      line = "M" + p[0] + " " + p[1];
      return;
    }

    const mid = (pts[i - 1][0] + p[0]) / 2;

    line =
    line +
    " C " +
    mid +
    " " +
    pts[i - 1][1] +
    ", " +
    mid +
    " " +
    p[1] +
    ", " +
    p[0] +
    " " +
    p[1];
  });

  return { pts: pts, line: line };
};

const Area = ({ pts, line }) => {
  if (pts.length < 2) {
    return (
      <div dir="ltr" className="mt-6 relative h-[200px]">
        <div className="h-full flex items-center justify-center text-sm text-slate-600 dark:text-slate-400">
          لا توجد بيانات
        </div>
      </div>);

  }

  return (
    <div dir="ltr" className="mt-6 relative h-[200px]">
      <svg
        viewBox="0 0 600 200"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1ea0e8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1ea0e8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={line + " L600 200 L0 200 Z"} fill="url(#fill)" />

        <path
          d={line}
          fill="none"
          stroke="#1ea0e8"
          strokeWidth="3"
        />
      </svg>

      {pts.map((p, i) =>
      <span
        key={i}
        className={
        "absolute w-3 h-3 rounded-full border-2 " + (
        i === pts.length - 1 ?
        "bg-orange-500 border-white dark:border-slate-900" :
        "bg-white dark:bg-slate-900 border-sky-500")
        }
        style={{
          left: p[0] / 6 + "%",
          top: p[1] / 2 + "%",
          transform: "translate(-50%, -50%)"
        }}
      ></span>
      )}
    </div>);

};

const RevenueChart = ({ chart = {} }) => {
  const [tab, setTab] = useState("revenue");
  const [peak, setPeak] = useState(false);

  const series = chart.series || {};
  const values =
  series[tab] || (tab === "revenue" ? chart.values : []) || [];

  const labels = chart.labels || [];
  const draw = points(values);


  return (
    <div className="card p-5 flex flex-col">
      <div className="flex flex-wrap gap-3 justify-between items-start">
        <div>
          <h2 className="font-extrabold text-xl leading-7">
            حجم العمليات والتدفقات المالية الأسبوعية
          </h2>

          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
            مقارنة أداء الأسابيع الأربعة الماضية مع ذروة عطلات نهاية الأسبوع
          </p>
        </div>

        <div className="chip max-w-full p-1 flex flex-nowrap overflow-x-auto scrollbar-hide text-[11px] font-bold">
          {tabs.map((t) =>
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={
            "shrink-0 whitespace-nowrap rounded-lg px-3 py-2 cursor-pointer " + (
            tab === t.key ?
            "bg-white dark:bg-slate-700 shadow text-sky-700 dark:text-sky-400" :
            "text-slate-600 dark:text-slate-400")
            }
          >
              {t.name}
            </button>
          )}
        </div>
      </div>

      <Area pts={draw.pts} line={draw.line} />

      <div
        dir="ltr"
        className="flex justify-between text-[10px] text-slate-600 dark:text-slate-300 mt-2"
      >
        {labels.map((l) =>
        <span key={l}>{l}</span>
        )}
      </div>

      {chart.peak &&
      <div className="chip mt-4 p-3 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center text-orange-500">
              <LuFlame />
            </span>

            <span>{chart.peak}</span>
          </div>

          {chart.peakDetails &&
        <button
          onClick={() => setPeak(!peak)}
          className="text-sky-700 dark:text-sky-400 font-bold cursor-pointer"
        >
              {peak ? "إخفاء التفاصيل" : "عرض تفاصيل الذروة"}
            </button>
        }
        </div>
      }

      {peak &&
      <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 px-3 whitespace-pre-line">
          {chart.peakDetails}
        </div>
      }
    </div>);

};
const Donut = ({ services }) => {
  const parts = services.map((s, i) => {
    const from = services.
    slice(0, i).
    reduce((sum, x) => sum + (Number(x.percent) || 0), 0);

    const to = from + (Number(s.percent) || 0);

    return colors[i % colors.length] + " " + from + "% " + to + "%";
  });

  const bg = parts.length ?
  "conic-gradient(" + parts.join(", ") + ")" :
  "var(--ring-track, #e5e7eb)";

  return (
    <div className="flex justify-center my-6">
      <div
        className="w-[190px] h-[190px] rounded-full flex items-center justify-center"
        style={{ background: bg }}
      >
        <div className="w-[130px] h-[130px] rounded-full bg-white dark:bg-slate-900 flex flex-col items-center justify-center">
          <div className="font-extrabold text-xl">
            {services.length ? "100%" : "-"}
          </div>

          <div className="text-[10px] text-slate-600 dark:text-slate-400">
            تغطية القطاعات
          </div>
        </div>

      </div>
    </div>);


};



const ServicesChart = ({ services = [] }) => {
  return (
    <div className="card p-5 flex flex-col">
      <div className="flex justify-between items-start">
        <div>


          <h2 className="font-extrabold text-lg">
            الخدمات الأكثر طلبا
          </h2>


          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
            توزيع حصة الطلبات المكتملة حسب التخصص
          </p>
        </div>

        <LuChartPie className="text-slate-500 dark:text-slate-400" />
      </div>

      <Donut services={services} />

      <div className="flex flex-col gap-2 mt-auto">
        {services.map((s, i) =>
        <div
          key={s.name}
          className="chip px-3 py-2 flex items-center justify-between text-[11px]"
        >
            <span className="flex items-center gap-2">
              <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: colors[i % colors.length] }}
            ></span>{" "}
              {s.name}
            </span>

            <b>{s.percent}%</b>
          </div>
        )}
      </div>
      
    </div>);

};

export { ServicesChart };
export default RevenueChart;