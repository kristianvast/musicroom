import * as THREE from "three";
import { CRT_CURVE_K, unbendPoint } from "../chrome/crtOptics";
import { wrapDelta } from "../core/carouselMath";
import type { CatalogRecord } from "../data/catalog";
import {
  createSleeveFrontTexture,
  createSpineTexture,
  createVinylDiscTexture,
} from "./homeThreeTextures";

type RecordRig = {
  readonly group: THREE.Group;
  readonly sleeveMesh: THREE.Mesh;
  readonly discMesh: THREE.Mesh;
  readonly materials: readonly THREE.MeshStandardMaterial[];
  peek: number;
  spin: number;
};

export type HomeThreeStage = {
  readonly render: (offset: number, tiltX: number, tiltY: number, dt: number, reducedMotion: boolean) => void;
  readonly hitTest: (clientX: number, clientY: number) => number;
  readonly dispose: () => void;
};

const POST_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const POST_FRAG = `
uniform sampler2D map;
uniform float k;
uniform float fade;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  vec2 st = vec2(p.x * (1.0 + k * p.y * p.y), p.y * (1.0 + k * p.x * p.x)) * 0.5 + 0.5;
  if (st.x < 0.0 || st.x > 1.0 || st.y < 0.0 || st.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec2 edge = smoothstep(vec2(0.0), vec2(fade), st) * smoothstep(vec2(0.0), vec2(fade), 1.0 - st);
  vec4 tex = texture2D(map, st);
  gl_FragColor = vec4(tex.rgb * (edge.x * edge.y), tex.a * (edge.x * edge.y));
}
`;

