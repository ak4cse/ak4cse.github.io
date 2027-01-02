import * as THREE from 'https://esm.sh/three@0.172.0';

/* ============================================================================
 * 1. Procedural Textures & Audio
 * ============================================================================ */
function createGlowTexture(innerColor, midColor) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.32, midColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWingTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(12, h * 0.62);
  ctx.bezierCurveTo(w * 0.18, h * 0.12, w * 0.72, h * 0.04, w * 0.92, h * 0.24);
  ctx.bezierCurveTo(w * 0.98, h * 0.45, w * 0.76, h * 0.78, w * 0.45, h * 0.86);
  ctx.bezierCurveTo(w * 0.25, h * 0.9, w * 0.1, h * 0.78, 12, h * 0.62);
  ctx.closePath();

  const grad = ctx.createLinearGradient(10, h * 0.6, w * 0.92, h * 0.2);
  grad.addColorStop(0, 'rgba(255, 245, 210, 0.94)');
  grad.addColorStop(0.4, 'rgba(186, 230, 253, 0.76)');
  grad.addColorStop(0.75, 'rgba(216, 180, 254, 0.62)');
  grad.addColorStop(1, 'rgba(253, 224, 71, 0.38)');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.stroke();
  ctx.clip();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 1.6;
  const veins = [
    [12, h * 0.62, w * 0.42, h * 0.32, w * 0.86, h * 0.26],
    [12, h * 0.62, w * 0.48, h * 0.46, w * 0.84, h * 0.48],
    [12, h * 0.62, w * 0.42, h * 0.62, w * 0.68, h * 0.7],
    [w * 0.35, h * 0.42, w * 0.55, h * 0.22, w * 0.72, h * 0.16],
    [w * 0.44, h * 0.5, w * 0.64, h * 0.58, w * 0.75, h * 0.62],
  ];
  for (const [x0, y0, cx, cy, x1, y1] of veins) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEyeTexture() {
  const s = 128;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, s, s);

  ctx.beginPath();
  ctx.ellipse(s / 2, s / 2 + 4, 36, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  const irisGrad = ctx.createLinearGradient(s / 2, s / 2 - 28, s / 2, s / 2 + 34);
  irisGrad.addColorStop(0, '#312e81');
  irisGrad.addColorStop(0.55, '#6366f1');
  irisGrad.addColorStop(1, '#a5b4fc');
  ctx.beginPath();
  ctx.ellipse(s / 2, s / 2 + 4, 27, 32, 0, 0, Math.PI * 2);
  ctx.fillStyle = irisGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(s / 2, s / 2 + 4, 13, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(s / 2 - 9, s / 2 - 10, 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(s / 2 + 10, s / 2 + 14, 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(s / 2, s / 2 + 2, 37, 42, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#1e1b4b';
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPaperCurtainTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  // Matches ak4cse --paper (#F1ECE1)
  ctx.fillStyle = '#F1ECE1';
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'rgba(23, 23, 18, 0.014)';
  for (let y = 0; y < size; y += 4) ctx.fillRect(0, y, size, 1);
  for (let x = 0; x < size; x += 4) ctx.fillRect(x, 0, 1, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function lerp(a, b, t) {
  const c = Math.max(0, Math.min(1, t));
  return a + (b - a) * c;
}

function sampleFlickerOnCurve(t) {
  if (t <= 0) return 0;
  if (t < 0.06) return lerp(0, 0.22, t / 0.06);
  if (t < 0.11) return lerp(0.22, 0.04, (t - 0.06) / 0.05);
  if (t < 0.17) return lerp(0.04, 0.84, (t - 0.11) / 0.06);
  if (t < 0.22) return lerp(0.84, 0.28, (t - 0.17) / 0.05);
  if (t < 0.28) return lerp(0.28, 0.94, (t - 0.22) / 0.06);
  if (t < 0.34) return lerp(0.94, 0.62, (t - 0.28) / 0.06);
  if (t < 0.52) {
    const p = (t - 0.34) / 0.18;
    return lerp(0.62, 1.0, 1 - Math.pow(1 - p, 2));
  }
  return 1.0;
}

function sampleFlickerOffCurve(t) {
  if (t <= 0) return 1;
  if (t < 0.05) return lerp(1.0, 0.35, t / 0.05);
  if (t < 0.09) return lerp(0.35, 0.6, (t - 0.05) / 0.04);
  if (t < 0.28) {
    const p = (t - 0.09) / 0.19;
    return lerp(0.6, 0.0, p * p);
  }
  return 0;
}

class SoundFX {
  constructor() {
    this.ctx = null;
  }
  ensureCtx() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }
  playChime() {
    // Intentionally silent — no magic chime sound
  }
  playSwitchClick() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Crisp metallic latch transient ("tick")
    const tickLen = Math.floor(ctx.sampleRate * 0.018);
    const tickBuf = ctx.createBuffer(1, tickLen, ctx.sampleRate);
    const tickData = tickBuf.getChannelData(0);
    for (let i = 0; i < tickLen; i++) {
      tickData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.0022));
    }
    const tickSrc = ctx.createBufferSource();
    tickSrc.buffer = tickBuf;
    const tickFilter = ctx.createBiquadFilter();
    tickFilter.type = 'bandpass';
    tickFilter.frequency.setValueAtTime(3400, now);
    tickFilter.Q.setValueAtTime(3.2, now);
    const tickGain = ctx.createGain();
    tickGain.gain.setValueAtTime(0.22, now);
    tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);
    tickSrc.connect(tickFilter);
    tickFilter.connect(tickGain);
    tickGain.connect(ctx.destination);
    tickSrc.start(now);

    // 2. Solid brass housing thud ("clack" ~14ms later)
    const clackTime = now + 0.014;
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, clackTime);
    osc.frequency.exponentialRampToValueAtTime(95, clackTime + 0.032);
    oscGain.gain.setValueAtTime(0.16, clackTime);
    oscGain.gain.exponentialRampToValueAtTime(0.0008, clackTime + 0.038);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(clackTime);
    osc.stop(clackTime + 0.042);

    // 3. Micro-snap high click at clack onset
    const snapLen = Math.floor(ctx.sampleRate * 0.014);
    const snapBuf = ctx.createBuffer(1, snapLen, ctx.sampleRate);
    const snapData = snapBuf.getChannelData(0);
    for (let i = 0; i < snapLen; i++) {
      snapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.0018));
    }
    const snapSrc = ctx.createBufferSource();
    snapSrc.buffer = snapBuf;
    const snapFilter = ctx.createBiquadFilter();
    snapFilter.type = 'highpass';
    snapFilter.frequency.setValueAtTime(1800, clackTime);
    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(0.14, clackTime);
    snapGain.gain.exponentialRampToValueAtTime(0.001, clackTime + 0.014);
    snapSrc.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(ctx.destination);
    snapSrc.start(clackTime);
  }
  playCurtainWhoosh() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.72;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }
}

