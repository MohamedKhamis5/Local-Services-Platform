import { useAction } from "../services/useAction";
import { Load } from "./Market";
import { api, base } from "../services/api";
import { useState } from "react";

import PortfolioHero from "../components/portfolio/PortfolioHero";
import UploadProject from "../components/portfolio/UploadProject";
import PortfolioFilters from "../components/portfolio/PortfolioFilters";
import ProjectCard from "../components/portfolio/ProjectCard";
import ImageViewer from "../components/portfolio/ImageViewer";
import ExpertTips from "../components/portfolio/ExpertTips";

import { portfolioCategories } from "../data/portfolio";

const item = (p) => ({
  ...p,
  id: p._id,
  date: p.createdAt.slice(0, 10),
  duration: "—",
  images: p.images.map((url, i) => ({
    url: base + url,
    label: p.beforeAfter && p.images.length > 1 ? ["قبل", "بعد"][i] : "",
  })),
});
const Portfolio = () => (
  <Load paths={["portfolio"]}>
    {(items) => <Gallery projectsData={items.map(item)} />}
  </Load>
);
function Gallery({ projectsData }) {
  const { run, notice } = useAction();
  const [projects, setProjects] = useState(projectsData);
  const [category, setCategory] = useState("all");
  const [view, setView] = useState("grid");
  const [viewing, setViewing] = useState(null); // المشروع اللي صوره مفتوحة

  const categoryName = (key) => {
    const c = portfolioCategories.find((x) => x.key === key);
    return c ? c.name : key;
  };

  // الإحصائيات
  const withBeforeAfter = projects.filter(
    (p) => p.beforeAfter && p.images.length >= 2,
  ).length;
  const stats = {
    projects: projects.length,
    images: projects.reduce((sum, p) => sum + p.images.length, 0),
    views: new Set(projects.map((x) => x.category)).size,
    beforeAfter: projects.length
      ? Math.round((withBeforeAfter / projects.length) * 100)
      : 0,
  };

  // التابات مع العدد
  const tabs = [{ key: "all", name: "الكل", count: projects.length }];
  portfolioCategories.forEach((c) => {
    tabs.push({
      key: c.key,
      name: c.name,
      count: projects.filter((p) => p.category === c.key).length,
    });
  });

  const shown = projects.filter(
    (p) => category === "all" || p.category === category,
  );

  const publish = (data) =>
    run(async () => {
      const form = new FormData();
      for (const key of [
        "title",
        "category",
        "beforeAfter",
        "location",
        "description",
      ])
        form.set(key, data[key]);
      for (const url of data.images)
        form.append("image", await (await fetch(url)).blob(), "photo.jpg");
      setProjects([item(await api("portfolio", "POST", form)), ...projects]);
      setCategory("all");
    }, "تم نشر المشروع");
  const edit = (p) =>
    run(async () => {
      const title = prompt("عنوان المشروع", p.title);
      if (title) {
        const saved = item(await api("portfolio/" + p.id, "PATCH", { title }));
        setProjects(projects.map((x) => (x.id === p.id ? saved : x)));
      }
    });
  const remove = (p) =>
    run(async () => {
      if (confirm("حذف المشروع؟")) {
        await api("portfolio/" + p.id, "DELETE");
        setProjects(projects.filter((x) => x.id !== p.id));
      }
    });
  const share = async () => {
    try {
      await navigator.clipboard.writeText(
        location.origin + "/providers/" + (await api("me")).user._id,
      );
      alert("تم نسخ رابط المعرض");
    } catch {
      alert("مقدرتش أنسخ الرابط");
    }
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <PortfolioHero stats={stats} onShare={share} />

        {notice}
        <UploadProject categories={portfolioCategories} onPublish={publish} />

        <PortfolioFilters
          tabs={tabs}
          active={category}
          onChange={setCategory}
          view={view}
          onView={setView}
        />

        <div
          className={
            "grid gap-5 " +
            (view === "grid" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1")
          }
        >
          {shown.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              categoryName={categoryName(p.category)}
              onEdit={edit}
              onDelete={remove}
              onView={setViewing}
            />
          ))}
        </div>

        {shown.length === 0 && (
          <div className="bg-white rounded-3xl p-10 text-center text-slate-500">
            لا توجد مشاريع في هذا التصنيف
          </div>
        )}

        <ExpertTips />
      </div>

      {viewing && (
        <ImageViewer project={viewing} onClose={() => setViewing(null)} />
      )}
    </div>
  );
}

export default Portfolio;
