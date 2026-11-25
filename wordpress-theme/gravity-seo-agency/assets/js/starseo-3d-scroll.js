/**
 * Star SEO - 3D Scrollable WebGL World Engine
 * Built for Star SEO (https://www.starseo78.com/)
 * Powered by Three.js & Web Audio API
 */

(function () {
  'use strict';

  // Check if WebGL is supported
  function isWebGLAvailable() {
    try {
      var canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  if (!isWebGLAvailable()) {
    console.warn('WebGL not supported on this device; 3D background disabled.');
    return;
  }

  // Inject Three.js CDN if not already loaded
  function loadThree(callback) {
    if (window.THREE) {
      callback();
      return;
    }
    var script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.onload = function () {
      callback();
    };
    script.onerror = function () {
      console.error('Failed to load Three.js from CDN.');
    };
    document.head.appendChild(script);
  }

  // ============================================================
  // AUDIO SYNTHESIZER (Pure Web Audio API - Zero Asset Dependency)
  // ============================================================
  var AudioSynth = (function () {
    var ctx = null;
    var isMuted = true;
    var droneOsc = null;
    var droneGain = null;
    var filter = null;

    function init() {
      if (ctx) return;
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioCtx();

        filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, ctx.currentTime);

        droneOsc = ctx.createOscillator();
        droneOsc.type = 'sine';
        droneOsc.frequency.setValueAtTime(58, ctx.currentTime);

        droneGain = ctx.createGain();
        droneGain.gain.setValueAtTime(0, ctx.currentTime);

        droneOsc.connect(filter);
        filter.connect(droneGain);
        droneGain.connect(ctx.destination);

        droneOsc.start();
      } catch (e) {}
    }

    function toggle() {
      if (!ctx) init();
      if (ctx && ctx.state === 'suspended') ctx.resume();

      isMuted = !isMuted;
      if (droneGain && ctx) {
        var targetGain = isMuted ? 0 : 0.05;
        droneGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.2);
      }
      if (!isMuted) playChime(580, 'sine', 0.2, 0.06);
      return !isMuted;
    }

    function playChime(freq, type, duration, vol) {
      if (isMuted || !ctx) return;
      try {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq || 440, ctx.currentTime);
        g.gain.setValueAtTime(vol || 0.05, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (duration || 0.3));
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + (duration || 0.3));
      } catch (e) {}
    }

    function updateScrollPitch(velocity, progress) {
      if (isMuted || !ctx || !filter || !droneOsc) return;
      var cutoff = Math.min(2000, 320 + Math.abs(velocity) * 1000 + progress * 500);
      filter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.05);
      var freq = 58 + progress * 35;
      droneOsc.frequency.setTargetAtTime(freq, ctx.currentTime, 0.1);
    }

    return {
      toggle: toggle,
      playChime: playChime,
      updateScrollPitch: updateScrollPitch,
      isMuted: function () {
        return isMuted;
      },
    };
  })();

  // ============================================================
  // 3D SCROLL EXPERIENCE INITIALIZER
  // ============================================================
  function initStarSeo3D() {
    var THREE = window.THREE;

    // Create fixed WebGL canvas behind content
    var canvas = document.createElement('canvas');
    canvas.id = 'starseo-3d-stage';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    document.body.prepend(canvas);

    // Apply translucent backdrop to existing content containers so 3D shows through
    var styleTag = document.createElement('style');
    styleTag.textContent = `
      body {
        position: relative;
        background: #0c0d12 !important;
      }
      .hero-section {
        background: transparent !important;
      }
      .as-hero-4-bg-img video {
        opacity: 0.18 !important;
      }
      section, .as-footer, .marquee-container {
        position: relative;
        z-index: 2;
      }
      section {
        background: rgba(12, 13, 18, 0.76) !important;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .hero-section {
        background: transparent !important;
        backdrop-filter: none !important;
      }
      /* 3D Telemetry HUD */
      #starseo-3d-hud {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 99999;
        font-family: 'Geist Mono', monospace;
        font-size: 11px;
        background: rgba(14, 16, 26, 0.88);
        border: 1px solid rgba(253, 63, 0, 0.35);
        border-radius: 14px;
        padding: 12px 16px;
        color: #e2e8f0;
        backdrop-filter: blur(16px);
        box-shadow: 0 10px 32px rgba(0, 0, 0, 0.6), 0 0 20px rgba(253, 63, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 16px;
        pointer-events: auto;
        user-select: none;
        transition: transform 0.3s ease;
      }
      #starseo-3d-hud:hover {
        border-color: rgba(253, 63, 0, 0.7);
      }
      .hud-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #fd3f00;
        box-shadow: 0 0 10px #fd3f00;
        animation: pulseHud 2s infinite;
      }
      @keyframes pulseHud {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.4; transform: scale(0.85); }
      }
      .hud-btn {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #fff;
        padding: 4px 10px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        transition: all 0.2s;
      }
      .hud-btn:hover {
        background: #fd3f00;
        border-color: #fd3f00;
        color: #fff;
      }
      @media (max-width: 768px) {
        #starseo-3d-hud {
          bottom: 12px;
          right: 12px;
          left: 12px;
          justify-content: space-between;
          padding: 8px 12px;
          font-size: 10px;
        }
      }
    `;
    document.head.appendChild(styleTag);

    // Create HUD element
    var hud = document.createElement('div');
    hud.id = 'starseo-3d-hud';
    hud.innerHTML = `
      <div style="display:flex; align-items:center; gap:8px;">
        <span class="hud-dot"></span>
        <span style="font-weight:700; color:#fd3f00; letter-spacing:0.05em;">STAR 3D</span>
        <span id="hud-sector" style="color:#94a3b8; font-size:10px;">[CORE REPUTATION]</span>
      </div>
      <div style="display:flex; align-items:center; gap:12px;">
        <span id="hud-progress" style="color:#ffaa40; font-weight:600;">0%</span>
        <button id="hud-audio-btn" class="hud-btn" title="Toggle 3D Ambient Sound">Sound: Off</button>
      </div>
    `;
    document.body.appendChild(hud);

    var hudSector = document.getElementById('hud-sector');
    var hudProgress = document.getElementById('hud-progress');
    var hudAudioBtn = document.getElementById('hud-audio-btn');

    hudAudioBtn.addEventListener('click', function () {
      var active = AudioSynth.toggle();
      hudAudioBtn.textContent = active ? 'Sound: On' : 'Sound: Off';
      hudAudioBtn.style.background = active ? '#fd3f00' : 'rgba(255, 255, 255, 0.06)';
    });

    // --- Scene & Camera ---
    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0c0d12, 0.007);

    var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 1.5, 18);

    // --- Renderer ---
    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    // --- Lighting ---
    var ambientLight = new THREE.AmbientLight(0x1a1528, 2.2);
    scene.add(ambientLight);

    var lightOrange = new THREE.PointLight(0xfd3f00, 3.8, 90);
    lightOrange.position.set(0, 0, 5);
    scene.add(lightOrange);

    var lightPurple = new THREE.PointLight(0x7a5af8, 3.5, 110);
    lightPurple.position.set(-15, 8, -45);
    scene.add(lightPurple);

    var dirLight = new THREE.DirectionalLight(0xfff0e6, 1.2);
    dirLight.position.set(20, 35, 25);
    scene.add(dirLight);

    // --- COSMIC STARFIELD ---
    var starCount = 3000;
    var starGeo = new THREE.BufferGeometry();
    var starPositions = new Float32Array(starCount * 3);
    var starColors = new Float32Array(starCount * 3);

    for (var i = 0; i < starCount; i++) {
      var i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 450;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 350;
      starPositions[i3 + 2] = 40 - Math.random() * 420;

      var rand = Math.random();
      if (rand > 0.75) {
        // Flame orange (#fd3f00)
        starColors[i3] = 0.99;
        starColors[i3 + 1] = 0.25;
        starColors[i3 + 2] = 0.0;
      } else if (rand > 0.55) {
        // Violet (#7A5AF8)
        starColors[i3] = 0.48;
        starColors[i3 + 1] = 0.35;
        starColors[i3 + 2] = 0.97;
      } else if (rand > 0.4) {
        // Gold (#ffaa40)
        starColors[i3] = 1.0;
        starColors[i3 + 1] = 0.67;
        starColors[i3 + 2] = 0.25;
      } else {
        // Silver-white
        starColors[i3] = 0.95;
        starColors[i3 + 1] = 0.95;
        starColors[i3 + 2] = 1.0;
      }
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    var starMat = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    var starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // ==========================================
    // ZONE 0: THE STAR SEO NUCLEUS (0 - 20%)
    // ==========================================
    var zone0 = new THREE.Group();
    zone0.position.set(0, 0, 0);

    // Central Radiant Polyhedron
    var starCoreGeo = new THREE.IcosahedronGeometry(2.0, 1);
    var starCoreMat = new THREE.MeshStandardMaterial({
      color: 0xfd3f00,
      emissive: 0x991b00,
      roughness: 0.2,
      metalness: 0.9,
    });
    var starCore = new THREE.Mesh(starCoreGeo, starCoreMat);
    zone0.add(starCore);

    // Outer wireframe crystalline star
    var outerIcoGeo = new THREE.IcosahedronGeometry(3.2, 0);
    var outerIcoMat = new THREE.MeshStandardMaterial({
      color: 0xffaa40,
      emissive: 0x7c2d12,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    var outerIco = new THREE.Mesh(outerIcoGeo, outerIcoMat);
    zone0.add(outerIco);

    // Dual spinning orbit rings (Link Rings)
    var ring1Geo = new THREE.TorusGeometry(4.4, 0.08, 16, 90);
    var ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xfd3f00,
      emissive: 0x7c2d12,
      metalness: 0.9,
      roughness: 0.1,
    });
    var ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    zone0.add(ring1);

    var ring2Geo = new THREE.TorusGeometry(5.2, 0.06, 16, 90);
    var ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x7a5af8,
      emissive: 0x3b0764,
      metalness: 0.9,
      roughness: 0.1,
    });
    var ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 2.3;
    zone0.add(ring2);

    // Particle Halo / Accretion Ring
    var haloCount = 600;
    var haloGeo = new THREE.BufferGeometry();
    var haloPos = new Float32Array(haloCount * 3);
    for (var h = 0; h < haloCount; h++) {
      var rad = 5.8 + Math.random() * 3.2;
      var ang = Math.random() * Math.PI * 2;
      haloPos[h * 3] = Math.cos(ang) * rad;
      haloPos[h * 3 + 1] = (Math.random() - 0.5) * 0.4;
      haloPos[h * 3 + 2] = Math.sin(ang) * rad;
    }
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    var haloMat = new THREE.PointsMaterial({
      color: 0xffaa40,
      size: 0.14,
      transparent: true,
      opacity: 0.8,
    });
    var haloMesh = new THREE.Points(haloGeo, haloMat);
    zone0.add(haloMesh);

    scene.add(zone0);

    // ==========================================
    // ZONE 1: AUTHORITY LINK GRAPH GALAXY (20 - 45%)
    // ==========================================
    var zone1 = new THREE.Group();
    zone1.position.set(-14, 6, -50);

    var nodeCount = 42;
    var nodeCoords = [];
    var nodeGeo = new THREE.SphereGeometry(0.35, 16, 16);
    var nodeMat = new THREE.MeshStandardMaterial({
      color: 0x7a5af8,
      emissive: 0x4c1d95,
      metalness: 0.85,
      roughness: 0.15,
    });

    for (var n = 0; n < nodeCount; n++) {
      var coord = new THREE.Vector3(
        (Math.random() - 0.5) * 26,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 26
      );
      nodeCoords.push(coord);

      var nMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nMesh.position.copy(coord);
      zone1.add(nMesh);
    }

    // Dynamic Link Lines
    var lineCoords = [];
    for (var a = 0; a < nodeCoords.length; a++) {
      for (var b = a + 1; b < nodeCoords.length; b++) {
        if (nodeCoords[a].distanceTo(nodeCoords[b]) < 8.2) {
          lineCoords.push(nodeCoords[a].x, nodeCoords[a].y, nodeCoords[a].z);
          lineCoords.push(nodeCoords[b].x, nodeCoords[b].y, nodeCoords[b].z);
        }
      }
    }
    var lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    var lineMat = new THREE.LineBasicMaterial({
      color: 0x9333ea,
      transparent: true,
      opacity: 0.5,
    });
    var linkLines = new THREE.LineSegments(lineGeo, lineMat);
    zone1.add(linkLines);

    // Floating DR Authority Crystals
    var crystalGeo = new THREE.OctahedronGeometry(1.2, 0);
    var crystalMat = new THREE.MeshStandardMaterial({
      color: 0xfd3f00,
      emissive: 0x9a3412,
      metalness: 0.9,
      roughness: 0.1,
    });
    for (var c = 0; c < 4; c++) {
      var crystal = new THREE.Mesh(crystalGeo, crystalMat);
      crystal.position.set((c - 1.5) * 7, Math.sin(c) * 3, Math.cos(c) * 4);
      zone1.add(crystal);
    }

    scene.add(zone1);

    // ==========================================
    // ZONE 2: SERP ASCENT COLUMNS & GRID (45 - 70%)
    // ==========================================
    var zone2 = new THREE.Group();
    zone2.position.set(14, -4, -115);

    // Undulating algorithmic mesh plane
    var gridPlaneGeo = new THREE.PlaneGeometry(55, 55, 30, 30);
    gridPlaneGeo.rotateX(-Math.PI / 2);
    var gridPlaneMat = new THREE.MeshStandardMaterial({
      color: 0x7a5af8,
      emissive: 0x1e1b4b,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    var gridPlane = new THREE.Mesh(gridPlaneGeo, gridPlaneMat);
    gridPlane.position.y = -8;
    zone2.add(gridPlane);

    // Towering 3D ranking bar columns
    var colOffsets = [
      [-10, 0, -6, 8],
      [-5, 2, 4, 12],
      [1, 4, -2, 16],
      [7, 6, 6, 20],
      [13, 8, -5, 24],
    ];

    colOffsets.forEach(function (col, idx) {
      var colGroup = new THREE.Group();
      colGroup.position.set(col[0], col[1] / 2, col[2]);

      var barH = col[3];
      var barGeo = new THREE.BoxGeometry(1.6, barH, 1.6);
      var barMat = new THREE.MeshStandardMaterial({
        color: 0x131728,
        metalness: 0.9,
        roughness: 0.2,
      });
      var barMesh = new THREE.Mesh(barGeo, barMat);
      colGroup.add(barMesh);

      // Glowing ranking strip
      var stripGeo = new THREE.BoxGeometry(0.1, barH + 0.1, 1.65);
      var stripMat = new THREE.MeshBasicMaterial({
        color: idx === 4 ? 0x22c55e : idx % 2 === 0 ? 0xfd3f00 : 0x7a5af8,
      });
      var strip = new THREE.Mesh(stripGeo, stripMat);
      colGroup.add(strip);

      zone2.add(colGroup);
    });

    scene.add(zone2);

    // ==========================================
    // ZONE 3: OUTREACH WARP TUNNEL (70 - 88%)
    // ==========================================
    var zone3 = new THREE.Group();
    zone3.position.set(0, 0, -210);

    var ringCount = 14;
    var warpRings = [];
    for (var r = 0; r < ringCount; r++) {
      var rGeo = new THREE.TorusGeometry(8.5 + (r % 3) * 1.5, 0.12, 8, 48);
      var rMat = new THREE.MeshBasicMaterial({
        color: r % 2 === 0 ? 0xfd3f00 : 0x7a5af8,
        transparent: true,
        opacity: 0.6,
      });
      var rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.position.z = (r - ringCount / 2) * 14;
      warpRings.push(rMesh);
      zone3.add(rMesh);
    }

    var streakCount = 1000;
    var streakGeo = new THREE.BufferGeometry();
    var streakPos = new Float32Array(streakCount * 3);
    for (var s = 0; s < streakCount; s++) {
      streakPos[s * 3] = (Math.random() - 0.5) * 50;
      streakPos[s * 3 + 1] = (Math.random() - 0.5) * 50;
      streakPos[s * 3 + 2] = (Math.random() - 0.5) * 140;
    }
    streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
    var streakMat = new THREE.PointsMaterial({
      color: 0xffaa40,
      size: 0.22,
      transparent: true,
      opacity: 0.85,
    });
    var warpStreaks = new THREE.Points(streakGeo, streakMat);
    zone3.add(warpStreaks);

    scene.add(zone3);

    // ==========================================
    // ZONE 4: THE STAR EVENT HORIZON (88 - 100%)
    // ==========================================
    var zone4 = new THREE.Group();
    zone4.position.set(0, 0, -320);

    var horizonGeo = new THREE.SphereGeometry(15, 64, 64);
    var horizonMat = new THREE.MeshStandardMaterial({
      color: 0x05060a,
      roughness: 0.9,
      metalness: 0.1,
    });
    var horizonSphere = new THREE.Mesh(horizonGeo, horizonMat);
    zone4.add(horizonSphere);

    // Fiery Star accretion ring
    var starRingGeo = new THREE.RingGeometry(15.8, 19.5, 64);
    var starRingMat = new THREE.MeshBasicMaterial({
      color: 0xfd3f00,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    var starRing = new THREE.Mesh(starRingGeo, starRingMat);
    starRing.rotation.x = Math.PI / 3;
    zone4.add(starRing);

    // Orbiting SEO Beacons
    var satCount = 6;
    var satellites = [];
    var satGeo = new THREE.DodecahedronGeometry(0.85, 0);
    var satMat = new THREE.MeshStandardMaterial({
      color: 0xffaa40,
      emissive: 0x7c2d12,
      metalness: 0.9,
      roughness: 0.1,
    });

    for (var satIdx = 0; satIdx < satCount; satIdx++) {
      var sat = new THREE.Mesh(satGeo, satMat);
      satellites.push(sat);
      zone4.add(sat);
    }

    scene.add(zone4);

    // ==========================================
    // CAMERA FLIGHT SPLINE
    // ==========================================
    var camPoints = [
      new THREE.Vector3(0, 1.5, 18),
      new THREE.Vector3(-4, 3, 4),
      new THREE.Vector3(-12, 7, -35),
      new THREE.Vector3(-3, 2, -75),
      new THREE.Vector3(12, -2, -100),
      new THREE.Vector3(2, 0, -165),
      new THREE.Vector3(0, 0, -230),
      new THREE.Vector3(0, 2, -292),
    ];
    var camCurve = new THREE.CatmullRomCurve3(camPoints, false, 'catmullrom', 0.25);

    var lookPoints = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-6, 2, -15),
      new THREE.Vector3(-14, 6, -50),
      new THREE.Vector3(0, 0, -85),
      new THREE.Vector3(14, -4, -115),
      new THREE.Vector3(0, 0, -200),
      new THREE.Vector3(0, 0, -280),
      new THREE.Vector3(0, 0, -320),
    ];
    var lookCurve = new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.25);

    // ==========================================
    // MOUSE PARALLAX
    // ==========================================
    var mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    window.addEventListener('mousemove', function (e) {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Window resize
    window.addEventListener('resize', function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // ==========================================
    // ANIMATION & RENDER LOOP
    // ==========================================
    var clock = new THREE.Clock();
    var currentProgress = 0;
    var targetProgress = 0;
    var prevProgress = 0;
    var sectorNames = [
      '[CORE REPUTATION]',
      '[100% MANUAL OUTREACH]',
      '[DR90+ ASCENT MESH]',
      '[WARP HYPERSPACE]',
      '[DOMAIN DOMINANCE]',
    ];
    var lastSector = -1;

    function renderLoop() {
      requestAnimationFrame(renderLoop);

      var delta = clock.getDelta();
      var elapsedTime = clock.getElapsedTime();

      // Calculate scroll progress from document
      var totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        targetProgress = Math.max(0, Math.min(1, window.scrollY / totalScroll));
      }

      // Smooth lerp for buttery camera flight
      currentProgress += (targetProgress - currentProgress) * 0.07;
      var velocity = (currentProgress - prevProgress) * 100;
      prevProgress = currentProgress;

      // Mouse smoothing
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Camera position from spline + mouse parallax
      var camP = camCurve.getPointAt(currentProgress);
      camera.position.x = camP.x + mouse.x * 1.5;
      camera.position.y = camP.y + mouse.y * 1.2;
      camera.position.z = camP.z;

      // Camera lookAt from spline + mouse offset
      var lookP = lookCurve.getPointAt(currentProgress);
      lookP.x += mouse.x * 0.6;
      lookP.y += mouse.y * 0.4;
      camera.lookAt(lookP);

      // Audio modulation
      AudioSynth.updateScrollPitch(velocity, currentProgress);

      // HUD updates
      var pct = Math.round(currentProgress * 100);
      hudProgress.textContent = pct + '%';

      var sectorIdx = Math.min(4, Math.floor(currentProgress * 5));
      if (sectorIdx !== lastSector) {
        lastSector = sectorIdx;
        hudSector.textContent = sectorNames[sectorIdx];
        AudioSynth.playChime(350 + sectorIdx * 110, 'triangle', 0.35, 0.05);
      }

      // --- Object Rotations & Pulses ---
      // Zone 0: Star Nucleus
      starCore.rotation.y += 0.012;
      starCore.rotation.x += 0.007;
      outerIco.rotation.y -= 0.008;
      ring1.rotation.z += 0.015;
      ring2.rotation.y += 0.012;
      haloMesh.rotation.y += 0.005;

      // Zone 1: Link Galaxy
      zone1.children.forEach(function (child, idx) {
        if (child.isMesh && child !== linkLines) {
          child.position.y += Math.sin(elapsedTime * 2 + idx) * 0.003;
          child.rotation.y += 0.01;
        }
      });

      // Zone 2: Undulating Algorithmic Plane
      var planePos = gridPlaneGeo.attributes.position;
      for (var p = 0; p < planePos.count; p++) {
        var u = planePos.getX(p);
        var v = planePos.getY(p);
        var wave = Math.sin(u * 0.35 + elapsedTime * 1.6) * Math.cos(v * 0.35 + elapsedTime * 1.3) * 0.65;
        planePos.setZ(p, wave);
      }
      planePos.needsUpdate = true;

      // Zone 3: Warp streaks react to scroll speed
      warpRings.forEach(function (ring, idx) {
        ring.rotation.z += 0.015 * (idx % 2 === 0 ? 1 : -1);
      });
      warpStreaks.scale.z = Math.max(1, 1 + Math.abs(velocity) * 2.8);

      // Zone 4: Orbiting Beacons
      satellites.forEach(function (sat, idx) {
        var ang = elapsedTime * 0.6 + (idx * Math.PI * 2) / satCount;
        var rad = 23 + Math.sin(elapsedTime + idx) * 2;
        sat.position.x = Math.cos(ang) * rad;
        sat.position.y = Math.sin(ang * 1.5) * 5;
        sat.position.z = Math.sin(ang) * rad;
        sat.rotation.x += 0.02;
        sat.rotation.y += 0.03;
      });
      starRing.rotation.z += 0.005;

      // Starfield subtle slow drift
      starField.rotation.y = elapsedTime * 0.01;

      renderer.render(scene, camera);
    }

    renderLoop();
  }

  // Load and start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      loadThree(initStarSeo3D);
    });
  } else {
    loadThree(initStarSeo3D);
  }
})();
