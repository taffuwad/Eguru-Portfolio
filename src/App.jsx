import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';
import About from './components/About/About';
import Preloader from './components/Preloader/Preloader';
import Works from './components/Works/Works';
import Contact from './components/Contact/Contact';
import End from './components/End/End';

import Projects from './Pages/Project/Project';
import { AboutPage } from './Pages/About-page/AboutPage';
import PageflipExperience from './components/Pageflip/PageflipExperience';
import SilkyRibbon from './components/Cursor/SilkyRibbon';
import TextCursor from './components/Cursor/TextCursor';
import { PageTransitionProvider } from './components/Transitions/PageTransitionProvider';
import { usePageTransition } from './components/Transitions/PageTransitionContext';





gsap.registerPlugin(useGSAP, SplitText);

const HomeScrollManager = ({ scrollInstanceRef }) => {
  const location = useLocation();
  const { isActive } = usePageTransition();

  useEffect(() => {
    if (location.pathname !== "/" || location.hash !== "#home" || isActive) {
      return undefined;
    }

    let retryTimeout;
    const scrollHome = (retry = false) => {
      const target = document.getElementById("home");
      if (!target) {
        if (!retry) retryTimeout = window.setTimeout(() => scrollHome(true), 300);
        return;
      }

      window.scrollTo({ top: 0, behavior: "instant" });
      const scrollInstance = scrollInstanceRef.current;
      if (typeof scrollInstance?.scrollTo === "function") {
        scrollInstance.scrollTo(target, { immediate: true, offset: 0 });
        scrollInstance.update?.();
      }
      target.scrollIntoView({ behavior: "instant", block: "start" });
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    const frame = window.requestAnimationFrame(() => scrollHome());
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retryTimeout);
    };
  }, [isActive, location.hash, location.pathname, scrollInstanceRef]);

  return null;
};

const App = () => {
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState(location.pathname !== "/");
  const [showPreloader] = useState(location.pathname === "/");
  const containerRef = useRef(null);
  const animationScopeRef = useRef(null);
  const scrollInstanceRef = useRef(null);
  const transitionActiveRef = useRef(false);
  const previousPathRef = useRef(location.pathname);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);

    if (previousPathRef.current === location.pathname) return;
    previousPathRef.current = location.pathname;

    const hashTarget = location.hash
      ? document.getElementById(location.hash.slice(1))
      : null;
    const target =
      hashTarget ||
      document.querySelector("[data-route-focus]") ||
      document.querySelector("main h1, main h2") ||
      document.querySelector("main") ||
      document.getElementById("home");

    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (location.pathname === "/aboutpage") {
      scrollInstanceRef.current = null;
      return undefined;
    }

    scrollInstanceRef.current = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.08,
        smoothWheel: true,
      },
    });
    if (transitionActiveRef.current) scrollInstanceRef.current.stop();

    return () => {
      scrollInstanceRef.current?.destroy();
      scrollInstanceRef.current = null;
    };
  }, [location.pathname]);

  useEffect(() => {
    if (
      location.pathname !== "/" ||
      !location.hash ||
      location.hash === "#home"
    ) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;

      const scrollInstance = scrollInstanceRef.current;
      if (typeof scrollInstance?.scrollTo === "function") {
        scrollInstance.scrollTo(target, { offset: 0, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Split each h1 text into lines for the reveal animation
      const split = new SplitText(".home-copy h1", {
        type: "lines",
        linesClass: "line-child",
      });
      const hpara = new SplitText(".home .hpara", {
        type: "lines",
        linesClass: "line-child",
      });

      if (!isLoaded) {
        // Keep navbar and home h1 lines hidden before preloader completes
        gsap.set(".navbar", { y: -40, autoAlpha: 0 });
        gsap.set(split.lines, { yPercent: 120 });
        return () => split.revert();
      }

      if (reduce) {
        gsap.set(".navbar", { y: 0, autoAlpha: 1, clearProps: "transform" });
        gsap.set(split.lines, { yPercent: 0 });
        return () => split.revert();
      }

      // One unified timeline for animating navbar and home h1 after preloader
      const tl = gsap.timeline({
        delay: 0.15,
      });

      tl.fromTo(
        ".home",
        {
          clipPath:'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
        },
        {
          clipPath:'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          // delay:-0.05,
          duration:1,
          ease: "expo.inOut",
        },
        
      )
      tl.fromTo(
        ".navbar",
        { y: -200, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
        }
      ).fromTo(
        split.lines,
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: 1.1,
          stagger: 0.15,
          ease: "power4.out",
        },
        "-=0.6"
      );
      tl.from(
        hpara.lines,{
          x:-500,
          duration: 1.1,
          opacity:0,
          stagger: 0.15,
          ease: "power4.out",
        }
      )


      const handleResize = () => {
        split.split();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        split.revert();
      };
    },
    { scope: animationScopeRef, dependencies: [isLoaded, location.pathname] }
  );

  return (
    <PageTransitionProvider
      scrollInstanceRef={scrollInstanceRef}
      transitionActiveRef={transitionActiveRef}
    >
      <div ref={animationScopeRef}>
        <SilkyRibbon />
        <TextCursor />
        <HomeScrollManager scrollInstanceRef={scrollInstanceRef} />
        {showPreloader && (
          <Preloader onLoaded={() => setIsLoaded(true)} />
        )}
        <Routes>
          <Route
            path="/"
            element={
              <div ref={containerRef} className='relative bg-white' data-scroll-container>
                <Navbar scrollInstanceRef={scrollInstanceRef} />
                <Home />
                <About />
                <PageflipExperience />
                <Contact />
                <End scrollInstanceRef={scrollInstanceRef} />
              </div>
            }
          />
          <Route path="/projects" element={<Projects />} />
          <Route path="/aboutpage" element={<AboutPage />} />
        </Routes>
      </div>
    </PageTransitionProvider>
  );
};

export default App;
