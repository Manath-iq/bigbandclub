import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initializeMotion(root: HTMLElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const context = gsap.context(() => {
      if (root.querySelector(".poster-hero")) {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".poster-title", {
            y: 30,
            opacity: 0,
            duration: 0.7,
          })
          .from(
            ".poster-room, .poster-side",
            { opacity: 0, y: 25, duration: 0.8, stagger: 0.12 },
            0.15,
          )
          .from(".poster-booking", { y: 12, opacity: 0, duration: 0.5 }, 0.4);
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
