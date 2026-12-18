import { createElement, lazy, useState } from "react";


export function lazyPage(load) {
  let loaded = null;
  const loadPage = () =>
  load().then((module) => {
    loaded = module.default;
    return module;
  });
  const Lazy = lazy(loadPage);


  const Page = (props) => {
    const [Component] = useState(() => loaded || Lazy);
    return createElement(Component, props);
  };
  Page.preload = loadPage;
  return Page;
}