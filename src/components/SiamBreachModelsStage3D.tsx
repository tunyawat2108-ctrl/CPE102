import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Pause, Play, RotateCw } from 'lucide-react';
import {
  buildSiamBreachActor3D,
  type SiamBreachActorId,
} from '../utils/siamBreachModels';
import {
  buildEvenParadePositions,
  computeParadeWrapHalfSpan,
  stepParadeX,
} from '../utils/siamBreachStageMath';
import { createSafeWebGLRenderer, scheduleAfterDraw } from '../utils/webglUtils';

export interface SiamBreachShowcaseCharacter {
  id: SiamBreachActorId;
  name: string;
  title: string;
  category: 'Playable Agent' | 'Game NPC';
  accentHex: string;
  description: string;
}

export const SIAM_BREACH_3D_ROSTER: SiamBreachShowcaseCharacter[] = [
  {
    id: 'faye',
    name: 'Faye',
    title: 'Web App Specialist',
    category: 'Playable Agent',
    accentHex: '#FB7185',
    description: 'Cream cap, gold square glasses, side braid, and striped top — quick detective leading the squad.',
  },
  {
    id: 'tun',
    name: 'Tun',
    title: 'Network & Packet Ops',
    category: 'Playable Agent',
    accentHex: '#4CC9F0',
    description: 'Maroon jersey, backpack gear, and low round gold glasses — steady trace runner through the Bangkok rain.',
  },
  {
    id: 'jaja',
    name: 'Jaja',
    title: 'Cloud & Log Analyst',
    category: 'Playable Agent',
    accentHex: '#F2C14E',
    description: 'Orange striped sweater, banged brown curls, braces, and sharp eye for anomalies.',
  },
  {
    id: 'v',
    name: 'V',
    title: 'Security Rival',
    category: 'Playable Agent',
    accentHex: '#FF4D6D',
    description: 'Fluffy brown hair, pink-lined cat-ear headband, browline frames, and crisp popped collar.',
  },
  {
    id: 'jumo',
    name: 'Jumo',
    title: 'Senior Dev NPC',
    category: 'Game NPC',
    accentHex: '#6BE38F',
    description: 'Pixel-for-pixel 3D voxel rebuild of Jumo featuring articulated elbows, knees, blinking eyes, and speech.',
  },
  {
    id: 'jumo-boss',
    name: 'Jumo Boss',
    title: 'Chapter 3 Core Boss NPC',
    category: 'Game NPC',
    accentHex: '#FF4D6D',
    description: 'Floating corrupted server-core boss form wearing V’s fluffy hair, cat ears, and the crimson reset scarf.',
  },
  {
    id: 'staff',
    name: 'Station Staff',
    title: 'BTS Siam Guide NPC',
    category: 'Game NPC',
    accentHex: '#4CC9F0',
    description: 'Helpful Siam BTS station staff extruded directly into cushioned 3D voxels from the live game sprite.',
  },
  {
    id: 'chikuwa',
    name: 'Chikuwa',
    title: 'Hamster Jr Dev NPC',
    category: 'Game NPC',
    accentHex: '#FB923C',
    description: 'Orange-and-cream hamster colleague wearing a mono call headset at the cyber workstation.',
  },
  {
    id: 'hachimaru',
    name: 'Hachimaru',
    title: 'Tabby QA Tester NPC',
    category: 'Game NPC',
    accentHex: '#FACC15',
    description: 'Ginger tabby QA engineer sporting a spotted green bandana while hunting chapter edge-case bugs.',
  },
  {
    id: 'momiji',
    name: 'Momiji',
    title: 'Red Panda Ads NPC',
    category: 'Game NPC',
    accentHex: '#F87171',
    description: 'Cheerful red panda teammate with ringed tail and golden maple-leaf hair clip.',
  },
  {
    id: 'rokko',
    name: 'Rokko',
    title: 'Capybara Pentester NPC',
    category: 'Game NPC',
    accentHex: '#60A5FA',
    description: 'Calm senior capybara balancing a yuzu fruit, blue scarf, and wooden practice sword.',
  },
  {
    id: 'usami',
    name: 'Usami',
    title: 'Office Bunny Junior NPC',
    category: 'Game NPC',
    accentHex: '#34D399',
    description: 'Lop-eared rabbit in a mint hoodie & staff lanyard carefully reading every system alert.',
  },
];

