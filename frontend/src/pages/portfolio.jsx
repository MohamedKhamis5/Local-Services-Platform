import { useState, useEffect } from "react";

import PortfolioHero from "../components/portfolio/PortfolioHero";
import UploadProject from "../components/portfolio/UploadProject";
import PortfolioFilters from "../components/portfolio/PortfolioFilters";
import ProjectCard from "../components/portfolio/ProjectCard";
import ImageViewer from "../components/portfolio/ImageViewer";
import ExpertTips from "../components/portfolio/ExpertTips";

import { portfolioCategories } from "../data/portfolio";
import { ErrorState } from "../components/common/States";
import { api, errorMessage } from "../lib/api";

// معرض الأعمال — مربوط بـ /api/pro/portfolio (رفع فعلي للصور)
const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [views, setViews] = useState(0);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [category, setCategory] = useState("all");
  const [view, setView] = useState("grid");
  const [viewing, setViewing] = useState(null); // المشروع اللي صوره مفتوحة

  useEffect(() => {
    let alive = true;
    api("/api/pro/portfolio").then((res) => {
      if (!alive) return;
      if (res.ok) {
        setProjects(res.data.projects || []);
        setViews(res.data.stats?.views || 0);
      } else {
        setLoadError(errorMessage(res, "تعذر تحميل المعرض"));
      }
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [attempt]);

  const retry = () => {
    setLoadError("");
    setLoading(true);
    setAttempt((n) => n + 1);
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
    views,
    beforeAfter: projects.length
      ? Math.round((withBeforeAfter / projects.length) * 100)
      : 0,
  };

  // التابات مع العدد (بنعرض بس التصنيفات اللي فيها مشاريع + الكل)
  const tabs = [{ key: "all", name: "الكل", count: projects.length }];
  portfolioCategories.forEach((c) => {
    const count = projects.filter((p) => p.category === c.key).length;
    if (count || category === c.key) tabs.push({ key: c.key, name: c.name, count });
  });

  const shown = projects.filter(
    (p) => category === "all" || p.category === category
  );

  // يرجّع رسالة خطأ أو null
  const publish = async (data) => {
    const form = new FormData();
    form.append("title", data.title);
    form.append("description", data.description);
    form.append("category", data.category);
    form.append("beforeAfter", String(data.beforeAfter));
    data.files.forEach((file) => form.append("images", file));

    const res = await api("/api/pro/portfolio", { method: "POST", form });
    if (!res.ok) return errorMessage(res, "تعذر نشر المشروع");
    setProjects((list) => [res.data.project, ...list]);
    setCategory("all");
    setNotice("تم نشر المشروع في المعرض");
    return null;
  };

  const edit = async (project) => {
    const title = window.prompt("عنوان المشروع الجديد:", project.title);
    if (!title || !title.trim() || title.trim() === project.title) return;
    const res = await api(`/api/pro/portfolio/${project.id}`, {
      method: "PATCH",
      body: { title: title.trim() },
    });
    if (!res.ok) {
      setNotice(errorMessage(res, "تعذر تعديل المشروع"));
      return;
    }
    setProjects((list) => list.map((p) => (p.id === project.id ? res.data.project : p)));
  };

  const remove = async (project) => {
    if (!window.confirm("متأكد إنك عايز تحذف مشروع: " + project.title + "؟"))
      return;
    const res = await api(`/api/pro/portfolio/${project.id}`, { method: "DELETE" });
    if (!res.ok) {
      setNotice(errorMessage(res, "تعذر حذف المشروع"));
      return;
    }
    setProjects((list) => list.filter((p) => p.id !== project.id));
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNotice("تم نسخ رابط المعرض");
    } catch {
      setNotice("تعذر نسخ الرابط");
    }
  };

  return (
    <div dir="rtl" className="bg-[#F7F9FC] dark:bg-slate-950 min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {notice && (
          <div className="bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 text-sm rounded-2xl px-4 py-3 flex justify-between">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} className="cursor-pointer">
              ✕
            </button>
          </div>
        )}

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

        {loadError && <ErrorState message={loadError} onRetry={retry} />}

        {!loading && !loadError && shown.length === 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center text-slate-600 dark:text-slate-400">
            {projects.length ? "لا توجد مشاريع في هذا التصنيف" : "لسه مفيش مشاريع — ارفع أول شغل ليك من فوق"}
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
