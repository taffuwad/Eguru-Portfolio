import { useEffect, useRef } from "react";
import Matter from "matter-js";
import "./Skill.css";

/* ------------------------------------------------------------------ */
/*  SKILL DATA                                                        */
/* ------------------------------------------------------------------ */

const SKILLS = [
  // Frontend
  { id: "html5",      name: "HTML5",             category: "frontend", icon: "https://cdn.simpleicons.org/html5" },
  { id: "css3",       name: "CSS3",              category: "frontend", icon: "https://cdn.simpleicons.org/css" },
  { id: "tailwind",   name: "Tailwind CSS",      category: "frontend", icon: "https://cdn.simpleicons.org/tailwindcss" },
  { id: "javascript", name: "JavaScript",        category: "frontend", icon: "https://cdn.simpleicons.org/javascript" },
  { id: "react",      name: "React.js",          category: "frontend", icon: "https://cdn.simpleicons.org/react" },
  // Backend
  { id: "node",       name: "Node.js",           category: "backend", icon: "https://cdn.simpleicons.org/nodedotjs"  },
  { id: "express",    name: "Express.js",        category: "backend", icon: "https://cdn.simpleicons.org/express"  },
  { id: "mongodb",    name: "MongoDB",           category: "backend", icon: "https://cdn.simpleicons.org/mongodb"  },
  { id: "supabase",   name: "Supabase",          category: "backend", icon: "https://cdn.simpleicons.org/supabase" },
  { id: "firebase",   name: "Firebase",          category: "backend", icon: "https://cdn.simpleicons.org/firebase" },
  { id: "sql",        name: "SQL",               category: "backend", icon: "https://cdn.simpleicons.org/mysql" },
  // Animation & interaction
  { id: "gsap",       name: "GSAP",              category: "motion", icon: "https://cdn.simpleicons.org/greensock"   },
  { id: "locomotive", name: "Locomotive Scroll", category: "motion", icon: "https://github.com/locomotivemtl.png", round: true   },
  { id: "lenis",      name: "Lenis",             category: "motion"   },
  { id: "matterjs",   name: "Matter.js",         category: "motion", icon: "https://cdn.simpleicons.org/matterdotjs"   },

    //ai tecnolagy
  { id: "Prompt Enginnering",   name: "Prompt Enginnering",         category: "ai"   },
  { id: "Context Enginnering",  name: "Context Enginnering",        category: "ai"   },
  { id: "Ai Automation",        name: "Ai Automation",              category: "Automation"   },
  { id: "Ai Agent",             name: "Ai Agent",                   category: "Automation"   },
  { id: "Claude",               name: "Claude",                     category: "AI", icon: "https://cdn.simpleicons.org/claude" },
  { id: "Claude Code",          name: "Claude Code",                category: "AI", icon: "https://cdn.simpleicons.org/anthropic" },
  { id: "CodeX",                name: "CodeX",                      category: "AI", icon: "https://cdn.jsdelivr.net/npm/simple-icons@11/icons/openai.svg" },
  { id: "Gemini",               name: "gemini",                     category: "AI", icon: "https://cdn.simpleicons.org/googlegemini" },
  { id: "GitHub-Co-pilot",      name: "GitHub-Co-pilot",            category: "AI", icon: "https://cdn.simpleicons.org/githubcopilot" },

  { id: "Grok",                 name: "Grok",                       category: "AI", icon: "https://cdn.simpleicons.org/x" },
  { id: "DeepSeek",             name: "DeepSeek",                   category: "AI", icon: "https://cdn.simpleicons.org/deepseek" },
  { id: "Kimi k3",              name: "Kimi k3",                    category: "AI", icon: "https://cdn.simpleicons.org/kimi" },
  { id: "Flow AI",              name: "flow AI",                    category: "AI", icon: "https://cdn.simpleicons.org/google" },
  { id: "Neno Banana",          name: "Neno Banana",                category: "AI" },
  { id: "Chat GPT",             name: "Chat GPT",                   category: "AI", icon: "https://cdn.jsdelivr.net/npm/simple-icons@11/icons/openai.svg" },

  //Tools------------------
  { id: "VS Code",          name: "VS Code",             category: "Tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
  { id: "Curser",           name: "Curser",              category: "Tool", icon: "https://cdn.simpleicons.org/cursor" },
  { id: "Antigrevity",      name: "Antigrevity",         category: "Tool" },
  { id: "Git",              name: "git",                 category: "Tool", icon: "https://cdn.simpleicons.org/git" },
  { id: "Git-Hub",          name: "Git-Hub",             category: "Tool", icon: "https://cdn.simpleicons.org/github" },

];

const FALLBACK_ICONS = {
  "locomotive": "M12 3v18m0 0l-5-5m5 5l5-5M5 7l7-4 7 4",
  "lenis": "M2 12c3-4 6-4 10 0s7 4 10 0M2 17c3-4 6-4 10 0s7 4 10 0M2 7c3-4 6-4 10 0s7 4 10 0",
  "Prompt Enginnering": "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  "Context Enginnering": "M12 2l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5",
  "Ai Automation": "M4 4h6v6H4zM14 14h6v6h-6zM10 7h7a3 3 0 0 1 3 3v4M14 17H7a3 3 0 0 1-3-3v-4",
  "Ai Agent": "M12 8V4m0 0h4M5 12a7 7 0 0 1 14 0v3a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5v-3zM9 14h.01M15 14h.01",
  "Neno Banana": "M4 5c1 8 7 13 15 13-2 2-5 3-8 2C6 18 3 12 4 5zM4 5c2-1 4-1 5 1",
  "Antigrevity": "M12 22V8m0 0l-6 6m6-6l6 6M5 3h14",
};

const {
  Engine, World, Bodies, Body, Composite, Events,
  Mouse, MouseConstraint, Runner,
} = Matter;

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

function Skill() {
  const sectionRef    = useRef(null);
  const playgroundRef = useRef(null);
  const chipRefs      = useRef({});   // id -> HTMLElement
  const bodiesRef     = useRef({});   // id -> Matter.Body
  const wallsRef      = useRef([]);
  const engineRef     = useRef(null);
  const runnerRef     = useRef(null);
  const mouseRef      = useRef(null);
  const rafRef        = useRef(null);
  const cleanupRef    = useRef(null);

  /* ------------------------------ */
  /*  Physics initialization        */
  /* ------------------------------ */
  const initializePhysics = (container) => {
    if (engineRef.current) return;

    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (!width || !height) return;

    const engine = Engine.create({
      gravity: { x: 0, y: 0.65, scale: 0.001 },
      enableSleeping: false,
    });
    engine.positionIterations = 8;
    engine.velocityIterations = 6;

    const runner = Runner.create();
    Runner.run(runner, engine);

    engineRef.current = engine;
    runnerRef.current = runner;

    /* --- static boundaries --- */
    const wallOpts = { isStatic: true, friction: 0.35, restitution: 0.25 };
    const T = 120; // wall thickness
    const walls = [
      Bodies.rectangle(width / 2, -T / 2, width + T * 4, T, wallOpts),           // top (ceiling)
      Bodies.rectangle(-T / 2, height / 2, T, height * 4, wallOpts),             // left
      Bodies.rectangle(width + T / 2, height / 2, T, height * 4, wallOpts),      // right
      Bodies.rectangle(width / 2, height + T / 2, width + T * 4, T, wallOpts),   // floor
    ];
    Composite.add(engine.world, walls);
    wallsRef.current = walls;

    /* --- skill bodies --- */
    const entries = Object.entries(chipRefs.current);
    const firstEl = entries[0]?.[1];
    const ball = firstEl?.offsetWidth || 84;
    const cols = Math.max(2, Math.floor(width / (ball + 14)));
    const colGap = width / cols;

    entries.forEach(([id, el], i) => {
      const w = el.offsetWidth || 110;
      const h = el.offsetHeight || 38;
      const col = i % cols;
      const row = Math.floor(i / cols);

      // Spawn inside the container at the top so they tumble down onto the floor
      const x = colGap * col + colGap / 2 + (Math.random() - 0.5) * 16;
      const y = Math.min(height - h, 35 + row * (h + 10) + Math.random() * 12);

      const body = Bodies.circle(x, y, Math.min(w, h) / 2, {
        friction: 0.3,
        frictionAir: 0.018,
        restitution: 0.35,
        density: 0.001,
        label: id,
      });

      Body.setAngle(body, (Math.random() - 0.5) * 0.4);
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.05);

      body.plugin = { w, h };
      bodiesRef.current[id] = body;
      Composite.add(engine.world, body);
    });

    /* --- pointer interaction --- */
    const mouse = Mouse.create(container);
    // Remove mousewheel listeners so the page can scroll naturally
    container.removeEventListener("mousewheel", mouse.mousewheel);
    container.removeEventListener("DOMMouseScroll", mouse.mousewheel);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        damping: 0.08,
        render: { visible: false },
      },
    });
    Composite.add(engine.world, mouseConstraint);
    mouseRef.current = mouseConstraint;

    /* --- drag state styling --- */
    const onStartDrag = (evt) => {
      if (evt.body && evt.body.label) {
        chipRefs.current[evt.body.label]?.classList.add("chip--drag");
      }
    };
    const onEndDrag = (evt) => {
      if (evt.body && evt.body.label) {
        chipRefs.current[evt.body.label]?.classList.remove("chip--drag");
      }
    };
    Events.on(mouseConstraint, "startdrag", onStartDrag);
    Events.on(mouseConstraint, "enddrag",   onEndDrag);

    /* --- collision polish --- */
    const onCollisionStart = (evt) => {
      for (const p of evt.pairs) {
        chipRefs.current[p.bodyA.label]?.classList.add("chip--hit");
        chipRefs.current[p.bodyB.label]?.classList.add("chip--hit");
      }
    };
    const onCollisionEnd = (evt) => {
      for (const p of evt.pairs) {
        chipRefs.current[p.bodyA.label]?.classList.remove("chip--hit");
        chipRefs.current[p.bodyB.label]?.classList.remove("chip--hit");
      }
    };
    Events.on(engine, "collisionStart", onCollisionStart);
    Events.on(engine, "collisionEnd",   onCollisionEnd);

    /* --- per-frame DOM sync --- */
    const sync = () => {
      for (const id in bodiesRef.current) {
        const body = bodiesRef.current[id];
        const el = chipRefs.current[id];
        if (!el || !body.plugin) continue;
        const { w, h } = body.plugin;
        const { x, y } = body.position;
        el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${body.angle}rad)`;
      }
      rafRef.current = requestAnimationFrame(sync);
    };
    rafRef.current = requestAnimationFrame(sync);

    container.classList.add("skill-playground--ready");

    /* --- cleanup function --- */
    cleanupRef.current = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;

      Events.off(mouseConstraint, "startdrag", onStartDrag);
      Events.off(mouseConstraint, "enddrag",   onEndDrag);
      Events.off(engine, "collisionStart",     onCollisionStart);
      Events.off(engine, "collisionEnd",       onCollisionEnd);

      container.classList.remove("skill-playground--ready");

      for (const id in chipRefs.current) {
        const el = chipRefs.current[id];
        if (el) {
          el.classList.remove("chip--drag", "chip--hit");
          el.style.transform = "";
        }
      }

      Runner.stop(runner);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  };

  /* ------------------------------ */
  /*  Resize handling               */
  /* ------------------------------ */
  const handleResize = () => {
    const container = playgroundRef.current;
    const engine = engineRef.current;
    if (!container || !engine) return;

    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;

    const [top, left, right, floor] = wallsRef.current;
    if (!floor) return;

    const T = 120;
    Body.setPosition(top,   { x: width / 2, y: -T / 2 });
    Body.setPosition(left,  { x: -T / 2, y: height / 2 });
    Body.setPosition(right, { x: width + T / 2, y: height / 2 });
    Body.setPosition(floor, { x: width / 2, y: height + T / 2 });

    Body.setVertices(top,   Bodies.rectangle(width / 2, -T / 2, width + T * 4, T).vertices);
    Body.setVertices(floor, Bodies.rectangle(width / 2, height + T / 2, width + T * 4, T).vertices);
    Body.setVertices(left,  Bodies.rectangle(-T / 2, height / 2, T, height * 4).vertices);
    Body.setVertices(right, Bodies.rectangle(width + T / 2, height / 2, T, height * 4).vertices);

    /* keep chips inside new bounds */
    for (const id in bodiesRef.current) {
      const b = bodiesRef.current[id];
      if (b.position.x < 30 || b.position.x > width - 30 || b.position.y > height - 20) {
        Body.setPosition(b, {
          x: Math.min(width - 60, Math.max(60, b.position.x)),
          y: Math.min(height - 40, Math.max(40, b.position.y)),
        });
        Body.setVelocity(b, { x: 0, y: 0 });
      }
    }
  };

  /* ------------------------------ */
  /*  Reduced-motion fallback       */
  /* ------------------------------ */
  const applyStaticFallback = () => {
    playgroundRef.current?.classList.add("playground--static");
  };

  /* ------------------------------ */
  /*  Lifecycle                     */
  /* ------------------------------ */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      applyStaticFallback();
      return;
    }

    const container = playgroundRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    let initialized = false;
    const start = () => {
      if (initialized) return;
      initialized = true;
      initializePhysics(container);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          start();
          if (runnerRef.current) runnerRef.current.enabled = true;
        } else {
          // Pause simulation while off-screen to preserve resources
          if (runnerRef.current) runnerRef.current.enabled = false;
        }
      },
      { threshold: 0.05, rootMargin: "150px" }
    );
    observer.observe(section);

    const ro = new ResizeObserver(() => {
      if (engineRef.current) {
        handleResize();
      } else if (container.getBoundingClientRect().width > 0) {
        start();
      }
    });
    ro.observe(container);

    const onVis = () => {
      if (runnerRef.current) runnerRef.current.enabled = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      observer.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);

      cleanupRef.current?.();
      cleanupRef.current = null;
      bodiesRef.current = {};
      wallsRef.current  = [];
      engineRef.current = null;
      runnerRef.current = null;
      mouseRef.current  = null;

      container.classList.remove("playground--static", "skill-playground--ready");
    };
  }, []);

  /* ------------------------------ */
  /*  Render                        */
  /* ------------------------------ */
  return (
    <section
      ref={sectionRef}
      className="skill-section relative isolate w-full"
      aria-labelledby="skills-heading"
    >
      {/* header */}
      <div className="skill-header">
        <h2 id="skills-heading" className="skill-title ">Tools of My Craft.</h2>
        <p className="skill-desc">
          A collection of technologies, tools, and creative techniques I use
          to turn ideas into interactive digital experiences.
        </p>
      </div>

      {/* physics playground (container) */}
      <div
        ref={playgroundRef}
        className="skill-playground"
        role="region"
        aria-label="Interactive skills playground"
      >
        {SKILLS.map((skill) => (
          <div
            key={skill.id}
            ref={(el) => { if (el) chipRefs.current[skill.id] = el; }}
            className="chip"
            data-category={skill.category}
            data-skill-id={skill.id}
            title={skill.name}
            aria-label={skill.name}
            role="img"
          >
            {skill.icon ? (
              <img className={`chip__icon${skill.round ? " chip__icon--round" : ""}`} src={skill.icon} alt="" aria-hidden="true" loading="lazy" draggable="false" />
            ) : (
              <svg className="chip__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={FALLBACK_ICONS[skill.id] || "M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2z"} />
              </svg>
            )}
          </div>
        ))}

        <p className="skill-hint" aria-hidden="true">
          <span className="skill-hint__desktop">DRAG THE TOOLS</span>
          <span className="skill-hint__mobile">TOUCH, DRAG &amp; EXPLORE</span>
        </p>
      </div>

      {/* screen-reader list */}
      <ul className="sr-only">
        {SKILLS.map((s) => <li key={`sr-${s.id}`}>{s.name}</li>)}
      </ul>
    </section>
  );
}

export default Skill;
