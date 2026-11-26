import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";

const ThreeDImagePageflip = forwardRef(function ThreeDImagePageflip(
  {
    pages = [],
    defaultTurnedIndex = 0,
    turnedIndex: controlledTurnedIndex,
    onPageChange,
    pageWidth = 230,
    pageHeight = 330,
    perspective = 1300,
    peekAngle = 14,
    turnAngle = 180,
    duration = 0.65,
    easing = "cubic-bezier(0.4, 0, 0.2, 1)",
    shadowIntensity = 0.45,
    spineShift = true,
    radius = "10px",
    showPageNumbers = true,
    showSpineBinding = true,
    accentColor = "#3272a7",
    autoplay = false,
    autoplayInterval = 3500,
    pauseOnHover = true,
    interactive = true,
    showControls = true,
    className = "",
    style,
  },
  ref
) {
  const [internalTurned, setInternalTurned] = useState(defaultTurnedIndex);
  const [isHovered, setIsHovered] = useState(false);
  const [peekingIndex, setPeekingIndex] = useState(null);
  const totalLeaves = pages.length;
  const currentTurned =
    controlledTurnedIndex !== undefined
      ? controlledTurnedIndex
      : internalTurned;
  const isOpen = currentTurned > 0 && currentTurned < totalLeaves;
  const parsedRadius = typeof radius === "number" ? `${radius}px` : radius;

  const setTurned = useCallback(
    (newCount) => {
      const clamped = Math.max(0, Math.min(newCount, totalLeaves));
      if (controlledTurnedIndex === undefined) setInternalTurned(clamped);
      onPageChange?.(clamped, totalLeaves);
    },
    [controlledTurnedIndex, onPageChange, totalLeaves]
  );

  const flipNext = useCallback(() => {
    if (currentTurned < totalLeaves) setTurned(currentTurned + 1);
  }, [currentTurned, setTurned, totalLeaves]);

  const flipPrev = useCallback(() => {
    if (currentTurned > 0) setTurned(currentTurned - 1);
  }, [currentTurned, setTurned]);

  const resetBook = useCallback(() => setTurned(0), [setTurned]);

  useImperativeHandle(
    ref,
    () => ({
      next: flipNext,
      prev: flipPrev,
      reset: resetBook,
      goTo: (index) => setTurned(index),
      getTurnedCount: () => currentTurned,
      getTotalLeaves: () => totalLeaves,
    }),
    [currentTurned, flipNext, flipPrev, resetBook, setTurned, totalLeaves]
  );

  useEffect(() => {
    if (!autoplay || (pauseOnHover && isHovered) || totalLeaves <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setInternalTurned((previous) =>
        previous >= totalLeaves ? 0 : previous + 1
      );
    }, autoplayInterval);

    return () => window.clearInterval(timer);
  }, [autoplay, autoplayInterval, isHovered, pauseOnHover, totalLeaves]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      if (event.key === "ArrowRight") flipNext();
      if (event.key === "ArrowLeft") flipPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [flipNext, flipPrev]);

  const handleLeafClick = (index) => {
    if (!interactive) return;
    if (index === currentTurned) flipNext();
    else if (index === currentTurned - 1) flipPrev();
  };

  return (
    <div
      className={`pageflip-widget ${className}`.trim()}
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setPeekingIndex(null);
      }}
    >
      <div
        className="pageflip-stage"
        style={{
          perspective: `${perspective}px`,
          width: `${pageWidth * 2 + 40}px`,
          height: `${pageHeight + 40}px`,
        }}
        aria-label="Interactive 3D portfolio book"
      >
        <div
          className="pageflip-book"
          style={{
            width: `${pageWidth}px`,
            height: `${pageHeight}px`,
            transformStyle: "preserve-3d",
            transition: `transform ${duration}s ${easing}`,
            transform:
              spineShift && isOpen
                ? `translateX(${pageWidth / 2}px)`
                : "translateX(0)",
          }}
        >
          {showSpineBinding && (
            <div
              className="absolute top-0 bottom-0 left-[-4px] z-30 w-[8px] rounded-l-sm bg-gradient-to-r from-black/80 via-zinc-800 to-black/40 shadow-2xl pointer-events-none"
              style={{
                opacity: isOpen ? 0.95 : 0.6,
                transition: `opacity ${duration}s ease`,
              }}
            />
          )}

          <div
            className="absolute -bottom-6 left-[-15%] h-8 w-[130%] rounded-full bg-black/40 blur-xl transition-all duration-500 pointer-events-none"
            style={{
              opacity: isOpen ? 0.7 : 0.4,
              transform: isOpen ? "scale(1.15)" : "scale(0.85)",
            }}
          />

          {pages.map((leaf, index) => {
            const isTurned = index < currentTurned;
            const canPeek = index === currentTurned;
            const isPeeking = peekingIndex === index;
            const zIndex = isTurned ? index + 1 : totalLeaves - index;
            const leafRotation = isTurned
              ? -turnAngle
              : isPeeking
                ? -peekAngle
                : 0;
            const pageFaces = [
              {
                side: "front",
                image: leaf.frontImage,
                title: leaf.frontTitle,
                subtitle: leaf.frontSubtitle,
                badge: leaf.frontBadge,
                pageNumber: index * 2 + 1,
              },
              {
                side: "back",
                image: leaf.backImage,
                title: leaf.backTitle,
                subtitle: leaf.backSubtitle,
                badge: leaf.backBadge,
                pageNumber: index * 2 + 2,
              },
            ];

            return (
              <div
                key={leaf.id ?? index}
                className={`pageflip-leaf absolute inset-0 origin-left ${
                  interactive ? "cursor-pointer" : "pointer-events-none"
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transition: `transform ${duration}s ${easing}`,
                  transform: `rotateY(${leafRotation}deg)`,
                  zIndex,
                  borderRadius: parsedRadius,
                }}
                onClick={() => handleLeafClick(index)}
                onMouseEnter={() => {
                  if (canPeek) setPeekingIndex(index);
                }}
                onMouseLeave={() => {
                  if (peekingIndex === index) setPeekingIndex(null);
                }}
              >
                {pageFaces.map((face) => {
                  const isBack = face.side === "back";

                  return (
                    <div
                      key={face.side}
                      className="absolute inset-0 h-full w-full overflow-hidden bg-zinc-950"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: isBack ? "rotateY(180deg)" : undefined,
                        borderRadius: parsedRadius,
                        boxShadow: `0 12px 28px rgba(0, 0, 0, ${shadowIntensity})`,
                      }}
                    >
                      <img
                        src={face.image}
                        alt={face.title ?? `Page ${face.pageNumber}`}
                        className="h-full w-full select-none object-cover pointer-events-none"
                        loading={index < 2 ? "eager" : "lazy"}
                        draggable="false"
                      />
                      <div
                        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: isBack
                            ? "linear-gradient(to left, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.12) 14%, transparent 35%)"
                            : "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.12) 14%, transparent 35%)",
                          opacity: isBack ? (isTurned ? 1 : 0) : isTurned ? 0 : 1,
                        }}
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3.5 text-white">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          {face.badge && (
                            <span
                              className="rounded-full border border-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider backdrop-blur-md"
                              style={{
                                color: accentColor,
                                backgroundColor: `${accentColor}20`,
                              }}
                            >
                              {face.badge}
                            </span>
                          )}
                          {showPageNumbers && (
                            <span className="font-mono text-[10px] text-zinc-300/80">
                              {face.pageNumber}
                            </span>
                          )}
                        </div>
                        {face.title && (
                          <h3 className="line-clamp-1 text-xs font-bold tracking-tight text-white drop-shadow-sm sm:text-sm">
                            {face.title}
                          </h3>
                        )}
                        {face.subtitle && (
                          <p className="line-clamp-1 text-[10px] font-medium text-zinc-300/90">
                            {face.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {showControls && (
        <div className="pageflip-controls" aria-label="Book page controls">
          <button
            type="button"
            onClick={flipPrev}
            disabled={currentTurned === 0}
            aria-label="Previous page"
            className="pageflip-control"
          >
            <span aria-hidden="true">←</span>
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={resetBook}
            disabled={currentTurned === 0}
            aria-label="Reset book"
            className="pageflip-control pageflip-reset"
          >
            <span aria-hidden="true">↺</span>
            <span>Reset</span>
          </button>
          <span className="pageflip-count" aria-live="polite">
            <strong>{currentTurned}</strong>
            <span aria-hidden="true"> / </span>
            {totalLeaves} leaves
          </span>
          <button
            type="button"
            onClick={flipNext}
            disabled={currentTurned === totalLeaves}
            aria-label="Next page"
            className="pageflip-control"
          >
            <span>Next</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
});

ThreeDImagePageflip.displayName = "ThreeDImagePageflip";

export default ThreeDImagePageflip;