/* ============================================================================
 * 2. Detailed 3D Glowing Fairy
 * ============================================================================ */
class Fairy {
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;

    this.light = new THREE.PointLight(0xffe7a3, 0, 5.5, 1.5);
    this.light.position.set(0, 0.05, 0.25);
    this.group.add(this.light);

    const haloTex = createGlowTexture('rgba(255, 248, 214, 0.92)', 'rgba(255, 180, 120, 0.34)');
    this.haloSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.85,
      })
    );
    this.haloSprite.scale.set(1.15, 1.15, 1);
    this.haloSprite.position.set(0, 0.04, -0.08);
    this.group.add(this.haloSprite);

    this.bodyGroup = new THREE.Group();
    this.group.add(this.bodyGroup);

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xffe4d6,
      roughness: 0.45,
      emissive: 0xffd2b8,
      emissiveIntensity: 0.35,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0xf7d07a,
      roughness: 0.35,
      metalness: 0.12,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.24,
    });
    const dressMat = new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      roughness: 0.3,
      metalness: 0.15,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.38,
      side: THREE.DoubleSide,
    });
    const sashMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      roughness: 0.25,
      emissive: 0xfde047,
      emissiveIntensity: 0.58,
    });

    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 0.155, 0);
    this.bodyGroup.add(this.headGroup);

    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.115, 28, 24), skinMat);
    headMesh.scale.set(1.02, 0.96, 0.96);
    this.headGroup.add(headMesh);

    const eyeMat = new THREE.MeshBasicMaterial({
      map: createEyeTexture(),
      transparent: true,
      depthWrite: false,
    });
    const eyeGeo = new THREE.PlaneGeometry(0.056, 0.062);
    this.eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    this.eyeL.position.set(-0.043, -0.005, 0.104);
    this.eyeL.rotation.y = -0.22;
    this.eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    this.eyeR.position.set(0.043, -0.005, 0.104);
    this.eyeR.rotation.y = 0.22;
    this.headGroup.add(this.eyeL, this.eyeR);

    const cheekMat = new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.48 });
    const cheekGeo = new THREE.CircleGeometry(0.022, 16);
    const cheekL = new THREE.Mesh(cheekGeo, cheekMat);
    cheekL.position.set(-0.065, -0.032, 0.092);
    cheekL.rotation.y = -0.45;
    const cheekR = new THREE.Mesh(cheekGeo, cheekMat);
    cheekR.position.set(0.065, -0.032, 0.092);
    cheekR.rotation.y = 0.45;
    this.headGroup.add(cheekL, cheekR);

    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.122, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat
    );
    hairCap.rotation.x = -0.24;
    hairCap.position.set(0, 0.015, -0.012);
    this.headGroup.add(hairCap);

    const bangL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), hairMat);
    bangL.scale.set(1.2, 0.72, 0.7);
    bangL.position.set(-0.048, 0.068, 0.075);
    bangL.rotation.z = 0.35;
    const bangR = new THREE.Mesh(new THREE.SphereGeometry(0.058, 16, 12), hairMat);
    bangR.scale.set(1.25, 0.72, 0.7);
    bangR.position.set(0.045, 0.068, 0.075);
    bangR.rotation.z = -0.35;
    this.headGroup.add(bangL, bangR);

    this.ponytail = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.17, 16), hairMat);
    this.ponytail.position.set(0, 0.09, -0.125);
    this.ponytail.rotation.x = -2.35;
    this.headGroup.add(this.ponytail);

    const clipStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), sashMat);
    clipStar.position.set(0.055, 0.092, 0.055);
    this.headGroup.add(clipStar);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.05, 0.11, 16), dressMat);
    torso.position.set(0, 0.01, 0);
    this.bodyGroup.add(torso);

    const sash = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.011, 10, 24), sashMat);
    sash.rotation.x = Math.PI / 2;
    sash.position.set(0, -0.028, 0);
    this.bodyGroup.add(sash);

    const petalGeo = new THREE.ConeGeometry(0.058, 0.14, 12, 1, true);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, dressMat);
      petal.position.set(Math.cos(angle) * 0.042, -0.082, Math.sin(angle) * 0.042);
      petal.rotation.z = Math.cos(angle) * 0.36;
      petal.rotation.x = -Math.sin(angle) * 0.36;
      petal.scale.set(1, 1, 0.55);
      this.bodyGroup.add(petal);
    }

    const legGeo = new THREE.CapsuleGeometry(0.016, 0.075, 6, 10);
    const legL = new THREE.Mesh(legGeo, skinMat);
    legL.position.set(-0.026, -0.145, 0.006);
    legL.rotation.x = 0.25;
    const legR = new THREE.Mesh(legGeo, skinMat);
    legR.position.set(0.026, -0.155, -0.01);
    legR.rotation.x = 0.35;
    this.bodyGroup.add(legL, legR);

    this.armL = new THREE.Group();
    this.armL.position.set(-0.052, 0.048, 0);
    const armLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.085, 6, 10), skinMat);
    armLMesh.position.set(-0.02, -0.045, 0.02);
    armLMesh.rotation.z = -0.35;
    armLMesh.rotation.x = -0.3;
    this.armL.add(armLMesh);
    this.bodyGroup.add(this.armL);

    this.armR = new THREE.Group();
    this.armR.position.set(0.052, 0.048, 0);
    const armRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.085, 6, 10), skinMat);
    armRMesh.position.set(0.02, -0.045, 0.02);
    armRMesh.rotation.z = 0.35;
    armRMesh.rotation.x = -0.35;
    this.armR.add(armRMesh);

    const wandStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.006, 0.19, 8),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfbbf24, emissiveIntensity: 0.4 })
    );
    wandStick.position.set(0.05, -0.055, 0.09);
    wandStick.rotation.x = Math.PI * 0.35;
    wandStick.rotation.z = -0.35;
    this.armR.add(wandStick);

    const wandStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), sashMat);
    wandStar.position.set(0.08, -0.01, 0.175);
    this.armR.add(wandStar);

    this.wandTipSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture('rgba(255,255,255,1)', 'rgba(253,224,71,0.55)'),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.wandTipSprite.scale.set(0.18, 0.18, 1);
    this.wandTipSprite.position.copy(wandStar.position);
    this.armR.add(this.wandTipSprite);
    this.bodyGroup.add(this.armR);

    const wingMat = new THREE.MeshStandardMaterial({
      map: createWingTexture(),
      transparent: true,
      alphaTest: 0.02,
      side: THREE.DoubleSide,
      roughness: 0.2,
      metalness: 0.25,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.55,
      depthWrite: false,
    });

    const upperWingGeo = new THREE.PlaneGeometry(0.27, 0.21);
    upperWingGeo.translate(0.135, 0.03, 0);
    const lowerWingGeo = new THREE.PlaneGeometry(0.19, 0.15);
    lowerWingGeo.translate(0.095, -0.02, 0);

    this.upperWingR = new THREE.Group();
    this.upperWingR.add(new THREE.Mesh(upperWingGeo, wingMat));
    this.upperWingR.position.set(0.022, 0.045, -0.04);
    this.upperWingR.rotation.set(0.15, -0.25, 0.22);

    this.upperWingL = new THREE.Group();
    const uwL = new THREE.Mesh(upperWingGeo, wingMat);
    uwL.scale.x = -1;
    this.upperWingL.add(uwL);
    this.upperWingL.position.set(-0.022, 0.045, -0.04);
    this.upperWingL.rotation.set(0.15, 0.25, -0.22);

    this.lowerWingR = new THREE.Group();
    this.lowerWingR.add(new THREE.Mesh(lowerWingGeo, wingMat));
    this.lowerWingR.position.set(0.02, -0.015, -0.042);
    this.lowerWingR.rotation.set(0.1, -0.2, -0.28);

    this.lowerWingL = new THREE.Group();
    const lwL = new THREE.Mesh(lowerWingGeo, wingMat);
    lwL.scale.x = -1;
    this.lowerWingL.add(lwL);
    this.lowerWingL.position.set(-0.02, -0.015, -0.042);
    this.lowerWingL.rotation.set(0.1, 0.2, 0.28);

    this.bodyGroup.add(this.upperWingR, this.upperWingL, this.lowerWingR, this.lowerWingL);

    this.maxDust = 180;
    this.dustPool = [];
    this.dustPositions = new Float32Array(this.maxDust * 3);
    this.dustColors = new Float32Array(this.maxDust * 3);
    for (let i = 0; i < this.maxDust; i++) {
      this.dustPool.push({
        alive: false,
        age: 0,
        life: 1,
        pos: new THREE.Vector3(0, -999, 0),
        vel: new THREE.Vector3(),
        color: new THREE.Color(0xfef08a),
      });
      this.dustPositions[i * 3 + 1] = -999;
    }

    this.dustGeometry = new THREE.BufferGeometry();
    this.dustGeometry.setAttribute('position', new THREE.BufferAttribute(this.dustPositions, 3));
    this.dustGeometry.setAttribute('color', new THREE.BufferAttribute(this.dustColors, 3));

    this.dustPoints = new THREE.Points(
      this.dustGeometry,
      new THREE.PointsMaterial({
        size: 0.095,
        map: createGlowTexture('rgba(255,255,255,1)', 'rgba(255,235,160,0.45)'),
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.dustPoints.frustumCulled = false;

    this.pose = 'fly';
    this.wingPhase = 0;
    this.blinkTimer = 2.4;
    this.prevPos = new THREE.Vector3();
    this.dustEmitAccum = 0;
    this.wandTipWorld = new THREE.Vector3();
  }

  setPose(pose) {
    this.pose = pose;
  }

  spawnBurst(worldPos, count = 22) {
    const palette = [0xfef08a, 0xbae6fd, 0xd8b4fe, 0xffffff];
    let spawned = 0;
    for (const p of this.dustPool) {
      if (!p.alive) {
        p.alive = true;
        p.age = 0;
        p.life = 0.55 + Math.random() * 0.55;
        p.pos.copy(worldPos);
        const theta = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.1;
        p.vel.set(Math.cos(theta) * speed, Math.sin(theta) * speed * 0.8 + 0.2, (Math.random() - 0.5) * 0.6);
        p.color.setHex(palette[Math.floor(Math.random() * palette.length)]);
        spawned++;
        if (spawned >= count) break;
      }
    }
  }

  emitDust(worldPos) {
    const palette = [0xfde68a, 0xa5f3fc, 0xe9d5ff];
    for (const p of this.dustPool) {
      if (!p.alive) {
        p.alive = true;
        p.age = 0;
        p.life = 0.45 + Math.random() * 0.45;
        p.pos.copy(worldPos).add(
          new THREE.Vector3((Math.random() - 0.5) * 0.08, (Math.random() - 0.5) * 0.08, (Math.random() - 0.5) * 0.05)
        );
        p.vel.set((Math.random() - 0.5) * 0.25, -0.12 - Math.random() * 0.18, (Math.random() - 0.5) * 0.15);
        p.color.setHex(palette[Math.floor(Math.random() * palette.length)]);
        return;
      }
    }
  }

  update(dt, elapsed) {
    const flapSpeed = this.pose === 'pull' || this.pose === 'lift' ? 48 : 34;
    this.wingPhase += dt * flapSpeed;

    const upperFlap = Math.sin(this.wingPhase) * 0.65;
    const lowerFlap = Math.sin(this.wingPhase - 0.45) * 0.52;
    this.upperWingR.rotation.y = -0.35 - upperFlap;
    this.upperWingL.rotation.y = 0.35 + upperFlap;
    this.lowerWingR.rotation.y = -0.28 - lowerFlap;
    this.lowerWingL.rotation.y = 0.28 + lowerFlap;

    this.bodyGroup.position.y = Math.sin(elapsed * 4.5) * 0.018;
    this.ponytail.rotation.x = -2.35 + Math.sin(elapsed * 6) * 0.12;

    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      if (this.blinkTimer > -0.11) {
        const s = Math.max(0.08, Math.abs(this.blinkTimer + 0.055) / 0.055);
        this.eyeL.scale.y = s;
        this.eyeR.scale.y = s;
      } else {
        this.eyeL.scale.y = 1;
        this.eyeR.scale.y = 1;
        this.blinkTimer = 2.2 + Math.random() * 2.4;
      }
    }

    if (this.pose === 'pull') {
      this.armL.rotation.x = THREE.MathUtils.lerp(this.armL.rotation.x, -1.15, dt * 10);
      this.armR.rotation.x = THREE.MathUtils.lerp(this.armR.rotation.x, -1.15, dt * 10);
      this.bodyGroup.rotation.x = THREE.MathUtils.lerp(this.bodyGroup.rotation.x, 0.22, dt * 8);
    } else if (this.pose === 'lift') {
      this.armL.rotation.x = THREE.MathUtils.lerp(this.armL.rotation.x, -1.35, dt * 10);
      this.armR.rotation.x = THREE.MathUtils.lerp(this.armR.rotation.x, -1.35, dt * 10);
      this.bodyGroup.rotation.x = THREE.MathUtils.lerp(this.bodyGroup.rotation.x, -0.18, dt * 8);
    } else if (this.pose === 'unhook') {
      this.armR.rotation.x = THREE.MathUtils.lerp(this.armR.rotation.x, -1.05, dt * 12);
      this.armL.rotation.x = THREE.MathUtils.lerp(this.armL.rotation.x, -0.35, dt * 10);
      this.bodyGroup.rotation.x = THREE.MathUtils.lerp(this.bodyGroup.rotation.x, -0.05, dt * 8);
    } else if (this.pose === 'wave') {
      this.armR.rotation.x = -0.9 + Math.sin(elapsed * 14) * 0.35;
      this.armL.rotation.x = THREE.MathUtils.lerp(this.armL.rotation.x, 0, dt * 8);
      this.bodyGroup.rotation.x = THREE.MathUtils.lerp(this.bodyGroup.rotation.x, 0, dt * 8);
    } else {
      this.armL.rotation.x = THREE.MathUtils.lerp(this.armL.rotation.x, 0, dt * 8);
      this.armR.rotation.x = THREE.MathUtils.lerp(this.armR.rotation.x, 0, dt * 8);
      this.bodyGroup.rotation.x = THREE.MathUtils.lerp(this.bodyGroup.rotation.x, 0.08, dt * 8);
    }

    const pulse = 0.9 + Math.sin(elapsed * 7) * 0.12;
    this.wandTipSprite.scale.set(0.18 * pulse, 0.18 * pulse, 1);
    this.haloSprite.scale.set(1.12 * pulse, 1.12 * pulse, 1);

    if (this.group.visible) {
      const moved = this.group.position.distanceTo(this.prevPos);
      this.dustEmitAccum += dt * 36 + moved * 26;
      while (this.dustEmitAccum >= 1) {
        this.wandTipSprite.getWorldPosition(this.wandTipWorld);
        this.emitDust(this.wandTipWorld);
        this.dustEmitAccum -= 1;
      }
      this.prevPos.copy(this.group.position);
    }

    for (let i = 0; i < this.maxDust; i++) {
      const p = this.dustPool[i];
      if (p.alive) {
        p.age += dt;
        if (p.age >= p.life) {
          p.alive = false;
          this.dustPositions[i * 3 + 1] = -999;
        } else {
          p.pos.addScaledVector(p.vel, dt);
          p.vel.y -= 0.18 * dt;
          const fade = 1 - p.age / p.life;
          this.dustPositions[i * 3] = p.pos.x;
          this.dustPositions[i * 3 + 1] = p.pos.y;
          this.dustPositions[i * 3 + 2] = p.pos.z;
          this.dustColors[i * 3] = p.color.r * fade;
          this.dustColors[i * 3 + 1] = p.color.g * fade;
          this.dustColors[i * 3 + 2] = p.color.b * fade;
        }
      }
    }
    this.dustGeometry.attributes.position.needsUpdate = true;
    this.dustGeometry.attributes.color.needsUpdate = true;
  }
}

