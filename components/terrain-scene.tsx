"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { heightAt, hills, ORIGIN, riverDistance } from "@/lib/terrain";
import { BPM, view } from "@/lib/view";
import { projects } from "@/lib/content";

const SIZE = { x: 24, z: 30 };
const NIGHT = "#071719";

const terrainVertex = /* glsl */ `
  attribute float aRiver;
  uniform float uTime, uEnergy, uBeat;
  varying float vHeight, vRiver, vDepth;
  varying vec3 vWorld;
  void main() {
    float d = abs(aRiver);
    // One crest per bar travels from the river up both walls of the valley.
    float wave = sin(d * 1.7 - uTime * uBeat * 1.5708) * smoothstep(0.1, 2.0, d);
    vec3 p = position;
    p.y += wave * 0.11 * uEnergy;
    vHeight = p.y;
    vRiver = aRiver;
    vWorld = p;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const terrainFragment = /* glsl */ `
  uniform vec3 uNight, uLamp;
  uniform float uTime;
  varying float vHeight, vRiver, vDepth;
  varying vec3 vWorld;
  float contour(float v, float width) {
    float w = fwidth(v);
    float line = 1.0 - smoothstep(width - 0.5, width + 0.7, abs(fract(v - 0.5) - 0.5) / w);
    return line * (1.0 - smoothstep(0.35, 0.8, w));
  }
  void main() {
    float k = clamp(vHeight / 4.2, 0.0, 1.0);
    float lamp = exp(-dot(vWorld.xz - uLamp.xz, vWorld.xz - uLamp.xz) / 3.4);
    vec3 ground = mix(vec3(0.030, 0.095, 0.105), vec3(0.070, 0.205, 0.205), k);
    ground += vec3(0.34, 0.15, 0.06) * lamp * 0.42;
    vec3 ink = mix(vec3(0.30, 0.55, 0.52), vec3(0.86, 0.96, 0.90), k);
    ink = mix(ink, vec3(1.0, 0.66, 0.42), lamp * 0.85);
    float thin = contour(vHeight / 0.13, 0.5) * (0.32 + 0.6 * lamp);
    float bold = contour(vHeight / 0.65, 1.0) * (0.68 + 0.32 * lamp);
    vec3 color = mix(ground, ink, max(thin, bold));
    float river = 1.0 - smoothstep(0.035, 0.075, abs(vRiver));
    float flow = 0.6 + 0.4 * sin(vWorld.z * 5.0 + uTime * 1.6);
    color = mix(color, vec3(0.62, 0.90, 0.92) * flow, river * 0.85);
    float fog = smoothstep(11.0, 26.0, vDepth);
    float edge = smoothstep(9.0, 12.0, abs(vWorld.x)) + smoothstep(12.0, 15.0, abs(vWorld.z));
    gl_FragColor = vec4(mix(color, uNight, clamp(max(fog, edge), 0.0, 1.0)), 1.0);
  }`;

const lightsVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uTime, uDpr;
  varying float vAlpha;
  void main() {
    vec4 mv = viewMatrix * vec4(position, 1.0);
    vAlpha = (0.55 + 0.45 * sin(uTime * (0.4 + aSeed) + aSeed * 40.0)) * (1.0 - smoothstep(13.0, 27.0, -mv.z));
    gl_PointSize = uDpr * (0.6 + aSeed * 0.9) * 34.0 / max(-mv.z, 1.0);
    gl_Position = projectionMatrix * mv;
  }`;

const lightsFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(1.0, 0.76, 0.50, vAlpha * smoothstep(0.5, 0.05, d));
  }`;

function useTerrain(coarse: boolean) {
  return useMemo(() => {
    const geometry = new THREE.PlaneGeometry(SIZE.x, SIZE.z, coarse ? 150 : 280, coarse ? 190 : 350);
    geometry.rotateX(-Math.PI / 2);
    const p = geometry.attributes.position as THREE.BufferAttribute;
    const river = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      p.setY(i, heightAt(p.getX(i), p.getZ(i)));
      river[i] = riverDistance(p.getX(i), p.getZ(i));
    }
    geometry.setAttribute("aRiver", new THREE.BufferAttribute(river, 1));
    return geometry;
  }, [coarse]);
}

/** City lights: dense by the river, thinning as the neighbourhoods climb. */
function buildLights(coarse: boolean) {
  let s = 7;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const count = coarse ? 1400 : 3600;
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count;) {
    const x = (rand() - 0.5) * 11;
    const z = (rand() - 0.5) * 22;
    const d = Math.abs(riverDistance(x, z));
    if (d < 0.12 || rand() > Math.exp(-((d / 1.9) ** 2))) continue;
    position.set([x, heightAt(x, z) + 0.05, z], i * 3);
    seed[i++] = rand();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(position, 3));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  return g;
}

type Refs = { pinsRef: RefObject<HTMLDivElement | null>; coordsRef: RefObject<HTMLSpanElement | null> };

function Valley({ coarse, still, pinsRef, coordsRef }: Refs & { coarse: boolean; still: boolean }) {
  const terrain = useTerrain(coarse);
  const lights = useMemo(() => buildLights(coarse), [coarse]);
  const ground = useRef<THREE.ShaderMaterial>(null);
  const glow = useRef<THREE.ShaderMaterial>(null);
  const { camera, size, gl } = useThree();
  const portrait = size.width < 760;
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const tools = useMemo(
    () => ({
      ray: new THREE.Raycaster(),
      plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.9),
      hit: new THREE.Vector3(),
      v: new THREE.Vector3(),
      ndc: new THREE.Vector2(),
      look: new THREE.Vector3(),
    }),
    [],
  );
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0.4 },
      uBeat: { value: BPM / 60 },
      uNight: { value: new THREE.Color(NIGHT).convertLinearToSRGB() },
      uLamp: { value: new THREE.Vector3(4.2, 0, 0) },
    }),
    [],
  );
  const glowUniforms = useMemo(() => ({ uTime: { value: 0 }, uDpr: { value: 1 } }), []);

  useEffect(() => {
    if (coarse || still) return;
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [coarse, still]);

  useFrame((state, raw) => {
    const lens = state.camera as THREE.PerspectiveCamera;
    const fov = portrait ? 58 : 42;
    if (lens.fov !== fov) {
      lens.fov = fov;
      lens.updateProjectionMatrix();
    }
    if (!ground.current || !glow.current) return;
    const dt = Math.min(raw, 0.05);
    const ease = 1 - Math.exp(-dt * 5);
    const { ray, plane, hit, v, ndc, look } = tools;
    const mouse = pointer.current ?? { x: 0, y: 0 };

    camera.position.set(
      view.x + mouse.x * 0.22,
      Math.max(view.y + mouse.y * 0.12, heightAt(view.x, view.z) + 0.6),
      view.z,
    );
    look.set(view.tx, view.ty, view.tz);
    if (portrait) {
      // Tall screens centre the hill and keep it in the upper half, above the text.
      look.set(view.fx, view.ty - 1.1, view.fz);
      camera.position.lerp(look, -0.35);
    }
    camera.lookAt(look);
    camera.updateMatrixWorld();

    const g = ground.current.uniforms;
    if (!still) {
      g.uTime.value += dt;
      glow.current.uniforms.uTime.value += dt;
    }
    glow.current.uniforms.uDpr.value = gl.getPixelRatio();
    g.uEnergy.value += (view.energy - g.uEnergy.value) * ease;

    if (pointer.current) {
      ray.setFromCamera(ndc.set(mouse.x, mouse.y), camera);
      if (ray.ray.intersectPlane(plane, hit) && hit.length() < 16) g.uLamp.value.lerp(hit, ease);
    } else g.uLamp.value.lerp(look, still ? 1 : ease);

    if (coordsRef.current) {
      const lat = ORIGIN.lat - look.z / 110.6;
      const lon = ORIGIN.lon + look.x / 110;
      coordsRef.current.textContent = `${lat.toFixed(4)}° N  ${Math.abs(lon).toFixed(4)}° W`;
    }
    if (pinsRef.current) {
      const fade = Math.max(0, 1 - scrollY / (size.height * 0.45));
      pinsRef.current.style.opacity = String(fade);
      pinsRef.current.style.visibility = fade < 0.02 ? "hidden" : "visible";
      if (fade > 0)
        projects.forEach((project, i) => {
          const h = hills[project.hill];
          v.set(h.x, heightAt(h.x, h.z) + 0.12, h.z).project(camera);
          const el = pinsRef.current!.children[i] as HTMLElement;
          el.classList.toggle("flip", ((v.x + 1) / 2) * size.width > size.width - 150);
          el.style.transform = `translate3d(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px, 0)`;
        });
    }
  });

  return (
    <>
      <mesh geometry={terrain} frustumCulled={false}>
        <shaderMaterial
          ref={ground}
          vertexShader={terrainVertex}
          fragmentShader={terrainFragment}
          uniforms={uniforms}
        />
      </mesh>
      <points geometry={lights} frustumCulled={false}>
        <shaderMaterial
          ref={glow}
          vertexShader={lightsVertex}
          fragmentShader={lightsFragment}
          uniforms={glowUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export default function TerrainScene(refs: Refs) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse), (max-width: 760px)").matches;
  return (
    <Canvas
      flat
      linear
      dpr={[1, coarse ? 1.5 : 1.75]}
      camera={{ fov: 42, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(new THREE.Color(NIGHT).convertLinearToSRGB(), 1)}
    >
      <Valley {...refs} coarse={coarse} still={still} />
    </Canvas>
  );
}
