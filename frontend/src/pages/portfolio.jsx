import { useState, useEffect } from "react";

import PortfolioHero from "../components/portfolio/PortfolioHero";
import UploadProject from "../components/portfolio/UploadProject";
import PortfolioFilters from "../components/portfolio/PortfolioFilters";
import ProjectCard from "../components/portfolio/ProjectCard";
import ImageViewer from "../components/portfolio/ImageViewer";
import ExpertTips from "../components/portfolio/ExpertTips";

import projectsData, { portfolioCategories } from "../data/portfolio";

const STORAGE_KEY = "maharty_portfolio_projects";

const Portfolio = () => {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : projectsData;
    } catch {
      return projectsData;
    }
  });
  const [category, setCategory] = useState("all");
  const [view, setView] = useState("grid");
  const [viewing, setViewing] = useState(null); // المشروع اللي صوره مفتوحة

  useEffect(() => {
    fetch("http://localhost:3000/api/craftsman/portfolio", {
      credentials: "include",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data.projects));
          } catch {}
        }
      })
      .catch(() => {});
  }, []);

  const syncProjects = (next) => {
    setProjects(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    fetch("http://localhost:3000/api/craftsman/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ projects: next }),
    }).catch(() => {});
  };

  const categoryName = (key) => {
    const c = portfolioCategories.find((x) => x.key === key);
    return c ? c.name : key;
  };

  // الإحصائيات
  const withBeforeAfter = projects.filter((p) => p.images.length >= 2).length;
  const stats = {
    projects: projects.length,
    images: projects.reduce((sum, p) => sum + p.images.length, 0),
    views: 1280,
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
    (p) => category === "all" || p.category === category
  );

  const publish = (data) => {
    const images = data.images.map((url, i) => {
      let label = "";
      if (data.beforeAfter && data.images.length >= 2) {
        if (i === 0) label = "قبل";
        if (i === 1) label = "بعد";
      }
      return { url, label };
    });

    const newProject = {
      id: Date.now(),
      title: data.title,
      description: "",
      category: data.category,
      location: "-",
      date: new Date().toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      duration: "-",
      badge: null,
      images: images,
    };

    syncProjects([newProject, ...projects]);
    setCategory("all");
    alert("تم نشر المشروع في المعرض");
  };

  const edit = (project) => {
    const title = window.prompt("عنوان المشروع الجديد:", project.title);
    if (!title || !title.trim()) return;
    syncProjects(
      projects.map((p) => (p.id === project.id ? { ...p, title: title } : p))
    );
  };

  const remove = (project) => {
    if (!window.confirm("متأكد إنك عايز تحذف مشروع: " + project.title + "؟"))
      return;
    syncProjects(projects.filter((p) => p.id !== project.id));
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("تم نسخ رابط المعرض");
    } catch {
      alert("مقدرتش أنسخ الرابط");
    }
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <PortfolioHero stats={stats} onShare={share} />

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
};

export default Portfolio;