import { useState } from "react";
import "../styles/home.css";
import {
  Arrow,
  Button,
  EditorialImage,
  PriceList,
  Team,
} from "../components/ui";
import {
  barbers,
  tattooArtists,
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
      <section className="poster-hero" aria-labelledby="hero-title">
        <div className="poster-kicker">
          <span>БАРБЕРШОП × ТАТУ-СТУДИЯ</span>
          <span>НИЖНЕКАМСК / СЮЮМБИКЕ, 7</span>
        </div>
        <h1 className="poster-title" id="hero-title">
          BIG BANG<span className="sr-only"> club — барбершоп и тату в Нижнекамске</span>
        </h1>
        <div className="poster-spread">
          <a className="poster-room" href={url("nac/")}>
            <img src={url("images/original/hall.webp")} alt="Кожаные диваны, красный ковёр и графика на стенах BIG BANG" width={1000} height={1333} fetchPriority="high" />
            <span className="poster-room-label">ЗАХОДИ. ТЫ К СВОИМ. <Arrow diagonal /></span>
          </a>
          <div className="poster-side">
            <div className="poster-statement">
              <span className="eyebrow">ОДНО МЕСТО. РАЗНЫЙ ПОЧЕРК.</span>
              <p>СТРИЖЁМ.<br />БЬЁМ ТАТУ.<br /><span>ЗНАКОМИМСЯ.</span></p>
            </div>
            <a className="poster-tattoo" href={url("tattoo/")}>
              <EditorialImage name="service-tattoo" fallback="interior" alt="Тату-машинка и расходные материалы — иллюстрация направления" width={800} height={1000} eager />
              <span>ТВОЯ ИДЕЯ. НАШИ РУКИ. <Arrow diagonal /></span>
            </a>
          </div>
        </div>
        <div className="poster-booking">
          <p>Новая стрижка. Первая тату.<br />Или просто снова к своему мастеру.</p>
          <a className="poster-tattoo-link" href={telegram} target="_blank" rel="noopener noreferrer">Обсудить тату <Arrow diagonal /></a>
          <Button className="dark" href={booking} target="_blank" rel="noopener noreferrer">Записаться на стрижку</Button>
        </div>
      </section>

      <section className="work-spread section" aria-labelledby="work-title">
        <div className="work-intro" data-reveal>
          <span className="eyebrow">ИЗ КРЕСЛА BIG BANG</span>
          <h2 id="work-title">ХОРОШО<br /> СИДИТ.</h2>
          <p>Форма, контур, детали.<br />Стрижки из жизни клуба.</p>
          <a className="text-link" href={url("barbershop/")}>В барбершоп <Arrow diagonal /></a>
        </div>
        <figure className="work-shot" data-reveal>
          <img src={url("images/original/work.webp")} alt="Мужская стрижка: короткие виски и объём сверху" width={720} height={960} loading="lazy" />
          <figcaption><span>01 / ФОРМА</span><span>BIG BANG CLUB</span></figcaption>
        </figure>
        <figure className="work-shot work-shot-offset" data-reveal>
          <img src={url("images/original/detail.webp")} alt="Текстурная мужская стрижка из фотоматериалов клуба" width={720} height={960} loading="lazy" />
          <figcaption><span>02 / ТЕКСТУРА</span><span>BIG BANG CLUB</span></figcaption>
        </figure>
      </section>

      <section className="home-team section">
        <div className="team-heading" data-reveal>
          <div>
            <span className="eyebrow">БАРБЕРЫ И ТАТУ-МАСТЕРА</span>
            <h2>СВОИ<br /><span>ЛЮДИ.</span></h2>
          </div>
          <div>
            <p>У каждого свой почерк.<br />У тебя — свой мастер.</p>
            <a className="text-link" href={url("mastera/")}>Вся команда <Arrow diagonal /></a>
          </div>
        </div>
        <div className="home-team-pairs">
          <Team people={barbers.slice(0, 2)} />
          <Team people={tattooArtists.slice(0, 2)} contact={telegram} />
        </div>
      </section>

      <ServiceExplorer />

      <ClubPrices />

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
            <a className="text-link" href={url("nac/")}>
              Познакомиться с клубом <Arrow diagonal />
            </a>
          </div>
        </div>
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
