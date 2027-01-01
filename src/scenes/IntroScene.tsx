import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const POINT_COUNT = 3600;
const SECTION_COLORS = [
  new THREE.Color('#72C6FF'), // Hero
  new THREE.Color('#A99BFF'), // About
  new THREE.Color('#5EE6C5'), // Skills
  new THREE.Color('#FFB547'), // Projects
  new THREE.Color('#FF8FB1'), // Writing
  new THREE.Color('#72C6FF'), // Contact
];

// Text alternates left (even) / right (odd), so points sit on the opposite side
const OPPOSITE_X = [2.4, -2.4, 2.4, -2.4, 2.4, -2.4];

function createRoundSprite(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildShapes(): Float32Array[] {
  const sphere1 = new Float32Array(POINT_COUNT * 3);
  const torus = new Float32Array(POINT_COUNT * 3);
  const wave = new Float32Array(POINT_COUNT * 3);
  const helix = new Float32Array(POINT_COUNT * 3);
  const knot = new Float32Array(POINT_COUNT * 3);
  const sphere2 = new Float32Array(POINT_COUNT * 3);

  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  for (let i = 0; i < POINT_COUNT; i++) {
    const t = i / POINT_COUNT;
    const i3 = i * 3;

    // 0 & 5: Sphere
    const inc = Math.acos(1 - 2 * t);
    const az = (2 * Math.PI * i) / goldenRatio;
    const rS = 2.1;
    sphere1[i3] = rS * Math.sin(inc) * Math.cos(az);
    sphere1[i3 + 1] = rS * Math.sin(inc) * Math.sin(az);
    sphere1[i3 + 2] = rS * Math.cos(inc);
    sphere2[i3] = sphere1[i3];
    sphere2[i3 + 1] = sphere1[i3 + 1];
    sphere2[i3 + 2] = sphere1[i3 + 2];

    // 1: True 3D Torus (90x40 grid)
    const uT = ((i % 90) / 90) * Math.PI * 2;
    const vT = (Math.floor(i / 90) / 40) * Math.PI * 2;
    const R = 1.65;
    const r = 0.68;
    torus[i3] = (R + r * Math.cos(vT)) * Math.cos(uT);
    torus[i3 + 1] = (R + r * Math.cos(vT)) * Math.sin(uT);
    torus[i3 + 2] = r * Math.sin(vT);

    // 2: Wave Plane
    const grid = Math.ceil(Math.sqrt(POINT_COUNT));
    const gx = (i % grid) / grid - 0.5;
    const gz = Math.floor(i / grid) / grid - 0.5;
    const wx = gx * 4.8;
    const wz = gz * 4.8;
    wave[i3] = wx;
    wave[i3 + 1] = Math.sin(wx * 1.4) * Math.cos(wz * 1.4) * 0.75;
    wave[i3 + 2] = wz;

    // 3: 3D Double Helix with volumetric strand thickness
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const hAngle = t * Math.PI * 8 + strand;
    const hy = (t - 0.5) * 4.2;
    const tubeAngle = (i * 2.39996) % (Math.PI * 2);
    const tubeR = 0.16;
    helix[i3] = Math.cos(hAngle) * 1.3 + Math.cos(tubeAngle) * tubeR;
    helix[i3 + 1] = hy;
    helix[i3 + 2] = Math.sin(hAngle) * 1.3 + Math.sin(tubeAngle) * tubeR;

    // 4: Torus Knot (p=2, q=3)
    const kt = t * Math.PI * 2 * 12;
    const p = 2;
    const q = 3;
    const kr = 1.3 + 0.45 * Math.cos(q * kt);
    knot[i3] = kr * Math.cos(p * kt);
    knot[i3 + 1] = kr * Math.sin(p * kt);
    knot[i3 + 2] = 0.55 * Math.sin(q * kt);
  }

  return [sphere1, torus, wave, helix, knot, sphere2];
}

export function IntroScene() {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);
  const progressRef = useRef({ value: 0 });
  const elapsedRef = useRef(0);
  const isMobileRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const shapes = useMemo(() => buildShapes(), []);
  const sprite = useMemo(() => createRoundSprite(), []);
  const initialPositions = useMemo(() => new Float32Array(shapes[0]), [shapes]);

  useEffect(() => {
    const checkViewport = () => {
      isMobileRef.current = window.innerWidth < 820;
    };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const checkMotion = () => {
      reducedMotionRef.current = motionQuery.matches;
    };

    checkViewport();
    checkMotion();
    window.addEventListener('resize', checkViewport);
    motionQuery.addEventListener('change', checkMotion);

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotionRef.current ? false : 0.6,
      onUpdate: (self) => {
        progressRef.current.value = self.progress;
      },
    });

    return () => {
      trigger.kill();
      window.removeEventListener('resize', checkViewport);
      motionQuery.removeEventListener('change', checkMotion);
      sprite.dispose();
    };
  }, [sprite]);

  useFrame(({ pointer }, delta) => {
    if (!pointsRef.current || !matRef.current) return;
    elapsedRef.current += delta;

    const p = progressRef.current.value;
    const totalSegments = shapes.length - 1;
    const scaled = p * totalSegments;
    const idx = Math.min(totalSegments - 1, Math.floor(scaled));
    const localT = scaled - idx;

    const fromShape = shapes[idx];
    const toShape = shapes[idx + 1];
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    // Slight spread mid-transition (disabled if reduced motion)
    const spread = reducedMotionRef.current ? 0 : Math.sin(localT * Math.PI) * 0.45;
    const morphT = reducedMotionRef.current ? Math.round(localT) : localT;

    for (let i = 0; i < POINT_COUNT; i++) {
      const i3 = i * 3;
      const fx = fromShape[i3];
      const fy = fromShape[i3 + 1];
      const fz = fromShape[i3 + 2];

      const tx = toShape[i3];
      const ty = toShape[i3 + 1];
      const tz = toShape[i3 + 2];

      const mx = fx + (tx - fx) * morphT;
      const my = fy + (ty - fy) * morphT;
      const mz = fz + (tz - fz) * morphT;

      if (spread > 0.001) {
        const len = Math.sqrt(mx * mx + my * my + mz * mz) || 1;
        arr[i3] = mx + (mx / len) * spread;
        arr[i3 + 1] = my + (my / len) * spread;
        arr[i3 + 2] = mz + (mz / len) * spread;
      } else {
        arr[i3] = mx;
        arr[i3 + 1] = my;
        arr[i3 + 2] = mz;
      }
    }
    posAttr.needsUpdate = true;

    // Color interpolation
    const targetColor = SECTION_COLORS[idx].clone().lerp(SECTION_COLORS[idx + 1], localT);
    matRef.current.color.copy(targetColor);
    matRef.current.opacity = isMobileRef.current ? 0.4 : 0.85;

    // Position opposite text on desktop, centered on < 820px
    const targetX = isMobileRef.current
      ? 0
      : THREE.MathUtils.lerp(OPPOSITE_X[idx], OPPOSITE_X[idx + 1], localT);

    const parallaxX = reducedMotionRef.current ? 0 : pointer.x * 0.35;
    const parallaxY = reducedMotionRef.current ? 0 : pointer.y * 0.25;

    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      targetX + parallaxX,
      0.06
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      parallaxY,
      0.06
    );

    if (!reducedMotionRef.current) {
      pointsRef.current.rotation.y = elapsedRef.current * 0.16;
      pointsRef.current.rotation.x = 0.32 + Math.sin(elapsedRef.current * 0.18) * 0.18;
    }
  });

  return (
    <>
      <color attach="background" args={['#0B1230']} />
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[initialPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={matRef}
          size={0.09}
          map={sprite}
          color="#72C6FF"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </>
  );
}
