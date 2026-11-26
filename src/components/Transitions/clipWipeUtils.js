const EDGE_SAMPLES = 20;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function getBoundary(progress, position, direction, bow, angle) {
  const isVertical = direction === "up" || direction === "down";
  const movesForward = direction === "left" || direction === "up";
  const travelSign = movesForward ? 1 : -1;
  const edgeProgress = movesForward ? progress : 1 - progress;
  const curve = bow > 0
    ? bow * 100 * Math.sin(Math.PI * edgeProgress) * Math.sin(Math.PI * position)
    : 0;
  const aspectRatio = isVertical
    ? window.innerWidth / Math.max(window.innerHeight, 1)
    : window.innerHeight / Math.max(window.innerWidth, 1);
  const angleOffset = bow === 0
    ? Math.tan((angle * Math.PI) / 180) *
      aspectRatio *
      100 *
      (position - 0.5) *
      Math.sin(Math.PI * edgeProgress)
    : 0;

  return clamp(
    edgeProgress * 100 + travelSign * (curve + angleOffset),
    0,
    100
  );
}

export function buildClipPath(progress, options, phase = "cover") {
  const {
    direction = "left",
    directionMode = "normal",
    bow = 0,
    angle = 0,
  } = options;
  const isVertical = direction === "up" || direction === "down";
  const startsAtLeadingEdge = direction === "left" || direction === "up";
  const reverseReveal = phase === "reveal" && directionMode === "reverse";
  const boundaryProgress = reverseReveal ? 1 - progress : progress;
  const coversLeadingSide = phase === "cover"
    ? startsAtLeadingEdge
    : directionMode === "reverse"
      ? startsAtLeadingEdge
      : !startsAtLeadingEdge;
  const boundaryAt = (position) =>
    getBoundary(boundaryProgress, position, direction, bow, angle);
  const edge = Array.from({ length: EDGE_SAMPLES + 1 }, (_, index) => {
    const position = index / EDGE_SAMPLES;
    const boundary = boundaryAt(position);
    return isVertical
      ? [position * 100, boundary]
      : [boundary, position * 100];
  });
  let points;

  if (!isVertical && coversLeadingSide) {
    points = [[0, 0], ...edge, [0, 100]];
  } else if (!isVertical) {
    points = [
      edge[0],
      [100, 0],
      [100, 100],
      edge[EDGE_SAMPLES],
      ...edge.slice(1, EDGE_SAMPLES).reverse(),
    ];
  } else if (coversLeadingSide) {
    points = [[0, 0], [100, 0], ...edge.slice().reverse()];
  } else {
    points = [
      edge[0],
      [0, 100],
      [100, 100],
      edge[EDGE_SAMPLES],
      ...edge.slice(1, EDGE_SAMPLES).reverse(),
    ];
  }

  return `polygon(${points
    .map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`)
    .join(", ")})`;
}
