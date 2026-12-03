import type * as THREE from "three";
import { withBasePath } from "@/lib/base-path";

/**
 * Anatomical skeleton from BodyParts3D (© The Database Center for Life Science, CC BY 4.0),
 * reduced for the web. Each mesh in /models/skeleton.glb is one region; its node name is the region tag.
 * Units are metres, y up, feet at y = 0, facing +z.
 */
export type Region =
  | "skull"
  | "c-upper"
  | "cervical"
  | "t-upper"
  | "thoracic"
  | "lumbar"
  | "lumbar-low"
  | "sacrum"
  | "ribs"
  | "shoulder"
  | "shoulder-o"
  | "arm"
  | "pelvis"
  | "hip"
  | "leg"
  | "knee"
  | "nerve";

export const MODEL_URL = withBasePath("/models/skeleton.glb");
export const BODY_HEIGHT = 1.707;

/** Camera framing + highlighted regions per condition slug. Anchor is in skeleton space. */
export const views: Record<string, { anchor: [number, number, number]; dist: number; rot: number; regions: Region[] }> = {
  headaches: { anchor: [0, 1.6, 0.0], dist: 1.05, rot: 0.55, regions: ["skull", "c-upper"] },
  "neck-pain": { anchor: [0, 1.49, -0.05], dist: 0.95, rot: Math.PI - 0.6, regions: ["c-upper", "cervical"] },
  whiplash: { anchor: [0, 1.46, -0.04], dist: 1.15, rot: Math.PI / 2, regions: ["c-upper", "cervical", "t-upper"] },
  "shoulder-pain": { anchor: [-0.17, 1.34, -0.03], dist: 1.05, rot: 0.75, regions: ["shoulder"] },
  "back-pain": { anchor: [0, 1.05, -0.06], dist: 1.35, rot: Math.PI - 0.5, regions: ["lumbar", "lumbar-low", "sacrum"] },
  "hip-pain": { anchor: [-0.09, 0.88, -0.02], dist: 1.25, rot: 0.55, regions: ["pelvis", "hip"] },
  sciatica: { anchor: [0.08, 0.76, -0.06], dist: 2.0, rot: Math.PI - 0.45, regions: ["lumbar-low", "sacrum", "nerve"] },
  "knee-pain": { anchor: [-0.09, 0.4, 0.0], dist: 1.1, rot: 0.35, regions: ["knee"] },
};

export const regionToCondition: Partial<Record<Region, string>> = {
  skull: "headaches",
  "c-upper": "neck-pain",
  cervical: "neck-pain",
  "t-upper": "whiplash",
  shoulder: "shoulder-pain",
  "shoulder-o": "shoulder-pain",
  lumbar: "back-pain",
  "lumbar-low": "back-pain",
  sacrum: "back-pain",
  pelvis: "hip-pain",
  hip: "hip-pain",
  knee: "knee-pain",
  leg: "sciatica",
  nerve: "sciatica",
};

/** Approximate course of the right sciatic nerve: L4–S1 roots, sciatic notch, back of the thigh, popliteal fossa. */
const NERVE: [number, number, number][] = [
  [0.02, 1.0, -0.07],
  [0.04, 0.93, -0.09],
  [0.075, 0.86, -0.085],
  [0.09, 0.78, -0.06],
  [0.095, 0.66, -0.045],
  [0.09, 0.54, -0.04],
  [0.085, 0.47, -0.045],
];

export async function loadSkeleton(three: typeof THREE) {
  const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
    import("three/examples/jsm/loaders/GLTFLoader.js"),
    import("three/examples/jsm/libs/meshopt_decoder.module.js"),
  ]);
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(MODEL_URL);

  const root = gltf.scene;
  const meshes: THREE.Mesh[] = [];
  const materials = new Map<Region, THREE.MeshStandardMaterial>();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const tag = (mesh.name || mesh.parent?.name || "skull") as Region;
    let m = materials.get(tag);
    if (!m) {
      m = new three.MeshStandardMaterial({ color: 0xede7dc, roughness: 0.55, metalness: 0 });
      materials.set(tag, m);
    }
    (mesh.material as THREE.Material).dispose();
    mesh.material = m;
    mesh.userData.tag = tag;
    meshes.push(mesh);
  });

  const nerveMat = new three.MeshStandardMaterial({
    color: 0xd7262e,
    emissive: 0xd7262e,
    emissiveIntensity: 0.5,
    roughness: 0.4,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const curve = new three.CatmullRomCurve3(NERVE.map((p) => new three.Vector3(...p)));
  const nerve = new three.Mesh(new three.TubeGeometry(curve, 80, 0.0045, 8, false), nerveMat);
  nerve.userData.tag = "nerve";
  nerve.renderOrder = 2;
  root.add(nerve);

  return { root, meshes, materials, nerveMat };
}
