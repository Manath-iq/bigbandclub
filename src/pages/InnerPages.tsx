import type { ReactNode } from "react";
import {
  Arrow,
  Button,
  EditorialImage,
  PriceList,
  SectionHeading,
  Team,
} from "../components/ui";
import {
  barberServices,
  barbers,
  booking,
  maps,
  piercingServices,
  tattooArtists,
  tattooServices,
  telegram,
  url,
} from "../data/site";

export function PageIntro({
  label,
  title,
  children,
  image,
  imageAlt = label,
  fallback = "atmosphere",
  original,
}: {
  label: string;
  title: ReactNode;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  fallback?: string;
  original?: string;
}) {
  return (
    <section className={`page-intro ${image || original ? "with-image" : "type-intro"}`} data-edition={label}>
      <div className="intro-topline">
        <a className="breadcrumb" href={url()}>
          ГЛАВНАЯ <span>/</span> {label}
        </a>
        <span>BIG BANG CLUB / НИЖНЕКАМСК</span>
      </div>
      <h1 data-reveal>{title}</h1>
      <div className="page-intro-copy">
        <div className="page-intro-description">{children}</div>
      </div>
      {image || original ? (
        <div className="page-intro-image">
          {original ? <img src={url(`images/original/${original}.webp`)} alt={imageAlt} width={1000} height={1333} fetchPriority="high" /> : <EditorialImage
            name={image!}
            fallback={fallback}
            alt={imageAlt}
            width={1000}
            height={1200}
            eager
          />}
          <span className="intro-photo-label">{label} / BIG BANG</span>
        </div>
      ) : null}
    </section>
  );
}

export function Barbershop() {
  return (
    <>
      <PageIntro
        label="БАРБЕРШОП"
        title={
          <>
            СТРИЖКИ.
            <br />
            <em>БОРОДА.</em>
          </>
        }
        original="work"
        imageAlt="Мужская стрижка с плавным переходом у виска и затылка"
        fallback="work"
      >
        <p>
          Классика или новый образ — начнём с разговора. Подберём стрижку под
          твой ритм, форму лица и привычки.
        </p>
        <Button href={booking} target="_blank" rel="noopener noreferrer">
          Выбрать время
        </Button>
      </PageIntro>
      <section className="section">
        <SectionHeading number="01" label="УСЛУГИ И ЦЕНЫ">
          НИЧЕГО ЛИШНЕГО.
        </SectionHeading>
        <div className="barbershop-prices">
          <div>
            <PriceList services={barberServices} />
            <p className="fine-print">
              Цена зависит от категории мастера. Актуальная стоимость и
              доступное время указаны в онлайн-записи.
            </p>
          </div>
          <EditorialImage
            name="service-beard"
            className="barbershop-beard"
            alt="Аккуратная короткая борода крупным планом"
            width={1120}
            height={1400}
          />
        </div>
        <img
          src={url("images/original/lounge.webp")}
          className="barbershop-tools"
          alt="Инструменты на рабочем месте в клубе"
          width={1664}
          height={936}
          loading="lazy"
        />
      </section>
      <section className="section soft-section people-section">
        <SectionHeading number="02" label="ТВОЙ МАСТЕР">
          НАЙДИ СВОЕГО.
        </SectionHeading>
        <Team people={barbers} />
      </section>
      <section className="section faq-section">
        <SectionHeading number="03" label="ПЕРЕД ВИЗИТОМ">
          ЕСТЬ ВОПРОС?
        </SectionHeading>
        <Faq
          items={[
            [
              "Что входит в стрижку?",
              "Консультация по форме, стрижка ножницами и машинкой, мытьё головы до и после, укладка профессиональными средствами.",
            ],
            [
              "Можно прийти с ребёнком?",
              "Да. Есть услуга «Отец + сын» — две стрижки за одно посещение, независимо от возраста сына.",
            ],
            [
              "Как выбрать мастера?",
              "Посмотри команду, выбери удобное время в онлайн-записи или позвони нам. Поможем определиться с мастером и услугой.",
            ],
            [
              "Как перенести запись?",
              "Используй ссылку из подтверждения записи или позвони по номеру +7 (917) 900-79-49.",
            ],
          ]}
        />
      </section>
    </>
  );
}

