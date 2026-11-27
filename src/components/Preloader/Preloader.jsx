import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Preloader.css";
import heroBg from "../../assets/hero-images/hero-bg.avif";
import { clipWipeConfig } from "../Transitions/clipWipeConfig";
import { buildClipPath } from "../Transitions/clipWipeUtils";
import { animateClipWipe } from "../Transitions/animateClipWipe";

const Preloader = ({ onLoaded }) => {
  const rootRef = useRef(null);
  const counterRef = useRef(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const previousOverflow = document.documentElement.style.overflow;
      let cancelled = false;

      document.documentElement.style.overflow = "hidden";
      gsap.set(root, {
        clipPath: buildClipPath(0, clipWipeConfig, "reveal"),
      });

      const counter = { value: 0 };
      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          onLoaded?.();
          root.style.willChange = "clip-path";

          const animation = animateClipWipe(
            root,
            "reveal",
            reduce ? 0.12 : clipWipeConfig.revealDuration,
            contextSafe
          );
          animation.finished
            .then(() => {
              if (cancelled || rootRef.current !== root) return;
              gsap.set(root, {
                autoAlpha: 0,
                display: "none",
                clearProps: "willChange",
              });
              document.documentElement.style.overflow = previousOverflow;
            })
            .catch((error) => {
              if (cancelled) return;
              console.error("Preloader clip-wipe failed:", error);
              gsap.set(root, { autoAlpha: 0, display: "none" });
              document.documentElement.style.overflow = previousOverflow;
            });
        },
      });

      tl.to(counter, {
        value: 100,
        duration: reduce ? 0.2 : 1.6,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(
              Math.round(counter.value)
            ).padStart(2, "0");
          }
        },
      });

      // Wait for critical assets (fonts + hero background)
      const preloadImage = (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = img.onerror = resolve;
        });

      Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        preloadImage(heroBg),
      ]).then(() => {
        if (!cancelled) tl.play();
      });

      return () => {
        cancelled = true;
        tl.kill();
        document.documentElement.style.overflow = previousOverflow;
      };
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader-counter font-para2">
        <span ref={counterRef}>00</span><span>%</span>
      </div>
    </div>
  );
};

export default Preloader;
