import * as THREE from 'three';

const palette = {
  terrain: 0x6c6b48, grass: 0x777753, gravel: 0x8a8371, slab: 0xb0a995,
  wood: 0x70513a, paleWood: 0xb08759, darkWood: 0x2c2821, metal: 0x292c29,
  fabric: 0xa89b7b, leaves: 0x525d37, glass: 0xa1b5af,
};

function makePavilion() {
  const plot = new THREE.Group();
  const materials = Object.fromEntries(Object.entries(palette).map(([key, color]) => [
    key, new THREE.MeshStandardMaterial({ color, roughness: .83 }),
  ]));
  materials.glass.transparent = true;
  materials.glass.opacity = .19;
  materials.glass.depthWrite = false;
  materials.glass.side = THREE.DoubleSide;
  materials.glass.roughness = .13;
  const lamp = new THREE.MeshStandardMaterial({ color: 0xffcc8c, emissive: 0xffa64d, emissiveIntensity: .55 });
  const unitBox = new THREE.BoxGeometry(1, 1, 1);

  function box(parent, material, x, y, z, width, height, depth) {
    const mesh = new THREE.Mesh(unitBox, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    mesh.castShadow = material !== materials.glass;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  box(plot, materials.terrain, 0, -.39, 0, 12.5, .78, 9);
  box(plot, materials.grass, 0, .01, 0, 12.49, .04, 8.99);
  box(plot, materials.slab, .25, .20, -.2, 8.85, .32, 5.75);
  box(plot, materials.gravel, .25, .11, 3.07, 3.9, .13, .85);
  box(plot, materials.gravel, .25, .06, 3.75, 3.4, .09, .6);

  const roof = new THREE.Group();
  const roofMetal = materials.metal.clone();
  const roofWood = materials.darkWood.clone();
  const roofMaterials = [roofMetal, roofWood, lamp];
  for (const material of roofMaterials) {
    material.transparent = true;
  }
  const shell = new THREE.Group();
  const interior = new THREE.Group();
  plot.add(roof, shell, interior);
  const wings = [
    { x: 0, z: -1.02, w: 7.9, d: 2.75 },
    { x: 2.68, z: 1.19, w: 2.54, d: 1.80 },
  ];
  for (const { x, z, w, d } of wings) {
    box(plot, materials.paleWood, x, .39, z, w, .11, d);
    box(roof, roofMetal, x, 2.49, z, w + .58, .24, d + .49);
    box(roof, roofWood, x, 2.34, z, w + .48, .08, d + .38);
    const count = Math.round(w / .34);
    for (let i = 0; i <= count; i++) {
      const xx = x - w / 2 + i * w / count;
      box(roof, roofWood, xx, 2.624, z, .025, .027, d + .43);
    }
    const front = z + d / 2;
    const panes = Math.max(2, Math.round(w / .95));
    box(shell, materials.glass, x, 1.39, front, w, 1.9, .055);
    box(shell, materials.glass, x + w / 2, 1.39, z, .055, 1.9, d);
    for (let i = 0; i <= panes; i++) {
      box(shell, materials.metal, x - w / 2 + i * w / panes, 1.4, front, .055, 1.97, .073);
    }
    for (let i = 0; i <= 4; i++) {
      box(shell, materials.metal, x + w / 2, 1.4, z - d / 2 + i * d / 4, .073, 1.97, .055);
    }
    box(shell, materials.wood, x, 1.39, z - d / 2, w, 1.92, .1);
    box(shell, materials.wood, x - w / 2, 1.39, z, .1, 1.92, d);
    box(shell, materials.metal, x, .46, front, w, .055, .085);
    box(shell, materials.metal, x, 2.34, front, w, .07, .085);
    for (let i = 0; i <= count; i++) {
      const xx = x - w / 2 + i * w / count;
      box(shell, materials.darkWood, xx, 1.4, z - d / 2 - .07, .03, 1.9, .025);
    }
    box(roof, lamp, x, 2.29, z + .19, w * .73, .025, .06);
  }

  for (let i = 0; i < 21; i++) {
    box(plot, materials.wood, -3.82 + .227 * i, .39, 1.35, .215, .08, 1.83);
  }
  box(interior, materials.fabric, -2.69, .62, -1.57, 2.13, .34, .72);
  box(interior, materials.fabric, -2.69, .89, -1.86, 2.13, .53, .16);
  for (let i = 0; i < 2; i++) {
    box(interior, materials.fabric, -3.7 + i * 2.03, .77, -1.55, .14, .36, .72);
  }
  box(interior, materials.gravel, -2.7, .46, -.6, 2.8, .035, 1.23);
  box(interior, materials.paleWood, -2.65, .65, -.68, 1.30, .08, .60);
  box(interior, materials.wood, -2.65, .55, -.68, .62, .15, .30);
  box(interior, materials.wood, .05, .79, -1.16, 1.55, .12, .76);
  for (let i = 0; i < 4; i++) {
    box(interior, materials.darkWood, -.51 + i % 2 * 1.13, .59, -1.43 + Math.floor(i / 2) * .54, .09, .39, .09);
    box(interior, materials.fabric, -.43 + i % 2 * .96, .66, -1.76 + Math.floor(i / 2) * 1.15, .38, .23, .35);
  }
  box(interior, materials.slab, 2.66, .69, 1.30, 1.61, .47, 1.20);
  box(interior, materials.fabric, 2.66, .95, 1.26, 1.53, .09, 1.12);
  box(interior, materials.slab, 2.14, 1.04, 1.49, .48, .12, .26);
  box(interior, materials.slab, 2.68, 1.04, 1.49, .48, .12, .26);
  for (let i = 0; i < 3; i++) {
    box(interior, materials.darkWood, 1.96 + i * .59, .78, -1.95, .56, .68, .31);
  }
  box(interior, materials.slab, 2.55, 1.14, -1.95, 1.8, .08, .38);

  const foliage = new THREE.IcosahedronGeometry(1, 1);
  const trunk = new THREE.CylinderGeometry(.042, .084, 1, 7);
  const colors = [0x596447, 0x444b32, 0x6b7250, 0x394833].map(color =>
    new THREE.MeshStandardMaterial({ color, roughness: .97 }));
  const locations = [[-5,-3.35,3.6],[-3.85,-3.52,2.8],[-1.8,-3.59,3.2],[1.1,-3.51,3.7],[3.95,-3.5,3.6],[5.28,-2.76,2.85],[5.18,.55,2.75],[-5.15,1.10,3.07],[-4.85,2.83,2.08]];
  locations.forEach(([x, z, height], i) => {
    const tree = new THREE.Mesh(trunk, materials.wood);
    tree.position.set(x, height / 2, z);
    tree.scale.y = height;
    tree.castShadow = true;
    plot.add(tree);
    for (let j = 0; j < 5; j++) {
      const crown = new THREE.Mesh(foliage, colors[(i + j) % colors.length]);
      const angle = j * 2.4 + i;
      crown.position.set(x + Math.sin(angle) * .37, height - .2 + j * .16, z + Math.cos(angle) * .37);
      crown.rotation.y = angle;
      crown.scale.set(.62 - j * .063, .46 + j * .049, .63 - j * .059);
      crown.castShadow = true;
      plot.add(crown);
    }
  });
  for (let i = 0; i < 23; i++) {
    const x = -5.93 + (i * 5.91) % 11.7;
    const z = i % 2 ? 3.74 + (i % 4) * .13 : -3.9 - (i % 3) * .13;
    if (z > 0 && Math.abs(x) < 1.95) continue;
    const tuft = new THREE.Mesh(foliage, colors[i % colors.length]);
    tuft.position.set(x, .13, z);
    tuft.scale.set(.18 + (i % 5) * .055, .16 + (i % 4) * .085, .26);
    tuft.castShadow = true;
    plot.add(tuft);
  }
  return { plot, roof, roofMaterials, shell, lamp };
}

export function initPavilion(stage, mount, reduceMotion) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  mount.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera();
  const sun = new THREE.DirectionalLight(0xffe3b1, 2.4);
  sun.position.set(-4, 9, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -10;
  sun.shadow.camera.right = sun.shadow.camera.top = 10;
  sun.shadow.radius = 3;
  sun.shadow.bias = -.00035;
  const sky = new THREE.HemisphereLight(0xf0eed7, 0x676149, 1.5);
  const glow = new THREE.PointLight(0xffae58, 0, 11);
  glow.position.set(1, 2, 1);
  scene.add(sun, sky, glow);
  const { plot, roof, roofMaterials, shell, lamp } = makePavilion();
  scene.add(plot);

  const target = { angle: .58, elevation: .43, roof: 1, dusk: 0 };
  const motion = { ...target, angle: reduceMotion.matches ? .58 : .23 };
  let view = 'exterior';
  let pointer = null;
  let frame = 0;
  let visible = true;
  let width = 0;
  let height = 0;
  let lastTime = 0;
  const lookAt = new THREE.Vector3(0, .4, 0);
  const controls = stage.querySelector('.stage-controls');
  const captions = { exterior: 'Drag to orbit', plan: 'Roof lifted to reveal the rooms', dusk: 'Evening light study' };

  function draw(time) {
    frame = 0;
    if (!visible || !width || !height) return;
    let moving = false;
    const elapsed = lastTime ? Math.min(130, time - lastTime) : 16;
    const speed = 1 - Math.exp(-elapsed / 135);
    lastTime = time;
    for (const key of Object.keys(target)) {
      const distance = target[key] - motion[key];
      if (reduceMotion.matches || Math.abs(distance) < .001) motion[key] = target[key];
      else {
        motion[key] += distance * speed;
        moving = true;
      }
    }
    const radius = 20;
    camera.position.set(Math.sin(motion.angle) * radius, Math.tan(motion.elevation) * radius, Math.cos(motion.angle) * radius);
    camera.lookAt(lookAt);
    camera.zoom = .86 + .14 * motion.roof;
    camera.updateProjectionMatrix();
    roof.position.y = 1.65 * (1 - motion.roof);
    roof.visible = motion.roof > .018;
    for (const material of roofMaterials) material.opacity = motion.roof ** 1.6;
    shell.scale.y = .20 + motion.roof * .8;
    shell.position.y = .42 * (1 - shell.scale.y);
    sun.intensity = 2.4 - 1.9 * motion.dusk;
    sky.intensity = 1.5 - .55 * motion.dusk;
    glow.intensity = 52 * motion.dusk;
    lamp.emissiveIntensity = .55 + 1.85 * motion.dusk;
    renderer.render(scene, camera);
    if (moving) schedule();
    else lastTime = 0;
  }

  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }

  function resize() {
    width = mount.clientWidth;
    height = mount.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const half = Math.max(6.2, 8.4 / aspect);
    camera.left = -half * aspect;
    camera.right = half * aspect;
    camera.top = half;
    camera.bottom = -half;
    camera.near = .1;
    camera.far = 100;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(mount);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  }).observe(stage);

  controls.hidden = false;
  stage.dataset.ready = 'true';
  stage.dataset.view = view;
  stage.querySelector('#model-caption').textContent = captions[view];
  controls.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
    view = button.dataset.view;
    stage.dataset.view = view;
    stage.querySelector('#model-caption').textContent = captions[view];
    for (const item of controls.querySelectorAll('[data-view]')) item.setAttribute('aria-pressed', String(item === button));
    target.roof = view === 'plan' ? 0 : 1;
    target.elevation = view === 'plan' ? 1.12 : .43;
    target.dusk = view === 'dusk' ? 1 : 0;
    schedule();
  }));
  controls.querySelectorAll('[data-turn]').forEach(button => button.addEventListener('click', () => {
    target.angle += Number(button.dataset.turn) * Math.PI / 7;
    schedule();
  }));

  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = event.clientX;
    canvas.setPointerCapture(event.pointerId);
    stage.classList.add('dragging');
  });
  canvas.addEventListener('pointermove', event => {
    if (pointer === null || !event.isPrimary) return;
    target.angle += (event.clientX - pointer) * .009;
    pointer = event.clientX;
    schedule();
  });
  canvas.addEventListener('lostpointercapture', () => {
    pointer = null;
    stage.classList.remove('dragging');
  });
  canvas.addEventListener('webglcontextlost', () => {
    observer.disconnect();
    controls.hidden = true;
    delete stage.dataset.ready;
    mount.hidden = true;
    stage.querySelector('#model-caption').textContent = 'Architectural study';
  });
  reduceMotion.addEventListener('change', schedule);
  resize();
}