export function Tattoo() {
  return (
    <>
      <PageIntro
        label="ТАТУ"
        title={
          <>
            ТВОЯ ИСТОРИЯ.
            <br />
            <em>НА КОЖЕ.</em>
          </>
        }
        image="service-tattoo"
        imageAlt="Тату-машинка и расходники в закрытых упаковках"
        fallback="interior"
      >
        <p>
          От маленького символа до большой композиции. Обсудим идею, подберём
          мастера и найдём её форму.
        </p>
        <Button href={telegram} target="_blank" rel="noopener noreferrer">
          Обсудить тату
        </Button>
      </PageIntro>
      <section className="section">
        <SectionHeading number="01" label="СТОИМОСТЬ">
          ОТ ИДЕИ К ЭСКИЗУ.
        </SectionHeading>
        <div className="section-lead">
          <p>
            Размер — только ориентир. Цена зависит от техники, детализации,
            места нанесения и количества сеансов. Напиши нам: разберём твою идею
            вместе.
          </p>
        </div>
        <PriceList services={tattooServices} contact={telegram} />
        <p className="fine-print">
          Для промежуточных размеров и нестандартных работ стоимость
          рассчитывается индивидуально.
        </p>
      </section>
      <section className="section soft-section people-section tattoo-people">
        <SectionHeading number="02" label="КОМАНДА ТАТУ">
          РАЗНЫЙ ПОЧЕРК.
          <br />
          ОДНО ОТНОШЕНИЕ.
        </SectionHeading>
        <Team people={tattooArtists} contact={telegram} />
      </section>
      <section className="section split-text">
        <h2>
          СНАЧАЛА —<br />
          <em>ЗНАКОМСТВО.</em>
        </h2>
        <div>
          <p>
            Покажи референсы, расскажи, что важно, и задай вопросы. Вместе
            обсудим эскиз, расположение и подготовку к сеансу. Рекомендации по
            уходу даст мастер.
          </p>
          <a
            className="text-link"
            href="https://vk.com/big_bang.club"
            target="_blank"
            rel="noopener noreferrer"
          >
            Работы и жизнь студии во ВКонтакте <Arrow diagonal />
          </a>
        </div>
      </section>
    </>
  );
}

export function Piercing() {
  return (
    <>
      <PageIntro
        label="ПИРСИНГ"
        title={
          <>
            АКЦЕНТ.
            <br />
            <em>НА ТЕБЕ.</em>
          </>
        }
        image="service-piercing"
        imageAlt="Титановые украшения для пирсинга"
        fallback="club"
      >
        <p>
          Небольшая деталь, которая меняет ощущение от образа. Подберём
          расположение с учётом анатомии и расскажем об уходе.
        </p>
        <Button href={telegram} target="_blank" rel="noopener noreferrer">
          Обсудить прокол
        </Button>
      </PageIntro>
      <section className="section">
        <SectionHeading number="01" label="УСЛУГИ">
          ДЕТАЛИ ИМЕЮТ ЗНАЧЕНИЕ.
        </SectionHeading>
        <PriceList services={piercingServices} contact={telegram} />
        <p className="fine-print">
          Наличие и стоимость украшения, ограничения и подготовку уточни до
          визита.
        </p>
      </section>
      <section className="section faq-section">
        <SectionHeading number="02" label="ПОЛЕЗНО ЗНАТЬ">
          ДО И ПОСЛЕ.
        </SectionHeading>
        <Faq
          items={[
            [
              "Как выбрать украшение?",
              "Выбор зависит от расположения прокола и анатомии. Мастер поможет подобрать подходящий вариант. Наличие и стоимость уточни при записи.",
            ],
            [
              "Как ухаживать за проколом?",
              "Индивидуальные рекомендации даст мастер после процедуры. Не меняй украшение самостоятельно до согласования со специалистом.",
            ],
            [
              "Можно заменить своё украшение?",
              "Да, есть отдельная услуга замены. Мастер осмотрит прокол и оценит, подходит ли украшение.",
            ],
          ]}
        />
      </section>
    </>
  );
}

export function Removal() {
  return (
    <>
      <PageIntro
        label="УДАЛЕНИЕ ТАТУ"
        title={
          <>
            НОВАЯ ГЛАВА.
            <br />
            <em>ТВОЕЙ ИСТОРИИ.</em>
          </>
        }
      >
        <p>
          Если старая татуировка больше не про тебя — обсудим лазерное удаление.
          Начнём с оценки рисунка и состояния кожи.
        </p>
        <Button href={telegram} target="_blank" rel="noopener noreferrer">
          Записаться на консультацию
        </Button>
      </PageIntro>
      <section className="section split-text">
        <h2>
          БЕЗ ЛИШНИХ
          <br />
          ОБЕЩАНИЙ.
        </h2>
        <div>
          <p>
            Количество процедур и результат зависят от пигмента, глубины
            нанесения, возраста татуировки и особенностей кожи. Сроки и
            стоимость можно определить после консультации.
          </p>
          <p>
            Перед записью сообщи о состоянии здоровья и задай вопросы о
            противопоказаниях, подготовке и восстановлении. Окончательные
            рекомендации даёт специалист.
          </p>
          <a className="text-link" href="tel:+79179007949">
            Уточнить стоимость по телефону <Arrow diagonal />
          </a>
        </div>
      </section>
    </>
  );
}

