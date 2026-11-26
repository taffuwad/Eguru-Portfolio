import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useBlocker, useLocation } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clipWipeConfig } from "./clipWipeConfig";
import { buildClipPath } from "./clipWipeUtils";
import { PageTransitionContext } from "./PageTransitionContext";

export function PageTransitionProvider({
  children,
  scrollInstanceRef,
  transitionActiveRef,
}) {
  const location = useLocation();
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      clipWipeConfig.enabled &&
      currentLocation.pathname !== nextLocation.pathname
  );
  const overlayRef = useRef(null);
  const transitionRef = useRef({
    phase: "idle",
    fromPath: null,
    timeline: null,
  });
  const scrollControllersRef = useRef(new Set());
  const previousOverflowRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const { contextSafe } = useGSAP({ scope: overlayRef });

  const pauseScrolling = useCallback(() => {
    scrollInstanceRef?.current?.stop?.();
    scrollControllersRef.current.forEach((controller) => controller.stop());
  }, [scrollInstanceRef]);

  const resumeScrolling = useCallback(() => {
    scrollInstanceRef?.current?.start?.();
    scrollControllersRef.current.forEach((controller) => controller.start());
  }, [scrollInstanceRef]);

  const registerScrollController = useCallback((controller) => {
    scrollControllersRef.current.add(controller);
    if (transitionActiveRef?.current) controller.stop();

    return () => {
      scrollControllersRef.current.delete(controller);
    };
  }, [transitionActiveRef]);

  const animateClip = useCallback(
    (phase, duration) =>
      new Promise((resolve, reject) => {
        const overlay = overlayRef.current;
        if (!overlay) {
          resolve();
          return;
        }

        const progress = { value: 0 };
        let resizeHandler;
        const removeResizeHandler = () => {
          if (resizeHandler) {
            window.removeEventListener("resize", resizeHandler);
            resizeHandler = null;
          }
        };
        const updateClip = () => {
          overlay.style.clipPath = buildClipPath(
            progress.value,
            clipWipeConfig,
            phase
          );
        };

        try {
          const tween = contextSafe(() => {
            resizeHandler = updateClip;
            window.addEventListener("resize", resizeHandler);
            return gsap.to(progress, {
              value: 1,
              duration,
              ease: clipWipeConfig.ease,
              onUpdate: updateClip,
              onComplete: () => {
                removeResizeHandler();
                resolve();
              },
              onInterrupt: () => {
                removeResizeHandler();
                resolve();
              },
            });
          })();
          transitionRef.current.timeline = tween;
        } catch (error) {
          removeResizeHandler();
          reject(error);
        }
      }),
    [contextSafe]
  );

  const releaseTransition = useCallback(() => {
    const transition = transitionRef.current;
    transition.phase = "idle";
    transition.fromPath = null;
    transition.timeline?.kill();
    transition.timeline = null;

    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.clipPath = buildClipPath(0, clipWipeConfig, "cover");
    }

    if (transitionActiveRef) transitionActiveRef.current = false;
    if (previousOverflowRef.current !== null) {
      document.documentElement.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }
    setIsActive(false);
    resumeScrolling();
  }, [resumeScrolling, transitionActiveRef]);

  useEffect(() => {
    if (blocker.state !== "blocked" || transitionRef.current.phase !== "idle") {
      return;
    }

    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("clip-path", "polygon(0 0, 100% 0, 100% 100%, 0 100%)")
    ) {
      blocker.proceed();
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) {
      blocker.proceed();
      return;
    }

    transitionRef.current.phase = "covering";
    transitionRef.current.fromPath = location.pathname;
    if (transitionActiveRef) transitionActiveRef.current = true;
    previousOverflowRef.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    overlay.style.clipPath = buildClipPath(0, clipWipeConfig, "cover");
    setIsActive(true);
    pauseScrolling();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = reducedMotion ? 0.12 : clipWipeConfig.coverDuration;

    animateClip("cover", duration)
      .then(() => {
        if (transitionRef.current.phase !== "covering") return;
        transitionRef.current.phase = "waiting";
        blocker.proceed();
      })
      .catch((error) => {
        console.error("Page transition cover failed:", error);
        releaseTransition();
        if (blocker.state === "blocked") blocker.proceed();
      });
  }, [
    animateClip,
    blocker,
    location.pathname,
    pauseScrolling,
    releaseTransition,
    transitionActiveRef,
  ]);

  useLayoutEffect(() => {
    const transition = transitionRef.current;
    if (transition.phase !== "waiting" || transition.fromPath === location.pathname) {
      return;
    }

    transition.phase = "revealing";
    gsap.registerPlugin(ScrollTrigger);
    try {
      ScrollTrigger.refresh();
    } catch (error) {
      console.error("ScrollTrigger refresh failed after route change:", error);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = reducedMotion ? 0.12 : clipWipeConfig.revealDuration;

    animateClip("reveal", duration)
      .then(() => {
        if (transitionRef.current.phase === "revealing") releaseTransition();
      })
      .catch((error) => {
        console.error("Page transition reveal failed:", error);
        releaseTransition();
      });
  }, [animateClip, location.pathname, releaseTransition]);

  useEffect(
    () => () => {
      const transition = transitionRef.current;
      const wasActive = transition.phase !== "idle";
      transition.phase = "idle";
      transition.timeline?.kill();
      transition.timeline = null;
      if (transitionActiveRef) transitionActiveRef.current = false;
      if (previousOverflowRef.current !== null) {
        document.documentElement.style.overflow = previousOverflowRef.current;
        previousOverflowRef.current = null;
      }
      if (wasActive) resumeScrolling();
      const overlay = overlayRef.current;
      if (overlay) overlay.style.clipPath = buildClipPath(0, clipWipeConfig, "cover");
    },
    [resumeScrolling, transitionActiveRef]
  );

  const contextValue = useMemo(
    () => ({ registerScrollController }),
    [registerScrollController]
  );

  return (
    <PageTransitionContext.Provider value={contextValue}>
      {children}
      <div
        ref={overlayRef}
        data-transition-overlay
        aria-hidden="true"
        className="fixed inset-0 z-[10000] h-screen h-[100dvh] w-screen bg-[#11100f] pointer-events-none"
        style={{
          clipPath: buildClipPath(0, clipWipeConfig, "cover"),
          pointerEvents: isActive ? "auto" : "none",
          visibility: isActive ? "visible" : "hidden",
        }}
      />
    </PageTransitionContext.Provider>
  );
}
