import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* Small kit of steel parts, in metres: x = span, y = up, z = length. */

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export { V };

function ribTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 4;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 64, 0);
  [[0, '#fff'], [0.55, '#fff'], [0.66, '#b9c4cb'], [0.76, '#f4f7f8'], [0.9, '#dfe6ea'], [1, '#fff']]
    .forEach(([s, col]) => grad.addColorStop(s, col));
  g.fillStyle = grad; g.fillRect(0, 0, 64, 4);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function makeMaterials() {
  const m = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.05, ...o });
  return {
    steel: m('#c93a20', { roughness: 0.5 }),
    zinc: m('#aebbc4', { roughness: 0.4, metalness: 0.35 }),
    sheet: m('#f1f5f7', { map: ribTexture(), roughness: 0.45, side: THREE.DoubleSide }),
    navy: m('#12324a'),
    concrete: m('#cfd6d9', { roughness: 0.95 }),
    white: m('#f7f9fa'),
    dark: m('#26333d'),
    glass: m('#3d7fa8', { roughness: 0.12, metalness: 0.4 }),
    panel: m('#173f6b', { roughness: 0.18, metalness: 0.45 }),
    yellow: m('#f2b01e'),
    carton: m('#c99a63', { roughness: 0.9 }),
    skin: m('#8a5a3c'),
    hivis: m('#ff7a1a'),
  };
}

const iShape = (() => {
  const s = new THREE.Shape(); const f = 0.5, w = 0.05, t = 0.08;
  [[-f, -f], [f, -f], [f, -f + t], [w, -f + t], [w, f - t], [f, f - t], [f, f], [-f, f], [-f, f - t], [-w, f - t], [-w, -f + t], [-f, -f + t]]
    .forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  return s;
})();
let iGeo;
const unitI = () => {
  if (!iGeo) { iGeo = new THREE.ExtrudeGeometry(iShape, { depth: 1, bevelEnabled: false }); iGeo.translate(0, 0, -0.5); }
  return iGeo;
};

const basis = (a, b, up) => {
  const o = new THREE.Object3D();
  o.up.copy(up); o.position.copy(a).add(b).multiplyScalar(0.5); o.lookAt(b); o.updateMatrix();
  return o.matrix;
};
const upFor = (a, b) => (Math.abs(b.y - a.y) > 0.98 * a.distanceTo(b) ? V(1, 0, 0) : V(0, 1, 0));

/* I-section between two points, centred on the line. */
export function beamGeo(a, b, d = 0.4, w = 0.2, up) {
  const g = unitI().clone(); g.scale(w, d, a.distanceTo(b));
  return g.applyMatrix4(basis(a, b, up || upFor(a, b)));
}
/* Tapered I-section: a to b is the outer flange, depth runs inward from it. */
export function taperGeo(a, b, d1, d2, w, up) {
  const g = unitI().clone(); const p = g.attributes.position; const len = a.distanceTo(b);
  for (let i = 0; i < p.count; i++) {
    const d = d1 + (d2 - d1) * (p.getZ(i) + 0.5);
    p.setXYZ(i, p.getX(i) * w, (p.getY(i) - 0.5) * d, p.getZ(i) * len);
  }
  g.computeVertexNormals();
  return g.applyMatrix4(basis(a, b, up));
}
export function barGeo(a, b, d = 0.1, w = d, up) {
  const g = new THREE.BoxGeometry(w, d, a.distanceTo(b));
  return g.applyMatrix4(basis(a, b, up || upFor(a, b)));
}
export function boxGeo(w, h, d, x = 0, y = 0, z = 0) { return new THREE.BoxGeometry(w, h, d).translate(x, y, z); }

/* Profiled sheet over four corners; ribs run from a to d. */
export function sheetGeo(a, b, c, d) {
  const g = new THREE.BufferGeometry();
  const n = a.distanceTo(b) / 0.5;
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([a, b, c, d].flatMap((v) => [v.x, v.y, v.z])), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, n, 0, n, 1, 0, 1]), 2));
  g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
  return g;
}
export function mesh(geos, mat, shadow = true) {
  const list = Array.isArray(geos) ? geos : [geos];
  const g = list.length > 1 ? mergeGeometries(list.map((x) => (x.index ? x.toNonIndexed() : x))) : list[0];
  const o = new THREE.Mesh(g, mat); o.castShadow = shadow; o.receiveShadow = true;
  return o;
}

