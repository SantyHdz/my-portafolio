/** Camera stations, one per section. GSAP moves `view` between them; the scene only reads it.
 * x/y/z is the camera, t* its target on wide screens, f* the point to centre on tall ones. */
export type Station = {
  x: number;
  y: number;
  z: number;
  tx: number;
  ty: number;
  tz: number;
  fx: number;
  fz: number;
};

export const stations = {
  hero: { x: -1.6, y: 4.7, z: 11, tx: 0.9, ty: 0.35, tz: 0, fx: 1, fz: -1 },
  work: { x: -3.2, y: 6.2, z: 8.5, tx: 0.4, ty: 0.4, tz: -1, fx: 0.4, fz: -1 },
  clover: { x: 0.9, y: 3.1, z: 4.6, tx: 2.5, ty: 1.7, tz: -0.4, fx: 4.2, fz: -0.1 },
  tasker: { x: 0.7, y: 2.3, z: 2.4, tx: 0.75, ty: 0.75, tz: -1.8, fx: -0.55, fz: -1.4 },
  builder: { x: -3.2, y: 3.5, z: -0.6, tx: -3.6, ty: 2, tz: -5.6, fx: -2.1, fz: -5.3 },
  path: { x: -5.2, y: 5.4, z: 6.5, tx: 0.6, ty: 0.4, tz: 0.6, fx: 0.6, fz: 0.6 },
  contact: { x: 0, y: 15, z: 4, tx: 0, ty: 0, tz: -0.6, fx: 0, fz: -0.6 },
} satisfies Record<string, Station>;

export type StationName = keyof typeof stations;

export const view = { ...stations.hero, energy: 0.4 };

/** Median tempo of my most played songs of 2026. */
export const BPM = 114;
