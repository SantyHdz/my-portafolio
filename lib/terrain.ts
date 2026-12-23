/**
 * An interpretation of the Aburrá Valley, not survey data.
 * One unit is roughly one kilometre. x points east, z points south.
 * Hills sit near their real positions; heights are exaggerated.
 */
export const ORIGIN = { lat: 6.252, lon: -75.575 };

export const hills = {
  volador: { x: -0.55, z: -1.4, h: 0.75, r: 0.75 },
  nutibara: { x: -0.55, z: 1.8, h: 0.5, r: 0.5 },
  picacho: { x: -2.1, z: -5.3, h: 1.35, r: 0.95 },
  panDeAzucar: { x: 4.2, z: -0.1, h: 1.35, r: 0.95 },
  tresCruces: { x: -4.3, z: 4.4, h: 0.6, r: 0.9 },
  asomadera: { x: 1.4, z: 2.4, h: 0.35, r: 0.6 },
  santoDomingo: { x: 3.6, z: -4.5, h: 0.7, r: 1.0 },
} as const;

/** Signed distance to the Medellín river, which runs roughly south to north. */
export const riverDistance = (x: number, z: number) => x - (0.2 - 0.11 * z + 0.45 * Math.sin(z * 0.42));

export function heightAt(x: number, z: number) {
  const d = riverDistance(x, z);
  const wall = 1 - Math.exp(-((d / 5) ** 2));
  let y = 3.1 * wall;
  y += wall * (0.42 * Math.sin(x * 1.1 + z * 0.7) * Math.cos(z * 1.25 - x * 0.35));
  y += wall * (0.2 * Math.sin(x * 2.7 - z * 1.9) + 0.09 * Math.sin(x * 5.1 + z * 4.3));
  for (const k of Object.values(hills)) {
    y += k.h * Math.exp(-((x - k.x) ** 2 + (z - k.z) ** 2) / (k.r * k.r));
  }
  return y;
}
