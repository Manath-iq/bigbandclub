import {
  Arrow,
  Button,
  EditorialImage,
  PriceList,
  SectionHeading,
  Team,
} from "../components/ui";
import { barbers, barberServices, booking, maps, url } from "../data/site";

const directions = [
  {
    title: "БАРБЕРШОП",
    caption: "Точная форма. Твой характер.",
    price: "Стрижки от 1 300 ₽",
    href: "barbershop/",
    image: "service-haircut",
    fallback: "work",
  },
  {
    title: "ТАТУ",
    caption: "Истории, которые остаются.",
    price: "От 3 000 ₽",
    href: "tattoo/",
    image: "service-tattoo",
    fallback: "interior",
  },
  {
    title: "ПИРСИНГ",
    caption: "Маленькая деталь. Большая разница.",
    price: "От 800 ₽",
    href: "piercing/",
    image: "service-piercing",
    fallback: "club",
  },
];

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-topline">
          <span>БАРБЕРШОП & ТАТУ-СТУДИЯ</span>
          <span>ЭСТ. 2019 / НИЖНЕКАМСК</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-label">
              <span className="tiny-star" aria-hidden="true">
                ✳
              </span>{" "}
              МЕСТО, ГДЕ ТЫ — ЭТО ТЫ
            </span>
            <h1 id="hero-title">
              <span className="title-line">
                <span>ТВОЙ СТИЛЬ.</span>
              </span>
              <span className="title-line">
                <span className="red-text">ТВОЙ</span>
              </span>
              <span className="title-line">
                <span className="red-text">ХАРАКТЕР.</span>
              </span>
            </h1>
            <div className="hero-bottom">
              <p>
                Хорошая стрижка. Тату со смыслом.
                <br />И свои люди — по ту сторону зеркала.
              </p>
              <Button href={booking} target="_blank" rel="noopener noreferrer">
                Записаться в клуб
              </Button>
            </div>
          </div>
          <div className="hero-visual">
            <EditorialImage
              name="hero-desktop"
              fallback="atmosphere"
              alt="Мужская стрижка — BIG BANG club"
              width={1080}
              height={1350}
              eager
            />
            <div className="hero-image-shade" />
            <span className="image-index">01 — BIG BANG PEOPLE</span>
            <div className="image-caption">
              <span>
                БОЛЬШЕ,
                <br />
                ЧЕМ СТРИЖКА.
              </span>
              <a href={url("nac/")} className="image-link" aria-label="О клубе">
                <Arrow diagonal />
              </a>
            </div>
            <span className="hero-stamp">
              BE YOURSELF.
              <br />
              WE’LL DO THE REST.
            </span>
          </div>
        </div>
        <div className="hero-footnote">
          <a href="#directions">
            ОТКРОЙ СВОЙ BIG BANG <span aria-hidden="true">↓</span>
          </a>
          <span>СТРИЖКИ · БОРОДА · ТАТУ · ПИРСИНГ</span>
          <span>01 / 06</span>
        </div>
      </section>

      <section id="directions" className="section directions">
        <SectionHeading number="01" label="ВЫБИРАЙ СВОЁ">
          ОДИН КЛУБ.
          <br />
          <span className="muted-heading">МНОГО СПОСОБОВ БЫТЬ СОБОЙ.</span>
        </SectionHeading>
        <div className="directions-grid">
          {directions.map((direction, index) => (
            <a
              className="direction-card"
              href={url(direction.href)}
              key={direction.title}
              data-reveal
            >
              <div className="direction-photo">
                <EditorialImage
                  name={direction.image}
                  fallback={direction.fallback}
                  alt={
                    direction.title === "БАРБЕРШОП"
                      ? "Мужская стрижка"
                      : direction.title === "ТАТУ"
                        ? "Тату-направление BIG BANG"
                        : "BIG BANG club"
                  }
                  width={800}
                  height={1000}
                />
                <span className="direction-index">0{index + 1}</span>
                <span className="direction-arrow">
                  <Arrow diagonal />
                </span>
              </div>
              <div className="direction-info">
                <h3>{direction.title}</h3>
                <span>{direction.price}</span>
              </div>
              <p>{direction.caption}</p>
            </a>
          ))}
        </div>
        <a className="removal-link" href={url("removal/")}>
          <span>Хочется начать с чистого листа?</span>
          <strong>
            Удаление татуировок <Arrow diagonal />
          </strong>
        </a>
      </section>

      <section className="manifesto" aria-labelledby="manifesto-title">
        <div className="manifesto-side">
          <span className="eyebrow">02 / НАШ ХАРАКТЕР</span>
          <span className="big-asterisk" aria-hidden="true">
            ✳
          </span>
          <span>
            НЕ ПОД КОПИРКУ.
            <br />
            ПОД ТЕБЯ.
          </span>
        </div>
        <div className="manifesto-copy">
          <h2 id="manifesto-title" data-reveal>
            МЫ НЕ МЕНЯЕМ
            <br />
            ТЕБЯ. <span>МЫ ПОМОГАЕМ</span>
            <br />
            БЫТЬ СОБОЙ.
          </h2>
          <div className="manifesto-bottom">
            <p>
              В BIG BANG приходят за стрижкой, а остаются за атмосферой. Здесь
              можно выдохнуть, выпить кофе и довериться мастеру. Без лишнего
              пафоса. Среди своих.
            </p>
            <Button className="outline light" href={url("nac/")}>
              Ближе к клубу
            </Button>
          </div>
        </div>
      </section>

      <section className="section prices-section">
        <SectionHeading
          number="03"
          label="ВСЁ ПО ДЕЛУ"
          link={{ href: url("barbershop/"), text: "Все услуги" }}
        >
          ХОРОШАЯ СТРИЖКА.
          <br />
          <span className="muted-heading">ПОНЯТНАЯ ЦЕНА.</span>
        </SectionHeading>
        <div className="prices-layout">
          <div className="prices-intro">
            <span className="small-label">БАРБЕРИНГ</span>
            <p>
              От свежего фейда до привычной классики. Найдём форму, которая
              подходит именно тебе.
            </p>
            <div className="price-note">
              Мытьё и укладка
              <br />
              включены в стрижку.
            </div>
            <a href={url("barbershop/")} className="text-link">
              Смотреть весь прайс <Arrow diagonal />
            </a>
          </div>
          <div>
            <PriceList services={barberServices.slice(0, 6)} />
            <p className="fine-print">
              Стоимость зависит от категории мастера. Итоговая цена — при
              записи.
            </p>
          </div>
        </div>
      </section>

      <section className="club-scene">
        <img
          src={url("images/original/interior.webp")}
          alt="Интерьер BIG BANG club с работами на стенах"
          width={1000}
          height={1333}
          loading="lazy"
        />
        <div className="scene-overlay" />
        <div className="scene-content">
          <span className="eyebrow">ТВОЁ МЕСТО В ГОРОДЕ</span>
          <h2>
            ЗАХОДИ.
            <br />
            ТЫ <em>СВОЙ.</em>
          </h2>
          <a className="text-link" href={url("nac/")}>
            Внутри BIG BANG <Arrow diagonal />
          </a>
        </div>
        <span className="scene-address">
          НИЖНЕКАМСК
          <br />
          СЮЮМБИКЕ, 7
        </span>
      </section>

      <section className="section team-section">
        <SectionHeading
          number="04"
          label="ЛЮДИ КЛУБА"
          link={{ href: url("mastera/"), text: "Вся команда" }}
        >
          В ХОРОШИХ РУКАХ.
        </SectionHeading>
        <Team people={barbers.slice(0, 4)} />
        <p className="team-note">
          У каждого свой почерк. У всех — внимание к тебе.
        </p>
      </section>

      <section className="education-teaser">
        <div className="education-copy">
          <span className="eyebrow">05 / ПЕРЕДАЁМ ОПЫТ</span>
          <h2 data-reveal>
            ТЕПЕРЬ
            <br />
            <span>ТВОЯ ОЧЕРЕДЬ</span>
            <br />
            СОЗДАВАТЬ.
          </h2>
          <p>
            Барберинг и тату с нуля. От первого знакомства с инструментом — к
            практике под руководством мастера.
          </p>
          <Button className="dark" href={url("obuchenie/")}>
            Выбрать обучение
          </Button>
        </div>
        <div className="education-photo">
          <EditorialImage
            name="education-wide"
            fallback="anatoly"
            alt="Обучение в BIG BANG club"
            width={1000}
            height={1200}
          />
          <div className="education-tag">
            BIG BANG
            <br />
            <strong>ACADEMY</strong>
            <span>ТЕОРИЯ + ПРАКТИКА</span>
          </div>
        </div>
      </section>

      <section className="reviews-section section">
        <span className="eyebrow">06 / СЛОВО ГОСТЯМ</span>
        <div>
          <h2>
            РЕПУТАЦИЯ —<br />В ДЕТАЛЯХ.
          </h2>
          <p>
            Лучше нас о клубе расскажут те, кто уже побывал в кресле. Читай
            впечатления гостей и делись своими.
          </p>
          <a
            className="text-link"
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            Отзывы на Яндекс Картах <Arrow diagonal />
          </a>
        </div>
        <span className="review-mark" aria-hidden="true">
          “
        </span>
      </section>
    </>
  );
}