// Parade order mixing playable agents AND game NPCs walking smoothly edge-to-edge along the Siam Soi street
const PARADE_ACTORS: {
  id: SiamBreachActorId;
  name: string;
  accent: string;
  laneZ: number;
  speed: number;
  extruded?: boolean;
}[] = [
  { id: 'faye', name: 'Faye', accent: '#FB7185', laneZ: -0.24, speed: 0.96 },
  { id: 'chikuwa', name: 'Chikuwa (NPC)', accent: '#FB923C', laneZ: 0.30, speed: 0.96, extruded: true },
  { id: 'tun', name: 'Tun', accent: '#4CC9F0', laneZ: -0.14, speed: 0.98 },
  { id: 'staff', name: 'Station Staff (NPC)', accent: '#4CC9F0', laneZ: 0.18, speed: 0.93, extruded: true },
  { id: 'jaja', name: 'Jaja', accent: '#F2C14E', laneZ: -0.28, speed: 0.94 },
  { id: 'hachimaru', name: 'Hachimaru (NPC)', accent: '#FACC15', laneZ: 0.24, speed: 0.95, extruded: true },
  { id: 'v', name: 'V', accent: '#FF4D6D', laneZ: -0.10, speed: 0.97 },
  { id: 'rokko', name: 'Rokko (NPC)', accent: '#60A5FA', laneZ: 0.28, speed: 0.92, extruded: true },
  { id: 'jumo', name: 'Jumo (NPC)', accent: '#6BE38F', laneZ: -0.20, speed: 0.94 },
  { id: 'usami', name: 'Usami (NPC)', accent: '#34D399', laneZ: 0.14, speed: 0.95, extruded: true },
];

interface SiamBreachWalkParade3DProps {
  selectedActorId: SiamBreachActorId;
  onSelectActor: (id: SiamBreachActorId) => void;
}