export function person(m, x, z, r = 0) {
  const g = new THREE.Group();
  const cyl = (r1, r2, h, y, mat, px = 0) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 12), mat); o.position.set(px, y, 0); o.castShadow = true; g.add(o); };
  cyl(0.09, 0.08, 0.85, 0.42, m.navy, -0.11); cyl(0.09, 0.08, 0.85, 0.42, m.navy, 0.11);
  cyl(0.24, 0.2, 0.65, 1.15, m.hivis); cyl(0.07, 0.06, 0.6, 1.14, m.hivis, -0.3); cyl(0.07, 0.06, 0.6, 1.14, m.hivis, 0.3);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), m.skin); head.position.y = 1.6; g.add(head);
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 8, 0, 6.3, 0, 1.6), m.white); hat.position.y = 1.64; g.add(hat);
  g.position.set(x, 0, z); g.rotation.y = r;
  return g;
}

export function truck(m, x, z, r = 0, load = 'box') {
  const g = new THREE.Group();
  g.add(mesh([boxGeo(2.4, 0.25, 9.5, 0, 1.05, 0)], m.dark));
  g.add(mesh([boxGeo(2.4, 2.1, 1.9, 0, 1.9, 5.9)], m.white));
  g.add(mesh([boxGeo(2.2, 0.9, 0.06, 0, 2.3, 6.87), boxGeo(2.44, 0.7, 0.9, 0, 2.3, 6.1)], m.glass));
  if (load === 'box') g.add(mesh([boxGeo(2.5, 2.7, 9.3, 0, 2.5, 0)], m.white));
  else g.add(mesh([-0.75, 0, 0.75].flatMap((bx) => [1.45, 1.95].map((y) => beamGeo(V(bx, y, -4.6), V(bx, y, 4.4), 0.45, 0.3))), m.steel));
  const w = [];
  [-3.6, -2.4, 3, 5.8].forEach((wz) => [-1, 1].forEach((s) => w.push(new THREE.CylinderGeometry(0.52, 0.52, 0.35, 20).rotateZ(Math.PI / 2).translate(s * 1.05, 0.52, wz))));
  g.add(mesh(w, m.dark));
  g.position.set(x, 0, z); g.rotation.y = r;
  return g;
}

export const STAGES = ['Foundation', 'Columns', 'Rafters', 'Purlins', 'Roof', 'Walls'];

