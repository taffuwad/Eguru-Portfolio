import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router";

export function useHomeNavigation(scrollInstanceRef) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHomeNavigation = useCallback(
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.currentTarget.target === "_blank" ||
        event.currentTarget.hasAttribute("download")
      ) {
        return;
      }

      event.preventDefault();

      if (location.pathname !== "/") {
        navigate("/#home", { preventScrollReset: true });
        return;
      }

      navigate("/#home", {
        replace: true,
        preventScrollReset: true,
      });

      const target = document.getElementById("home");
      window.scrollTo({ top: 0, behavior: "instant" });
      if (!target) return;

      const scrollInstance = scrollInstanceRef?.current;
      if (typeof scrollInstance?.scrollTo === "function") {
        scrollInstance.scrollTo(target, { immediate: true, offset: 0 });
        scrollInstance.update?.();
      }

      target.scrollIntoView({ behavior: "instant", block: "start" });
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [location.pathname, navigate, scrollInstanceRef]
  );

  return handleHomeNavigation;
}
