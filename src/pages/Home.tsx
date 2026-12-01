import { useState } from "react";
import {
  Arrow,
  Button,
  EditorialImage,
  PriceList,
  Team,
} from "../components/ui";
import {
  barbers,
  barberServices,
  tattooServices,
  piercingServices,
  booking,
  telegram,
  maps,
  url,
} from "../data/site";

const directions = [
  {
    title: "Барбершоп",
    description: "Стрижки, борода, уход",
    price: "от 1 300 ₽",
    href: "barbershop/",
    image: "service-haircut",
    fallback: "work",
    alt: "Форма мужской стрижки крупным планом",
  },
  {
    title: "Тату",
    description: "Твоя идея. Почерк мастера.",
    price: "от 3 000 ₽",
    href: "tattoo/",
    image: "service-tattoo",
    fallback: "interior",
    alt: "Тату-машинка и стерильные расходники",
  },
  {
    title: "Пирсинг",
    description: "Акцент, который решает",
    price: "от 800 ₽",
    href: "piercing/",
    image: "service-piercing",
    fallback: "club",
    alt: "Титановые украшения для пирсинга",
  },
];

const priceGroups = [
  {
    name: "Барбершоп",
    services: barberServices.slice(0, 6),
    href: "barbershop/",
    contact: booking,
  },
  {
    name: "Тату",
    services: tattooServices,
    href: "tattoo/",
    contact: telegram,
  },
  {
    name: "Пирсинг",
    services: piercingServices.slice(0, 6),
    href: "piercing/",
    contact: telegram,
  },
];

