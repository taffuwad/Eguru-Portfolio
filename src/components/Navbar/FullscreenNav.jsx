import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { clipWipeConfig } from "../Transitions/clipWipeConfig";
import { buildClipPath } from "../Transitions/clipWipeUtils";
import { animateClipWipe } from "../Transitions/animateClipWipe";
import { useHomeNavigation } from "./useHomeNavigation";
import "./Nav.css";

const LINKS = [
  { id: "home", label: "Home", number: "01" },
  { id: "about", label: "About", number: "02" },
  { id: "works", label: "Works", number: "03" },
  { id: "contact", label: "Contact", number: "04" },
];

const FullscreenNav = ({ isOpen, onClose, scrollInstanceRef }) => {
  const navRef = useRef(null);
  const animationIdRef = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();
  const handleHomeNavigation = useHomeNavigation(scrollInstanceRef);

  const handleNavigate = (event, id) => {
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

    if (id === "about") {
      event.preventDefault();
      navigate("/aboutpage");
      return;
    }

    if (id === "works") {
      event.preventDefault();
      navigate("/projects");
      return;
    }

    if (id === "home") {
      handleHomeNavigation(event);
      return;
    }

    if (document.getElementById(id)) return;

    if (location.pathname !== "/") {
      event.preventDefault();
      onClose();
      navigate(`/#${id}`);
    }
  };

  const { contextSafe } = useGSAP(
    () => {
      const nav = navRef.current;
      const links = nav.querySelectorAll(".fullscreen-nav-link");
      gsap.set(nav, {
        autoAlpha: 0,
        clipPath: buildClipPath(0, clipWipeConfig, "cover"),
        pointerEvents: "none",
      });
      gsap.set(links, { autoAlpha: 0, yPercent: 15 });
      return () => {
        gsap.killTweensOf([nav, ...links]);
      };
    },
    { scope: navRef }
  );

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const links = nav.querySelectorAll(".fullscreen-nav-link");
    const animationId = ++animationIdRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let clipAnimation = null;
    let cancelled = false;
    gsap.killTweensOf([nav, ...links]);

    const hideMenu = () => {
      if (cancelled || animationId !== animationIdRef.current) return;
      gsap.set(nav, {
        autoAlpha: 0,
        clipPath: buildClipPath(0, clipWipeConfig, "cover"),
        pointerEvents: "none",
        clearProps: "willChange",
      });
    };

    if (isOpen) {
      gsap.set(nav, {
        autoAlpha: 1,
        clipPath: buildClipPath(0, clipWipeConfig, "cover"),
        pointerEvents: "auto",
      });
      gsap.set(links, {
        opacity: reduceMotion ? 1 : 0,
        visibility: "visible",
        yPercent: 15,
      });
      links[0]?.focus();

      if (reduceMotion) {
        nav.style.clipPath = buildClipPath(1, clipWipeConfig, "cover");
        gsap.set(links, { yPercent: 0 });
      } else {
        nav.style.willChange = "clip-path";
        clipAnimation = animateClipWipe(
          nav,
          "cover",
          clipWipeConfig.coverDuration,
          contextSafe
        );
        clipAnimation.finished
          .then(() => {
            if (cancelled || animationId !== animationIdRef.current) return;
            nav.style.willChange = "";
            contextSafe(() =>
              gsap.to(links, {
                opacity: 1,
                yPercent: 0,
                duration: 0.4,
                stagger: 0.06,
                ease: "power3.out",
              })
            )();
          })
          .catch((error) => {
            console.error("Navigation menu clip-wipe failed:", error);
            hideMenu();
          });
      }
    } else if (gsap.getProperty(nav, "autoAlpha") !== 0) {
      if (reduceMotion) {
        hideMenu();
      } else {
        contextSafe(() =>
          gsap.to(links, {
            opacity: 0,
            yPercent: -10,
            duration: 0.18,
            stagger: 0.02,
            ease: "power2.in",
            onComplete: () => {
              if (cancelled || animationId !== animationIdRef.current) return;
              nav.style.clipPath = buildClipPath(0, clipWipeConfig, "reveal");
              nav.style.willChange = "clip-path";
              clipAnimation = animateClipWipe(
                nav,
                "reveal",
                clipWipeConfig.revealDuration,
                contextSafe
              );
              clipAnimation.finished
                .then(() => {
                  if (cancelled || animationId !== animationIdRef.current) return;
                  hideMenu();
                })
                .catch((error) => {
                  console.error("Navigation menu clip-wipe failed:", error);
                  hideMenu();
                });
            },
          })
        )();
      }
    }

    return () => {
      cancelled = true;
      clipAnimation?.cancel();
      gsap.killTweensOf([nav, ...links]);
    };
  }, [contextSafe, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={navRef}
      className="fullscreen-nav"
      id="fullscreen-navigation"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <nav className="fullscreen-nav-content" aria-label="Main navigation">

        <div className="fullscreen-nav-links">
          {LINKS.map(({ id, label }) => (
            <a
              className="fullscreen-nav-link"
              href={
                id === "about"
                  ? "/aboutpage"
                  : id === "works"
                    ? "/projects"
                    : id === "home"
                      ? "/#home"
                      : `#${id}`
              }
              key={id}
              onClick={(event) => {
                if (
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
                onClose();
                handleNavigate(event, id);
              }}
            >
              <span>{label}</span>
              
            </a>
          ))}
        </div>

      </nav>
    </div>
  );
};

export default FullscreenNav;