/* ============================================================================
 * 3. 3D Paper Curtain Cloth Physics (#F1ECE1)
 * ============================================================================ */
class CurtainCloth {
  constructor(width, height, texture) {
    this.cols = 44;
    this.rows = 30;
    this.width = width;
    this.height = height;
    this.count = (this.cols + 1) * (this.rows + 1);

    this.pos = new Float32Array(this.count * 3);
    this.prev = new Float32Array(this.count * 3);
    this.rest = new Float32Array(this.count * 3);
    this.pinned = new Uint8Array(this.count);
    this.constraints = [];

    this.geometry = new THREE.PlaneGeometry(width, height, this.cols, this.rows);
    this.initVertices();
    this.buildConstraints();

    this.material = new THREE.MeshStandardMaterial({
      map: texture,
      color: 0xffffff,
      emissive: 0xf1ece1,
      emissiveIntensity: 0.3,
      roughness: 0.74,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.visible = false;
    this.state = 'up';
    this.releaseProgress = 0;
    this.raiseProgress = 0;
    this.simTime = 0;
    this.fallFrames = [];
    this.raiseFrameIdx = 0;
  }

  idx(c, r) {
    return r * (this.cols + 1) + c;
  }

  initVertices() {
    const posAttr = this.geometry.attributes.position;
    for (let i = 0; i < this.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      this.pos[i * 3] = x;
      this.pos[i * 3 + 1] = y;
      this.pos[i * 3 + 2] = 0;
      this.prev[i * 3] = x;
      this.prev[i * 3 + 1] = y;
      this.prev[i * 3 + 2] = 0;
      this.rest[i * 3] = x;
      this.rest[i * 3 + 1] = y;
      this.rest[i * 3 + 2] = 0;
      this.pinned[i] = 1;
    }
  }

  buildConstraints() {
    this.constraints.length = 0;
    const dx = this.width / this.cols;
    const dy = this.height / this.rows;
    const diag = Math.hypot(dx, dy);
    for (let r = 0; r <= this.rows; r++) {
      for (let c = 0; c <= this.cols; c++) {
        const i = this.idx(c, r);
        if (c < this.cols) this.constraints.push({ a: i, b: this.idx(c + 1, r), rest: dx });
        if (r < this.rows) this.constraints.push({ a: i, b: this.idx(c, r + 1), rest: dy });
        if (c < this.cols && r < this.rows) {
          this.constraints.push({ a: i, b: this.idx(c + 1, r + 1), rest: diag });
          this.constraints.push({ a: this.idx(c + 1, r), b: this.idx(c, r + 1), rest: diag });
        }
      }
    }
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    const newGeo = new THREE.PlaneGeometry(width, height, this.cols, this.rows);
    const newPos = newGeo.attributes.position;
    for (let i = 0; i < this.count; i++) {
      const rx = newPos.getX(i);
      const ry = newPos.getY(i);
      this.rest[i * 3] = rx;
      this.rest[i * 3 + 1] = ry;
      this.rest[i * 3 + 2] = 0;
      if (this.state === 'up') {
        this.pos[i * 3] = rx;
        this.pos[i * 3 + 1] = ry;
        this.pos[i * 3 + 2] = 0;
        this.prev[i * 3] = rx;
        this.prev[i * 3 + 1] = ry;
        this.prev[i * 3 + 2] = 0;
      }
    }
    newGeo.dispose();
    this.buildConstraints();
    this.syncGeometry();
  }

  showTaut() {
    this.state = 'up';
    this.mesh.visible = true;
    for (let i = 0; i < this.count; i++) {
      this.pos[i * 3] = this.rest[i * 3];
      this.pos[i * 3 + 1] = this.rest[i * 3 + 1];
      this.pos[i * 3 + 2] = 0;
      this.prev[i * 3] = this.rest[i * 3];
      this.prev[i * 3 + 1] = this.rest[i * 3 + 1];
      this.prev[i * 3 + 2] = 0;
      this.pinned[i] = 1;
    }
    this.syncGeometry();
  }

  startFall() {
    this.mesh.visible = true;
    this.state = 'falling';
    this.releaseProgress = 0;
    this.simTime = 0;
    this.fallFrames = [];
    for (let r = 0; r <= this.rows; r++) {
      for (let c = 0; c <= this.cols; c++) {
        const i = this.idx(c, r);
        this.pos[i * 3] = this.rest[i * 3];
        this.pos[i * 3 + 1] = this.rest[i * 3 + 1];
        this.pos[i * 3 + 2] = 0;
        this.prev[i * 3] = this.rest[i * 3];
        this.prev[i * 3 + 1] = this.rest[i * 3 + 1];
        this.prev[i * 3 + 2] = 0;
        this.pinned[i] = r === 0 ? 1 : 0;
      }
    }
    this.fallFrames.push(new Float32Array(this.pos));
    this.syncGeometry();
  }

  prebakeFallIfEmpty() {
    if (this.fallFrames.length > 0) return;
    this.startFall();
    let guard = 0;
    while (this.state === 'falling' && guard < 120) {
      this.update(1 / 60);
      guard++;
    }
    this.mesh.visible = false;
  }

  startRaise() {
    this.prebakeFallIfEmpty();
    this.mesh.visible = true;
    this.state = 'raising';
    this.raiseProgress = 0;
    this.simTime = 0;
    this.raiseFrameIdx = this.fallFrames.length - 1;
    if (this.raiseFrameIdx >= 0) {
      this.pos.set(this.fallFrames[this.raiseFrameIdx]);
      this.syncGeometry();
    }
  }

  snapUp() {
    this.showTaut();
    this.mesh.visible = false;
  }

  getTopCenterWorld() {
    const i = this.idx(Math.floor(this.cols / 2), 0);
    return new THREE.Vector3(this.pos[i * 3], this.pos[i * 3 + 1], this.pos[i * 3 + 2]);
  }

  isDoneFalling() {
    return this.state === 'down';
  }

  isDoneRaising() {
    return this.state === 'up';
  }

  update(dt) {
    if (this.state === 'up' || this.state === 'down') return;
    const clampedDt = Math.min(dt, 0.025);
    this.simTime += clampedDt;

    if (this.state === 'falling') {
      this.releaseProgress = Math.min(1, this.releaseProgress + clampedDt / 0.38);
      const halfCols = this.cols / 2;
      const releasedRadius = this.releaseProgress * (halfCols + 1);
      for (let c = 0; c <= this.cols; c++) {
        const i = this.idx(c, 0);
        if (Math.abs(c - halfCols) <= releasedRadius && this.pinned[i] === 1) {
          this.pinned[i] = 0;
          this.prev[i * 3 + 2] = -Math.sin(c * 0.65) * 0.028;
        }
      }
      this.stepPhysics(clampedDt, -13.5, true);
      this.fallFrames.push(new Float32Array(this.pos));
      let maxTopY = -Infinity;
      for (let c = 0; c <= this.cols; c++) {
        const y = this.pos[this.idx(c, 0) * 3 + 1];
        if (y > maxTopY) maxTopY = y;
      }
      if (maxTopY < -this.height * 0.56) {
        this.state = 'down';
        this.mesh.visible = false;
      }
    } else if (this.state === 'raising') {
      // Smooth symmetric full-width 3D curtain rise (mirroring the fall without edge gaps)
      const totalFrames = this.fallFrames.length;
      if (totalFrames === 0) {
        this.snapUp();
        return;
      }
      this.raiseProgress = Math.min(1, this.raiseProgress + clampedDt / 1.05);
      const eased =
        this.raiseProgress < 0.5
          ? 4 * this.raiseProgress * this.raiseProgress * this.raiseProgress
          : 1 - Math.pow(-2 * this.raiseProgress + 2, 3) / 2;
      const floatIdx = (1 - eased) * (totalFrames - 1);
      const i0 = Math.floor(floatIdx);
      const i1 = Math.min(totalFrames - 1, i0 + 1);
      const alpha = floatIdx - i0;
      const f0 = this.fallFrames[i0];
      const f1 = this.fallFrames[i1];
      // Keep both left and right edges full-width while preserving 3D folds
      const xRestore = 0.5 + 0.5 * Math.min(1, eased * 1.4);
      for (let i = 0; i < this.count; i++) {
        const i3 = i * 3;
        const rx = f0[i3] + (f1[i3] - f0[i3]) * alpha;
        const ry = f0[i3 + 1] + (f1[i3 + 1] - f0[i3 + 1]) * alpha;
        const rz = f0[i3 + 2] + (f1[i3 + 2] - f0[i3 + 2]) * alpha;
        this.pos[i3] = rx + (this.rest[i3] - rx) * xRestore;
        this.pos[i3 + 1] = ry;
        this.pos[i3 + 2] = rz * (1 - eased * 0.25);
      }
      if (this.raiseProgress >= 1) {
        this.snapUp();
      }
    }
    this.syncGeometry();
  }

  stepPhysics(dt, gravity, withBillow) {
    const damping = 0.986;
    const dtSq = dt * dt;
    for (let i = 0; i < this.count; i++) {
      if (this.pinned[i]) continue;
      const i3 = i * 3;
      const x = this.pos[i3];
      const y = this.pos[i3 + 1];
      const z = this.pos[i3 + 2];
      const vx = (x - this.prev[i3]) * damping;
      const vy = (y - this.prev[i3 + 1]) * damping;
      const vz = (z - this.prev[i3 + 2]) * damping;
      this.prev[i3] = x;
      this.prev[i3 + 1] = y;
      this.prev[i3 + 2] = z;
      let az = 0;
      let ax = 0;
      if (withBillow) {
        az = Math.sin(x * 1.4 + this.simTime * 5.2) * 2.2 + Math.cos(y * 1.8 - this.simTime * 3.8) * 1.4;
        ax = Math.sin(y * 1.3 + this.simTime * 3.1) * 0.45;
      }
      this.pos[i3] = x + vx + ax * dtSq;
      this.pos[i3 + 1] = y + vy + gravity * dtSq;
      this.pos[i3 + 2] = z + vz + az * dtSq;
    }

    for (let iter = 0; iter < 6; iter++) {
      for (let k = 0; k < this.constraints.length; k++) {
        const c = this.constraints[k];
        const a3 = c.a * 3;
        const b3 = c.b * 3;
        const dx = this.pos[b3] - this.pos[a3];
        const dy = this.pos[b3 + 1] - this.pos[a3 + 1];
        const dz = this.pos[b3 + 2] - this.pos[a3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.0001;
        const diff = (dist - c.rest) / dist;
        const pa = this.pinned[c.a] === 1;
        const pb = this.pinned[c.b] === 1;
        if (pa && pb) continue;
        if (pa) {
          this.pos[b3] -= dx * diff;
          this.pos[b3 + 1] -= dy * diff;
          this.pos[b3 + 2] -= dz * diff;
        } else if (pb) {
          this.pos[a3] += dx * diff;
          this.pos[a3 + 1] += dy * diff;
          this.pos[a3 + 2] += dz * diff;
        } else {
          const half = 0.5 * diff;
          this.pos[a3] += dx * half;
          this.pos[a3 + 1] += dy * half;
          this.pos[a3 + 2] += dz * half;
          this.pos[b3] -= dx * half;
          this.pos[b3 + 1] -= dy * half;
          this.pos[b3 + 2] -= dz * half;
        }
      }
    }
  }

  syncGeometry() {
    const posAttr = this.geometry.attributes.position;
    posAttr.array.set(this.pos);
    posAttr.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }
}

/* ============================================================================
 * 4. Pull-Cord Rope
 * ============================================================================ */
class PullCordRope {
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.nodeCount = 12;
    this.nodes = [];
    this.prevNodes = [];
    for (let i = 0; i < this.nodeCount; i++) {
      this.nodes.push(new THREE.Vector3());
      this.prevNodes.push(new THREE.Vector3());
    }
    this.anchor = new THREE.Vector3();

    this.cordMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(this.nodes), 20, 0.011, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.65,
        metalness: 0.1,
        emissive: 0x334155,
        emissiveIntensity: 0.18,
      })
    );
    this.group.add(this.cordMesh);

