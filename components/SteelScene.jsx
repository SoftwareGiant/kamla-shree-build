'use client';
import { useEffect, useRef, useState } from 'react';

/* Live 3D building. `progress` (0 to 1) moves it through the erection sequence. */
export default function SteelScene({ width, length, height, progress, azimuth = -0.62, margin = 0.94, fallback = 'frame', label }) {
  const box = useRef(null);
  const api = useRef(null);
  const props = useRef(null);
  props.current = { width, length, height, progress, azimuth, margin };
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let dead = false, cleanup = () => {};
    (async () => {
      const [T, K] = await Promise.all([import('three'), import('@/lib/steel')]);
      if (dead) return;
      const el = box.current;
      const gl = new T.WebGLRenderer({ antialias: true, alpha: true });
      gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.NeutralToneMapping;
      el.append(gl.domElement);
      const scene = new T.Scene();
      const sun = K.lights(scene, 70, [props.current.azimuth < 0 ? -0.4 : 0.55, 1, 0.8]);
      const ground = new T.Mesh(new T.PlaneGeometry(600, 600).rotateX(-Math.PI / 2).translate(0, -0.33, 0), new T.ShadowMaterial({ color: '#12324a', opacity: 0.22 }));
      ground.receiveShadow = true; scene.add(ground);
      const mats = K.makeMaterials();
      const cam = new T.PerspectiveCamera(30, 1, 1, 1200);
      let model, crew, visible = true, raf = 0, sway = 0, swayTo = 0;

      const frame = () => {
        const p = props.current, a = p.azimuth + sway;
        const dir = new T.Vector3(Math.sin(a), 0.24, Math.cos(a)).normalize();
        const at = new T.Vector3(0, model.ridge * 0.42, 0);
        const pts = [];
        [-1, 1].forEach((x) => [-1, 1].forEach((z) => [0, p.height].forEach((y) => pts.push(new T.Vector3((x * p.width) / 2, y, (z * p.length) / 2)))));
        [-1, 1].forEach((z) => pts.push(new T.Vector3(0, model.ridge, (z * p.length) / 2)));
        let lo = 10, hi = 900;
        for (let i = 0; i < 18; i++) {
          const d = (lo + hi) / 2;
          cam.position.copy(at).addScaledVector(dir, d); cam.lookAt(at); cam.updateMatrixWorld();
          const fits = pts.every((v) => { const q = v.clone().applyMatrix4(cam.matrixWorldInverse); if (q.z > -1) return false; q.applyMatrix4(cam.projectionMatrix); return Math.abs(q.x) < p.margin && Math.abs(q.y) < p.margin; });
          if (fits) hi = d; else lo = d;
        }
        cam.position.copy(at).addScaledVector(dir, hi); cam.lookAt(at);
      };
      const draw = () => {
        raf = 0; if (!visible || !model) return;
        sway += (swayTo - sway) * 0.08;
        model.setProgress(props.current.progress); frame(); gl.render(scene, cam);
        if (Math.abs(swayTo - sway) > 0.0005) ask();
      };
      const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
      const build = () => {
        if (model) { scene.remove(model.root, crew); K.disposeTree(model.root); K.disposeTree(crew); }
        const p = props.current;
        model = K.buildPEB(p, mats); scene.add(model.root);
        crew = new T.Group();
        const z = p.length / 2 + 5;
        crew.add(K.person(mats, -p.width * 0.1, z, 0.4), K.person(mats, -p.width * 0.1 + 1.3, z + 0.5, -0.8), K.person(mats, p.width * 0.32, z - 1, 2));
        scene.add(crew);
        const r = Math.max(p.width, p.length) * 0.75 + 8, c = sun.shadow.camera;
        c.left = c.bottom = -r; c.right = c.top = r; c.updateProjectionMatrix();
        ask();
      };
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
        gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(w, h);
        cam.aspect = w / h; cam.updateProjectionMatrix(); ask();
      };
      const ro = new ResizeObserver(size); ro.observe(el);
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) ask(); }); io.observe(el);
      const move = (e) => { if (e.pointerType === 'mouse') { swayTo = (e.clientX / innerWidth - 0.5) * 0.3; if (visible) ask(); } };
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('pointermove', move);
      api.current = { build, ask };
      build(); size();
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move);
        K.disposeTree(scene); gl.dispose(); gl.domElement.remove(); api.current = null;
      };
    })().catch(() => { if (!dead) setFailed(true); });
    return () => { dead = true; cleanup(); };
  }, []);

  useEffect(() => { api.current?.build(); }, [width, length, height]);
  useEffect(() => { api.current?.ask(); }, [progress]);

  // eslint-disable-next-line @next/next/no-img-element
  return <div className="scene" ref={box} role="img" aria-label={label}>{failed && <img src={`/images/${fallback}.webp`} alt="" />}</div>;
}