export function Masters() {
  return (
    <>
      <PageIntro
        label="МАСТЕРА"
        title={
          <>
            ЛЮДИ.
            <br />
            <em>С ХАРАКТЕРОМ.</em>
          </>
        }
      >
        <p>
          Разные истории, стили и техники. Общее — любовь к своему делу и
          внимание к человеку в кресле.
        </p>
        <div className="team-jump-links"><a href="#barbers">Барберы <Arrow diagonal /></a><a href="#tattoo-artists">Тату-мастера <Arrow diagonal /></a></div>
      </PageIntro>
      <section className="section people-section" id="barbers">
        <SectionHeading number="01" label="БАРБЕРИНГ">
          ТОЧНОСТЬ В КАЖДОЙ ЛИНИИ.
        </SectionHeading>
        <Team people={barbers} />
      </section>
      <section className="section soft-section people-section tattoo-people" id="tattoo-artists">
        <SectionHeading number="02" label="ТАТУ">
          СВОЙ ПОЧЕРК.
        </SectionHeading>
        <Team people={tattooArtists} contact={telegram} />
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <PageIntro
        label="О КЛУБЕ"
        title={
          <>
            СВОЁ МЕСТО.
            <br />
            <em>СВОИ ЛЮДИ.</em>
          </>
        }
        original="hall"
        imageAlt="Зона отдыха и настенная графика BIG BANG club"
      >
        <p>
          BIG BANG club — барбершоп и тату-студия в Нижнекамске. С 2019 года
          объединяем людей, которые выбирают быть собой.
        </p>
        <Button href={maps} target="_blank" rel="noopener noreferrer">
          Построить маршрут
        </Button>
      </PageIntro>
      <section className="section split-text">
        <h2>
          БОЛЬШЕ,
          <br />
          ЧЕМ УСЛУГА.
        </h2>
        <div>
          <p>
            Кто-то приходит за свежей стрижкой, кто-то — за татуировкой со
            смыслом. Кто-то меняет маленькую деталь, а кто-то начинает новую
            главу.
          </p>
          <p>
            Нам важно, чтобы здесь было спокойно и комфортно. Чтобы можно было
            поговорить с мастером, выпить кофе и ненадолго оставить суету за
            дверью.
          </p>
        </div>
      </section>
      <div className="club-contact-sheet">
        <figure><img src={url("images/original/club-detail.webp")} alt="Кресло и зеркало в рабочей зоне клуба" width={1000} height={1333} loading="lazy" /><figcaption>01 / ПО ТУ СТОРОНУ ЗЕРКАЛА</figcaption></figure>
        <figure><img src={url("images/original/lounge.webp")} alt="Рабочий стол с инструментами барбера" width={1800} height={1350} loading="lazy" /><figcaption>02 / ВСЁ ПОД РУКОЙ</figcaption></figure>
      </div>
      <div className="about-gallery">
        <img
          src={url("images/original/interior.webp")}
          alt="Интерьер BIG BANG club"
          width={1000}
          height={1333}
          loading="lazy"
        />
        <div>
          <span className="eyebrow">СЮЮМБИКЕ, 7</span>
          <h2>
            У НАС
            <br />
            КАК <em>У СВОИХ.</em>
          </h2>
          <p>
            Лофт, искусство на стенах и люди, которые любят своё дело. Увидимся
            в клубе.
          </p>
          <Button
            className="dark"
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
          >
            Зайти на стрижку
          </Button>
        </div>
      </div>
    </>
  );
}

