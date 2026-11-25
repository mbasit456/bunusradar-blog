'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { soundEngine } from './SoundEngine';

interface GravitySceneProps {
  scrollProgress: number;
  onTelemetryUpdate?: (data: {
    cameraPos: [number, number, number];
    velocity: number;
    activeZone: number;
    fps: number;
  }) => void;
  onObjectClick?: (objectName: string) => void;
}

export default function GravityScene({
  scrollProgress,
  onTelemetryUpdate,
  onObjectClick,
}: GravitySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const [hoveredObject, setHoveredObject] = useState<string | null>(null);

  // Keep scrollRef updated
  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060814, 0.007);

    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0x18203c, 2.5);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x00f0ff, 4, 80);
    pointLightCyan.position.set(0, 0, 5);
    scene.add(pointLightCyan);

    const pointLightPurple = new THREE.PointLight(0xa855f7, 3.5, 100);
    pointLightPurple.position.set(-15, 10, -40);
    scene.add(pointLightPurple);

    const pointLightAmber = new THREE.PointLight(0xf59e0b, 3, 120);
    pointLightAmber.position.set(15, -5, -90);
    scene.add(pointLightAmber);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(20, 40, 20);
    scene.add(dirLight);

    // Interactive object collection for raycasting
    const interactiveMeshes: THREE.Mesh[] = [];

    // --- BACKGROUND STARFIELD ---
    const starCount = 3500;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 500;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 350;
      starPositions[i3 + 2] = 50 - Math.random() * 450;

      // Color variation: white, cyan, gold, violet
      const colorType = Math.random();
      if (colorType > 0.8) {
        starColors[i3] = 0.2;
        starColors[i3 + 1] = 0.8;
        starColors[i3 + 2] = 1.0; // Cyan
      } else if (colorType > 0.6) {
        starColors[i3] = 0.8;
        starColors[i3 + 1] = 0.4;
        starColors[i3 + 2] = 1.0; // Purple
      } else if (colorType > 0.45) {
        starColors[i3] = 1.0;
        starColors[i3 + 1] = 0.85;
        starColors[i3 + 2] = 0.4; // Gold
      } else {
        starColors[i3] = 0.9;
        starColors[i3 + 1] = 0.95;
        starColors[i3 + 2] = 1.0; // Crisp white
      }
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // ==========================================
    // ZONE 0: THE SINGULARITY (Scroll 0.0 - 0.2)
    // ==========================================
    const zone0Group = new THREE.Group();
    zone0Group.position.set(0, 0, 0);

    // Core pulsing glowing sphere
    const coreGeo = new THREE.SphereGeometry(1.6, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x0077aa,
      roughness: 0.1,
      metalness: 0.8,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.name = 'Singularity Core';
    interactiveMeshes.push(coreMesh);
    zone0Group.add(coreMesh);

    // Outer wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(2.8, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    zone0Group.add(icoMesh);

    // Nested Torus Rings
    const ring1Geo = new THREE.TorusGeometry(3.8, 0.08, 16, 100);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x0891b2,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    zone0Group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(4.6, 0.06, 16, 100);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7e22ce,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.x = Math.PI / 2.5;
    zone0Group.add(ring2);

    // Accretion disk particles
    const diskCount = 800;
    const diskGeo = new THREE.BufferGeometry();
    const diskPos = new Float32Array(diskCount * 3);
    for (let i = 0; i < diskCount; i++) {
      const rad = 5.2 + Math.random() * 3.8;
      const angle = Math.random() * Math.PI * 2;
      diskPos[i * 3] = Math.cos(angle) * rad;
      diskPos[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
      diskPos[i * 3 + 2] = Math.sin(angle) * rad;
    }
    diskGeo.setAttribute('position', new THREE.BufferAttribute(diskPos, 3));
    const diskMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.12,
      transparent: true,
      opacity: 0.75,
    });
    const diskMesh = new THREE.Points(diskGeo, diskMat);
    zone0Group.add(diskMesh);
    scene.add(zone0Group);

    // ==========================================
    // ZONE 1: NEURAL NEXUS (Scroll 0.2 - 0.45)
    // ==========================================
    const zone1Group = new THREE.Group();
    zone1Group.position.set(-14, 8, -50);

    const nodeCount = 38;
    const nodeCoords: THREE.Vector3[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0x9f1239,
      metalness: 0.8,
      roughness: 0.2,
    });

    for (let i = 0; i < nodeCount; i++) {
      const coord = new THREE.Vector3(
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 22
      );
      nodeCoords.push(coord);

      const nMesh = new THREE.Mesh(nodeGeo, nodeMat.clone());
      nMesh.position.copy(coord);
      nMesh.name = `Neural Node #${i + 1}`;
      interactiveMeshes.push(nMesh);
      zone1Group.add(nMesh);
    }

    // Connect close neighbors with glowing lines
    const linePositions: number[] = [];
    for (let i = 0; i < nodeCoords.length; i++) {
      for (let j = i + 1; j < nodeCoords.length; j++) {
        if (nodeCoords[i].distanceTo(nodeCoords[j]) < 7.5) {
          linePositions.push(nodeCoords[i].x, nodeCoords[i].y, nodeCoords[i].z);
          linePositions.push(nodeCoords[j].x, nodeCoords[j].y, nodeCoords[j].z);
        }
      }
    }
    const synapseLineGeo = new THREE.BufferGeometry();
    synapseLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const synapseLineMat = new THREE.LineBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.45,
    });
    const synapseLines = new THREE.LineSegments(synapseLineGeo, synapseLineMat);
    zone1Group.add(synapseLines);

    // Floating data crystals
    const crystalGeo = new THREE.OctahedronGeometry(1.2, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x581c87,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: false,
    });
    for (let k = 0; k < 4; k++) {
      const crystal = new THREE.Mesh(crystalGeo, crystalMat);
      crystal.position.set((k - 1.5) * 6, Math.sin(k) * 3, Math.cos(k) * 4);
      crystal.name = `Quantum Crystal 0${k + 1}`;
      interactiveMeshes.push(crystal);
      zone1Group.add(crystal);
    }
    scene.add(zone1Group);

    // ==========================================
    // ZONE 2: QUANTUM MONOLITH GRID (Scroll 0.45 - 0.7)
    // ==========================================
    const zone2Group = new THREE.Group();
    zone2Group.position.set(12, -4, -115);

    // Undulating space-time grid plane
    const planeWidth = 50;
    const planeHeight = 50;
    const planeSegments = 32;
    const gridPlaneGeo = new THREE.PlaneGeometry(planeWidth, planeHeight, planeSegments, planeSegments);
    gridPlaneGeo.rotateX(-Math.PI / 2);
    const gridPlaneMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x082f49,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const gridPlane = new THREE.Mesh(gridPlaneGeo, gridPlaneMat);
    gridPlane.position.y = -8;
    zone2Group.add(gridPlane);

    // 5 Monolith columns standing tall
    const monolithGeo = new THREE.BoxGeometry(1.8, 14, 1.8);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.15,
      metalness: 0.95,
    });

    const monolithOffsets = [
      [-9, 0, -6],
      [-4, 1, 4],
      [2, 0, -2],
      [7, 2, 6],
      [11, -1, -5],
    ];

    monolithOffsets.forEach((off, idx) => {
      const mGroup = new THREE.Group();
      mGroup.position.set(off[0], off[1], off[2]);

      const monoMesh = new THREE.Mesh(monolithGeo, monolithMat);
      monoMesh.name = `Monolith Pillar #${idx + 1}`;
      interactiveMeshes.push(monoMesh);
      mGroup.add(monoMesh);

      // Emissive energy stripe along column
      const stripeGeo = new THREE.BoxGeometry(0.1, 14.1, 1.85);
      const stripeMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0x00f0ff : 0xf59e0b,
      });
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      mGroup.add(stripe);

      zone2Group.add(mGroup);
    });

    scene.add(zone2Group);

    // ==========================================
    // ZONE 3: HYPERSPACE SPEED RINGS (Scroll 0.7 - 0.9)
    // ==========================================
    const zone3Group = new THREE.Group();
    zone3Group.position.set(0, 0, -210);

    const ringCount = 12;
    const warpRings: THREE.Mesh[] = [];
    for (let r = 0; r < ringCount; r++) {
      const rGeo = new THREE.TorusGeometry(8 + (r % 3) * 1.5, 0.1, 8, 48);
      const rMat = new THREE.MeshBasicMaterial({
        color: r % 2 === 0 ? 0x38bdf8 : 0x818cf8,
        transparent: true,
        opacity: 0.55,
      });
      const ringMesh = new THREE.Mesh(rGeo, rMat);
      ringMesh.position.z = (r - ringCount / 2) * 12;
      warpRings.push(ringMesh);
      zone3Group.add(ringMesh);
    }

    // Warp streaks
    const streakCount = 1200;
    const streakGeo = new THREE.BufferGeometry();
    const streakPos = new Float32Array(streakCount * 3);
    for (let s = 0; s < streakCount; s++) {
      streakPos[s * 3] = (Math.random() - 0.5) * 45;
      streakPos[s * 3 + 1] = (Math.random() - 0.5) * 45;
      streakPos[s * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
    const streakMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.25,
      transparent: true,
      opacity: 0.8,
    });
    const warpStreaks = new THREE.Points(streakGeo, streakMat);
    zone3Group.add(warpStreaks);

    scene.add(zone3Group);

    // ==========================================
    // ZONE 4: THE EVENT HORIZON (Scroll 0.9 - 1.0)
    // ==========================================
    const zone4Group = new THREE.Group();
    zone4Group.position.set(0, 0, -320);

    // Giant black hole / event horizon sphere
    const horizonGeo = new THREE.SphereGeometry(14, 64, 64);
    const horizonMat = new THREE.MeshStandardMaterial({
      color: 0x020617,
      roughness: 0.9,
      metalness: 0.2,
    });
    const horizonSphere = new THREE.Mesh(horizonGeo, horizonMat);
    horizonSphere.name = 'The Event Horizon';
    interactiveMeshes.push(horizonSphere);
    zone4Group.add(horizonSphere);

    // Glowing photon sphere ring
    const photonRingGeo = new THREE.RingGeometry(14.8, 17.5, 64);
    const photonRingMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const photonRing = new THREE.Mesh(photonRingGeo, photonRingMat);
    photonRing.rotation.x = Math.PI / 3;
    zone4Group.add(photonRing);

    // Orbiting satellites / beacons
    const satelliteCount = 5;
    const satellites: THREE.Mesh[] = [];
    const satGeo = new THREE.DodecahedronGeometry(0.9, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x0284c7,
      metalness: 0.9,
      roughness: 0.1,
    });

    for (let s = 0; s < satelliteCount; s++) {
      const sat = new THREE.Mesh(satGeo, satMat);
      sat.name = `Beacon Orbiter Alpha-${s + 1}`;
      interactiveMeshes.push(sat);
      satellites.push(sat);
      zone4Group.add(sat);
    }

    scene.add(zone4Group);

    // ==========================================
    // CAMERA FLIGHT PATH & WAYPOINTS
    // ==========================================
    const cameraPoints = [
      new THREE.Vector3(0, 1.5, 18),       // 0%: Origin Singularity
      new THREE.Vector3(-4, 3, 4),         // 15%
      new THREE.Vector3(-12, 8, -35),      // 30%: Neural Nexus
      new THREE.Vector3(-4, 2, -75),       // 45%
      new THREE.Vector3(10, -2, -100),     // 60%: Monolith Grid
      new THREE.Vector3(3, 0, -160),       // 75%: Approaching Warp
      new THREE.Vector3(0, 0, -230),       // 88%: Hyperspace tunnel
      new THREE.Vector3(0, 2, -292),       // 100%: Event Horizon Portal
    ];
    const cameraCurve = new THREE.CatmullRomCurve3(cameraPoints, false, 'catmullrom', 0.25);

    const lookPoints = [
      new THREE.Vector3(0, 0, 0),          // Looking at Singularity
      new THREE.Vector3(-6, 2, -15),
      new THREE.Vector3(-14, 8, -50),      // Looking at Neural Cluster
      new THREE.Vector3(0, 0, -85),
      new THREE.Vector3(12, -4, -115),     // Looking at Monoliths
      new THREE.Vector3(0, 0, -200),       // Looking into Warp tunnel
      new THREE.Vector3(0, 0, -280),
      new THREE.Vector3(0, 0, -320),       // Looking at Event Horizon
    ];
    const lookCurve = new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.25);

    // ==========================================
    // INTERACTION: MOUSE & RAYCASTING
    // ==========================================
    const mouse = new THREE.Vector2(0, 0);
    const targetMouse = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetMouse.set(x, y);
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);
      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        soundEngine.playPulseSound();
        if (onObjectClick && hit.name) {
          onObjectClick(hit.name);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    // ==========================================
    // RESIZE LISTENER
    // ==========================================
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ==========================================
    // ANIMATION & RENDER LOOP
    // ==========================================
    let currentScroll = scrollRef.current;
    let prevScroll = currentScroll;
    let clock = new THREE.Clock();
    let frameId: number;
    let frameCount = 0;
    let lastFpsCheck = performance.now();
    let currentFps = 60;
    let lastActiveSector = -1;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // FPS Calculation
      frameCount++;
      const now = performance.now();
      if (now - lastFpsCheck >= 1000) {
        currentFps = Math.round((frameCount * 1000) / (now - lastFpsCheck));
        frameCount = 0;
        lastFpsCheck = now;
      }

      // Smooth scroll lerp
      const targetScroll = Math.max(0, Math.min(1, scrollRef.current));
      currentScroll += (targetScroll - currentScroll) * 0.065;
      const scrollVelocity = (currentScroll - prevScroll) * 100;
      prevScroll = currentScroll;

      // Mouse smoothing
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Camera position from spline
      const camPos = cameraCurve.getPointAt(currentScroll);
      // Mouse Parallax subtle tilt
      camera.position.x = camPos.x + mouse.x * 1.4;
      camera.position.y = camPos.y + mouse.y * 1.1;
      camera.position.z = camPos.z;

      // Camera lookAt from spline
      const lookTarget = lookCurve.getPointAt(currentScroll);
      lookTarget.x += mouse.x * 0.6;
      lookTarget.y += mouse.y * 0.4;
      camera.lookAt(lookTarget);

      // Audio frequency modulation
      soundEngine.updateScrollAudio(scrollVelocity, currentScroll);

      // Determine active zone: 0 -> Singularity, 1 -> Neural, 2 -> Monolith, 3 -> Warp, 4 -> Horizon
      const activeZone = Math.min(4, Math.floor(currentScroll * 5));
      if (activeZone !== lastActiveSector) {
        lastActiveSector = activeZone;
        soundEngine.playSectorSound(activeZone);
      }

      // Send telemetry
      if (onTelemetryUpdate) {
        onTelemetryUpdate({
          cameraPos: [
            parseFloat(camera.position.x.toFixed(2)),
            parseFloat(camera.position.y.toFixed(2)),
            parseFloat(camera.position.z.toFixed(2)),
          ],
          velocity: parseFloat(scrollVelocity.toFixed(2)),
          activeZone,
          fps: currentFps,
        });
      }

      // ------------------------------------------
      // OBJECT ANIMATIONS
      // ------------------------------------------
      // Zone 0: Singularity rotations
      coreMesh.rotation.y += 0.012;
      coreMesh.rotation.x += 0.006;
      icoMesh.rotation.y -= 0.008;
      icoMesh.rotation.z += 0.005;
      ring1.rotation.z += 0.015;
      ring2.rotation.y += 0.012;
      diskMesh.rotation.y += 0.004;

      // Zone 1: Neural nodes idle floating & crystals
      zone1Group.children.forEach((child, idx) => {
        if (child instanceof THREE.Mesh) {
          child.position.y += Math.sin(elapsedTime * 2 + idx) * 0.004;
          child.rotation.y += 0.01;
        }
      });

      // Zone 2: Undulating spacetime grid
      const planePos = gridPlaneGeo.attributes.position;
      for (let i = 0; i < planePos.count; i++) {
        const u = planePos.getX(i);
        const v = planePos.getY(i);
        const wave = Math.sin(u * 0.4 + elapsedTime * 1.5) * Math.cos(v * 0.4 + elapsedTime * 1.2) * 0.7;
        planePos.setZ(i, wave);
      }
      planePos.needsUpdate = true;

      // Zone 3: Warp rings pulsation & streaking
      warpRings.forEach((ring, idx) => {
        ring.rotation.z += 0.015 * (idx % 2 === 0 ? 1 : -1);
        const s = 1 + Math.sin(elapsedTime * 3 + idx) * 0.08;
        ring.scale.set(s, s, s);
      });
      // Streaks react to velocity
      const streakScaleZ = Math.max(1, 1 + Math.abs(scrollVelocity) * 3);
      warpStreaks.scale.z = streakScaleZ;

      // Zone 4: Event horizon satellites orbiting
      satellites.forEach((sat, idx) => {
        const orbitAngle = elapsedTime * 0.6 + (idx * Math.PI * 2) / satelliteCount;
        const radius = 22 + Math.sin(elapsedTime + idx) * 2;
        sat.position.x = Math.cos(orbitAngle) * radius;
        sat.position.y = Math.sin(orbitAngle * 1.4) * 5;
        sat.position.z = Math.sin(orbitAngle) * radius;
        sat.rotation.x += 0.02;
        sat.rotation.y += 0.03;
      });
      photonRing.rotation.z += 0.005;

      // Starfield subtle drift
      starField.rotation.y = elapsedTime * 0.015;

      // ------------------------------------------
      // RAYCASTING FOR HOVER
      // ------------------------------------------
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);
      if (intersects.length > 0) {
        const hovered = intersects[0].object as THREE.Mesh;
        if (hovered.name) {
          setHoveredObject(hovered.name);
          document.body.style.cursor = 'pointer';
        }
      } else {
        setHoveredObject(null);
        document.body.style.cursor = 'default';
      }

      renderer.render(scene, camera);
    };

    animate();

    // ==========================================
    // CLEANUP
    // ==========================================
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      document.body.style.cursor = 'default';

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      // Dispose resources
      scene.clear();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      ring1Geo.dispose();
      ringMat1.dispose();
      ring2Geo.dispose();
      ringMat2.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      synapseLineGeo.dispose();
      synapseLineMat.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      gridPlaneGeo.dispose();
      gridPlaneMat.dispose();
      monolithGeo.dispose();
      monolithMat.dispose();
      streakGeo.dispose();
      streakMat.dispose();
      horizonGeo.dispose();
      horizonMat.dispose();
      photonRingGeo.dispose();
      photonRingMat.dispose();
      satGeo.dispose();
      satMat.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full select-none">
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* Hover Tooltip HUD */}
      {hoveredObject && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-16 pointer-events-none z-30 transition-all duration-200">
          <div className="backdrop-blur-md bg-slate-950/85 border border-cyan-500/50 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Target: {hoveredObject}</span>
            <span className="text-[10px] text-cyan-500">[Click to Engage]</span>
          </div>
        </div>
      )}
    </div>
  );
}
