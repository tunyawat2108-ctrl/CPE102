import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Sparkles } from 'lucide-react';
import {
  CPE_SORTING_TEAMS,
  getSortingTeamById,
  pickNextSortingTeam,
  type CpeTeamColorId,
} from '../utils/sortingHatTeams';
import { createSafeWebGLRenderer, scheduleAfterDraw } from '../utils/webglUtils';

interface EngineerSortingHat3DProps {
  teamId?: CpeTeamColorId;
  onTeamChange?: (teamId: CpeTeamColorId) => void;
}

export function EngineerSortingHat3D({
  teamId: controlledTeamId,
  onTeamChange,
}: EngineerSortingHat3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [internalTeamId, setInternalTeamId] = useState<CpeTeamColorId>('orange');
  const activeTeamId = controlledTeamId ?? internalTeamId;
  const activeTeam = getSortingTeamById(activeTeamId);

  const [isDragging, setIsDragging] = useState(false);
  const [isSorting, setIsSorting] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const colorUpdateRef = useRef<((teamId: CpeTeamColorId) => void) | null>(null);
  const spinBurstRef = useRef<number>(0);

  const applyTeam = (nextId: CpeTeamColorId) => {
    if (onTeamChange) onTeamChange(nextId);
    else setInternalTeamId(nextId);
    colorUpdateRef.current?.(nextId);
  };

  useEffect(() => {
    colorUpdateRef.current?.(activeTeamId);
  }, [activeTeamId]);

  const handleSortSpin = () => {
    if (isSorting) return;
    setIsSorting(true);
    spinBurstRef.current = 1.45;
    let steps = 0;
    const cycleTimer = window.setInterval(() => {
      steps += 1;
      const temp = CPE_SORTING_TEAMS[(steps + Math.floor(Math.random() * 5)) % CPE_SORTING_TEAMS.length];
      colorUpdateRef.current?.(temp.id);
      if (steps >= 9) {
        window.clearInterval(cycleTimer);
        const winner = pickNextSortingTeam(activeTeamId);
        applyTeam(winner.id);
        setIsSorting(false);
      }
    }, 95);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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

    const initTeam = getSortingTeamById(activeTeamId);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0d1020');
    scene.fog = new THREE.FogExp2('#0d1020', 0.045);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
    camera.position.set(3.25, 2.2, 3.65);

    const hemiLight = new THREE.HemisphereLight('#c4d9ff', '#0b0e1a', 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff5eb', 1.9);
    keyLight.position.set(4.5, 6.5, 4.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#a5c4ff', 0.8);
    fillLight.position.set(0, -3.5, 4.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#4cc9f0', 1.2);
    rimLight.position.set(-4.5, 3, -3.5);
    scene.add(rimLight);

    const sortSpotLight = new THREE.PointLight(initTeam.hex, 2.6, 8);
    sortSpotLight.position.set(0, 1.5, 1.6);
    scene.add(sortSpotLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Holographic pedestal base in Siam Breach theme
    const baseGroup = new THREE.Group();
    baseGroup.position.y = -0.78;
    scene.add(baseGroup);

    const plinthGeo = trackGeo(new THREE.CylinderGeometry(1.58, 1.74, 0.18, 36));
    const plinthMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#161b33',
        roughness: 0.45,
        metalness: 0.55,
      })
    );
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    baseGroup.add(plinth);

    const trimRingGeo = trackGeo(new THREE.TorusGeometry(1.56, 0.03, 12, 64));
    const sortGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: initTeam.hex,
        emissive: new THREE.Color(initTeam.hex),
        emissiveIntensity: 1.05,
        roughness: 0.22,
        metalness: 0.35,
      })
    );
    const baseGlowRing = new THREE.Mesh(trimRingGeo, sortGlowMat);
    baseGlowRing.rotation.x = Math.PI / 2;
    baseGlowRing.position.y = 0.1;
    baseGroup.add(baseGlowRing);

    const gridFloorRingGeo = trackGeo(new THREE.RingGeometry(1.05, 1.48, 36));
    const gridFloorRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#2d3560',
        side: THREE.DoubleSide,
      })
    );
    const gridFloorRing = new THREE.Mesh(gridFloorRingGeo, gridFloorRingMat);
    gridFloorRing.rotation.x = -Math.PI / 2;
    gridFloorRing.position.y = 0.095;
    baseGroup.add(gridFloorRing);

    // Hero Object: Gray Safety Engineering Hard Hat ("Sorting Hat")
    const hatGroup = new THREE.Group();
    hatGroup.position.y = 0.15;
    scene.add(hatGroup);

    // Gray ABS Helmet materials
    const grayShellMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#737d8c',
        roughness: 0.36,
        metalness: 0.18,
      })
    );
    const darkGrayMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#475569',
        roughness: 0.5,
        metalness: 0.25,
      })
    );
    const charcoalStrapMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.72,
        metalness: 0.1,
      })
    );

    // 1. Main dome shell (slightly elongated front-to-back like real engineering hard hat)
    const domeGeo = trackGeo(new THREE.SphereGeometry(0.95, 36, 22, 0, Math.PI * 2, 0, Math.PI * 0.51));
    const dome = new THREE.Mesh(domeGeo, grayShellMat);
    dome.scale.set(0.92, 0.86, 1.08);
    dome.position.y = 0.02;
    hatGroup.add(dome);

    // Inner dark cavity lining under the dome
    const innerLiningGeo = trackGeo(new THREE.SphereGeometry(0.9, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.48));
    const innerLiningMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#1f2937',
        roughness: 0.8,
        side: THREE.BackSide,
      })
    );
    const innerLining = new THREE.Mesh(innerLiningGeo, innerLiningMat);
    innerLining.scale.set(0.9, 0.82, 1.04);
    innerLining.position.y = 0.01;
    hatGroup.add(innerLining);

    // 2. Sculpted center & side reinforcing structural ribs (classic engineer hard hat ridges)
    const centerRibShape = new THREE.Shape();
    centerRibShape.absarc(0, 0, 0.96, 0.18, Math.PI - 0.18, false);
    const centerRibPoints = centerRibShape.getPoints(28).map((p) => new THREE.Vector3(0, p.y * 0.86 + 0.04, p.x * 1.08));
    const centerRibCurve = new THREE.CatmullRomCurve3(centerRibPoints);
    const centerRibGeo = trackGeo(new THREE.TubeGeometry(centerRibCurve, 28, 0.055, 8, false));
    const centerRib = new THREE.Mesh(centerRibGeo, grayShellMat);
    hatGroup.add(centerRib);

    [-1, 1].forEach((side) => {
      const sideCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.36, 0.18, -0.78),
        new THREE.Vector3(side * 0.42, 0.68, -0.35),
        new THREE.Vector3(side * 0.4, 0.78, 0.15),
        new THREE.Vector3(side * 0.32, 0.44, 0.78),
      ]);
      const sideRibGeo = trackGeo(new THREE.TubeGeometry(sideCurve, 22, 0.032, 8, false));
      const sideRib = new THREE.Mesh(sideRibGeo, darkGrayMat);
      hatGroup.add(sideRib);
    });

    // 3. Wrap-around brim rim + pronounced forward engineer visor peak (+Z is front)
    const rimCollarGeo = trackGeo(new THREE.TorusGeometry(0.94, 0.045, 12, 48));
    const rimCollar = new THREE.Mesh(rimCollarGeo, darkGrayMat);
    rimCollar.rotation.x = Math.PI / 2;
    rimCollar.scale.set(0.94, 1.1, 1);
    rimCollar.position.y = 0.02;
    hatGroup.add(rimCollar);

    // Front visor peak
    const brimShape = new THREE.Shape();
    brimShape.moveTo(-0.78, 0.12);
    brimShape.quadraticCurveTo(0, -0.04, 0.78, 0.12);
    brimShape.quadraticCurveTo(0.84, 0.62, 0.42, 0.78);
    brimShape.quadraticCurveTo(0, 0.88, -0.42, 0.78);
    brimShape.quadraticCurveTo(-0.84, 0.62, -0.78, 0.12);
    const brimGeo = trackGeo(
      new THREE.ExtrudeGeometry(brimShape, {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 3,
      })
    );
    const brim = new THREE.Mesh(brimGeo, grayShellMat);
    brim.rotation.x = Math.PI / 2 + 0.14;
    brim.position.set(0, 0.06, 0.68);
    hatGroup.add(brim);

    // 4. Illuminated Sorting Ring along crown collar + Front CPE Headlamp Sorting Crest
    const ledBandGeo = trackGeo(new THREE.TorusGeometry(0.965, 0.02, 10, 48));
    const ledBand = new THREE.Mesh(ledBandGeo, sortGlowMat);
    ledBand.rotation.x = Math.PI / 2;
    ledBand.scale.set(0.94, 1.1, 1);
    ledBand.position.y = 0.065;
    hatGroup.add(ledBand);

    // Front crest mount & glowing sorting crystal lens
    const mountHousingGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.24, 0.16));
    const mountHousing = new THREE.Mesh(mountHousingGeo, charcoalStrapMat);
    mountHousing.position.set(0, 0.32, 0.96);
    mountHousing.rotation.x = -0.22;
    hatGroup.add(mountHousing);

    const crestPlateGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.15, 0.06));
    const crestPlate = new THREE.Mesh(crestPlateGeo, sortGlowMat);
    crestPlate.position.set(0, 0.32, 1.03);
    crestPlate.rotation.x = -0.22;
    hatGroup.add(crestPlate);

    // Side earmuff / accessory mounts
    [-1, 1].forEach((side) => {
      const slotGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.16, 0.22));
      const slot = new THREE.Mesh(slotGeo, charcoalStrapMat);
      slot.position.set(side * 0.89, 0.14, -0.02);
      hatGroup.add(slot);

      const ledDotGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 12));
      const ledDot = new THREE.Mesh(ledDotGeo, sortGlowMat);
      ledDot.rotation.z = Math.PI / 2;
      ledDot.position.set(side * 0.93, 0.14, -0.02);
      hatGroup.add(ledDot);
    });

    // Inner suspension harness + rear ratchet dial
    const suspensionBandGeo = trackGeo(new THREE.TorusGeometry(0.76, 0.032, 10, 36));
    const suspensionBand = new THREE.Mesh(suspensionBandGeo, charcoalStrapMat);
    suspensionBand.rotation.x = Math.PI / 2;
    suspensionBand.scale.set(0.92, 1.06, 1);
    suspensionBand.position.y = -0.14;
    hatGroup.add(suspensionBand);

    const ratchetGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12));
    const ratchet = new THREE.Mesh(ratchetGeo, darkGrayMat);
    ratchet.rotation.x = Math.PI / 2;
    ratchet.position.set(0, -0.13, -0.84);
    hatGroup.add(ratchet);

    // 5. Orbiting Holographic Sorting Ring + 6 Color Nodes around the Hat
    const haloGroup = new THREE.Group();
    haloGroup.position.y = 0.22;
    scene.add(haloGroup);

    const haloGeo = trackGeo(new THREE.TorusGeometry(1.48, 0.018, 10, 64));
    const haloMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#4cc9f0',
        emissive: new THREE.Color('#4cc9f0'),
        emissiveIntensity: 0.45,
        roughness: 0.3,
        metalness: 0.6,
      })
    );
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.rotation.x = Math.PI / 2.35;
    haloGroup.add(haloRing);

    const prismGeo = trackGeo(new THREE.OctahedronGeometry(0.08, 0));
    CPE_SORTING_TEAMS.forEach((team, idx) => {
      const prismMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: team.hex,
          emissive: new THREE.Color(team.hex),
          emissiveIntensity: 0.75,
          roughness: 0.2,
        })
      );
      const prism = new THREE.Mesh(prismGeo, prismMat);
      const angle = (idx * Math.PI * 2) / CPE_SORTING_TEAMS.length;
      prism.position.set(
        Math.cos(angle) * 1.48,
        Math.sin(angle) * 0.28,
        Math.sin(angle) * 1.48
      );
      haloGroup.add(prism);
    });

    colorUpdateRef.current = (nextId: CpeTeamColorId) => {
      const team = getSortingTeamById(nextId);
      sortGlowMat.color.set(team.hex);
      sortGlowMat.emissive.set(team.glowHex);
      sortSpotLight.color.set(team.glowHex);
      rimLight.color.set(team.hex);
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.75;
    controls.target.set(0, 0.15, 0);
    controls.update();

    let lastFrameTime = performance.now();
    let frameId = 0;
    let isDisposed = false;
    let isVisible = true;
    let elapsedTotal = 0;

    function renderFrame(delta: number) {
      if (isDisposed) return;
      if (!prefersReducedMotion) {
        elapsedTotal += delta;
        let spinSpeed = 0.42;
        if (spinBurstRef.current > 0) {
          spinSpeed += spinBurstRef.current * 6.5;
          spinBurstRef.current = Math.max(0, spinBurstRef.current - delta * 1.25);
        }
        hatGroup.rotation.y += delta * spinSpeed;
        hatGroup.position.y = 0.15 + Math.sin(elapsedTotal * 1.65) * 0.06;
        hatGroup.rotation.z = Math.sin(elapsedTotal * 1.1) * 0.04;
        haloGroup.rotation.y -= delta * 0.38;
        haloGroup.rotation.z = Math.sin(elapsedTotal * 0.8) * 0.08;
      }
      controls.update();
      renderer.render(scene, camera);
    }

    function tick() {
      if (isDisposed || !isVisible || document.hidden) return;
      const now = performance.now();
      const ms = now - lastFrameTime;
      if (ms < 26 && spinBurstRef.current <= 0) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      const delta = Math.min(ms / 1000, 0.1);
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
      if (prefersReducedMotion) {
        renderFrame(0);
      } else {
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
      if (prefersReducedMotion) renderFrame(0);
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
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full" data-testid="sorting-hat-3d-wrapper">
      <div className="relative aspect-square w-full overflow-hidden bg-[#0d1020]">
        <div
          ref={mountRef}
          data-testid="engineer-sorting-hat-3d"
          className={`h-full w-full ${webglUnavailable ? 'hidden' : ''} ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          aria-label="Interactive 3D Gray Engineer Team Sorting Hard Hat — drag to orbit 360 degrees"
        />

        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#131934] to-[#0b0e1c] p-6 text-center">
            <svg viewBox="0 0 180 120" className="h-36 w-52 drop-shadow-xl" aria-hidden="true">
              <ellipse cx="90" cy="100" rx="64" ry="11" fill="#161b33" stroke={activeTeam.hex} strokeWidth="2.5" />
              <path d="M36 74 C38 30, 142 30, 144 74 Z" fill="#7c8798" stroke="#475569" strokeWidth="2" />
              <path d="M84 34 L96 34 L94 74 L86 74 Z" fill="#94a3b8" />
              <rect x="74" y="54" width="32" height="14" rx="3" fill="#1e293b" />
              <rect x="78" y="57" width="24" height="8" rx="2" fill={activeTeam.hex} />
              <path d="M28 74 Q90 88 156 76 Q140 90 90 91 Q40 90 28 74 Z" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
            </svg>
            <p className="mt-3 font-mono text-xs font-semibold text-[#98a2c8]">
              Interactive Hard Hat Preview
            </p>
          </div>
        )}

        {/* Crisp non-blur HUD badges over WebGL */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <div className="rounded-lg border border-[#2d3560] bg-[#161b33]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#4cc9f0] sm:text-[11px]">
            CPE Hard Hat · 3D
          </div>

          <div
            style={{ borderColor: activeTeam.hex, color: activeTeam.glowHex }}
            className="rounded-lg border bg-[#0d1020]/95 px-2.5 py-1 font-mono text-[10px] font-bold sm:text-[11px]"
          >
            {activeTeam.name} ({activeTeam.thaiName})
          </div>
        </div>

        <div className="pointer-events-none absolute right-3 bottom-3 rounded-lg border border-[#2d3560] bg-[#161b33]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#e8ecf5]">
          Drag to orbit 360°
        </div>
      </div>

      {/* Team Color Sorting Controls docked cleanly under the 3D viewport */}
      <div className="border-t border-[#2d3560] bg-[#12162c] px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#8b93b8]">
              Team Color Assignment
            </p>
            <p className={`font-display text-sm font-bold ${activeTeam.badgeTextClass}`}>
              Sorted: {activeTeam.name} ({activeTeam.thaiName})
            </p>
          </div>

          <button
            type="button"
            onClick={handleSortSpin}
            disabled={isSorting}
            data-testid="sort-team-color-btn"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#f2c14e] px-3 py-1.5 font-mono text-xs font-bold text-[#0d1020] transition-colors hover:bg-[#ffd670] disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-[#4cc9f0]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSorting ? 'Sorting...' : 'Sort Team'}</span>
          </button>
        </div>

        <div
          className="mt-3 grid grid-cols-3 gap-1.5"
          role="group"
          aria-label="Preview any of the 6 CPE team colors"
        >
          {CPE_SORTING_TEAMS.map((team) => {
            const selected = team.id === activeTeam.id;
            return (
              <button
                key={team.id}
                type="button"
                onClick={() => applyTeam(team.id)}
                className={`flex items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 font-mono text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#4cc9f0] ${
                  selected
                    ? `${team.badgeBgClass} ring-1 ring-white/50`
                    : 'border-[#2d3560] bg-[#161b33] text-[#e8ecf5] hover:border-[#4cc9f0]/60'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: team.hex }}
                />
                <span>{team.name.replace(' Team', '')}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
