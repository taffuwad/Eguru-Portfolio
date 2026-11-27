// src/components/VenomMoreBtn.jsx
// Organic / symbiote-style CTA button — magnetic pull, liquid aura,
// sheen glint and dual-ring venom spinner.
import React, { useCallback, useEffect, useRef } from "react";

/* ------------------------------- tokens -------------------------------- */

const GLOW_MAP = {
  emerald: {
    aura: "from-emerald-500/60 via-teal-400/25 to-green-500/60",
    solid: "from-emerald-400 via-emerald-500 to-green-600",
    border: "group-hover:border-emerald-400/70 group-focus-visible:border-emerald-400/70",
    ring: "focus-visible:ring-emerald-400/70",
    spinOuter: "border-t-emerald-300 border-r-emerald-400/40",
    spinInner: "border-b-emerald-400",
    spinGlow: "shadow-[0_0_10px_rgba(52,211,153,0.65)]",
  },
  lime: {
    aura: "from-lime-400/60 via-lime-300/25 to-emerald-400/60",
    solid: "from-lime-300 via-lime-400 to-emerald-500",
    border: "group-hover:border-lime-300/70 group-focus-visible:border-lime-300/70",
    ring: "focus-visible:ring-lime-300/70",
    spinOuter: "border-t-lime-200 border-r-lime-300/40",
    spinInner: "border-b-lime-400",
    spinGlow: "shadow-[0_0_10px_rgba(163,230,53,0.65)]",
  },
  purple: {
    aura: "from-purple-500/60 via-fuchsia-400/25 to-violet-500/60",
    solid: "from-purple-400 via-violet-500 to-fuchsia-600",
    border: "group-hover:border-purple-400/70 group-focus-visible:border-purple-400/70",
    ring: "focus-visible:ring-purple-400/70",
    spinOuter: "border-t-purple-300 border-r-purple-400/40",
    spinInner: "border-b-purple-400",
    spinGlow: "shadow-[0_0_10px_rgba(192,132,252,0.65)]",
  },
  cyan: {
    aura: "from-cyan-400/60 via-sky-400/25 to-teal-400/60",
    solid: "from-cyan-300 via-sky-400 to-teal-500",
    border: "group-hover:border-cyan-300/70 group-focus-visible:border-cyan-300/70",
    ring: "focus-visible:ring-cyan-300/70",
    spinOuter: "border-t-cyan-200 border-r-cyan-300/40",
    spinInner: "border-b-cyan-400",
    spinGlow: "shadow-[0_0_10px_rgba(103,232,249,0.65)]",
  },
};

const SIZE_MAP = {
  sm: { btn: "h-9 px-4 text-[13px] gap-1.5 rounded-lg", aura: "rounded-xl", icon: "h-3.5 w-3.5" },
  md: { btn: "h-11 px-6 text-sm gap-2 rounded-xl", aura: "rounded-2xl", icon: "h-4 w-4" },
  lg: { btn: "h-14 px-8 text-[15px] gap-2.5 rounded-2xl", aura: "rounded-3xl", icon: "h-5 w-5" },
};

const VARIANT_MAP = {
  default: "bg-zinc-900/90 text-zinc-50 border border-zinc-800/80 group-hover:bg-zinc-900",
  outline: "bg-zinc-950/40 text-zinc-100 border border-zinc-700/80 group-hover:bg-zinc-900/80",
  ghost:   "bg-transparent text-zinc-300 border border-transparent group-hover:bg-white/[0.06]",
};

/* ------------------------------- spinner ------------------------------- */