export function SiamBreachWalkParade3D({
  selectedActorId,
  onSelectActor,
}: SiamBreachWalkParade3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isWalking, setIsWalking] = useState(true);
  const isWalkingRef = useRef(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    isWalkingRef.current = isWalking;
  }, [isWalking]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || nearViewport) return;
    const preObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          preObserver.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    preObserver.observe(container);
    return () => preObserver.disconnect();
  }, [nearViewport]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !nearViewport) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPrefersReducedMotion(reduced);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const safe = createSafeWebGLRenderer(width, height);
    if (!safe) {
      setWebglUnavailable(true);
      return;
    }
    const { renderer, isSoftwareGl } = safe;
    renderer.toneMappingExposure = 1.14;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090d1b');
    scene.fog = new THREE.FogExp2('#090d1b', 0.042);

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 80);
    camera.position.set(0, 2.35, 9.6);
    camera.lookAt(0, 0.85, 0);

    const hemi = new THREE.HemisphereLight('#7dd3fc', '#0d1020', 1.25);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#fff2e2', 1.75);
    key.position.set(3, 8, 6);
    scene.add(key);

    const cyanRim = new THREE.DirectionalLight('#4cc9f0', 1.25);
    cyanRim.position.set(-7, 3, -3);
    scene.add(cyanRim);

    const coralRim = new THREE.DirectionalLight('#ff4d6d', 1.05);
    coralRim.position.set(7, 3, -3);
    scene.add(coralRim);

    const localGeometries: THREE.BufferGeometry[] = [];
    const localMaterials: THREE.Material[] = [];

    // Wide Cyberpunk Rainy Street Floor + Neon Curbs extending cleanly past frame edges
    const floorGeo = new THREE.PlaneGeometry(96, 26);
    localGeometries.push(floorGeo);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#0e1326',
      roughness: 0.45,
      metalness: 0.25,
    });
    localMaterials.push(floorMat);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const curbGeo = new THREE.BoxGeometry(96, 0.04, 0.06);
    localGeometries.push(curbGeo);
    const curbMat = new THREE.MeshStandardMaterial({
      color: '#4cc9f0',
      emissive: new THREE.Color('#4cc9f0'),
      emissiveIntensity: 0.85,
    });
    localMaterials.push(curbMat);
    const frontCurb = new THREE.Mesh(curbGeo, curbMat);
    frontCurb.position.set(0, 0.02, 0.72);
    scene.add(frontCurb);

    const backCurbMat = new THREE.MeshStandardMaterial({
      color: '#ff4d6d',
      emissive: new THREE.Color('#ff4d6d'),
      emissiveIntensity: 0.72,
    });
    localMaterials.push(backCurbMat);
    const backCurb = new THREE.Mesh(curbGeo, backCurbMat);
    backCurb.position.set(0, 0.02, -0.78);
    scene.add(backCurb);

    // Faint Bangkok Skyline Building Silhouettes + Subtle Distant Window Lights (2 InstancedMesh draw calls)
    const bldgCount = 22;
    const bldgGeo = new THREE.BoxGeometry(1, 1, 1);
    localGeometries.push(bldgGeo);
    const bldgMat = new THREE.MeshBasicMaterial({
      color: '#111834',
      transparent: true,
      opacity: 0.72,
    });
    localMaterials.push(bldgMat);
    const skylineMesh = new THREE.InstancedMesh(bldgGeo, bldgMat, bldgCount);
    const dummyObj = new THREE.Object3D();

    const winCoords: { x: number; y: number; z: number; color: string }[] = [];
    for (let i = 0; i < bldgCount; i++) {
      const bx = -24 + (i / (bldgCount - 1)) * 48 + Math.sin(i * 2.1) * 0.6;
      const bw = 1.45 + (i % 4) * 0.45;
      const bh = 2.2 + ((i * 7) % 5) * 0.75;
      const bz = -6.2 - (i % 3) * 0.8;
      dummyObj.position.set(bx, bh / 2 - 0.1, bz);
      dummyObj.scale.set(bw, bh, 1.1);
      dummyObj.updateMatrix();
      skylineMesh.setMatrixAt(i, dummyObj.matrix);

      // Add a couple of soft faint cyberpunk window pixels per distant building
      const windowTint = i % 3 === 0 ? '#4cc9f0' : i % 3 === 1 ? '#f2c14e' : '#ff4d6d';
      winCoords.push({ x: bx - bw * 0.22, y: bh * 0.65, z: bz + 0.58, color: windowTint });
      if (bh > 2.8) {
        winCoords.push({ x: bx + bw * 0.2, y: bh * 0.44, z: bz + 0.58, color: '#4cc9f0' });
      }
    }
    skylineMesh.instanceMatrix.needsUpdate = true;
    scene.add(skylineMesh);

    const winGeo = new THREE.PlaneGeometry(0.16, 0.14);
    localGeometries.push(winGeo);
    const winMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.28,
    });
    localMaterials.push(winMat);
    const winMesh = new THREE.InstancedMesh(winGeo, winMat, winCoords.length);
    const winCol = new THREE.Color();
    winCoords.forEach((wc, idx) => {
      dummyObj.position.set(wc.x, wc.y, wc.z);
      dummyObj.scale.set(1, 1, 1);
      dummyObj.updateMatrix();
      winMesh.setMatrixAt(idx, dummyObj.matrix);
      winCol.set(wc.color);
      winMesh.setColorAt(idx, winCol);
    });
    winMesh.instanceMatrix.needsUpdate = true;
    if (winMesh.instanceColor) winMesh.instanceColor.needsUpdate = true;
    scene.add(winMesh);

    // Gentle Light Siam Rain (single LineSegments draw call with 44 thin diagonal drops)
    const rainCount = 44;
    const rainPositions = new Float32Array(rainCount * 6);
    const rainSeeds = Array.from({ length: rainCount }, (_, i) => ({
      x: -22 + ((i * 1.73) % 44),
      y: ((i * 0.87) % 4.6) + 0.2,
      z: -3.2 + (i % 5) * 1.1,
      speed: 2.9 + (i % 4) * 0.35,
      len: 0.26 + (i % 3) * 0.08,
    }));
    const syncRainBuffers = () => {
      for (let i = 0; i < rainCount; i++) {
        const drop = rainSeeds[i];
        const base = i * 6;
        rainPositions[base] = drop.x;
        rainPositions[base + 1] = drop.y;
        rainPositions[base + 2] = drop.z;
        rainPositions[base + 3] = drop.x - drop.len * 0.22;
        rainPositions[base + 4] = drop.y - drop.len;
        rainPositions[base + 5] = drop.z;
      }
    };
    syncRainBuffers();
    const rainGeo = new THREE.BufferGeometry();
    const rainPosAttr = new THREE.BufferAttribute(rainPositions, 3);
    rainGeo.setAttribute('position', rainPosAttr);
    localGeometries.push(rainGeo);
    const rainMat = new THREE.LineBasicMaterial({
      color: '#7dd3fc',
      transparent: true,
      opacity: 0.26,
    });
    localMaterials.push(rainMat);
    const rainLines = new THREE.LineSegments(rainGeo, rainMat);
    scene.add(rainLines);

    // Dynamic full-frame wrap span based on actual visible horizontal frustum
    let wrapHalfSpan = computeParadeWrapHalfSpan(camera.fov, camera.position.z, camera.aspect, 1.2, 2.8);
    const initialXs = buildEvenParadePositions(PARADE_ACTORS.length, wrapHalfSpan);

    const applyActorYaw = (model: THREE.Group, extruded?: boolean) => {
      if (extruded) {
        const toCamYaw = Math.atan2(
          camera.position.x - model.position.x,
          camera.position.z - model.position.z
        );
        model.rotation.y = toCamYaw * 0.72 + 0.16;
      } else {
        model.rotation.y = Math.PI * 0.16;
      }
    };

    // Spawn Real Siam Breach 3D Voxel Actors + NPCs along the street
    const actors = PARADE_ACTORS.map((cfg, idx) => {
      const model = buildSiamBreachActor3D(cfg.id, 0.056);
      model.position.set(initialXs[idx], 0, cfg.laneZ);
      applyActorYaw(model, cfg.extruded);
      scene.add(model);
      return { cfg, model, phaseOffset: idx * 0.9 };
    });

    const moodCyclePalette = [
      new THREE.Color('#4cc9f0'),
      new THREE.Color('#818cf8'),
      new THREE.Color('#f2c14e'),
      new THREE.Color('#ff4d6d'),
    ];
    const tmpRimColor = new THREE.Color();

    let lastFrameTime = performance.now();
    let frameId = 0;
    let isDisposed = false;
    let isVisible = true;
    let elapsed = 0;

    function renderFrame(delta: number) {
      if (isDisposed) return;
      const moving = !reduced && isWalkingRef.current ? 1 : 0;
      if (moving) {
        elapsed += delta;
      }

      // Gentle slow rain update
      if (!reduced && delta > 0) {
        for (let i = 0; i < rainCount; i++) {
          const drop = rainSeeds[i];
          drop.y -= delta * drop.speed;
          drop.x -= delta * drop.speed * 0.22;
          if (drop.y < -0.1) {
            drop.y = 4.6;
            drop.x = ((drop.x + 22) % 44) - 22;
          }
        }
        syncRainBuffers();
        rainPosAttr.needsUpdate = true;

        // Very slow calm rim mood color drift (~24s full cycle)
        const cyclePos = (elapsed * 0.042) % moodCyclePalette.length;
        const cA = moodCyclePalette[Math.floor(cyclePos)];
        const cB = moodCyclePalette[(Math.floor(cyclePos) + 1) % moodCyclePalette.length];
        tmpRimColor.lerpColors(cA, cB, cyclePos - Math.floor(cyclePos));
        cyanRim.color.copy(tmpRimColor);
      }

      actors.forEach((entry) => {
        if (moving) {
          entry.model.position.x = stepParadeX(
            entry.model.position.x,
            delta,
            entry.cfg.speed * 1.45,
            wrapHalfSpan
          );
          if (entry.cfg.extruded) {
            applyActorYaw(entry.model, true);
          }
        }
        const poseFn = entry.model.userData.pose as
          | ((t: number, moving?: number, air?: boolean) => void)
          | undefined;
        if (poseFn) {
          poseFn(elapsed + entry.phaseOffset, moving, false);
        }
      });
      renderer.render(scene, camera);
    }

    function tick() {
      if (isDisposed || !isVisible || document.hidden) return;
      const now = performance.now();
      const ms = now - lastFrameTime;
      // Smooth ~33fps cadence reduces laptop GPU load significantly without stutter
      if (ms < 28) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      const delta = Math.min(ms / 1000, 0.08);
      lastFrameTime = now;
      renderFrame(delta);
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, () => isDisposed, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const startLoop = () => {
      if (isDisposed || !isVisible || document.hidden) return;
      lastFrameTime = performance.now();
      if (reduced) renderFrame(0);
      else {
        cancelAnimationFrame(frameId);
        tick();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          startLoop();
        } else if (!nowVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || isDisposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wrapHalfSpan = computeParadeWrapHalfSpan(camera.fov, camera.position.z, camera.aspect, 1.2, 2.8);
      renderer.setSize(w, h, false);
      renderFrame(0);
    });
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isDisposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    startLoop();

    return () => {
      isDisposed = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      localGeometries.forEach((g) => g.dispose());
      localMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [nearViewport]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#2d3560] bg-[#0d1020] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2d3560] bg-[#161b33] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-xs font-bold text-[#f2c14e] sm:text-sm">
            Real 3D Game Voxel Squad &amp; NPCs · Rainy Siam Soi
          </span>
          <span className="rounded-md border border-[#2d3560] bg-[#0d1020] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#4cc9f0]">
            Playable + NPCs (10 Active 3D Models)
          </span>
        </div>

        {!prefersReducedMotion && !webglUnavailable && (
          <button
            type="button"
            onClick={() => setIsWalking((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2d3560] bg-[#0d1020] px-3 py-1 font-mono text-[11px] font-semibold text-[#e8ecf5] transition-colors hover:border-[#4cc9f0] hover:text-[#4cc9f0] focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
          >
            {isWalking ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause Walk</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Resume Walk</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Real-time 3D Voxel Runway */}
      <div className="relative h-48 w-full bg-[#090d1b] sm:h-56">
        <div
          ref={mountRef}
          data-testid="siam-breach-walk-parade-3d"
          className={`h-full w-full ${webglUnavailable ? 'hidden' : ''}`}
          aria-label="Live 3D Voxel character walk parade from SIAM BREACH featuring Faye, Tun, Jaja, V, Jumo, Station Staff, and office mascots"
        />
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#0b1024] via-[#0d152e] to-[#1a132b] px-4 text-center">
            <p className="font-mono text-xs font-bold text-[#4cc9f0]">
              SIAM BREACH · Squad &amp; Bangkok Alley Roster
            </p>
            <p className="max-w-md text-xs text-[#98a2c8]">
              Select any character below to inspect their profile &amp; role in the game.
            </p>
          </div>
        )}
      </div>

      {/* Quick character jumper strip docked directly below the parade */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-[#2d3560] bg-[#12162c] px-4 py-2.5 sm:px-6">
        <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8b93b8]">
          Inspect in 360°:
        </span>
        {PARADE_ACTORS.map((actor) => {
          const active = selectedActorId === actor.id;
          return (
            <button
              key={actor.id}
              type="button"
              onClick={() => onSelectActor(actor.id)}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                active
                  ? 'border-[#4cc9f0] bg-[#4cc9f0]/20 text-white'
                  : 'border-[#2d3560] bg-[#161b33] text-[#98a2c8] hover:border-[#4cc9f0]/50 hover:text-white'
              }`}
            >
              {actor.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface SiamBreachCharacterTurntable3DProps {
  selectedActorId: SiamBreachActorId;
  onSelectActor: (id: SiamBreachActorId) => void;
}

export function SiamBreachCharacterTurntable3D({
  selectedActorId,
  onSelectActor,
}: SiamBreachCharacterTurntable3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [walkPose, setWalkPose] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const autoRotateRef = useRef(true);
  const walkPoseRef = useRef(true);
  const actorSwapRef = useRef<((id: SiamBreachActorId) => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    walkPoseRef.current = walkPose;
  }, [walkPose]);

  useEffect(() => {
    actorSwapRef.current?.(selectedActorId);
  }, [selectedActorId]);

  const activeCharacter =
    SIAM_BREACH_3D_ROSTER.find((c) => c.id === selectedActorId) ?? SIAM_BREACH_3D_ROSTER[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container || nearViewport) return;
    const preObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          preObserver.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    preObserver.observe(container);
    return () => preObserver.disconnect();
  }, [nearViewport]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !nearViewport) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const safe = createSafeWebGLRenderer(width, height);
    if (!safe) {
      setWebglUnavailable(true);
      return;
    }
    const { renderer, isSoftwareGl } = safe;
    renderer.toneMappingExposure = 1.16;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090d1b');
    scene.fog = new THREE.FogExp2('#090d1b', 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0, 1.52, 4.15);

    const hemi = new THREE.HemisphereLight('#c4e0ff', '#0d1020', 1.3);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#fff5e6', 1.85);
    key.position.set(3.5, 5.5, 4.5);
    scene.add(key);

    const fill = new THREE.DirectionalLight('#93c5fd', 0.7);
    fill.position.set(-2, -1.5, 4);
    scene.add(fill);

    const cyanRim = new THREE.DirectionalLight('#4cc9f0', 1.3);
    cyanRim.position.set(-4, 2.5, -3);
    scene.add(cyanRim);

    const pinkRim = new THREE.DirectionalLight('#ff4d6d', 1.15);
    pinkRim.position.set(4, 2.2, -3);
    scene.add(pinkRim);

    const localGeometries: THREE.BufferGeometry[] = [];
    const localMaterials: THREE.Material[] = [];

    // Neon turntable dais
    const daisGeo = new THREE.CylinderGeometry(1.05, 1.18, 0.14, 36);
    localGeometries.push(daisGeo);
    const daisMat = new THREE.MeshStandardMaterial({
      color: '#161b33',
      roughness: 0.4,
      metalness: 0.55,
    });
    localMaterials.push(daisMat);
    const dais = new THREE.Mesh(daisGeo, daisMat);
    dais.position.y = -0.07;
    scene.add(dais);

    const neonRingGeo = new THREE.TorusGeometry(1.04, 0.025, 12, 56);
    localGeometries.push(neonRingGeo);
    const neonRingMat = new THREE.MeshStandardMaterial({
      color: activeCharacter.accentHex,
      emissive: new THREE.Color(activeCharacter.accentHex),
      emissiveIntensity: 1.0,
    });
    localMaterials.push(neonRingMat);
    const neonRing = new THREE.Mesh(neonRingGeo, neonRingMat);
    neonRing.rotation.x = Math.PI / 2;
    neonRing.position.y = 0.01;
    scene.add(neonRing);

    const turntablePivot = new THREE.Group();
    turntablePivot.position.y = 0;
    scene.add(turntablePivot);

    let activeActorMesh: THREE.Group | null = null;
    const mountActor = (id: SiamBreachActorId) => {
      if (activeActorMesh) {
        turntablePivot.remove(activeActorMesh);
      }
      const nextMesh = buildSiamBreachActor3D(id, 0.06);
      nextMesh.position.y = 0.02;
      turntablePivot.add(nextMesh);
      activeActorMesh = nextMesh;
      const meta = SIAM_BREACH_3D_ROSTER.find((c) => c.id === id);
      if (meta) {
        neonRingMat.color.set(meta.accentHex);
        neonRingMat.emissive.set(meta.accentHex);
      }
    };

    actorSwapRef.current = mountActor;
    mountActor(selectedActorId);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 0.88, 0);
    controls.update();

    let lastFrameTime = performance.now();
    let frameId = 0;
    let isDisposed = false;
    let isVisible = true;
    let elapsed = 0;

    function renderFrame(delta: number) {
      if (isDisposed) return;
      if (!prefersReducedMotion) {
        elapsed += delta;
        if (autoRotateRef.current) {
          turntablePivot.rotation.y += delta * 0.95;
        }
        const poseFn = activeActorMesh?.userData.pose as
          | ((t: number, moving?: number, air?: boolean) => void)
          | undefined;
        if (poseFn) {
          poseFn(elapsed, walkPoseRef.current ? 0.85 : 0, false);
        }
      }
      controls.update();
      renderer.render(scene, camera);
    }

    function tick() {
      if (isDisposed || !isVisible || document.hidden) return;
      const now = performance.now();
      const ms = now - lastFrameTime;
      if (ms < 26) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      const delta = Math.min(ms / 1000, 0.08);
      lastFrameTime = now;
      renderFrame(delta);
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, () => isDisposed, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const startLoop = () => {
      if (isDisposed || !isVisible || document.hidden) return;
      lastFrameTime = performance.now();
      if (prefersReducedMotion) renderFrame(0);
      else {
        cancelAnimationFrame(frameId);
        tick();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          startLoop();
        } else if (!nowVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || isDisposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderFrame(0);
    });
    resizeObserver.observe(container);

    const handlePointerDown = () => setIsDragging(true);
    const handlePointerUp = () => setIsDragging(false);
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isDisposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    window.addEventListener('pointerup', handlePointerUp);

    startLoop();

    return () => {
      isDisposed = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      window.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      localGeometries.forEach((g) => g.dispose());
      localMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nearViewport]);

  const playableAgents = SIAM_BREACH_3D_ROSTER.filter((c) => c.category === 'Playable Agent');
  const npcCast = SIAM_BREACH_3D_ROSTER.filter((c) => c.category === 'Game NPC');

  return (
    <div
      data-testid="siam-breach-360-showcase"
      className="grid overflow-hidden rounded-2xl border border-[#2d3560] bg-[#161b33] shadow-2xl lg:grid-cols-12"
    >
      {/* Left 360 Rotating 3D Model Box */}
      <div className="relative border-b border-[#2d3560] bg-[#090d1b] lg:col-span-5 lg:border-r lg:border-b-0">
        <div
          ref={mountRef}
          data-testid="siam-breach-turntable-canvas"
          className={`aspect-square w-full lg:aspect-auto lg:h-full lg:min-h-[380px] ${
            webglUnavailable ? 'hidden' : ''
          } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          aria-label={`360 degree rotating 3D voxel model of ${activeCharacter.name}`}
        />
        {webglUnavailable && (
          <div className="flex aspect-square w-full flex-col items-center justify-center bg-gradient-to-b from-[#121833] to-[#090d1b] p-6 text-center lg:aspect-auto lg:h-full lg:min-h-[380px]">
            <div
              style={{ borderColor: activeCharacter.accentHex }}
              className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 bg-[#161b33] font-display text-2xl font-extrabold text-white shadow-lg"
            >
              {activeCharacter.name.slice(0, 2).toUpperCase()}
            </div>
            <p className="mt-4 font-display text-lg font-bold text-white">{activeCharacter.name}</p>
            <p className="mt-1 font-mono text-xs text-[#98a2c8]">{activeCharacter.title}</p>
          </div>
        )}

        <div className="pointer-events-none absolute top-3 left-3 rounded-lg border border-[#2d3560] bg-[#161b33]/95 px-2.5 py-1 font-mono text-[11px] font-bold text-[#4cc9f0]">
          360° Model Turntable
        </div>

        <div
          style={{ borderColor: activeCharacter.accentHex, color: activeCharacter.accentHex }}
          className="pointer-events-none absolute top-3 right-3 rounded-lg border bg-[#0d1020]/95 px-2.5 py-1 font-mono text-[11px] font-bold"
        >
          {activeCharacter.category}
        </div>

        <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#2d3560] bg-[#161b33]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#e8ecf5] transition-colors hover:border-[#4cc9f0] hover:text-[#4cc9f0]"
            >
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              <span>{autoRotate ? 'Auto-Spin ON' : 'Auto-Spin OFF'}</span>
            </button>
            <button
              type="button"
              onClick={() => setWalkPose((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#2d3560] bg-[#161b33]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#e8ecf5] transition-colors hover:border-[#f2c14e] hover:text-[#f2c14e]"
            >
              <span>{walkPose ? 'Pose: Walk' : 'Pose: Idle'}</span>
            </button>
          </div>
          <span className="pointer-events-none rounded-md border border-[#2d3560] bg-[#0d1020]/90 px-2 py-0.5 font-mono text-[10px] text-[#8b93b8]">
            Drag to rotate
          </span>
        </div>
      </div>

      {/* Right Roster Selector & Active Character Card */}
      <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2d3560] pb-3.5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4cc9f0]">
                {activeCharacter.category} · {activeCharacter.title}
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-[1.75rem]">
                {activeCharacter.name}
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-[#f2c14e]">
              12 Real 3D Game Models
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#cfd6ee]">
            {activeCharacter.description}
          </p>

          {/* Group 1: Playable Squad */}
          <div className="mt-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8b93b8]">
              Playable Squad &amp; Rival (Voxel Skeleton)
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {playableAgents.map((char) => {
                const selected = char.id === activeCharacter.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => onSelectActor(char.id)}
                    className={`flex flex-col items-start rounded-xl border px-3 py-2 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                      selected
                        ? 'border-[#4cc9f0] bg-[#1e2647] shadow-md'
                        : 'border-[#2d3560] bg-[#10152b] hover:border-[#4cc9f0]/60 hover:bg-[#192040]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-1">
                      <span className="font-display text-sm font-bold text-white">
                        {char.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: char.accentHex }}
                      />
                    </div>
                    <span className="mt-0.5 truncate w-full font-mono text-[10px] text-[#98a2c8]">
                      {char.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: Game NPCs */}
          <div className="mt-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8b93b8]">
              Game NPCs &amp; Mascots (3D Voxel + Cushioned Pixel Meshes)
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {npcCast.map((npc) => {
                const selected = npc.id === activeCharacter.id;
                return (
                  <button
                    key={npc.id}
                    type="button"
                    onClick={() => onSelectActor(npc.id)}
                    className={`flex flex-col items-start rounded-xl border px-3 py-2 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                      selected
                        ? 'border-[#f2c14e] bg-[#1e2647] shadow-md'
                        : 'border-[#2d3560] bg-[#10152b] hover:border-[#f2c14e]/60 hover:bg-[#192040]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-1">
                      <span className="truncate font-display text-xs font-bold text-white sm:text-sm">
                        {npc.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: npc.accentHex }}
                      />
                    </div>
                    <span className="mt-0.5 truncate w-full font-mono text-[10px] text-[#98a2c8]">
                      {npc.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