function ServiceExplorer() {
  const [active, setActive] = useState(0);

  return (
    <section className="service-explorer section" id="directions">
      <div className="explorer-heading" data-reveal>
        <span className="eyebrow">ВЫБИРАЙ НАПРАВЛЕНИЕ</span>
        <h2>
          ЧТО БУДЕМ
          <br />
          ДЕЛАТЬ<span className="red-text">?</span>
        </h2>
        <p>
          Одна дверь. Разные способы
          <br />
          посмотреть на себя по-новому.
        </p>
      </div>
      <div className="explorer-grid">
        <div className="service-index">
          {directions.map((direction, index) => (
            <a
              key={direction.title}
              className={`service-index-link ${active === index ? "is-active" : ""}`}
              href={url(direction.href)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="service-index-number">0{index + 1}</span>
              <div>
                <h3>{direction.title}</h3>
                <span>{direction.description}</span>
              </div>
              <span className="service-index-price">{direction.price}</span>
              <span className="service-index-arrow">
                <Arrow diagonal />
              </span>
            </a>
          ))}
          <a className="removal-link" href={url("removal/")}>
            Или начнём с чистого листа{" "}
            <span>
              Удаление тату <Arrow diagonal />
            </span>
          </a>
        </div>
        <div className="service-preview" aria-hidden="true">
          {directions.map((direction, index) => (
            <div
              className={`service-preview-frame ${active === index ? "is-active" : ""}`}
              key={direction.image}
            >
              <EditorialImage
                name={direction.image}
                fallback={direction.fallback}
                alt=""
                width={800}
                height={1000}
              />
            </div>
          ))}
          <span className="preview-caption">
            BIG BANG / {directions[active].title.toUpperCase()}
          </span>
          <span className="preview-counter">
            0{active + 1}
            <span> / 03</span>
          </span>
        </div>
      </div>
    </section>
  );
}

function ClubPrices() {
  const [active, setActive] = useState(0);
  const group = priceGroups[active];

  return (
    <section className="prices-stage section" id="prices">
      <div className="prices-heading" data-reveal>
        <span className="eyebrow">БЕЗ СЮРПРИЗОВ</span>
        <h2>
          УСЛУГИ.
          <br />
          <span>И ЦЕНЫ.</span>
        </h2>
        <p>
          Выбери своё. А детали
          <br />
          мы обсудим перед началом.
        </p>
        <div className="prices-detail-photo">
          <EditorialImage
            name="service-beard"
            fallback="atmosphere"
            alt="Аккуратная форма и контур бороды"
            width={600}
            height={750}
          />
        </div>
      </div>
      <div className="prices-content">
        <div
          className="price-filters"
          role="group"
          aria-label="Направление услуг"
        >
          {priceGroups.map((item, index) => (
            <button
              key={item.name}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item.name}
              <span>0{index + 1}</span>
            </button>
          ))}
        </div>
        <div className="price-content" key={group.name}>
          <PriceList services={group.services} contact={group.contact} />
        </div>
        <div className="prices-bottom">
          <p className="fine-print">
            Стоимость зависит от услуги и мастера.
            <br />
            Актуальная цена — при записи.
          </p>
          <a className="text-link" href={url(group.href)}>
            Полный прайс <Arrow diagonal />
          </a>
        </div>
        <Button href={group.contact} target="_blank" rel="noopener noreferrer">
          {active === 0 ? "Выбрать время" : "Обсудить с мастером"}
        </Button>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <section className="club-hero" aria-labelledby="hero-title">
        <div className="hero-topline">
          <span>БАРБЕРШОП + ТАТУ-СТУДИЯ</span>
          <span>НИЖНЕКАМСК, СЮЮМБИКЕ, 7</span>
        </div>
        <div className="hero-stage">
          <h1 className="club-title" id="hero-title">
            <span>BIG</span>
            <span>
              BANG<span className="club-title-dot">.</span>
            </span>
            <span className="sr-only">
              {" "}
              club — барбершоп и тату в Нижнекамске
            </span>
          </h1>
          <div className="hero-portrait">
            <EditorialImage
              name="hero-desktop"
              fallback="atmosphere"
              alt="Мужская стрижка и оформление бороды"
              width={1120}
              height={1400}
              eager
            />
          </div>
          <div className="hero-caption">
            <p>
              Стрижём. Бьём тату.
              <br />
              Собираем своих с 2019 года.
            </p>
            <Button href={booking} target="_blank" rel="noopener noreferrer">
              Записаться в клуб
            </Button>
          </div>
          <span className="hero-vertical" aria-hidden="true">
            BE YOURSELF. / BIG BANG CLUB
          </span>
          <a className="hero-club-photo" href={url("nac/")}>
            <img
              src={url("images/original/hall.webp")}
              alt="Зона отдыха в BIG BANG club"
              width={1000}
              height={1333}
            />
            <span>
              МЕСТО ДЛЯ СВОИХ <Arrow diagonal />
            </span>
          </a>
          <span className="hero-edition">СТИЛЬ НЕ ПО ШАБЛОНУ.</span>
        </div>
        <div className="hero-footnote">
          <a href="#directions">
            ЗАГЛЯНИ ВНУТРЬ <span aria-hidden="true">↓</span>
          </a>
          <span>СТРИЖКИ / БОРОДА / ТАТУ / ПИРСИНГ</span>
          <span>10:00–21:00</span>
        </div>
      </section>

      <div className="club-ribbon" aria-hidden="true">
        <div>
          БЫТЬ СОБОЙ <span>×</span> BIG BANG CLUB <span>×</span> БЫТЬ СОБОЙ{" "}
          <span>×</span> BIG BANG CLUB <span>×</span>
        </div>
      </div>

      <ServiceExplorer />

      <section className="club-space">
        <div className="space-heading">
          <span className="eyebrow">ЭТО BIG BANG</span>
          <span>ЗА ДВЕРЬЮ НА СЮЮМБИКЕ, 7</span>
        </div>
        <div className="space-grid">
          <div className="space-images">
            <div className="space-main">
              <img
                src={url("images/original/club-detail.webp")}
                alt="Барберское кресло и рабочее место в BIG BANG"
                width={1000}
                height={1333}
                loading="lazy"
              />
            </div>
            <figure className="space-inset">
              <img
                src={url("images/original/lounge.webp")}
                alt="Инструменты на рабочем месте барбера BIG BANG"
                width={1800}
                height={1350}
                loading="lazy"
              />
              <figcaption>ИНСТРУМЕНТЫ НАШЕГО РЕМЕСЛА</figcaption>
            </figure>
          </div>
          <div className="space-copy">
            <h2 data-reveal>
              ЗА СТРИЖКОЙ.
              <br />
              <span>ЗА ТАТУ.</span>
              <br />К СВОИМ.
            </h2>
            <p>
              Кожа кресел, графика на стенах, кофе и разговоры. Здесь барберинг
              встречается с тату-культурой, а знакомство с мастером не
              заканчивается у зеркала.
            </p>
            <p>Приходи с идеей. Или просто заходи — разберёмся вместе.</p>
            <a className="text-link" href={url("nac/")}>
              Познакомиться с клубом <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="space-sign" aria-hidden="true">
          СЮЮМБИКЕ, 7. BIG BANG.
        </div>
      </section>

      <ClubPrices />

      <section className="home-team section">
        <div className="team-heading" data-reveal>
          <div>
            <span className="eyebrow">ЗНАКОМЬСЯ</span>
            <h2>
              НАШИ.
              <br />
              <span>ТВОИ.</span>
            </h2>
          </div>
          <div>
            <p>
              Те самые люди по ту сторону зеркала.
              <br />
              Выбирай мастера, с которым на одной волне.
            </p>
            <a className="text-link" href={url("mastera/")}>
              Барберы и тату-мастера <Arrow diagonal />
            </a>
          </div>
        </div>
        <Team people={barbers.slice(0, 4)} />
      </section>

      <section className="academy-banner">
        <div className="academy-art">
          <EditorialImage
            name="tools-wide"
            fallback="lounge"
            alt="Инструменты барбера"
            width={1600}
            height={900}
          />
          <span>BIG BANG / ОБУЧЕНИЕ</span>
        </div>
        <div className="academy-copy">
          <span className="eyebrow">С ДРУГОЙ СТОРОНЫ КРЕСЛА</span>
          <h2 data-reveal>
            ПЕРЕДАЁМ
            <br />
            РЕМЕСЛО.
          </h2>
          <p>
            Барберинг и тату с нуля.
            <br />
            Теория, практика и мастера рядом.
          </p>
          <Button href={url("obuchenie/")}>Хочу научиться</Button>
        </div>
      </section>

      <section className="club-reviews section">
        <span className="review-bracket" aria-hidden="true">
          [
        </span>
        <div>
          <span className="eyebrow">РЕПУТАЦИЯ СКЛАДЫВАЕТСЯ ИЗ ВСТРЕЧ</span>
          <h2>
            КАК ЭТО БЫЛО?
            <br />
            СПРОСИ У НАШИХ.
          </h2>
          <a
            className="text-link"
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            Гости о BIG BANG на Яндекс Картах <Arrow diagonal />
          </a>
        </div>
        <span className="review-bracket" aria-hidden="true">
          ]
        </span>
      </section>
    </>
  );
}
