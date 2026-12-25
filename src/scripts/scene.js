import {
  CanvasTexture, CylinderGeometry, DirectionalLight, Group, LatheGeometry, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene,
  SRGBColorSpace, TorusGeometry, Vector2, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// A six-sided pencil, built from primitives. It points down, centred on the origin.
function makePencil() {
  const pencil = new Group();
  const mat = (color, extra) => new MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.8, ...extra });
  const add = (geo, material, y) => {
    const mesh = new Mesh(geo, material);
    mesh.position.y = y;
    pencil.add(mesh);
    return mesh;
  };
  const R = 0.62;
  add(new CylinderGeometry(R, R, 5.4, 6), mat('#ff5a36', { flatShading: true }), 0.2);
  add(new CylinderGeometry(R, 0.17, 1.25, 6), mat('#e8b886', { flatShading: true, clearcoat: 0, roughness: 0.7 }), -3.125);
  add(new CylinderGeometry(0.17, 0.01, 0.42, 6), mat('#2a2733', { metalness: 0.6, flatShading: true }), -3.96);
  const metal = mat('#d9d4c7', { metalness: 1, roughness: 0.25 });
  add(new CylinderGeometry(0.66, 0.66, 0.8, 40), metal, 3.3);
  [3.0, 3.16, 3.44, 3.6].forEach((y) => (add(new TorusGeometry(0.66, 0.035, 8, 48), metal, y).rotation.x = Math.PI / 2));
  const eraser = [[0, 0], [0.62, 0], [0.62, 0.6], [0.56, 0.74], [0.42, 0.82], [0, 0.84]].map(([x, y]) => new Vector2(x, y));
  add(new LatheGeometry(eraser, 40), mat('#b8a4ff', { roughness: 0.6, clearcoat: 0 }), 3.7);

  // Name printed along one face.
  const label = document.createElement('canvas');
  label.width = 1024; label.height = 128;
  const ctx = label.getContext('2d');
  ctx.fillStyle = '#fff6e6';
  ctx.font = "800 68px 'Syne Variable', sans-serif";
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('KOMAL MOTWANI', 512, 68, 990);
  const map = new CanvasTexture(label);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  [0, Math.PI].forEach((a) => {
    const d = R * Math.cos(Math.PI / 6) + 0.006;
    const plane = add(new PlaneGeometry(4.4, 0.55), new MeshBasicMaterial({ map, transparent: true }), 0.2);
    // Face the middle of a flat side of the hexagon.
    const side = a + Math.PI / 6;
    plane.position.set(Math.sin(side) * d, 0.2, Math.cos(side) * d);
    plane.rotation.set(0, side, Math.PI / 2, 'YXZ');
  });
  return pencil;
}

export function initScene(canvas, reduced) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.toneMapping = NeutralToneMapping;

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.z = 20;
  const key = new DirectionalLight('#ffffff', 1.6);
  key.position.set(-4, 5, 8);
  scene.add(key);

  const rig = new Group();
  const pencil = makePencil();
  rig.add(pencil);
  scene.add(rig);

  let halfW = 1, halfH = 1, narrow = false, keys = [];
  // Read where each section sits, so the pencil can travel between their poses.
  const measure = () => {
    keys = [...document.querySelectorAll('[data-pose]')].map((el) => {
      const index = el.dataset.index;
      // Sticky panels move while stuck, so work from their list instead.
      const box = index !== undefined ? el.parentElement : el.closest('.pin-spacer') || el;
      const top = box.getBoundingClientRect().top + scrollY;
      const at = index !== undefined ? top + (+index + 0.5) * el.offsetHeight : top + box.offsetHeight / 2;
      const [x, y, s, tilt, spin] = el.dataset.pose.split(',').map(Number);
      return { at, v: [x, y, s, tilt, spin] };
    }).sort((a, b) => a.at - b.at);
    if (keys.length) keys[0].at = innerHeight / 2;
  };

  const target = () => {
    const c = scrollY + innerHeight / 2;
    let i = keys.findIndex((k) => k.at > c);
    if (i === -1) return keys.at(-1).v;
    if (i === 0) return keys[0].v;
    const a = keys[i - 1], b = keys[i];
    let t = (c - a.at) / (b.at - a.at);
    t = t * t * (3 - 2 * t);
    return a.v.map((v, j) => v + (b.v[j] - v) * t);
  };

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    halfW = halfH * camera.aspect;
    narrow = w <= 860;
    measure();
  };

  const pointer = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    pointer.x = e.clientX / innerWidth - 0.5;
    pointer.y = e.clientY / innerHeight - 0.5;
  });

  let pose;
  const draw = (time, snap) => {
    const t = reduced ? 0 : time / 1000;
    const goal = target();
    pose = !pose || snap ? [...goal] : pose.map((v, i) => v + (goal[i] - v) * 0.09);
    const [x, y, s, tilt, spin] = pose;
    const intro = snap || reduced ? 1 : 1 - Math.pow(1 - Math.min(t / 1.8, 1), 4);
    const size = s * (narrow ? Math.min(halfW / 6, 0.55) : Math.min(1, halfW / 8));
    rig.position.set(x * halfW * (narrow ? 1.25 : 1) + (1 - intro) * halfW * 2, y * halfH + Math.sin(t * 1.2) * 0.15, 0);
    rig.scale.setScalar(size);
    rig.rotation.set(pointer.y * 0.25, pointer.x * 0.3, tilt + Math.sin(t * 0.7) * 0.04 + (1 - intro) * 3);
    pencil.rotation.y = spin + t * 0.35;
    renderer.render(scene, camera);
  };

  // On devices that can't keep up, stop the continuous loop and redraw only when the page scrolls.
  let frozen = reduced, t0, last, slow = 0;
  const loop = (now) => {
    t0 ??= now;
    slow = last && now - last > 50 && now - last < 1000 ? slow + 1 : 0;
    last = now;
    draw(now - t0);
    if (slow >= 8) {
      frozen = true;
      renderer.setAnimationLoop(null);
      draw(0, true);
    }
  };
  const sync = () => {
    last = undefined;
    if (!frozen) renderer.setAnimationLoop(document.hidden ? null : loop);
  };
  let pending = 0;
  addEventListener('scroll', () => {
    // Reduced motion keeps the pencil in the hero only.
    if (reduced) canvas.style.visibility = scrollY > innerHeight / 2 ? 'hidden' : '';
    else if (frozen) pending ||= requestAnimationFrame(() => { pending = 0; draw(0, true); });
  }, { passive: true });
  const relayout = () => { resize(); if (frozen) draw(0, true); };
  addEventListener('resize', relayout);
  new ResizeObserver(relayout).observe(document.body);
  document.addEventListener('visibilitychange', sync);
  resize();
  draw(0, reduced);
  sync();
  canvas.classList.add('ready');
}