function VenomSpinner({ glow, sizeClass }) {
  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 items-center justify-center ${sizeClass}`}>
      <span className={`absolute inset-0 animate-spin rounded-full border-[1.5px] border-transparent ${glow.spinOuter} ${glow.spinGlow}`} />
      <span className={`absolute inset-[3px] rounded-full border-[1.5px] border-transparent ${glow.spinInner} animate-[spin_1.1s_linear_infinite_reverse]`} />
      <span className="absolute h-1 w-1 animate-pulse rounded-full bg-current opacity-70" />
    </span>
  );
}

/* ------------------------------ component ------------------------------ */

const VenomMoreBtn = ({
  children = "Venom Action",
  variant = "default",
  size = "md",
  icon: Icon = null,
  iconPosition = "right",
  glowColor = "emerald",
  isLoading = false,
  disabled = false,
  onClick = () => {},
  className = "",
  fullWidth = false,
  type = "button",
  ...rest
}) => {
  const wrapperRef = useRef(null);
  const frameRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const glow = GLOW_MAP[glowColor] ?? GLOW_MAP.emerald;
  const sizing = SIZE_MAP[size] ?? SIZE_MAP.md;
  const inert = disabled || isLoading;
  const isToxic = variant === "toxic";

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => { reducedMotionRef.current = e.matches; };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => () => { if (frameRef.current) window.cancelAnimationFrame(frameRef.current); }, []);

  const handleMouseMove = useCallback((event) => {
    const el = wrapperRef.current;
    if (!el || inert || frameRef.current) return;
    const { clientX, clientY } = event;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      el.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
      if (!reducedMotionRef.current) {
        el.style.setProperty("--tx", `${((px - 0.5) * 8).toFixed(2)}px`);
        el.style.setProperty("--ty", `${((py - 0.5) * 8).toFixed(2)}px`);
      }
    });
  }, [inert]);

  const handleMouseLeave = useCallback(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (frameRef.current) { window.cancelAnimationFrame(frameRef.current); frameRef.current = 0; }
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  }, []);

  const handleClick = useCallback((event) => {
    if (inert) { event.preventDefault(); return; }
    onClick(event);
  }, [inert, onClick]);

  const variantClasses = isToxic
    ? `bg-gradient-to-br ${glow.solid} text-zinc-950 border border-white/25 group-hover:brightness-110`
    : VARIANT_MAP[variant] ?? VARIANT_MAP.default;

  const buttonClasses = [
    "relative inline-flex items-center justify-center overflow-hidden cursor-pointer select-none whitespace-nowrap",
    "font-medium tracking-tight backdrop-blur-xl outline-none",
    sizing.btn,
    fullWidth ? "w-full" : "",
    variantClasses,
    isToxic ? "" : glow.border,
    glow.ring,
    isToxic
      ? "shadow-[0_18px_45px_-15px_rgba(0,0,0,0.95),inset_0_1px_0_0_rgba(255,255,255,0.35)]"
      : "shadow-[0_18px_45px_-15px_rgba(0,0,0,0.95),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
    "transition-all duration-300 ease-out group-hover:scale-[1.02] active:scale-[0.97]",
    "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 disabled:saturate-0",
    isLoading ? "pointer-events-none opacity-80 cursor-progress" : "",
    "motion-reduce:transform-none motion-reduce:transition-none",
    className,
  ].filter(Boolean).join(" ");

  const hasIcon = Boolean(Icon);
  const iconSlot = isLoading
    ? <VenomSpinner glow={glow} sizeClass={sizing.icon} />
    : hasIcon
      ? <Icon className={sizing.icon} strokeWidth={2} aria-hidden="true" />
      : null;

  const iconAtLeft = isLoading ? (iconPosition === "left" || !hasIcon) : iconPosition === "left";

  return (
    <span
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={[
        "group relative inline-flex items-center justify-center align-middle",
        fullWidth ? "w-full" : "",
        "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
      ].filter(Boolean).join(" ")}
      style={{ transform: "translate3d(var(--tx, 0px), var(--ty, 0px), 0)" }}
    >
      {/* Organic aura */}
      <span
        aria-hidden="true"
        className={[
          "pointer-events-none absolute -inset-1", sizing.aura,
          "bg-gradient-to-r", glow.aura,
          "opacity-50 blur-md transition-all duration-500 ease-out ",
          "group-hover:opacity-100 group-hover:blur-lg group-hover:-inset-1.5",
          "group-focus-visible:opacity-100 group-focus-visible:blur-lg",
          disabled ? "group-hover:opacity-30" : "",
        ].filter(Boolean).join(" ")}
      />

      <button
        type={type}
        disabled={disabled}
        aria-disabled={inert || undefined}
        aria-busy={isLoading || undefined}
        onClick={handleClick}
        className={buttonClasses}
        {...rest}
      >
        {/* Cursor spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ background: "radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.14), transparent 72%)" }}
        />

        {/* Sheen glint */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <span
            className={[
              "absolute inset-y-0 left-0 w-1/2 -translate-x-[160%] -skew-x-12",
              "bg-gradient-to-r from-transparent",
              isToxic ? "via-white/50" : "via-white/25",
              "to-transparent",
              "transition-transform duration-[1100ms] ease-in-out",
              "group-hover:translate-x-[320%] group-focus-visible:translate-x-[320%]",
            ].join(" ")}
          />
        </span>

        {iconSlot && iconAtLeft && (
          <span className="relative z-10 inline-flex items-center">{iconSlot}</span>
        )}

        <span className="relative z-10 inline-flex items-center">{children}</span>

        {iconSlot && !iconAtLeft && (
          <span className="relative z-10 inline-flex items-center transition-transform duration-300 group-hover:translate-x-0.5">
            {iconSlot}
          </span>
        )}
      </button>
    </span>
  );
};

export default VenomMoreBtn;
export { VenomMoreBtn };