const courses = [
  {
    title: "БАРБЕР С НУЛЯ",
    hours: "60 академических часов",
    description: "Форма, техника и уверенность в работе с инструментом.",
    topics: [
      [
        "Основы профессии",
        "Сервис и консультация, формы лица, инструменты, дезинфекция, стайлинг.",
      ],
      [
        "Техника стрижек",
        "Деление на зоны, работа машинкой на расчёске, тушёвка, низкий, средний и высокий фейд.",
      ],
      [
        "Бритьё и борода",
        "Работа с шаветтом, горячее и холодное полотенце, моделирование бороды и усов.",
      ],
      [
        "Практика и аттестация",
        "Работа на моделях, индивидуальные корректировки, теория и практический экзамен.",
      ],
    ],
  },
  {
    title: "ОСНОВЫ ТАТУ",
    hours: "80 академических часов",
    description: "От первой линии до самостоятельной композиции.",
    topics: [
      [
        "Теория и безопасность",
        "История и стили, строение кожи, заживление, противопоказания, санитарные нормы.",
      ],
      [
        "Инструменты и техника",
        "Настройка машинки, контуры, штриховка, заливка, цвет и искусственная кожа.",
      ],
      [
        "Эскиз и практика",
        "Подбор композиции, перенос эскиза и работа на моделях под контролем преподавателя.",
      ],
      [
        "Работа с клиентом",
        "Консультация, подготовка рабочего места, итоговая практика и теоретический экзамен.",
      ],
    ],
  },
];

export function Education() {
  return (
    <>
      <PageIntro
        label="ОБУЧЕНИЕ"
        title={
          <>
            СОЗДАВАЙ.
            <br />
            <em>СВОИМИ РУКАМИ.</em>
          </>
        }
        original="lounge"
        imageAlt="Инструменты барберов BIG BANG на рабочем столе"
      >
        <p>
          Начни с интереса. Всё остальное — теория, практика и работа рядом с
          мастером. Два направления обучения в BIG BANG club.
        </p>
        <Button href={telegram} target="_blank" rel="noopener noreferrer">
          Узнать о наборе
        </Button>
      </PageIntro>
      <section className="section">
        <SectionHeading number="01" label="ВЫБИРАЙ НАПРАВЛЕНИЕ">
          ОТ НУЛЯ — К ПРАКТИКЕ.
        </SectionHeading>
        <div className="courses-grid">
          {courses.map((course, index) => (
            <article className="course" key={course.title}>
              <div className="course-cover"><EditorialImage name={index === 0 ? "education-wide" : "service-tattoo"} fallback="lounge" alt={index === 0 ? "Учебные инструменты для барберинга — иллюстрация" : "Тату-машинка — иллюстрация направления обучения"} width={1000} height={750} /><span aria-hidden="true">0{index + 1}</span></div>
              <span className="eyebrow">
                0{index + 1} / {course.hours}
              </span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <Faq items={course.topics} />
              <Button
                className={index === 0 ? "dark" : ""}
                href={telegram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Обсудить обучение
              </Button>
            </article>
          ))}
        </div>
        <p className="fine-print">
          Расписание, стоимость, актуальную программу и документ по итогам курса
          уточняй перед записью. Доход после обучения не гарантируется.
        </p>
      </section>
    </>
  );
}

export function Faq({ items }: { items: string[][] }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <span className="plus" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Legal({ consent = false }: { consent?: boolean }) {
  const documentUrl = `https://www.bigbangclub.ru/${consent ? "consent" : "regulation"}.html`;
  return (
    <section className="section legal-page">
      <a className="breadcrumb" href={url()}>
        ГЛАВНАЯ / ДОКУМЕНТЫ
      </a>
      <h1>
        {consent
          ? "Обработка персональных данных"
          : "Политика конфиденциальности"}
      </h1>
      <p>
        Оператор: ИП Макаров Владислав Валерьевич.
        <br />
        ИНН 165126388127 · ОГРНИП 319169000074752.
      </p>
      <p>
        Онлайн-запись открывается в YCLIENTS, обращения — в Telegram или по
        телефону. Собственные формы сбора персональных данных на этой версии
        сайта не используются.
      </p>
      <p>
        Документы BIG BANG club доступны на действующем сайте. Перед передачей
        данных ознакомься с условиями выбранного сервиса и документами
        оператора.
      </p>
      <Button
        className="dark"
        href={documentUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {consent ? "Открыть согласие" : "Открыть политику"}
      </Button>
      <p>
        Для вопросов об обработке данных:{" "}
        <a href="tel:+79179007949">+7 (917) 900-79-49</a>.
      </p>
    </section>
  );
}

export function NotFound() {
  return (
    <PageIntro
      label="404"
      title={
        <>
          НЕ ТОТ
          <br />
          <em>ПОВОРОТ.</em>
        </>
      }
    >
      <p>Такой страницы нет. Но твоё место в клубе найдётся.</p>
      <Button className="dark" href={url()}>
        На главную
      </Button>
    </PageIntro>
  );
}
