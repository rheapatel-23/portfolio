import * as THREE from 'three';

export class ClaySpatialScene {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;

    // Mouse tracking & parallax
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.scrollY = 0;
    this.targetScrollY = 0;
    this.clock = new THREE.Clock();

    // Eye tracking targets
    this.leftPupil = null;
    this.rightPupil = null;
    this.leftSparkle = null;
    this.rightSparkle = null;
    this.cloudGroup = null;

    // Dynamic cursor lighting
    this.cursorLight = null;

    this.animatedAssets = [];
    this.lateralAssets = [];

    this.init();
  }

  init() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 1. Scene
    this.scene = new THREE.Scene();

    // Soft linear distance fog: keeps all objects vivid, only feathering extreme distances
    this.scene.fog = new THREE.Fog(0xFAF7F2, 45, 140);

    // 2. Camera with responsive distance for mobile, tablet & desktop
    const baseZ = width < 640 ? 28 : (width < 1024 ? 22 : 18);
    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.set(0, 0, baseZ);

    // 3. Renderer with soft shadows & transparency
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    // 4. Soft Studio Lighting with rich pastel bounces
    this.setupLighting();

    // 5. Build Section-Specific 3D Tech Characters across the ENTIRE page depth:
    // Hero: Puffy Cloud with responsive eyes + Code Brackets
    this.buildCloudWithEyeTracking();
    this.buildCodeBrackets();

    // About: 3D Microchip / CPU Processor + Academic Honor Polyhedron
    this.buildMicrochipProcessor();
    this.buildHonorPolyhedron();

    // Projects: 3D Pastel Laptop + 3D Git Commit Tree Pipeline
    this.buildPastelLaptop();
    this.buildGitCommitTree();

    // Research & Patent: 3D Neural Synapse Brain Cluster + 3D Patent Seal Medallion
    this.buildNeuralSynapseCluster();
    this.buildPatentSeal();

    // Skills: 3D Stacked Database Cylinder + 3D Tensor Crystal
    this.buildDatabaseCylinder();
    this.buildTensorCrystal();

    // Experience: 3D Communications Satellite + Radar Dish
    this.buildSatelliteEmitter();

    // Contact: 3D Clay Paper Plane + Beacon Sphere
    this.buildPaperPlane();
    this.buildMessageBeacon();

    // Continuous Stream of Floating Tech Pearls & Binary Nodes (from y=6 to y=-76, never disappearing!)
    this.buildContinuousTechStream();

    // Adjust lateral positions for mobile / desktop
    this.updateLateralPositions();

    // 6. Events
    this.bindEvents();

    // 7. Loop
    this.animate();
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xFFF9F5, 1.85);
    this.scene.add(ambientLight);

    // Warm Key Sun Light
    const sunLight = new THREE.DirectionalLight(0xFFF3E8, 2.0);
    sunLight.position.set(12, 16, 14);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.bias = -0.001;
    this.scene.add(sunLight);

    // Peach / Coral Soft Bounce
    const coralBounce = new THREE.DirectionalLight(0xFF8A80, 0.7);
    coralBounce.position.set(-12, -6, 10);
    this.scene.add(coralBounce);

    // Mint / Cyan Accent Light
    const mintAccent = new THREE.DirectionalLight(0x2EC4B6, 0.6);
    mintAccent.position.set(8, -12, 6);
    this.scene.add(mintAccent);

    // Soft Ambient Atmosphere Light (gently shifts hue with cursor, no circular hotspot)
    this.cursorLight = new THREE.DirectionalLight(0xFFA07A, 0.35);
    this.cursorLight.position.set(0, 0, 15);
    this.scene.add(this.cursorLight);
  }

  // 1. HERO: The Puffy Cloud with Highly Visible Eye Tracking & Head Tilt
  buildCloudWithEyeTracking() {
    this.cloudGroup = new THREE.Group();

    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xFFFDF9,
      roughness: 0.42,
      metalness: 0.05
    });

    // Puffs
    const puffLocations = [
      { x: 0, y: 0, z: 0, r: 1.6 },
      { x: -1.2, y: -0.3, z: 0.2, r: 1.2 },
      { x: 1.2, y: -0.2, z: 0.1, r: 1.3 },
      { x: -0.6, y: 0.8, z: -0.1, r: 1.1 },
      { x: 0.6, y: 0.7, z: -0.1, r: 1.05 }
    ];

    puffLocations.forEach(p => {
      const geom = new THREE.SphereGeometry(p.r, 32, 32);
      const puff = new THREE.Mesh(geom, cloudMat);
      puff.position.set(p.x, p.y, p.z);
      puff.castShadow = true;
      puff.receiveShadow = true;
      this.cloudGroup.add(puff);
    });

    // Eye sockets (white sclera with crisp definition)
    const scleraMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    const scleraGeom = new THREE.SphereGeometry(0.36, 24, 24);

    const leftSclera = new THREE.Mesh(scleraGeom, scleraMat);
    leftSclera.position.set(-0.52, 0.22, 1.45);
    this.cloudGroup.add(leftSclera);

    const rightSclera = new THREE.Mesh(scleraGeom, scleraMat);
    rightSclera.position.set(0.52, 0.22, 1.45);
    this.cloudGroup.add(rightSclera);

    // Eye Pupils (Deep glossy obsidian, prominently sized for unmistakable tracking)
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x141210 });
    const pupilGeom = new THREE.SphereGeometry(0.18, 20, 20);

    this.leftPupil = new THREE.Mesh(pupilGeom, pupilMat);
    this.leftPupil.position.set(-0.52, 0.22, 1.72);
    this.cloudGroup.add(this.leftPupil);

    this.rightPupil = new THREE.Mesh(pupilGeom, pupilMat);
    this.rightPupil.position.set(0.52, 0.22, 1.72);
    this.cloudGroup.add(this.rightPupil);

    // Specular Shine Sparkles (cute white reflection dots attached to each pupil)
    const sparkleGeom = new THREE.SphereGeometry(0.06, 12, 12);
    const sparkleMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });

    this.leftSparkle = new THREE.Mesh(sparkleGeom, sparkleMat);
    this.leftSparkle.position.set(0.06, 0.06, 0.14);
    this.leftPupil.add(this.leftSparkle);

    this.rightSparkle = new THREE.Mesh(sparkleGeom, sparkleMat);
    this.rightSparkle.position.set(0.06, 0.06, 0.14);
    this.rightPupil.add(this.rightSparkle);

    // Rosy blushing cheeks
    const blushMat = new THREE.MeshBasicMaterial({ color: 0xFF6B6B, transparent: true, opacity: 0.65 });
    const blushGeom = new THREE.SphereGeometry(0.22, 16, 16);
    
    const leftBlush = new THREE.Mesh(blushGeom, blushMat);
    leftBlush.position.set(-0.85, -0.08, 1.35);
    leftBlush.scale.set(1.2, 0.6, 0.4);
    this.cloudGroup.add(leftBlush);

    const rightBlush = new THREE.Mesh(blushGeom, blushMat);
    rightBlush.position.set(0.85, -0.08, 1.35);
    rightBlush.scale.set(1.2, 0.6, 0.4);
    this.cloudGroup.add(rightBlush);

    // Happy clay smile
    const smileGeom = new THREE.TorusGeometry(0.22, 0.045, 8, 20, Math.PI);
    const smileMat = new THREE.MeshBasicMaterial({ color: 0x141210 });
    const smile = new THREE.Mesh(smileGeom, smileMat);
    smile.position.set(0, -0.06, 1.58);
    smile.rotation.x = Math.PI;
    this.cloudGroup.add(smile);

    // Position cloud comfortably to the upper-right clearance area
    this.cloudGroup.position.set(7.4, 2.8, -1.2);
    this.cloudGroup.scale.set(1.15, 1.15, 1.15);
    this.scene.add(this.cloudGroup);
    this.lateralAssets.push({ group: this.cloudGroup, baseX: 7.4 });

    this.animatedAssets.push({
      update: (time) => {
        // Floating bobbing
        this.cloudGroup.position.y = 2.8 + Math.sin(time * 1.6) * 0.18;
        
        // Dynamic Head Tilt towards Cursor!
        this.cloudGroup.rotation.y = this.mouse.x * 0.45;
        this.cloudGroup.rotation.x = -this.mouse.y * 0.32;
        this.cloudGroup.rotation.z = Math.sin(time * 0.9) * 0.03;

        // Eye tracking logic: pupils glide across the sclera towards cursor
        const maxOffset = 0.22;
        const offsetX = this.mouse.x * maxOffset;
        const offsetY = this.mouse.y * (maxOffset * 0.75);

        if (this.leftPupil) {
          this.leftPupil.position.set(-0.52 + offsetX, 0.22 + offsetY, 1.72);
        }
        if (this.rightPupil) {
          this.rightPupil.position.set(0.52 + offsetX, 0.22 + offsetY, 1.72);
        }
      }
    });
  }

  // 1b. HERO TECH: 3D Extruded Code Brackets { } and Tag < / >
  buildCodeBrackets() {
    const bracketGroup = new THREE.Group();

    const leftBracket = new THREE.Group();
    const matBracket = new THREE.MeshStandardMaterial({
      color: 0xFF6B6B,
      roughness: 0.35,
      metalness: 0.1
    });

    const topCurve = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 16, 24, Math.PI / 2), matBracket);
    topCurve.position.set(0.4, 0.6, 0);
    topCurve.rotation.z = Math.PI;
    leftBracket.add(topCurve);

    const midBeak = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), matBracket);
    midBeak.position.set(-0.15, 0, 0);
    leftBracket.add(midBeak);

    const botCurve = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 16, 24, Math.PI / 2), matBracket);
    botCurve.position.set(0.4, -0.6, 0);
    botCurve.rotation.z = Math.PI / 2;
    leftBracket.add(botCurve);

    leftBracket.position.set(-7.5, 2.2, -0.5);
    leftBracket.scale.set(1.1, 1.1, 1.1);
    bracketGroup.add(leftBracket);
    this.lateralAssets.push({ group: leftBracket, baseX: -7.5 });

    const tagMat = new THREE.MeshStandardMaterial({
      color: 0x8B5CF6,
      roughness: 0.35,
      metalness: 0.1
    });
    const slash = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 16), tagMat);
    slash.position.set(6.2, 5.0, -1.0);
    slash.rotation.z = 0.5;
    bracketGroup.add(slash);

    this.scene.add(bracketGroup);

    this.animatedAssets.push({
      update: (time) => {
        leftBracket.position.y = 2.2 + Math.sin(time * 1.8) * 0.15;
        leftBracket.rotation.y = Math.sin(time * 0.7) * 0.15;
        slash.rotation.z = 0.5 + Math.sin(time * 1.2) * 0.1;
      }
    });
  }

  // 2. ABOUT: 3D Microchip / CPU Processor with Gold Pins & Etched Traces (y = -13.0)
  buildMicrochipProcessor() {
    const chipGroup = new THREE.Group();

    const chipBodyMat = new THREE.MeshStandardMaterial({
      color: 0x1E1E24,
      roughness: 0.3,
      metalness: 0.2
    });
    const chipBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.35), chipBodyMat);
    chipBody.castShadow = true;
    chipGroup.add(chipBody);

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x2EC4B6,
      emissive: 0x2EC4B6,
      emissiveIntensity: 0.35,
      roughness: 0.3
    });
    const core = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.4), coreMat);
    chipGroup.add(core);

    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xFFD166,
      metalness: 0.8,
      roughness: 0.2
    });

    const pinGeom = new THREE.BoxGeometry(0.1, 0.3, 0.08);
    for (let i = -0.8; i <= 0.8; i += 0.4) {
      const pinTop = new THREE.Mesh(pinGeom, pinMat);
      pinTop.position.set(i, 1.2, 0);
      chipGroup.add(pinTop);

      const pinBot = new THREE.Mesh(pinGeom, pinMat);
      pinBot.position.set(i, -1.2, 0);
      chipGroup.add(pinBot);
    }

    chipGroup.position.set(-7.5, -13.0, -1.2);
    chipGroup.rotation.x = 0.4;
    chipGroup.rotation.y = 0.5;
    this.scene.add(chipGroup);
    this.lateralAssets.push({ group: chipGroup, baseX: -7.5 });

    this.animatedAssets.push({
      update: (time) => {
        chipGroup.position.y = -13.0 + Math.sin(time * 1.4) * 0.2;
        chipGroup.rotation.y = 0.5 + Math.sin(time * 0.8) * 0.25;
        chipGroup.rotation.x = 0.4 + Math.cos(time * 0.6) * 0.15;
      }
    });
  }

  // 2b. ABOUT: Academic Honor Star Polyhedron (y = -14.5)
  buildHonorPolyhedron() {
    const starGeom = new THREE.IcosahedronGeometry(0.9, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xFFD166,
      emissive: 0xFFA07A,
      emissiveIntensity: 0.25,
      roughness: 0.3,
      metalness: 0.2
    });
    const polyhedron = new THREE.Mesh(starGeom, starMat);
    polyhedron.position.set(7.5, -14.5, -1.5);
    polyhedron.castShadow = true;
    this.scene.add(polyhedron);
    this.lateralAssets.push({ group: polyhedron, baseX: 7.5 });

    this.animatedAssets.push({
      update: (time) => {
        polyhedron.position.y = -14.5 + Math.cos(time * 1.7) * 0.18;
        polyhedron.rotation.x = time * 0.6;
        polyhedron.rotation.y = time * 0.4;
      }
    });
  }

  // 3. PROJECTS: 3D Pastel Laptop (y = -27.5)
  buildPastelLaptop() {
    const laptopGroup = new THREE.Group();

    const peachClay = new THREE.MeshStandardMaterial({
      color: 0xFFA07A,
      roughness: 0.4,
      metalness: 0.1
    });

    const baseGeom = new THREE.BoxGeometry(2.5, 0.18, 1.8);
    const base = new THREE.Mesh(baseGeom, peachClay);
    base.castShadow = true;
    laptopGroup.add(base);

    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 0.09, -0.9);

    const lidGeom = new THREE.BoxGeometry(2.5, 1.8, 0.15);
    const lid = new THREE.Mesh(lidGeom, peachClay);
    lid.position.set(0, 0.9, 0);
    lid.castShadow = true;
    screenGroup.add(lid);

    const displayMat = new THREE.MeshStandardMaterial({
      color: 0xE0F7FA,
      emissive: 0x2EC4B6,
      emissiveIntensity: 0.45,
      roughness: 0.3
    });
    const display = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 0.04), displayMat);
    display.position.set(0, 0.9, 0.08);
    screenGroup.add(display);

    for (let l = 0; l < 4; l++) {
      const codeLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.8 + (l % 2) * 0.4, 0.08, 0.02),
        new THREE.MeshBasicMaterial({ color: 0x1E1E24 })
      );
      codeLine.position.set(-0.3 + (l % 2) * 0.1, 1.2 - l * 0.22, 0.11);
      screenGroup.add(codeLine);
    }

    screenGroup.rotation.x = 0.25;
    laptopGroup.add(screenGroup);

    laptopGroup.position.set(-7.5, -27.5, -1.2);
    laptopGroup.rotation.y = 0.45;
    laptopGroup.rotation.x = 0.2;
    this.scene.add(laptopGroup);
    this.lateralAssets.push({ group: laptopGroup, baseX: -7.5 });

    this.animatedAssets.push({
      update: (time) => {
        laptopGroup.position.y = -27.5 + Math.cos(time * 1.6) * 0.18;
        laptopGroup.rotation.y = 0.45 + Math.sin(time * 0.8) * 0.08;
      }
    });
  }

  // 3b. PROJECTS: 3D Git Commit Tree Pipeline (y = -31.5)
  buildGitCommitTree() {
    const gitGroup = new THREE.Group();

    const nodeMat1 = new THREE.MeshStandardMaterial({ color: 0xFF6B6B, roughness: 0.35, metalness: 0.1 });
    const nodeMat2 = new THREE.MeshStandardMaterial({ color: 0x2EC4B6, roughness: 0.35, metalness: 0.1 });
    const nodeMat3 = new THREE.MeshStandardMaterial({ color: 0x9D4EDD, roughness: 0.35, metalness: 0.1 });

    const pipeMat = new THREE.MeshStandardMaterial({ color: 0xFFD166, roughness: 0.4, metalness: 0.1 });

    const nodeA = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 20), nodeMat1);
    nodeA.position.set(0, -0.9, 0);
    gitGroup.add(nodeA);

    const nodeB = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), nodeMat2);
    nodeB.position.set(0, 0.9, 0);
    gitGroup.add(nodeB);

    const nodeC = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 20), nodeMat3);
    nodeC.position.set(0.8, 0, 0);
    gitGroup.add(nodeC);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.8, 16), pipeMat);
    gitGroup.add(trunk);

    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 16), pipeMat);
    branch.position.set(0.4, 0, 0);
    branch.rotation.z = -Math.PI / 3;
    gitGroup.add(branch);

    gitGroup.position.set(7.5, -31.5, -1.4);
    this.scene.add(gitGroup);
    this.lateralAssets.push({ group: gitGroup, baseX: 7.5 });

    this.animatedAssets.push({
      update: (time) => {
        gitGroup.position.y = -31.5 + Math.sin(time * 1.5) * 0.2;
        gitGroup.rotation.y = time * 0.5;
      }
    });
  }

  // 4. RESEARCH & PATENT: 3D Neural Synapse Brain Cluster (y = -43.5)
  buildNeuralSynapseCluster() {
    const brainGroup = new THREE.Group();

    const mintClay = new THREE.MeshStandardMaterial({
      color: 0x2EC4B6,
      roughness: 0.42,
      metalness: 0.08
    });

    const leftHem = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), mintClay);
    leftHem.position.set(-0.52, 0, 0);
    leftHem.scale.set(0.9, 1.1, 1.2);
    leftHem.castShadow = true;
    brainGroup.add(leftHem);

    const rightHem = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), mintClay);
    rightHem.position.set(0.52, 0, 0);
    rightHem.scale.set(0.9, 1.1, 1.2);
    rightHem.castShadow = true;
    brainGroup.add(rightHem);

    // Radiant Golden Halo
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.08, 16, 36),
      new THREE.MeshStandardMaterial({
        color: 0xFFD166,
        emissive: 0xFFD166,
        emissiveIntensity: 0.6,
        roughness: 0.3
      })
    );
    halo.rotation.x = Math.PI / 2.3;
    brainGroup.add(halo);

    // Glowing Synaptic Nodes
    const nodeSpheres = [];
    for (let i = 0; i < 6; i++) {
      const syn = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xFF6B6B })
      );
      const angle = (i / 6) * Math.PI * 2;
      syn.position.set(Math.cos(angle) * 1.0, Math.sin(angle) * 0.85, 0.65);
      brainGroup.add(syn);
      nodeSpheres.push(syn);
    }

    // Positioned prominently on the right at Research Section
    brainGroup.position.set(7.5, -43.5, -1.2);
    this.scene.add(brainGroup);
    this.lateralAssets.push({ group: brainGroup, baseX: 7.5 });

    this.animatedAssets.push({
      update: (time) => {
        brainGroup.position.y = -43.5 + Math.sin(time * 1.8) * 0.2;
        brainGroup.rotation.y = time * 0.45;
        halo.rotation.z = time * 0.65;
        nodeSpheres.forEach((s, idx) => {
          s.scale.setScalar(0.9 + Math.sin(time * 3 + idx) * 0.3);
        });
      }
    });
  }

  // 4b. RESEARCH: 3D Patent Seal Medallion with Ribbon Crest (y = -46.0)
  buildPatentSeal() {
    const sealGroup = new THREE.Group();

    const sealMat = new THREE.MeshStandardMaterial({
      color: 0xFFA07A,
      roughness: 0.35,
      metalness: 0.3
    });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.18, 32), sealMat);
    disc.rotation.x = Math.PI / 2;
    sealGroup.add(disc);

    const starMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    const innerCore = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 16), starMat);
    innerCore.scale.set(1, 1, 0.4);
    innerCore.position.z = 0.12;
    sealGroup.add(innerCore);

    const ribMat = new THREE.MeshStandardMaterial({ color: 0xFF6B6B, roughness: 0.4 });
    const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.05), ribMat);
    ribL.position.set(-0.3, -0.95, 0);
    ribL.rotation.z = 0.2;
    sealGroup.add(ribL);

    const ribR = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.05), ribMat);
    ribR.position.set(0.3, -0.95, 0);
    ribR.rotation.z = -0.2;
    sealGroup.add(ribR);

    // Positioned on the left at Patent Section
    sealGroup.position.set(-7.5, -46.0, -1.4);
    this.scene.add(sealGroup);
    this.lateralAssets.push({ group: sealGroup, baseX: -7.5 });

    this.animatedAssets.push({
      update: (time) => {
        sealGroup.position.y = -46.0 + Math.cos(time * 1.5) * 0.18;
        sealGroup.rotation.y = Math.sin(time * 0.9) * 0.2;
      }
    });
  }

  // 5. SKILLS: 3D Stacked Database Cylinder (y = -54.0)
  buildDatabaseCylinder() {
    const dbGroup = new THREE.Group();

    const layerMat1 = new THREE.MeshStandardMaterial({ color: 0x2EC4B6, roughness: 0.35, metalness: 0.1 });
    const layerMat2 = new THREE.MeshStandardMaterial({ color: 0x00B4D8, roughness: 0.35, metalness: 0.1 });
    const layerMat3 = new THREE.MeshStandardMaterial({ color: 0x9D4EDD, roughness: 0.35, metalness: 0.1 });

    const cGeom = new THREE.CylinderGeometry(0.95, 0.95, 0.36, 32);

    const topL = new THREE.Mesh(cGeom, layerMat1);
    topL.position.y = 0.52;
    dbGroup.add(topL);

    const midL = new THREE.Mesh(cGeom, layerMat2);
    midL.position.y = 0.0;
    dbGroup.add(midL);

    const botL = new THREE.Mesh(cGeom, layerMat3);
    botL.position.y = -0.52;
    dbGroup.add(botL);

    dbGroup.position.set(-7.5, -54.0, -1.3);
    dbGroup.rotation.x = 0.35;
    dbGroup.rotation.y = 0.4;
    this.scene.add(dbGroup);
    this.lateralAssets.push({ group: dbGroup, baseX: -7.5 });

    this.animatedAssets.push({
      update: (time) => {
        dbGroup.position.y = -54.0 + Math.sin(time * 1.4) * 0.18;
        dbGroup.rotation.y = 0.4 + time * 0.35;
      }
    });
  }

  // 5b. SKILLS: 3D PyTorch Tensor Crystal (y = -56.5)
  buildTensorCrystal() {
    const crystalGeom = new THREE.OctahedronGeometry(1.05, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xFF6B6B,
      emissive: 0xFFA07A,
      emissiveIntensity: 0.3,
      roughness: 0.25,
      metalness: 0.3
    });
    const crystal = new THREE.Mesh(crystalGeom, crystalMat);
    crystal.position.set(7.5, -56.5, -1.3);
    this.scene.add(crystal);
    this.lateralAssets.push({ group: crystal, baseX: 7.5 });

    this.animatedAssets.push({
      update: (time) => {
        crystal.position.y = -56.5 + Math.cos(time * 1.6) * 0.2;
        crystal.rotation.x = time * 0.6;
        crystal.rotation.z = time * 0.4;
      }
    });
  }

  // 6. EXPERIENCE: 3D Communications Satellite (y = -63.5)
  buildSatelliteEmitter() {
    const satGroup = new THREE.Group();

    const hubMat = new THREE.MeshStandardMaterial({ color: 0xFFD166, roughness: 0.3, metalness: 0.2 });
    const hub = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 1.25), hubMat);
    satGroup.add(hub);

    const wingMat = new THREE.MeshStandardMaterial({ color: 0x00B4D8, roughness: 0.2, metalness: 0.3 });
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 0.06), wingMat);
    wingL.position.set(-1.4, 0, 0);
    satGroup.add(wingL);

    const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 0.06), wingMat);
    wingR.position.set(1.4, 0, 0);
    satGroup.add(wingR);

    const dishMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.3 });
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 20, 0, Math.PI * 2, 0, Math.PI / 2), dishMat);
    dish.position.set(0, 0, 0.7);
    satGroup.add(dish);

    satGroup.position.set(7.5, -63.5, -1.4);
    satGroup.rotation.x = 0.4;
    satGroup.rotation.y = -0.5;
    this.scene.add(satGroup);
    this.lateralAssets.push({ group: satGroup, baseX: 7.5 });

    this.animatedAssets.push({
      update: (time) => {
        satGroup.position.y = -63.5 + Math.sin(time * 1.5) * 0.2;
        satGroup.rotation.y = -0.5 + Math.sin(time * 0.6) * 0.2;
      }
    });
  }

  // 7. CONTACT: 3D Clay Paper Plane (y = -70.5)
  buildPaperPlane() {
    const planeGroup = new THREE.Group();

    const planeShape = new THREE.Shape();
    planeShape.moveTo(0, 1.3);
    planeShape.lineTo(-0.85, -0.85);
    planeShape.lineTo(0, -0.42);
    planeShape.lineTo(0.85, -0.85);
    planeShape.closePath();

    const planeGeom = new THREE.ShapeGeometry(planeShape);
    const planeMat = new THREE.MeshStandardMaterial({
      color: 0xFFFDF9,
      roughness: 0.35,
      side: THREE.DoubleSide
    });
    const plane = new THREE.Mesh(planeGeom, planeMat);
    plane.rotation.x = Math.PI / 2.2;
    planeGroup.add(plane);

    planeGroup.position.set(-7.5, -70.5, -1.2);
    planeGroup.rotation.z = -0.3;
    this.scene.add(planeGroup);
    this.lateralAssets.push({ group: planeGroup, baseX: -7.5 });

    this.animatedAssets.push({
      update: (time) => {
        planeGroup.position.y = -70.5 + Math.sin(time * 1.8) * 0.22;
        planeGroup.rotation.z = -0.3 + Math.sin(time * 1.2) * 0.12;
      }
    });
  }

  // 7b. CONTACT: Glowing Message Beacon Sphere (y = -72.5)
  buildMessageBeacon() {
    const beaconGroup = new THREE.Group();

    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x2EC4B6,
      emissive: 0x2EC4B6,
      emissiveIntensity: 0.4,
      roughness: 0.3
    });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 24), sphereMat);
    beaconGroup.add(sphere);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.06, 16, 32),
      new THREE.MeshStandardMaterial({ color: 0xFFD166, roughness: 0.3 })
    );
    ring.rotation.x = Math.PI / 3;
    beaconGroup.add(ring);

    beaconGroup.position.set(7.5, -72.5, -1.3);
    this.scene.add(beaconGroup);
    this.lateralAssets.push({ group: beaconGroup, baseX: 7.5 });

    this.animatedAssets.push({
      update: (time) => {
        beaconGroup.position.y = -72.5 + Math.cos(time * 1.6) * 0.18;
        beaconGroup.rotation.y = time * 0.5;
        ring.rotation.z = time * 0.8;
      }
    });
  }

  // Continuous Stream of Floating Tech Pearls & Binary Nodes (from y = 6 down to y = -76)
  buildContinuousTechStream() {
    const streamGroup = new THREE.Group();

    // 24 continuous floating pearls spaced along the entire vertical journey
    const pearls = [
      { y: 5.0, x: -5.5, color: 0xFFA07A, r: 0.38 },
      { y: 0.5, x: 5.5, color: 0x2EC4B6, r: 0.35 },
      { y: -3.5, x: -5.2, color: 0x9D4EDD, r: 0.40 },
      { y: -7.5, x: 5.6, color: 0xFF6B6B, r: 0.36 },
      { y: -11.5, x: -5.4, color: 0xFFD166, r: 0.42 },
      { y: -15.5, x: 5.8, color: 0x2EC4B6, r: 0.38 },
      { y: -19.5, x: -5.5, color: 0xFFA07A, r: 0.36 },
      { y: -23.5, x: 5.4, color: 0x9D4EDD, r: 0.40 },
      { y: -27.5, x: -5.6, color: 0x2EC4B6, r: 0.38 },
      { y: -31.5, x: 5.5, color: 0xFF6B6B, r: 0.35 },
      { y: -35.5, x: -5.2, color: 0xFFD166, r: 0.42 },
      { y: -39.5, x: 5.6, color: 0xFFA07A, r: 0.36 },
      { y: -43.5, x: -5.4, color: 0x2EC4B6, r: 0.38 },
      { y: -47.5, x: 5.8, color: 0x9D4EDD, r: 0.40 },
      { y: -51.5, x: -5.5, color: 0xFF6B6B, r: 0.36 },
      { y: -55.5, x: 5.4, color: 0xFFD166, r: 0.42 },
      { y: -59.5, x: -5.6, color: 0x2EC4B6, r: 0.38 },
      { y: -63.5, x: 5.5, color: 0xFFA07A, r: 0.35 },
      { y: -67.5, x: -5.2, color: 0x9D4EDD, r: 0.40 },
      { y: -71.5, x: 5.6, color: 0xFF6B6B, r: 0.36 },
      { y: -75.5, x: -5.4, color: 0x2EC4B6, r: 0.38 }
    ];

    pearls.forEach((p, idx) => {
      const geom = idx % 3 === 0 
        ? new THREE.OctahedronGeometry(p.r, 0) 
        : new THREE.SphereGeometry(p.r, 16, 16);

      const mat = new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.35,
        metalness: 0.15
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(p.x, p.y, -0.8 + (idx % 2) * 0.8);
      mesh.castShadow = true;
      streamGroup.add(mesh);

      this.animatedAssets.push({
        update: (time) => {
          mesh.position.y = p.y + Math.sin(time * 1.5 + idx) * 0.18;
          mesh.rotation.z = time * 0.4;
          if (idx % 3 === 0) mesh.rotation.x = time * 0.5;
        }
      });
    });

    this.scene.add(streamGroup);
  }

  updateLateralPositions() {
    const width = window.innerWidth;
    // On mobile devices, pull objects in toward the margins so they are 100% visible
    const factor = width < 640 ? 0.44 : (width < 1024 ? 0.72 : 1.0);
    this.lateralAssets.forEach(item => {
      if (item.group) {
        item.group.position.x = item.baseX * factor;
        if (width < 640 && !item.scaledDown) {
          item.group.scale.multiplyScalar(0.82);
          item.scaledDown = true;
        } else if (width >= 640 && item.scaledDown) {
          item.group.scale.divideScalar(0.82);
          item.scaledDown = false;
        }
      }
    });
  }

  bindEvents() {
    this.handleResize = this.onResize.bind(this);
    this.handleMouseMove = this.onMouseMove.bind(this);
    this.handleTouchMove = this.onTouchMove.bind(this);
    this.handleScroll = this.onScroll.bind(this);

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('touchmove', this.handleTouchMove, { passive: true });
    window.addEventListener('touchstart', this.handleTouchMove, { passive: true });
    window.addEventListener('scroll', this.handleScroll, { passive: true });
  }

  onResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.position.z = width < 640 ? 28 : (width < 1024 ? 22 : 18);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);

    this.updateLateralPositions();
  }

  onMouseMove(e) {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    this.mouse.targetX = x;
    this.mouse.targetY = y;
  }

  onTouchMove(e) {
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches[0];
      const x = (touch.clientX / window.innerWidth) * 2 - 1;
      const y = -(touch.clientY / window.innerHeight) * 2 + 1;
      this.mouse.targetX = x;
      this.mouse.targetY = y;
    }
  }

  onScroll() {
    this.targetScrollY = window.scrollY || window.pageYOffset;
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this));

    const time = this.clock.getElapsedTime();

    // Smooth gentle spring mouse
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.12;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.12;

    // Smooth scroll interpolation
    this.scrollY += (this.targetScrollY - this.scrollY) * 0.08;

    // Proportional Camera Scroll: Exactly maps 0% to 100% of document scroll to scene height!
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollProgress = Math.min(1, Math.max(0, this.scrollY / maxScroll));
    const totalTravel = 74;
    const targetY = -scrollProgress * totalTravel;

    this.camera.position.y = targetY + this.mouse.y * 0.45;
    this.camera.position.x = this.mouse.x * 0.65;
    this.camera.lookAt(0, targetY, 0);

    // Soft Ambient Atmosphere Light subtly shifts chromatic tint with mouse movement
    if (this.cursorLight) {
      this.cursorLight.position.x = this.mouse.x * 6;
      this.cursorLight.position.y = this.mouse.y * 6;
      const hue = (time * 0.05) % 1;
      this.cursorLight.color.setHSL(hue, 0.6, 0.7);
    }

    // Update character animations
    for (let i = 0; i < this.animatedAssets.length; i++) {
      this.animatedAssets[i].update(time);
    }

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('touchmove', this.handleTouchMove);
    window.removeEventListener('touchstart', this.handleTouchMove);
    window.removeEventListener('scroll', this.handleScroll);
    if (this.renderer && this.renderer.domElement) {
      this.container.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
  }
}
