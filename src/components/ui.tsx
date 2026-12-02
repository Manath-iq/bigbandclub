import type { ComponentProps, ReactNode } from "react";
import { booking, portraitFrames, url, type Service } from "../data/site";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      className="arrow"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-7-7 7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Plus() {
  return (
    <svg className="plus" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Button({
  children,
  className = "",
  ...props
}: ComponentProps<"a">) {
  return (
    <a className={`button ${className}`} {...props}>
      {children}
      <Arrow diagonal />
    </a>
  );
}

export function EditorialImage({
  name,
  fallback,
  alt,
  eager = false,
  ...props
}: {
  name: string;
  fallback?: string;
  alt: string;
  eager?: boolean;
} & Omit<ComponentProps<"img">, "src" | "alt">) {
  const generated = __EDITORIAL_IMAGES__.includes(`${name}.webp`);
  if (!generated && !fallback) return null;

  const source = generated
    ? `images/editorial/${name}.webp`
    : `images/original/${fallback}.webp`;
  const image = (
    <img
      {...props}
      src={url(source)}
      alt={alt}
      data-editorial={generated ? "" : undefined}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
  if (
    name === "hero-desktop" &&
    __EDITORIAL_IMAGES__.includes("hero-mobile.webp")
  ) {
    return (
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet={url("images/editorial/hero-mobile.webp")}
          width={1050}
          height={1400}
        />
        {image}
      </picture>
    );
  }
  return image;
}

export function SectionHeading({
  number,
  label,
  children,
  link,
}: {
  number: string;
  label: string;
  children: ReactNode;
  link?: { href: string; text: string };
}) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <div className="eyebrow">
          <span>{number} /</span> {label}
        </div>
        <h2>{children}</h2>
      </div>
      {link ? (
        <a className="text-link" href={link.href}>
          {link.text}
          <Arrow diagonal />
        </a>
      ) : null}
    </div>
  );
}

export function PriceList({
  services,
  contact = booking,
}: {
  services: Service[];
  contact?: string;
}) {
  return (
    <div className="price-list">
      {services.map((service, index) => (
        <details className="price-row" key={service.name}>
          <summary>
            <span className="price-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="price-name">{service.name}</span>
            <span className="price-value">{service.price}</span>
            <Plus />
          </summary>
          <div className="price-description">
            <p>{service.description}</p>
            <a href={contact} target="_blank" rel="noopener noreferrer">
              Записаться <Arrow diagonal />
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}

export function Team({
  people,
  contact = booking,
}: {
  people: { name: string; role: string; image: string }[];
  contact?: string;
}) {
  return (
    <div className="team-grid">
      {people.map((person) => {
        const frame = portraitFrames[person.image];
        return (
          <a
            className="person"
            href={contact}
            key={person.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Записаться: ${person.name}, ${person.role}`}
          >
            <div className="person-photo">
              <img
                src={url(`images/original/${person.image}.webp`)}
                alt={person.name}
                className={frame ? "person-portrait" : undefined}
                style={frame && {
                  left: `${frame[0]}%`,
                  top: `${frame[1]}%`,
                  width: `${frame[2]}%`,
                }}
                width="600"
                height="800"
                loading="lazy"
              />
              <span className="person-link" aria-hidden="true">
                <Arrow diagonal />
              </span>
            </div>
            <div className="person-caption">
              <h3>{person.name}</h3>
              <span>{person.role}</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
