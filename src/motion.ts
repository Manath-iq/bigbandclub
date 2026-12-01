import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initializeMotion(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      if (root.querySelector(".club-hero")) {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".club-title > span:not(.sr-only)", {
            y: 65,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
          })
          .from(
            ".hero-portrait",
            { opacity: 0, scale: 1.06, duration: 1.15 },
            0.15,
          )
          .from(".hero-caption", { y: 20, opacity: 0, duration: 0.55 }, 0.45)
          .from(
            ".hero-club-photo",
            { y: 40, rotation: -5, opacity: 0, duration: 0.8 },
            0.5,
          );
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });

      // The overlapping photographs settle together as the section comes into view.
      const inset = root.querySelector(".space-inset");
      if (inset) {
        gsap.from(inset, {
          rotation: 0,
          y: 70,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".space-images",
            start: "top 72%",
            once: true,
          },
        });
      }
    }, root);

    let active = true;
    let refreshFrame = 0;
    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(refresh);
    });
    observer.observe(root);
    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(refreshFrame);
      context.revert();
      window.removeEventListener("load", refresh);
    };
  });
  return () => media.revert();
}
