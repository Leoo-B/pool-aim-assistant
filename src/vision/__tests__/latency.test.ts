import { describe, expect, it } from 'vitest';

import {
  INSTAN_LATCH,
  INSTAN_SMOOTHING,
  RESPONSIVE_LATCH,
  RESPONSIVE_SMOOTHING,
} from '../latency';
import { DEFAULT_SMOOTHING } from '../smoothing';
import { VisionLatch } from '../latch';

describe('responsive latency preset', () => {
  it('weights the aim and balls much more heavily than stable mode', () => {
    expect(RESPONSIVE_SMOOTHING.aimAlpha).toBeGreaterThan(DEFAULT_SMOOTHING.aimAlpha * 2);
    expect(RESPONSIVE_SMOOTHING.ballAlpha).toBeGreaterThan(DEFAULT_SMOOTHING.ballAlpha);
  });

  it('holds a stale reading for far fewer frames', () => {
    expect(RESPONSIVE_LATCH.holdFrames).toBeLessThanOrEqual(3);
    const latch = new VisionLatch(RESPONSIVE_LATCH);
    expect(latch).toBeInstanceOf(VisionLatch);
  });

  it('instan adopts the aim without any averaging', () => {
    expect(INSTAN_SMOOTHING.aimAlpha).toBe(1);
    expect(INSTAN_SMOOTHING.aimSnapRadians).toBe(Math.PI);
    expect(INSTAN_LATCH.holdFrames).toBeLessThanOrEqual(2);
    expect(INSTAN_LATCH.minFade).toBe(1);
  });
});