    this.handleGroup = new THREE.Group();
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.022, 0.026, 14),
      new THREE.MeshStandardMaterial({ color: 0xff5e1a, roughness: 0.25, metalness: 0.75, emissive: 0xff4a00, emissiveIntensity: 0.25 })
    );
    collar.position.y = -0.012;
    const acorn = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 18, 16),
      new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.25, metalness: 0.1, emissive: 0xfef3c7, emissiveIntensity: 0.22 })
    );
    acorn.scale.set(0.85, 1.25, 0.85);
    acorn.position.y = -0.048;
    this.handleGroup.add(collar, acorn);
    this.group.add(this.handleGroup);

    this.currentLen = 0;
    this.targetLen = 0;
    this.grabbed = false;
    this.grabPos = new THREE.Vector3();
  }

  setAnchor(worldPos) {
    this.anchor.copy(worldPos);
    if (!this.group.visible) {
      for (let i = 0; i < this.nodeCount; i++) {
        this.nodes[i].copy(worldPos);
        this.prevNodes[i].copy(worldPos);
      }
    }
  }

  drop(length = 0.92) {
    this.targetLen = length;
    this.currentLen = 0.04;
    this.grabbed = false;
    this.group.visible = true;
    for (let i = 0; i < this.nodeCount; i++) {
      const p = this.anchor.clone().add(new THREE.Vector3(0, -i * 0.005, 0));
      this.nodes[i].copy(p);
      this.prevNodes[i].copy(p).add(new THREE.Vector3(-0.003 * i, 0, 0));
    }
  }

  retract() {
    this.grabbed = false;
    this.targetLen = 0;
  }

  grab(worldPos) {
    this.grabbed = true;
    this.grabPos.copy(worldPos);
  }

  release() {
    this.grabbed = false;
  }

  update(dt) {
    if (!this.group.visible) return;
    const clampedDt = Math.min(dt, 0.025);
    this.currentLen = THREE.MathUtils.lerp(this.currentLen, this.targetLen, clampedDt * 8.5);
    if (this.targetLen === 0 && this.currentLen < 0.055) {
      this.group.visible = false;
      return;
    }

    const segLen = Math.max(0.002, this.currentLen / (this.nodeCount - 1));
    const damping = 0.94;
    const gravity = -18 * clampedDt * clampedDt;

    for (let i = 1; i < this.nodeCount; i++) {
      const cur = this.nodes[i];
      const prev = this.prevNodes[i];
      const vx = (cur.x - prev.x) * damping;
      const vy = (cur.y - prev.y) * damping;
      const vz = (cur.z - prev.z) * damping;
      prev.copy(cur);
      cur.x += vx;
      cur.y += vy + gravity;
      cur.z += vz;
    }

    for (let iter = 0; iter < 8; iter++) {
      this.nodes[0].copy(this.anchor);
      if (this.grabbed) this.nodes[this.nodeCount - 1].copy(this.grabPos);
      for (let i = 0; i < this.nodeCount - 1; i++) {
        const a = this.nodes[i];
        const b = this.nodes[i + 1];
        const diff = new THREE.Vector3().subVectors(b, a);
        const dist = diff.length() || 0.0001;
        const err = (dist - segLen) / dist;
        if (i === 0) b.addScaledVector(diff, -err);
        else if (this.grabbed && i + 1 === this.nodeCount - 1) a.addScaledVector(diff, err);
        else {
          a.addScaledVector(diff, err * 0.5);
          b.addScaledVector(diff, -err * 0.5);
        }
      }
    }

    const newGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(this.nodes), 20, 0.011, 8, false);
    this.cordMesh.geometry.dispose();
    this.cordMesh.geometry = newGeo;

    const tip = this.nodes[this.nodeCount - 1];
    const above = this.nodes[this.nodeCount - 2];
    this.handleGroup.position.copy(tip);
    const dir = new THREE.Vector3().subVectors(tip, above).normalize();
    if (dir.lengthSq() > 0.001) {
      this.handleGroup.quaternion.slerp(
        new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir),
        clampedDt * 18
      );
    }
  }
}