/* A clear-span pre-engineered building whose parts arrive in erection order. */
export function buildPEB({ width = 30, length = 60, height = 9 }, m = makeMaterials()) {
  const root = new THREE.Group(); const parts = [];
  const W = width / 2, L = length / 2, H = height, R = H + W * 0.12;
  const bays = Math.max(2, Math.round(length / 7.5)), bay = length / bays;
  const n = STAGES.length;
  const knee = Math.min(1.5, 0.45 + width * 0.022);
  const add = (stage, i, count, off, ...objs) => {
    const span = 1 / n, w = 0.45;
    const s = (stage + (count > 1 ? (i / (count - 1)) * (1 - w) : 0)) * span;
    objs.forEach((o) => { root.add(o); parts.push({ o, s, e: s + w * span, off }); });
  };
  const roofY = (x) => H + (W - Math.abs(x)) * 0.12;

  add(0, 0, 2, V(0, -0.5, 0), mesh(boxGeo(width + 2, 0.3, length + 2, 0, -0.16, 0), m.concrete));
  const pads = [];
  for (let i = 0; i <= bays; i++) [-1, 1].forEach((s) => pads.push(boxGeo(1.3, 0.4, 1.1, s * (W - 0.35), 0.12, -L + i * bay)));
  add(0, 1, 2, V(0, -0.8, 0), mesh(pads, m.concrete));

  for (let i = 0; i <= bays; i++) {
    const z = -L + i * bay;
    add(1, i, bays + 1, V(0, H * 0.9, 0), mesh([-1, 1].map((s) => taperGeo(V(s * W, 0.3, z), V(s * W, H, z), 0.4, knee, 0.32, V(s, 0, 0))), m.steel));
    add(2, i, bays + 1, V(0, H * 0.8, 0), mesh([-1, 1].flatMap((s) => {
      const k = V(s * W, H, z), mid = V(s * W * 0.45, roofY(W * 0.45), z);
      return [taperGeo(k, mid, knee, knee * 0.5, 0.3, V(0, 1, 0)), taperGeo(mid, V(0, R, z), knee * 0.5, knee * 0.7, 0.3, V(0, 1, 0))];
    }), m.steel));
  }

  const rows = Math.max(3, Math.round(W / 1.6));
  const girts = Math.max(2, Math.round((H - 1) / 1.8));
  for (let i = 0; i < bays; i++) {
    const z0 = -L + i * bay, z1 = z0 + bay, g = [], br = [];
    [-1, 1].forEach((s) => {
      for (let k = 0; k <= rows; k++) { const x = s * W * (k / rows); g.push(barGeo(V(x, roofY(x) + 0.1, z0), V(x, roofY(x) + 0.1, z1), 0.2, 0.07)); }
      for (let k = 1; k <= girts; k++) { const y = 1 + ((H - 1.2) * k) / girts; g.push(barGeo(V(s * (W + 0.1), y, z0), V(s * (W + 0.1), y, z1), 0.07, 0.2)); }
      if (i === 0 || i === bays - 1) {
        br.push(barGeo(V(s * W, 0.5, z0), V(s * W, H - 0.4, z1), 0.07), barGeo(V(s * W, H - 0.4, z0), V(s * W, 0.5, z1), 0.07));
        br.push(barGeo(V(s * W, H, z0), V(0, R, z1), 0.07), barGeo(V(0, R, z0), V(s * W, H, z1), 0.07));
      }
    });
    add(3, i, bays, V(0, 5, 0), mesh(g, m.zinc), ...(br.length ? [mesh(br, m.zinc)] : []));
    [-1, 1].forEach((s) => {
      const e = s * (W + 0.5), ey = roofY(W) - 0.06 + 0.24, ry = R + 0.24;
      const roof = [sheetGeo(V(e, ey, z0), V(e, ey, z1), V(0, ry, z1), V(0, ry, z0))];
      const o = mesh(roof, m.sheet);
      add(4, i, bays, V(0, 6, 0), o);
      const wx = s * (W + 0.22), sill = 3;
      add(5, i, bays + 1, V(s * 4, 0, 0),
        mesh(boxGeo(0.22, sill, bay, wx, sill / 2, z0 + bay / 2), m.concrete),
        mesh(sheetGeo(V(wx, sill, z0), V(wx, sill, z1), V(wx, H + 0.05, z1), V(wx, H + 0.05, z0)), m.sheet),
        mesh(boxGeo(0.06, Math.min(1.1, H * 0.13), bay * 0.72, wx + s * 0.03, H * 0.74, z0 + bay / 2), m.glass));
    });
  }
  add(5, 0, bays + 1, V(0, 1.5, 0),
    mesh([-1, 1].map((s) => boxGeo(0.3, 0.32, length + 0.4, s * (W + 0.55), H + 0.1, 0)), m.navy),
    mesh(boxGeo(1, 0.14, length + 0.3, 0, R + 0.28, 0), m.navy));

  [-1, 1].forEach((s) => {
    const z = s * (L + 0.22), dw = Math.min(5, width * 0.22), dh = Math.min(5.2, H * 0.62);
    const doors = width > 24 ? [-width * 0.24, width * 0.24] : [0];
    const sh = new THREE.Shape([[-W - 0.2, 0], [W + 0.2, 0], [W + 0.2, H + 0.1], [0, R + 0.2], [-W - 0.2, H + 0.1]].map(([x, y]) => new THREE.Vector2(x, y)));
    doors.forEach((x) => sh.holes.push(new THREE.Path([[x - dw / 2, 0.02], [x + dw / 2, 0.02], [x + dw / 2, dh], [x - dw / 2, dh]].map(([a, b]) => new THREE.Vector2(a, b)))));
    const g = new THREE.ShapeGeometry(sh).translate(0, 0, z); const uv = g.attributes.uv; const p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 0.5, 0);
    const frame = doors.flatMap((x) => [boxGeo(0.25, dh, 0.25, x - dw / 2, dh / 2, z), boxGeo(0.25, dh, 0.25, x + dw / 2, dh / 2, z), boxGeo(dw + 1.6, 0.18, 1.8, x, dh + 0.25, z + s * 0.8)]);
    add(5, bays, bays + 1, V(0, 0, s * 5), mesh(g, m.sheet), mesh(frame, m.navy),
      mesh([-1, 1].map((k) => barGeo(V(k * (W + 0.4), H + 0.2, z + s * 0.1), V(0, R + 0.3, z + s * 0.1), 0.42, 0.14)), m.navy));
  });

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  parts.forEach((p) => { p.home = p.o.position.clone(); });
  const setProgress = (v) => parts.forEach((p) => {
    const t = Math.min(1, Math.max(0, (v - p.s) / (p.e - p.s)));
    p.o.visible = t > 0.001;
    p.o.position.copy(p.home).addScaledVector(p.off, 1 - ease(t));
  });
  return { root, setProgress, ridge: R };
}

export function disposeTree(root) { root.traverse((o) => o.geometry && o.geometry !== iGeo && o.geometry.dispose()); }

export function lights(scene, size = 60, dir = [0.55, 1, 0.75]) {
  scene.add(new THREE.HemisphereLight('#e4f2fc', '#b9a99a', 1.7));
  const sun = new THREE.DirectionalLight('#fff3e0', 3);
  sun.position.set(...dir).multiplyScalar(size * 1.4); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 4;
  const c = sun.shadow.camera; c.left = c.bottom = -size; c.right = c.top = size; c.near = 1; c.far = size * 4;
  scene.add(sun);
  return sun;
}
