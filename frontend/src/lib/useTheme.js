import { useState, useEffect, useCallback } from "react";

const KEY = "maharty-theme";

function getInitial() {
  const saved = localStorage.getItem(KEY);
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function useTheme() {
  const [dark, setDark] = useState(getInitial);

  useEffect(() => {
    const el = document.documentElement;
    if (dark) {
      el.classList.add("dark");
      localStorage.setItem(KEY, "dark");
    } else {
      el.classList.remove("dark");
      localStorage.setItem(KEY, "light");
    }
    // لون شريط المتصفح على الموبايل (نفس لون الهيدر)
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0f172a" : "#ffffff");
  }, [dark]);

  const toggle = useCallback(() => setDark((d) => !d), []);

  return { dark, toggle };
}
