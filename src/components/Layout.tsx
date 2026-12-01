import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow, Button } from "./ui";
import { url, booking, telegram, maps, phone } from "../data/site";

const navigation = [
  ["barbershop/", "Барбершоп"],
  ["tattoo/", "Тату"],
  ["piercing/", "Пирсинг"],
  ["removal/", "Удаление тату"],
  ["mastera/", "Мастера"],
  ["obuchenie/", "Обучение"],
  ["nac/", "О клубе"],
];

export function Layout({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    const intro = document.querySelector("main > section");
    if (!intro) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowBooking(!entry.isIntersecting);
    });
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  function openMenu() {
    menu.current?.showModal();
    toggle.current?.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    menu.current?.close();
  }

  function onMenuClosed() {
    toggle.current?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <header className="header">
        <a className="brand" href={url()} aria-label="BIG BANG club — главная">
          <img
            src={url("images/original/logo.png")}
            alt="BIG BANG club"
            width="69"
            height="58"
          />
        </a>
        <nav className="desktop-nav" aria-label="Основная навигация">
          <a href={url("barbershop/")}>Барбершоп</a>
          <a href={url("tattoo/")}>Тату и пирсинг</a>
          <a href={url("mastera/")}>Мастера</a>
          <a href={url("obuchenie/")}>Обучение</a>
        </nav>
        <div className="header-actions">
          <a className="header-location" href={url("#contacts")}>
            <span className="location-dot" />
            Нижнекамск<span className="location-address">Сююмбике, 7</span>
          </a>
          <Button
            className="small dark"
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
          >
            Записаться
          </Button>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-label="Открыть меню"
            aria-expanded="false"
            aria-controls="mobile-menu"
            onClick={openMenu}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <dialog
        ref={menu}
        id="mobile-menu"
        className="mobile-menu"
        aria-labelledby="menu-title"
        onClose={onMenuClosed}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="menu-content">
          <div className="menu-top">
            <span id="menu-title">BIG BANG CLUB</span>
            <button
              className="menu-close"
              aria-label="Закрыть меню"
              onClick={closeMenu}
            >
              ✕
            </button>
          </div>
          <nav aria-label="Мобильная навигация">
            <a href={url()} onClick={closeMenu}>
              Главная
            </a>
            {navigation.map(([path, label]) => (
              <a key={path} href={url(path)} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a href={url("#contacts")} onClick={closeMenu}>
              Контакты
            </a>
          </nav>
          <a href="tel:+79179007949">{phone}</a>
        </div>
      </dialog>
      <main id="main">{children}</main>
      <footer id="contacts" className="footer">
        <div className="footer-top">
          <span className="eyebrow">НЕ ОТКЛАДЫВАЙ НА ПОТОМ</span>
          <span>ТВОЁ КРЕСЛО ЖДЁТ.</span>
        </div>
        <div className="footer-heading">
          <h2>
            <a
              className="footer-booking"
              href={booking}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Записаться в BIG BANG"
            >
              ЗАПИСАТЬСЯ <Arrow diagonal />
            </a>
          </h2>
        </div>
        <div className="contact-grid">
          <div>
            <span className="eyebrow">ЗАХОДИ</span>
            <a href={maps} target="_blank" rel="noopener noreferrer">
              Сююмбике, 7<br />
              Нижнекамск ↗
            </a>
          </div>
          <div>
            <span className="eyebrow">НА СВЯЗИ</span>
            <a href="tel:+79179007949">{phone}</a>
            <div className="socials">
              <a href={telegram} target="_blank" rel="noopener noreferrer">
                Telegram ↗
              </a>
              <a
                href="https://vk.com/big_bang.club"
                target="_blank"
                rel="noopener noreferrer"
              >
                ВКонтакте ↗
              </a>
            </div>
          </div>
          <div>
            <span className="eyebrow">ВРЕМЯ ДЛЯ СЕБЯ</span>
            <p>10:00–21:00</p>
            <small>Перерыв 14:00–14:55</small>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BIG BANG club</span>
          <a href={url("regulation.html")}>Политика конфиденциальности</a>
          <a href={url("consent.html")}>Обработка данных</a>
          <a href={url("nac/")}>О клубе ↗</a>
        </div>
        <p className="legal-caption">
          ИП Макаров Владислав Валерьевич · ИНН 165126388127 · ОГРНИП
          319169000074752
        </p>
        <div className="footer-wordmark" aria-hidden="true">
          BIG BANG<span>CLUB</span>
        </div>
      </footer>
      {showBooking ? (
        <a
          className="mobile-booking"
          href={booking}
          target="_blank"
          rel="noopener noreferrer"
        >
          Выбрать время <Arrow diagonal />
        </a>
      ) : null}
    </>
  );
}