/* ============================================================================
 * 5. Bootstrap onto ak4cse Site
 * ============================================================================ */
function initFairyTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const root = document.documentElement;
  const soundFX = new SoundFX();

  // Create overlay DOM elements cleanly
  const lightBloom = document.createElement('div');
  lightBloom.className = 'fairy-light-bloom';
  lightBloom.setAttribute('aria-hidden', 'true');
  document.body.prepend(lightBloom);

  const curtainCanvas = document.createElement('canvas');
  curtainCanvas.id = 'fairy-curtain-canvas';
  curtainCanvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(curtainCanvas);

  const stageCanvas = document.createElement('canvas');
  stageCanvas.id = 'fairy-stage-canvas';
  stageCanvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(stageCanvas);

  // Camera
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 40);
  camera.position.set(0, 0, 7.5);
  function getViewSizeAtZ0() {
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const height = 2 * Math.tan(vFov / 2) * camera.position.z;
    return { width: height * camera.aspect, height };
  }

  // Curtain Renderer (behind site text)
  const curtainRenderer = new THREE.WebGLRenderer({ canvas: curtainCanvas, antialias: true, alpha: true });
  curtainRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  curtainRenderer.setSize(window.innerWidth, window.innerHeight);

  const curtainScene = new THREE.Scene();
  const curtainAmbient = new THREE.AmbientLight(0xffffff, 1.35);
  const curtainKey = new THREE.DirectionalLight(0xfffaf0, 0.7);
  curtainKey.position.set(2.5, 4.5, 5.5);
  curtainScene.add(curtainAmbient, curtainKey);

  const vs0 = getViewSizeAtZ0();
  const curtain = new CurtainCloth(vs0.width, vs0.height, createPaperCurtainTexture());
  curtainScene.add(curtain.mesh);

  // Fairy + Rope Renderer (above site text)
  const stageRenderer = new THREE.WebGLRenderer({ canvas: stageCanvas, antialias: true, alpha: true });
  stageRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stageRenderer.setSize(window.innerWidth, window.innerHeight);
  stageRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  stageRenderer.toneMappingExposure = 1.08;

  const stageScene = new THREE.Scene();
  const stageAmbient = new THREE.AmbientLight(0xffffff, 0.85);
  const stageKey = new THREE.DirectionalLight(0xfffaf0, 0.9);
  stageKey.position.set(2.5, 4.5, 5.5);
  const stageRim = new THREE.DirectionalLight(0xc7d2fe, 0.35);
  stageRim.position.set(-4, -2, 3);
  stageScene.add(stageAmbient, stageKey, stageRim);

  const rope = new PullCordRope();
  stageScene.add(rope.group);

  const fairy = new Fairy();
  stageScene.add(fairy.group);
  stageScene.add(fairy.dustPoints);

  function getToggleAnchorWorld() {
    const rect = toggleBtn.getBoundingClientRect();
    const px = rect.left + rect.width / 2;
    const py = rect.bottom + 2;
    const ndcX = (px / window.innerWidth) * 2 - 1;
    const ndcY = -(py / window.innerHeight) * 2 + 1;
    const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
    const dir = vec.sub(camera.position).normalize();
    const dist = (0.28 - camera.position.z) / dir.z;
    return camera.position.clone().addScaledVector(dir, dist);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    curtainRenderer.setSize(window.innerWidth, window.innerHeight);
    stageRenderer.setSize(window.innerWidth, window.innerHeight);
    const vs = getViewSizeAtZ0();
    curtain.resize(vs.width, vs.height);
    rope.setAnchor(getToggleAnchorWorld());
  });

  // State machine
  let phase = 'idle';
  let phaseTime = 0;
  let running = false;
  let rafId = 0;

  const flightStart = new THREE.Vector3();
  const flightCtrl = new THREE.Vector3();
  const flightEnd = new THREE.Vector3();
  const tmpVec = new THREE.Vector3();

  function setFlight(from, ctrl, to) {
    flightStart.copy(from);
    flightCtrl.copy(ctrl);
    flightEnd.copy(to);
  }
  function evalBezier(t, out) {
    const u = 1 - t;
    out.set(0, 0, 0);
    out.addScaledVector(flightStart, u * u);
    out.addScaledVector(flightCtrl, 2 * u * t);
    out.addScaledVector(flightEnd, t * t);
    return out;
  }
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function setLightLevel(lvl) {
    const c = Math.max(0, Math.min(1, lvl));
    root.style.setProperty('--fairy-room-light', c.toFixed(4));
  }

  // Initialize room light level according to initial theme
  if (root.getAttribute('data-theme') === 'dark') {
    setLightLevel(1);
  } else {
    setLightLevel(0);
  }

  // Warm up WebGL shaders & textures on load so the very 1st toggle has zero stutter
  rope.setAnchor(getToggleAnchorWorld());
  curtainRenderer.compile(curtainScene, camera);
  stageRenderer.compile(stageScene, camera);
  curtainRenderer.render(curtainScene, camera);
  stageRenderer.render(stageScene, camera);

  function startLoop() {
    if (running) return;
    running = true;
    let lastTime = performance.now();
    const tick = (now) => {
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now / 1000;
      phaseTime += dt;
      const vs = getViewSizeAtZ0();

      switch (phase) {
        case 'toDark_enter': {
          const t = Math.min(1, phaseTime / 0.95);
          evalBezier(easeInOutCubic(t), tmpVec);
          fairy.group.position.copy(tmpVec);
          fairy.group.rotation.y = THREE.MathUtils.lerp(0.6, 0, t);
          if (t >= 1) {
            phase = 'toDark_unhook';
            phaseTime = 0;
            fairy.setPose('unhook');
            fairy.spawnBurst(fairy.group.position, 24);
          }
          break;
        }
        case 'toDark_unhook': {
          if (phaseTime >= 0.24) {
            curtain.startFall();
            soundFX.playCurtainWhoosh();
            phase = 'toDark_curtainFall';
            phaseTime = 0;
            fairy.setPose('fly');
          }
          break;
        }
        case 'toDark_curtainFall': {
          fairy.group.position.y = THREE.MathUtils.lerp(fairy.group.position.y, vs.height * 0.36, dt * 3);
          if (phaseTime > 0.28) {
            root.classList.add('fairy-curtain-down');
          }
          if (curtain.isDoneFalling() || phaseTime > 1.25) {
            root.classList.add('fairy-curtain-down');
            const handleTarget = getToggleAnchorWorld().add(new THREE.Vector3(0, -0.92, 0.14));
            setFlight(
              fairy.group.position.clone(),
              new THREE.Vector3(handleTarget.x * 0.45, vs.height * 0.12, 0.7),
              handleTarget
            );
            phase = 'toDark_flyToRope';
            phaseTime = 0;
          }
          break;
        }
        case 'toDark_flyToRope': {
          const t = Math.min(1, phaseTime / 0.85);
          evalBezier(easeInOutCubic(t), tmpVec);
          fairy.group.position.copy(tmpVec);
          fairy.group.rotation.y = THREE.MathUtils.lerp(0.4, -0.2, t);
          if (t >= 1) {
            phase = 'toDark_pullRope';
            phaseTime = 0;
            fairy.setPose('pull');
          }
          break;
        }
        case 'toDark_pullRope': {
          const t = Math.min(1, phaseTime / 0.45);
          const pullEase = Math.sin(t * Math.PI * 0.5);
          const grabPt = getToggleAnchorWorld().add(new THREE.Vector3(0, -0.92 - pullEase * 0.44, 0.02));
          rope.grab(grabPt);
          fairy.group.position.set(grabPt.x, grabPt.y + 0.06, grabPt.z + 0.12);
          if (t >= 1) {
            rope.release();
            soundFX.playSwitchClick();
            fairy.spawnBurst(grabPt, 20);
            if (window.__AK4CSE_APPLY_THEME__) window.__AK4CSE_APPLY_THEME__(true);
            try { localStorage.setItem('ak4cse-theme', 'dark'); } catch (e) {}
            root.classList.remove('fairy-curtain-down');
            root.classList.add('fairy-lighting');
            phase = 'toDark_flickerOn';
            phaseTime = 0;
            fairy.setPose('wave');
          }
          break;
        }
        case 'toDark_flickerOn': {
          setLightLevel(sampleFlickerOnCurve(phaseTime));
          if (phaseTime >= 0.68) {
            rope.retract();
            const start = fairy.group.position.clone();
            setFlight(
              start,
              new THREE.Vector3(start.x + 0.8, start.y + 0.7, 0.8),
              new THREE.Vector3(vs.width * 0.62, vs.height * 0.55, 0.6)
            );
            fairy.setPose('fly');
            phase = 'toDark_exit';
            phaseTime = 0;
          }
          break;
        }
        case 'toDark_exit': {
          const t = Math.min(1, phaseTime / 0.75);
          evalBezier(easeInOutCubic(t), tmpVec);
          fairy.group.position.copy(tmpVec);
          fairy.light.intensity = 2.4 * (1 - t);
          if (t >= 1) {
            fairy.group.visible = false;
            root.classList.remove('fairy-lighting');
            phase = 'idle';
            toggleBtn.disabled = false;
            running = false;
            cancelAnimationFrame(rafId);
          }
          break;
        }

        // --- Dark -> Light ---
        case 'toLight_enterToRope': {
          const t = Math.min(1, phaseTime / 0.8);
          evalBezier(easeInOutCubic(t), tmpVec);
          fairy.group.position.copy(tmpVec);
          fairy.group.rotation.y = THREE.MathUtils.lerp(-0.5, -0.15, t);
          if (t >= 1) {
            phase = 'toLight_pullRope';
            phaseTime = 0;
            fairy.setPose('pull');
          }
          break;
        }
        case 'toLight_pullRope': {
          const t = Math.min(1, phaseTime / 0.42);
          const pullEase = Math.sin(t * Math.PI * 0.5);
          const grabPt = getToggleAnchorWorld().add(new THREE.Vector3(0, -0.92 - pullEase * 0.42, 0.02));
          rope.grab(grabPt);
          fairy.group.position.set(grabPt.x, grabPt.y + 0.06, grabPt.z + 0.12);
          if (t >= 1) {
            rope.release();
            rope.retract();
            soundFX.playSwitchClick();
            root.classList.add('fairy-lighting');
            phase = 'toLight_flickerOff';
            phaseTime = 0;
            fairy.setPose('fly');
          }
          break;
        }
        case 'toLight_flickerOff': {
          setLightLevel(sampleFlickerOffCurve(phaseTime));
          if (phaseTime >= 0.34) {
            const start = fairy.group.position.clone();
            setFlight(
              start,
              new THREE.Vector3(start.x * 0.35, -vs.height * 0.15, 0.75),
              new THREE.Vector3(0, -vs.height * 0.46, 0.35)
            );
            phase = 'toLight_flyToBottom';
            phaseTime = 0;
          }
          break;
        }
        case 'toLight_flyToBottom': {
          const t = Math.min(1, phaseTime / 0.78);
          evalBezier(easeInOutCubic(t), tmpVec);
          fairy.group.position.copy(tmpVec);
          fairy.group.rotation.y = THREE.MathUtils.lerp(-0.2, 0, t);
          if (t >= 1) {
            // Restore dark-ink light-mode text right as the cream curtain rises behind it
            if (window.__AK4CSE_APPLY_THEME__) window.__AK4CSE_APPLY_THEME__(false);
            try { localStorage.setItem('ak4cse-theme', 'light'); } catch (e) {}
            root.classList.remove('fairy-lighting');
            root.classList.add('fairy-curtain-rising', 'fairy-curtain-down');
            curtain.startRaise();
            soundFX.playCurtainWhoosh();
            fairy.setPose('lift');
            phase = 'toLight_raiseCurtain';
            phaseTime = 0;
          }
          break;
        }
        case 'toLight_raiseCurtain': {
          const topCenter = curtain.getTopCenterWorld();
          fairy.group.position.set(topCenter.x, topCenter.y + 0.14, topCenter.z + 0.32);
          if (curtain.isDoneRaising() || phaseTime > 1.55) {
            curtain.snapUp();
            root.classList.remove('fairy-dark-bg', 'fairy-lighting', 'fairy-curtain-rising', 'fairy-curtain-down');
            setLightLevel(0);
            fairy.spawnBurst(fairy.group.position, 22);
            const start = fairy.group.position.clone();
            setFlight(
              start,
              new THREE.Vector3(-vs.width * 0.25, vs.height * 0.58, 0.75),
              new THREE.Vector3(-vs.width * 0.6, vs.height * 0.52, 0.6)
            );
            fairy.setPose('wave');
            phase = 'toLight_exit';
            phaseTime = 0;
          }
          break;
        }
        case 'toLight_exit': {
          const t = Math.min(1, phaseTime / 0.75);
          evalBezier(easeInOutCubic(t), tmpVec);
          fairy.group.position.copy(tmpVec);
          fairy.light.intensity = 2.4 * (1 - t);
          if (t >= 1) {
            fairy.group.visible = false;
            phase = 'idle';
            toggleBtn.disabled = false;
            running = false;
            cancelAnimationFrame(rafId);
          }
          break;
        }
      }

      curtain.update(dt);
      rope.update(dt);
      fairy.update(dt, elapsed);

      curtainRenderer.render(curtainScene, camera);
      stageRenderer.render(stageScene, camera);
    };
    rafId = requestAnimationFrame(tick);
  }

  window.__AK4CSE_FAIRY_THEME__ = true;

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (phase !== 'idle') return;
    const isCurrentlyDark = root.getAttribute('data-theme') === 'dark';

    if (!isCurrentlyDark) {
      // Light -> Dark: show #F1ECE1 3D curtain, reveal #12120E body behind it, keep full brightness!
      phase = 'toDark_enter';
      phaseTime = 0;
      toggleBtn.disabled = true;
      curtain.showTaut();
      root.classList.add('fairy-dark-bg');

      const anchor = getToggleAnchorWorld();
      rope.setAnchor(anchor);
      rope.drop(0.92);

      const vs = getViewSizeAtZ0();
      const start = new THREE.Vector3(-vs.width * 0.58, vs.height * 0.42, 0.55);
      fairy.group.position.copy(start);
      fairy.prevPos.copy(start);
      fairy.group.visible = true;
      fairy.light.intensity = 2.4;
      fairy.setPose('fly');
      setFlight(start, new THREE.Vector3(-vs.width * 0.22, vs.height * 0.26, 0.75), new THREE.Vector3(0, vs.height * 0.43, 0.42));
      soundFX.playChime();
      startLoop();
    } else {
      // Dark -> Light
      phase = 'toLight_enterToRope';
      phaseTime = 0;
      toggleBtn.disabled = true;

      const anchor = getToggleAnchorWorld();
      rope.setAnchor(anchor);
      rope.drop(0.92);

      const vs = getViewSizeAtZ0();
      const start = new THREE.Vector3(vs.width * 0.55, vs.height * 0.35, 0.55);
      fairy.group.position.copy(start);
      fairy.prevPos.copy(start);
      fairy.group.visible = true;
      fairy.light.intensity = 2.4;
      fairy.setPose('fly');
      setFlight(
        start,
        new THREE.Vector3(vs.width * 0.36, vs.height * 0.15, 0.72),
        anchor.clone().add(new THREE.Vector3(0, -0.92, 0.14))
      );
      soundFX.playChime();
      startLoop();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFairyTheme);
} else {
  initFairyTheme();
}
