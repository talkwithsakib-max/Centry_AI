/**
 * Hero arc geometry, shared by the static arc (components/hero/HeroArc.astro) and the
 * conveyor (scripts/hero-arc.ts). Phone units (300 × 628).
 *
 * Dec 2026 (user, ref. Wabi): the Figma curve (apex 225, 220px drop at x = ±760) sat
 * mostly below the first screen. Lifted to just under the banner (apex 130) and
 * flattened to a 60px drop at x = ±740, so the whole arc shows above the fold on a
 * 1440 × 830 laptop screen (the centre tiles from ~760 tall). Tiles follow the
 * curve's slope fully, which reads as a gentle wrap at the edges.
 */
export const CX = 149.5;
export const APEX = 130;
export const K = 60 / 740 ** 2;
export const arcY = (x: number) => APEX + K * x * x;
export const arcRot = (x: number) => (Math.atan(2 * K * x) * 180) / Math.PI;
