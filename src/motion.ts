import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initializeMotion(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      if (root.querySelector(".hero")) {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".title-line > span", {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.09,
          })
          .from(".hero-visual", { opacity: 0, y: 28, duration: 0.9 }, 0.12)
          .from(".hero-bottom", { opacity: 0, y: 16, duration: 0.5 }, 0.5);
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });

      const scene = root.querySelector(".club-scene img");
      if (scene)
        gsap.fromTo(
          scene,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: ".club-scene",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      context.revert();
      window.removeEventListener("load", refresh);
    };
  });
  return () => media.revert();
}
