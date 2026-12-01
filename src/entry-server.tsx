import { renderToString } from "react-dom/server";
import { App, getPage, pages } from "./App";

export const routes = [...pages.map((page) => page.path), "/404.html"];

export function render(pathname: string) {
  const page = getPage(pathname);
  return {
    html: renderToString(<App pathname={pathname} />),
    title: page.title,
    description: page.description,
  };
}
