import { createElement, lazy, useState } from "react";

// زي React.lazy، لكن لو ملف الصفحة اتحمّل قبل الرسم بتظهر فورًا من غير شاشة تحميل
export function lazyPage(load) {
  let loaded = null;
  const loadPage = () =>
    load().then((module) => {
      loaded = module.default;
      return module;
    });
  const Lazy = lazy(loadPage);

  // الاختيار ثابت طول ما الصفحة مفتوحة، عشان حالتها ما تتصفّرش
  const Page = (props) => {
    const [Component] = useState(() => loaded || Lazy);
    return createElement(Component, props);
  };
  Page.preload = loadPage;
  return Page;
}