export function createHomeThreeStage(
  host: HTMLElement,
  records: readonly CatalogRecord[],
): HomeThreeStage | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch (err) {
    if (err instanceof Error) return null;
    throw err;
  }

  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.domElement.className = "arc-three-canvas";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(16, 16 / 10, 0.1, 100);
  camera.position.set(0, 0, 10);

  const ambient = new THREE.AmbientLight(0xf6f2e8, 1.18);
  const keyLight = new THREE.DirectionalLight(0xfff6e5, 2.05);
  keyLight.position.set(1.8, 3.2, 6.5);
  const rimLight = new THREE.DirectionalLight(0xcfdaf5, 0.85);
  rimLight.position.set(-4.2, 2.0, 3.5);
  scene.add(ambient, keyLight, rimLight);

  const sleeveSize = 1.16;
  const sleeveDepth = 0.056;
  const sleeveGeo = new THREE.BoxGeometry(sleeveSize, sleeveSize, sleeveDepth);
  const discGeo = new THREE.CylinderGeometry(sleeveSize * 0.455, sleeveSize * 0.455, 0.012, 64);
  discGeo.rotateX(Math.PI / 2);

  const textures: THREE.Texture[] = [];
  const rigs: RecordRig[] = [];

  for (let i = 0; i < records.length; i += 1) {
    const rec = records[i];
    if (!rec) continue;
    const frontTex = createSleeveFrontTexture(rec, i + 1);
    const spineTex = createSpineTexture(rec);
    const discTex = createVinylDiscTexture(rec);
    textures.push(frontTex, spineTex, discTex);

    const sideMat = new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.72, metalness: 0.06 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0x161513, roughness: 0.85, metalness: 0.04 });
    const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.56, metalness: 0.08 });
    const backMat = new THREE.MeshStandardMaterial({ color: 0x141312, roughness: 0.8, metalness: 0.05 });
    const discMat = new THREE.MeshStandardMaterial({ map: discTex, roughness: 0.34, metalness: 0.22 });

    const sleeveMesh = new THREE.Mesh(sleeveGeo, [sideMat, sideMat, edgeMat, edgeMat, frontMat, backMat]);
    sleeveMesh.userData["recordIndex"] = i;

    const discMesh = new THREE.Mesh(discGeo, [edgeMat, discMat, discMat]);
    discMesh.position.set(0, 0, -sleeveDepth * 0.64);
    discMesh.userData["recordIndex"] = i;

    const group = new THREE.Group();
    group.add(discMesh, sleeveMesh);
    scene.add(group);

    rigs.push({
      group,
      sleeveMesh,
      discMesh,
      materials: [sideMat, edgeMat, frontMat, backMat, discMat],
      peek: 0,
      spin: 0,
    });
  }

  const target = new THREE.WebGLRenderTarget(1, 1, {
    samples: 4,
    type: THREE.UnsignedByteType,
  });
  const postMat = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: target.texture },
      k: { value: CRT_CURVE_K },
      fade: { value: 0.045 },
    },
    vertexShader: POST_VERT,
    fragmentShader: POST_FRAG,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
  postQuad.frustumCulled = false;
  const postScene = new THREE.Scene();
  postScene.add(postQuad);
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  const resize = (): void => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    renderer.setSize(w, h, false);
    target.setSize(Math.round(w * dpr), Math.round(h * dpr));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  const render = (
    offset: number,
    tiltX: number,
    tiltY: number,
    dt: number,
    reducedMotion: boolean,
  ): void => {
    const w = Math.max(1, host.clientWidth);
    const isNarrow = w < 760;
    const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const targetSleeveWorld = isNarrow ? viewH * 0.42 : viewH * 0.49;
    const baseScale = targetSleeveWorld / sleeveSize;
    const spacing = targetSleeveWorld * (isNarrow ? 1.24 : 1.32);
    const arcR = spacing * 3.85;
    const centerY = isNarrow ? viewH * 0.05 : viewH * 0.04;
    const count = rigs.length;

    for (let i = 0; i < count; i += 1) {
      const rig = rigs[i];
      if (!rig) continue;
      const delta = wrapDelta(i, offset, count);
      const absDelta = Math.abs(delta);
      const angle = (delta * spacing) / arcR;
      const visible = absDelta < 2.65 && Math.abs(angle) < 1.15;
      rig.group.visible = visible;
      if (!visible) continue;

      const x = Math.sin(angle) * arcR;
      const drop = (1 - Math.cos(angle)) * arcR * 0.92;
      const z = -Math.abs(delta) * 0.46;
      const scale = baseScale * Math.max(0.84, 1 - absDelta * 0.065);

      rig.group.position.set(x, centerY - drop, z);
      rig.group.scale.setScalar(scale);

      const activeAmt = THREE.MathUtils.clamp(1 - absDelta / 0.95, 0, 1);
      const lit = 0.34 + 0.86 * (activeAmt * activeAmt * (3 - 2 * activeAmt));
      for (const mat of rig.materials) {
        mat.color.setScalar(lit);
      }

      const tx = absDelta < 0.35 && !reducedMotion ? tiltX * 0.14 : 0;
      const ty = absDelta < 0.35 && !reducedMotion ? tiltY * -0.11 : 0;
      rig.group.rotation.set(ty, -delta * 0.24 + tx, -angle * 0.86);

      const targetPeek = absDelta < 0.18 ? 1 : 0;
      rig.peek = reducedMotion
        ? targetPeek
        : THREE.MathUtils.damp(rig.peek, targetPeek, targetPeek > 0.5 ? 4.2 : 6.2, dt);
      if (rig.peek > 0.02 && !reducedMotion) {
        rig.spin += dt * 0.42 * rig.peek;
      }
      rig.discMesh.position.y = rig.peek * sleeveSize * 0.36;
      rig.discMesh.rotation.z = rig.spin;
    }

    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  };

  const hitTest = (clientX: number, clientY: number): number => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return -1;
    const pt = unbendPoint(clientX, clientY, rect);
    pointerNdc.x = ((pt.x - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((pt.y - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const meshes = rigs.filter((r) => r.group.visible).flatMap((r) => [r.sleeveMesh, r.discMesh]);
    const hits = raycaster.intersectObjects(meshes, false);
    const hitIdx = hits[0]?.object.userData["recordIndex"];
    return typeof hitIdx === "number" ? hitIdx : -1;
  };

  const dispose = (): void => {
    ro.disconnect();
    sleeveGeo.dispose();
    discGeo.dispose();
    postQuad.geometry.dispose();
    postMat.dispose();
    target.dispose();
    for (const tex of textures) tex.dispose();
    for (const rig of rigs) {
      for (const mat of rig.materials) mat.dispose();
    }
    renderer.dispose();
    renderer.domElement.remove();
  };

  return { render, hitTest, dispose };
}
