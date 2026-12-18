// Procedural X-ray hand (style D). Units ≈ cm. Origin = wrist centre, +Y = fingers, +Z = towards camera (back of hand).
// hand = buildHand(GLctx) → { group, pose, update(), jointWorld(finger, i), boneMat(finger, i), skin, bubbleAt }
// pose.flex[finger] = [mcp, pip, dip] radians (curl), pose.pull[finger] = MCP traction gap (cm), pose.spread (0..1)
import * as THREE from "three";
import { MarchingCubes } from "three/addons/objects/MarchingCubes.js";

const VERT = `varying vec3 vN; varying vec3 vV;
void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`;
const FRAG = `uniform vec3 color; uniform vec3 hot; uniform float heat; uniform float base; uniform float rim; uniform float power; uniform float opacity;
varying vec3 vN; varying vec3 vV;
void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = (base + rim*pow(f, power)) * opacity;
  vec3 c = mix(color, hot, heat); gl_FragColor = vec4(c*a*(1.0+heat*0.8), 1.0); }`;
export function xrayMaterial({ color = [0.78, 0.93, 1.0], base = 0.1, rim = 0.75, power = 2.2, opacity = 1, side = THREE.FrontSide } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(...color) }, hot: { value: new THREE.Color(1.0, 0.78, 0.25) }, heat: { value: 0 },
      base: { value: base }, rim: { value: rim }, power: { value: power }, opacity: { value: opacity } },
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side,
  });
}

// bone along +Y from 0..L: lathe with flared base, slim shaft, bulbous head, rounded caps
function boneGeometry(L, r0, { baseK = 1.65, headK = 1.45, seg = 28 } = {}) {
  const pts = [], N = 34, rB = r0 * baseK, rH = r0 * headK;
  const r = (s) => r0 + (rB - r0) * Math.exp(-((s / 0.14) ** 2)) + (rH - r0) * Math.exp(-(((1 - s) / 0.12) ** 2));
  const cap = Math.min(L * 0.12, r0 * 1.2);
  for (let i = 0; i <= N; i++) {
    const s = i / N, y = s * L; let k = 1;
    if (y < cap) k = Math.sqrt(Math.max(0, 1 - ((cap - y) / cap) ** 2));
    if (y > L - cap) k = Math.sqrt(Math.max(0, 1 - ((y - (L - cap)) / cap) ** 2));
    pts.push(new THREE.Vector2(Math.max(0.0001, r(s) * k), y));
  }
  const g = new THREE.LatheGeometry(pts, seg); g.computeVertexNormals(); return g;
}

// finger layout: base (x,y), spread angle (deg, + = towards thumb side), lengths [metacarpal, phalanges...], shaft radius
const FINGERS = {
  thumb:  { x: -2.35, y: 1.3, ang: 42, yaw: 0.75, L: [4.4, 3.1, 2.5], r: 0.48 },
  index:  { x: -1.55, y: 2.0, ang: 9,  yaw: 0, L: [6.6, 3.9, 2.3, 1.7], r: 0.40 },
  middle: { x: -0.2,  y: 2.1, ang: 0,  yaw: 0, L: [6.4, 4.4, 2.8, 1.8], r: 0.41 },
  ring:   { x: 1.1,   y: 2.0, ang: -7, yaw: 0, L: [5.8, 4.1, 2.6, 1.75], r: 0.38 },
  pinky:  { x: 2.25,  y: 1.7, ang: -15, yaw: 0, L: [5.2, 3.2, 1.9, 1.55], r: 0.33 },
};
const GAP = 0.22;

