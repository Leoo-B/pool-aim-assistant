export type LatencyMode = 'stable' | 'responsive';

/** Less averaging and a shorter stale-reading hold, for players who feel the line lag the cue. */
export const RESPONSIVE_SMOOTHING = {
  aimAlpha: 0.85,
  ballAlpha: 0.8,
  playfieldAlpha: 0.4,
  stillRadii: 0.15,
  aimSnapRadians: (3 * Math.PI) / 180,
};

export const RESPONSIVE_LATCH = {
  holdFrames: 3,
  fadeAfterFrames: 1,
  minFade: 0.5,
};
