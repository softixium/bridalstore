"use client";

import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollAnimations({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(() => {
    const root = scope.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    targets.forEach((target, index) => {
      gsap.fromTo(target, { autoAlpha: 0, y: 22 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        delay: (index % 3) * 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: target, start: "top 90%", once: true },
      });
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, { scope, dependencies: [pathname], revertOnUpdate: true });

  return <div ref={scope} className="motion-shell">{children}</div>;
}
