import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const rand = (() => { let s = 99; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const canvasTex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export function criarCena(canvas) {
  const cel = matchMedia('(pointer: coarse)').matches; const r = new THREE.WebGLRenderer({ canvas, antialias: !cel, powerPreference: 'high-performance' });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.95; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const s = new THREE.Scene(); s.background = new THREE.Color(0x05070b); s.fog = new THREE.Fog(0x05070b, 140, 330);
  const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.24;

  const key = new THREE.SpotLight(0xffecd6, 3500, 160, 0.62, 0.6, 1.75); key.position.set(16, 56, 42); key.castShadow = true;
  key.shadow.mapSize.set(cel ? 1024 : 2048, cel ? 1024 : 2048); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.05; key.shadow.camera.near = 20; key.shadow.camera.far = 130; key.shadow.radius = 3;
  const rimA = new THREE.DirectionalLight(0x7fa8ff, 1.7); rimA.position.set(-40, 34, -46);
  const rimB = new THREE.DirectionalLight(0xffb27a, 1.1); rimB.position.set(46, 26, -40);
  s.add(key, key.target, rimA, rimB, new THREE.HemisphereLight(0x8fa3c4, 0x2a2119, 0.35));

  // lona
  const lona = canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#66707e'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${rand() > 0.5 ? '20,24,32' : '235,238,245'},${rand() * 0.05})`; const a = rand() * 60 + 4; c.fillRect(rand() * w, rand() * h, a, rand() * 3 + 1); }
    for (let i = 0; i < 26; i++) { const x = rand() * w, y = rand() * h, q = 20 + rand() * 90, g = c.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, `rgba(40,34,34,${0.05 + rand() * 0.1})`); g.addColorStop(1, 'rgba(40,34,34,0)'); c.fillStyle = g; c.fillRect(x - q, y - q, q * 2, q * 2); }
    c.strokeStyle = 'rgba(20,40,90,.55)'; c.lineWidth = 16; c.beginPath(); c.arc(w / 2, h / 2, 210, 0, 7); c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(w / 2, h / 2, 180, 0, 7); c.stroke();
  });
  const RX = 92, RZ = 40;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(RX * 2, 1.2, RZ * 2), [0, 1, 2, 3, 4, 5].map((i) => (i === 2 ? new THREE.MeshStandardMaterial({ map: lona, roughness: 0.93 }) : new THREE.MeshStandardMaterial({ color: 0x0e1a33, roughness: 0.85 }))));
  floor.position.y = -0.6; floor.receiveShadow = true; s.add(floor);
  const saia = new THREE.Mesh(new THREE.BoxGeometry(RX * 2 - 1, 9, RZ * 2 - 1), new THREE.MeshStandardMaterial({ color: 0x0b1328, roughness: 0.95 })); saia.position.y = -5.7; s.add(saia);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(900, 500), new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.6 })); chao.rotation.x = -Math.PI / 2; chao.position.y = -10.2; s.add(chao);

  // postes e cordas (as da frente ficam de fora para não tampar a luta)
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa4b2, metalness: 0.9, roughness: 0.35 }), pad = [0xb01818, 0x1d3f9e];
  [[-1, -1], [1, -1]].forEach(([a, b], i) => {
    const x = a * (RX - 5), z = b * (RZ - 5);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 16, 20), metal); p.position.set(x, 8, z); s.add(p);
    const q = new THREE.Mesh(new THREE.BoxGeometry(2.6, 11.5, 2.6), new THREE.MeshPhysicalMaterial({ color: pad[i], roughness: 0.45, clearcoat: 0.3 })); q.position.set(x - a * 1.4, 7.4, z + 1.4); q.castShadow = true; s.add(q);
  });
  const rope = (a, b, y, cor) => {
    const m = a.clone().lerp(b, 0.5); m.y -= 0.35;
    const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m, b]), 30, 0.24, 10), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.55 })); t.castShadow = true; s.add(t);
  };
  [[4.4, 0xb01818], [7.4, 0xe8e8ea], [10.4, 0xe8e8ea], [13.2, 0x1d3f9e]].forEach(([y, c]) => {
    const A = new THREE.Vector3(-RX + 5, y, -RZ + 5), B = new THREE.Vector3(RX - 5, y, -RZ + 5);
    rope(A, B, y, c); rope(A, new THREE.Vector3(-RX + 5, y, RZ), y, c); rope(B, new THREE.Vector3(RX - 5, y, RZ), y, c);
  });

  // plateia desfocada e refletores
  const gente = canvasTex(2048, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#05070b'); g.addColorStop(0.55, '#0c1322'); g.addColorStop(1, '#0a0d14'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.filter = 'blur(5px)';
    for (let l = 0; l < 9; l++) for (let x = -20; x < w + 20; x += 25 + rand() * 13) {
      const y = 150 + l * 42 + rand() * 10, e = 8 + l * 1.6, k = 0.16 + l * 0.03 + rand() * 0.12, hue = [215, 20, 0, 250, 35][rand() * 5 | 0];
      c.fillStyle = `hsl(${hue} 28% ${k * 60}%)`; c.beginPath(); c.ellipse(x, y + e * 2.7, e * 1.55, e * 2, 0, 0, 7); c.fill();
      c.fillStyle = `hsl(${18 + rand() * 12} 38% ${(0.2 + rand() * 0.35) * (45 + l * 4)}%)`; c.beginPath(); c.ellipse(x, y, e * 0.72, e, 0, 0, 7); c.fill();
    }
    c.filter = 'blur(2px)';
    for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${0.2 + rand() * 0.6})`; c.beginPath(); c.arc(rand() * w, 170 + rand() * 330, 1 + rand() * 2.4, 0, 7); c.fill(); }
  });
  
  const parede = new THREE.Mesh(new THREE.CylinderGeometry(190, 175, 110, 48, 1, true, Math.PI * 0.62, Math.PI * 0.76), new THREE.MeshBasicMaterial({ map: gente, side: THREE.BackSide, fog: false, color: 0x9aa2b0 })); parede.position.set(0, 34, 40); s.add(parede);
  const halo = canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(220,235,255,.75)'); g.addColorStop(0.4, 'rgba(140,175,255,.16)'); g.addColorStop(1, 'rgba(90,130,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  for (let i = -4; i <= 4; i++) { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.75 })); h.position.set(i * 27, 62 - Math.abs(i) * 1.5, -95); h.scale.setScalar(26); s.add(h); }

  // suor e poeira do impacto
  const N = 260, pos = new Float32Array(N * 3).fill(-999), vel = new Float32Array(N * 3), life = new Float32Array(N), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const gotas = new THREE.Points(pg, new THREE.PointsMaterial({ map: halo, size: 0.62, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xdfeaff, opacity: 0.85 })); gotas.frustumCulled = false; s.add(gotas); let nx = 0;
  // sangue: gotas que caem e mancham a lona
  const NS = 220, sp = new Float32Array(NS * 3).fill(-999), sv = new Float32Array(NS * 3), sl = new Float32Array(NS), sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const bola = canvasTex(64, 64, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 22, 0, 7); c.fill(); });
  const sangue = new THREE.Points(sg, new THREE.PointsMaterial({ map: bola, color: 0x7a0508, size: 0.34, transparent: true, alphaTest: 0.3 })); sangue.frustumCulled = false; s.add(sangue); let ns = 0;
  const pingo = canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 26, 0, 7); c.fill(); for (let i = 0; i < 16; i++) { const a = rand() * 6.28, d = 26 + rand() * 30; c.beginPath(); c.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 2 + rand() * 6, 2 + rand() * 4, a, 0, 7); c.fill(); } });
  const NM = 140, mg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), manchas = new THREE.InstancedMesh(mg, new THREE.MeshStandardMaterial({ map: pingo, color: 0x5c0608, transparent: true, depthWrite: false, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -4 }), NM); manchas.count = 0; manchas.frustumCulled = false; manchas.receiveShadow = true; s.add(manchas); let nm = 0; const MX = new THREE.Matrix4(), QQ = new THREE.Quaternion(), EY = new THREE.Vector3(0, 1, 0);
  const mancha = (x, z) => { const e = 0.35 + Math.random() * 0.75, k = nm++ % NM; manchas.setMatrixAt(k, MX.compose(new THREE.Vector3(x, 0.02 + k * 0.0002, z), QQ.setFromAxisAngle(EY, Math.random() * 6.28), new THREE.Vector3(e, 1, e))); manchas.count = Math.min(NM, nm); manchas.instanceMatrix.needsUpdate = true; };
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, opacity: 0 })); s.add(flash);
  const cam = new THREE.PerspectiveCamera(26, 16 / 9, 1, 700);
  return {
    r, s, cam, key,
    impacto(p, dir, forca) {
      for (let i = 0; i < 10 + forca * 6; i++) { const k = nx++ % N, a = Math.random() * 6.28, v = 0.12 + Math.random() * 0.42; pos.set([p.x, p.y, p.z], k * 3); vel.set([dir * (0.1 + Math.random() * 0.45) + Math.cos(a) * v * 0.5, 0.1 + Math.random() * 0.4, Math.sin(a) * v], k * 3); life[k] = 22 + Math.random() * 24; }
      flash.position.copy(p); flash.material.opacity = 0.9; flash.scale.setScalar(3 + forca);
    },
    sangra(p, dir, q) { for (let i = 0; i < q; i++) { const k = ns++ % NS; sp.set([p.x, p.y, p.z], k * 3); sv.set([dir * (0.08 + Math.random() * 0.5), 0.02 + Math.random() * 0.3, (Math.random() - 0.4) * 0.35], k * 3); sl[k] = 1; } },
    limpa() { manchas.count = nm = 0; sl.fill(0); sp.fill(-999); sg.attributes.position.needsUpdate = true; },
    passo() {
      for (let k = 0; k < NS; k++) { if (!sl[k]) continue; const i = k * 3; sv[i + 1] -= 0.022; sp[i] += sv[i]; sp[i + 1] += sv[i + 1]; sp[i + 2] += sv[i + 2]; if (sp[i + 1] < 0.05) { if (k % 2 === 0) mancha(sp[i], sp[i + 2]); sl[k] = 0; sp[i + 1] = -999; } }
      sg.attributes.position.needsUpdate = true;
      for (let k = 0; k < N; k++) { if (life[k] <= 0) continue; const i = k * 3; if (--life[k] <= 0) { pos[i + 1] = -999; continue; } vel[i + 1] -= 0.022; pos[i] += vel[i]; pos[i + 1] = Math.max(0.05, pos[i + 1] + vel[i + 1]); pos[i + 2] += vel[i + 2]; }
      pg.attributes.position.needsUpdate = true; flash.material.opacity *= 0.72;
    }
  };
}