export function buildHand({ mirror = false } = {}) {
  const group = new THREE.Group(), bones = {}, joints = {}, mats = {};
  const pose = { flex: {}, pull: {}, spread: 0 };
  for (const [name, f] of Object.entries(FINGERS)) {
    const root = new THREE.Group(); root.position.set(f.x, f.y, 0); root.rotation.set(0, f.yaw, THREE.MathUtils.degToRad(f.ang), "YZX");
    group.add(root); bones[name] = []; joints[name] = []; mats[name] = []; pose.flex[name] = f.L.map(() => 0); pose.pull[name] = 0;
    let parent = root;
    f.L.forEach((L, i) => {
      const j = new THREE.Group(); if (i > 0) j.position.y = f.L[i - 1] + GAP; parent.add(j);
      const rr = f.r * (i === 0 ? 1.12 : 1 - 0.13 * i);
      const m = xrayMaterial(); const mesh = new THREE.Mesh(boneGeometry(L, rr, i === f.L.length - 1 ? { headK: 1.15 } : {}), m);
      j.add(mesh); joints[name].push(j); bones[name].push({ mesh, L, r: rr }); mats[name].push(m); parent = j;
    });
  }
  // carpals (8 small rounded bones) + radius/ulna
  const carp = [[-1.7, 0.9, .62, .55], [-0.5, 1.05, .6, .5], [0.7, 1.0, .58, .5], [1.75, 0.85, .55, .48], [-1.35, -0.25, .7, .55], [0.0, -0.1, .66, .55], [1.2, -0.15, .6, .5], [2.1, 0.0, .45, .42]];
  mats.carpal = [];
  for (const [x, y, rx, ry] of carp) { const m = xrayMaterial({ base: .12 }); const s = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), m); s.position.set(x, y, 0); s.scale.set(rx, ry, .5); group.add(s); mats.carpal.push(m); }
  for (const [x, r0] of [[-1.25, 0.62], [1.55, 0.5]]) { const m = xrayMaterial(); const b = new THREE.Mesh(boneGeometry(16, r0, { baseK: 1.3, headK: 1.9 }), m); b.position.set(x, -17, 0); group.add(b); mats.carpal.push(m); }

  // skin: marching-cubes blob following the bones
  const skinMat = xrayMaterial({ color: [0.3, 0.62, 1.0], base: 0.012, rim: 0.42, power: 2.8 });
  const RES = 128, C = new THREE.Vector3(0, 4.5, 0), S = 38; // field cube centre + edge length (cm)
  const skin = new MarchingCubes(RES, skinMat, false, false, 200000);
  skin.isolation = 80; skin.position.copy(C); skin.scale.setScalar(S / 2); group.add(skin);
  const tmp = new THREE.Vector3(), inv = new THREE.Matrix4();
  const ball = (p, R, k = 2.2) => { // world-space ball of approx radius R (cm)
    const n = R / S; skin.addBall((p.x - C.x) / S + .5, (p.y - C.y) / S + .5, (p.z - C.z) / S + .5, 92 * n * n / k, 12);
  };
  function update() {
    for (const [name, f] of Object.entries(FINGERS)) {
      joints[name].forEach((j, i) => { j.rotation.x = -(pose.flex[name][i] || 0); if (i === 1) j.position.y = f.L[0] + GAP + (pose.pull[name] || 0); });
    }
    group.updateMatrixWorld(true); inv.copy(group.matrixWorld).invert();
    skin.reset();
    const local = (mesh, y) => new THREE.Vector3(0, y, 0).applyMatrix4(mesh.matrixWorld).applyMatrix4(inv);
    for (const [name, list] of Object.entries(bones)) list.forEach(({ mesh, L, r }, i) => {
      if (i === 0 && name !== "thumb") return; // metacarpals are covered by the palm below
      const steps = Math.max(3, Math.round(L / 0.4));
      for (let k = 0; k <= steps; k++) ball(local(mesh, (k / steps) * L), (name === "thumb" && i === 0 ? r * 2.9 : r * 2.3) * (k === steps && i === list.length - 1 ? .92 : 1), 2.7);
    });
    // palm: a sheet of balls spanning the four metacarpals (and the thumb web), slightly thinner towards the knuckles
    const mcs = ["index", "middle", "ring", "pinky"].map(n => bones[n][0]);
    for (let k = 0; k <= 12; k++) {
      const s = k / 12, row = mcs.map(b => local(b.mesh, s * b.L));
      for (let a = 0; a < row.length - 1; a++) for (const w of [0, .5]) ball(row[a].clone().lerp(row[a + 1], w), 1.15 - .15 * s, 2.3);
      ball(row[3].clone().add(new THREE.Vector3(.35, 0, 0)), 1.05, 2.3);
      const th = bones.thumb[0]; if (s < .75) ball(local(th.mesh, s * th.L * .9).lerp(row[0], .45), 1.2, 2.4); // thenar web
    }
    for (let y = -14; y <= 1.6; y += 0.5) ball(tmp.set(0.2, y, 0), 2.55 + Math.max(0, -y) * .03, 2.4); // wrist + forearm
    skin.update();
  }
  const jointWorld = (finger, i) => { const j = joints[finger][i]; group.updateMatrixWorld(true); return j.getWorldPosition(new THREE.Vector3()); };
  update();
  if (mirror) group.scale.x = -1;
  const allMats = Object.values(mats).flat();
  const setOpacity = (bonesA = 1, skinA = 1) => { for (const m of allMats) m.uniforms.opacity.value = bonesA; skinMat.uniforms.opacity.value = skinA; skin.visible = skinA > 0.001; };
  return { group, pose, update, jointWorld, mats, skin, skinMat, joints, bones, setOpacity, FINGERS, GAP };
}
