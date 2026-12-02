import { useEffect, useRef } from "react";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import {
  About,
  Barbershop,
  Education,
  Legal,
  Masters,
  NotFound,
  Piercing,
  Removal,
  Tattoo,
} from "./pages/InnerPages";
import { base } from "./data/site";
import "./styles/club-pages.css";

export const pages = [
  {
    path: "/",
    title: "BIG BANG club — барбершоп и тату в Нижнекамске",
    description:
      "Твой стиль. Твой характер. Стрижки, борода, тату и пирсинг в BIG BANG club. Нижнекамск, Сююмбике, 7.",
    component: Home,
  },
  {
    path: "/barbershop/",
    title: "Барбершоп — услуги и цены | BIG BANG club",
    description:
      "Мужские стрижки, оформление бороды, уход и укладка в Нижнекамске. Выбери своего барбера и запишись онлайн.",
    component: Barbershop,
  },
  {
    path: "/tattoo/",
    title: "Тату-студия — мастера и цены | BIG BANG club",
    description:
      "Татуировки в Нижнекамске: консультация, эскиз и работа с мастером. Сююмбике, 7.",
    component: Tattoo,
  },
  {
    path: "/piercing/",
    title: "Пирсинг в Нижнекамске | BIG BANG club",
    description:
      "Проколы и замена украшений в BIG BANG club. Услуги, цены и консультация мастера.",
    component: Piercing,
  },
  {
    path: "/removal/",
    title: "Удаление тату — консультация | BIG BANG club",
    description:
      "Лазерное удаление татуировок в Нижнекамске. Индивидуальная консультация перед процедурой.",
    component: Removal,
  },
  {
    path: "/mastera/",
    title: "Наши мастера | BIG BANG club",
    description:
      "Барберы и тату-мастера BIG BANG club. Найди своего мастера в Нижнекамске.",
    component: Masters,
  },
  {
    path: "/obuchenie/",
    title: "Обучение барберингу и тату | BIG BANG club",
    description:
      "Барберинг и основы тату-мастерства с нуля в Нижнекамске. Теория и практика под руководством мастеров.",
    component: Education,
  },
  {
    path: "/nac/",
    title: "О клубе | BIG BANG club",
    description:
      "BIG BANG club — барбершоп и тату-студия в Нижнекамске с 2019 года. Свои люди, свой стиль.",
    component: About,
  },
  {
    path: "/regulation.html",
    title: "Политика конфиденциальности | BIG BANG club",
    description:
      "Информация об операторе и ссылка на политику обработки персональных данных BIG BANG club.",
    component: Legal,
  },
  {
    path: "/consent.html",
    title: "Обработка данных | BIG BANG club",
    description: "Документы об обработке персональных данных BIG BANG club.",
    component: () => <Legal consent />,
  },
];

export function getPage(pathname: string) {
  const cleanPath =
    pathname === base || pathname.startsWith(`${base}/`)
      ? pathname.slice(base.length)
      : pathname;
  const normalized = cleanPath.endsWith(".html")
    ? cleanPath
    : `${cleanPath.replace(/\/$/, "")}/`;
  return (
    pages.find((page) => page.path === normalized) ?? {
      path: "/404.html",
      title: "Страница не найдена | BIG BANG club",
      description: "Вернуться на главную BIG BANG club.",
      component: NotFound,
    }
  );
}

export function App({ pathname }: { pathname: string }) {
  const container = useRef<HTMLDivElement>(null);
  const page = getPage(pathname);
  const Page = page.component;

  useEffect(() => {
    document.title = page.title;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    // Load animation code separately; the content is readable before it arrives.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      import("./motion").then(({ initializeMotion }) => {
        if (!disposed && container.current)
          cleanup = initializeMotion(container.current);
      });
    }
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [page.title]);

  return (
    <div ref={container}>
      <Layout pagePath={page.path}>
        <Page />
      </Layout>
    </div>
  );
}
