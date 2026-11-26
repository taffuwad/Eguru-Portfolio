import gsap from "gsap";
import { clipWipeConfig } from "./clipWipeConfig";
import { buildClipPath } from "./clipWipeUtils";

export function animateClipWipe(
  element,
  phase,
  duration,
  contextSafe = (callback) => callback()
) {
  const supportsClipPath =
    typeof CSS === "undefined" ||
    CSS.supports("clip-path", "polygon(0 0, 100% 0, 100% 100%, 0 100%)");

  if (!element) {
    return {
      finished: Promise.resolve(),
      cancel() {},
    };
  }

  if (!clipWipeConfig.enabled || !supportsClipPath) {
    element.style.clipPath = buildClipPath(1, clipWipeConfig, phase);
    return {
      finished: Promise.resolve(),
      cancel() {},
    };
  }

  let tween;
  let resizeHandler;
  let resolveAnimation;
  let rejectAnimation;
  const progress = { value: 0 };
  const finished = new Promise((resolve, reject) => {
    resolveAnimation = resolve;
    rejectAnimation = reject;
  });
  const removeResizeHandler = () => {
    if (!resizeHandler) return;
    window.removeEventListener("resize", resizeHandler);
    resizeHandler = null;
  };
  const updateClip = () => {
    element.style.clipPath = buildClipPath(progress.value, clipWipeConfig, phase);
  };
  const complete = () => {
    removeResizeHandler();
    resolveAnimation();
  };

  try {
    tween = contextSafe(() => {
      resizeHandler = updateClip;
      window.addEventListener("resize", resizeHandler);
      return gsap.to(progress, {
        value: 1,
        duration,
        ease: clipWipeConfig.ease,
        onUpdate: updateClip,
        onComplete: complete,
        onInterrupt: complete,
      });
    })();
  } catch (error) {
    removeResizeHandler();
    rejectAnimation(error);
  }

  return {
    finished,
    cancel() {
      tween?.kill();
      removeResizeHandler();
    },
  };
}
