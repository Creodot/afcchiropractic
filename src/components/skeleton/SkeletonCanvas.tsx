"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";

type Props = {
  /** Condition slug to focus, or null for the full-body overview. */
  active: string | null;
  onPick?: (slug: string) => void;
  /** How the idle view frames the body: `zoom` > 1 moves in, `y` is the focus height as a share of the body (0 feet, 1 head), `rot` holds a fixed angle instead of slowly spinning. */
  overview?: { zoom: number; y: number; rot?: number };
  className?: string;
};

/**
 * Real-time 3D skeleton (Three.js, loaded on demand). Focusing a condition rotates the body,
 * flies the camera to the region and lights the affected bones red. Drag to rotate, tap a bone to pick.
 */
export function SkeletonCanvas({ active, onPick, overview = { zoom: 1, y: 0.5 }, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const pickRef = useRef(onPick);
  const overviewRef = useRef(overview);
  const ready = useRef<HTMLDivElement>(null);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    pickRef.current = onPick;
  }, [onPick]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { loadSkeleton, views, regionToCondition, BODY_HEIGHT } = await import("./anatomy");
      const { root, meshes, materials, nerveMat } = await loadSkeleton(THREE);
      if (disposed) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.75 : 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.touchAction = "pan-y";
      el.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(26, 1, 0.05, 50);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cfc2, 1.1));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(2, 3.5, 3);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffe9e6, 1.4);
      rim.position.set(-3, 2, -3);
      scene.add(rim);
      const fill = new THREE.DirectionalLight(0xffffff, 0.5);
      fill.position.set(0, -1, 2);
      scene.add(fill);

      const body = new THREE.Group();
      body.add(root);
      scene.add(body);

      // Soft contact shadow
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const g = c.getContext("2d")!;
      const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, "rgba(12,12,13,0.22)");
      grad.addColorStop(1, "rgba(12,12,13,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.7, 0.4),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.002;
      scene.add(shadow);

      // Pulse marker
      const pc = document.createElement("canvas");
      pc.width = pc.height = 64;
      const pg = pc.getContext("2d")!;
      pg.strokeStyle = "#d7262e";
      pg.lineWidth = 4;
      pg.beginPath();
      pg.arc(32, 32, 26, 0, Math.PI * 2);
      pg.stroke();
      const pulseMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(pc), transparent: true, depthTest: false });
      const pulse = new THREE.Sprite(pulseMat);
      scene.add(pulse);

      const base = new THREE.Color(0xede7dc);
      const hot = new THREE.Color(0xf2b9b4);
      const red = new THREE.Color(0xd7262e);
      const heat = new Map<string, number>();

      // State
      const restRot = overviewRef.current.rot;
      let rot = restRot ?? 0.35;
      let rotTarget = rot;
      let dragging = false;
      let dragMoved = 0;
      let lastX = 0;
      const look = new THREE.Vector3(0, 0.88, 0);
      let dist = 4.6;
      let currentSlug: string | null | undefined = undefined;
      const Y = new THREE.Vector3(0, 1, 0);

      const fitDist = () => {
        const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const h = (BODY_HEIGHT + 0.12) / 2 / tanHalfFov;
        const w = 0.75 / 2 / tanHalfFov / camera.aspect;
        return Math.max(h, w) * 1.02;
      };

      const resize = () => {
        const { width, height } = el.getBoundingClientRect();
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // Interaction
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const hit = (e: PointerEvent) => {
        const r = renderer.domElement.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        return ray.intersectObjects(meshes, false)[0];
      };
      const slugAt = (e: PointerEvent) => {
        const tag = hit(e)?.object.userData.tag as keyof typeof regionToCondition | undefined;
        return tag && regionToCondition[tag];
      };
      const onDown = (e: PointerEvent) => {
        dragging = true;
        dragMoved = 0;
        lastX = e.clientX;
      };
      const onMove = (e: PointerEvent) => {
        if (dragging) {
          const dx = e.clientX - lastX;
          lastX = e.clientX;
          dragMoved += Math.abs(dx);
          rotTarget += dx * 0.01;
          rot += dx * 0.01;
        } else if (e.pointerType === "mouse") {
          renderer.domElement.style.cursor = slugAt(e) ? "pointer" : "grab";
        }
      };
      const onUp = (e: PointerEvent) => {
        if (dragging && dragMoved < 6) {
          const slug = slugAt(e);
          if (slug) pickRef.current?.(slug);
        }
        dragging = false;
      };
      const onCancel = () => {
        dragging = false;
      };
      renderer.domElement.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onCancel);

      // Only render while on screen
      let visible = false;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: "100px" });
      io.observe(el);

      const tmp = new THREE.Vector3();
      let last = performance.now();
      let raf = 0;
      let t = 0;
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!visible || document.hidden) return;
        t += dt;

        const slug = activeRef.current;
        const view = slug ? views[slug] : undefined;

        if (slug !== currentSlug) {
          currentSlug = slug;
          const target = view?.rot ?? restRot;
          if (target !== undefined) {
            // Shortest way round to the view angle
            const twoPi = Math.PI * 2;
            rotTarget = target + Math.round((rot - target) / twoPi) * twoPi;
          }
          ready.current?.setAttribute("data-ready", "1");
        }

        if (!view && restRot === undefined && !dragging && !reduce) {
          rotTarget += dt * 0.28;
        }
        const ease = 1 - Math.pow(0.0015, dt);
        rot += (rotTarget - rot) * ease;
        body.rotation.y = rot;

        // Camera
        const anchor = view ? tmp.set(...view.anchor).applyAxisAngle(Y, rot) : tmp.set(0, BODY_HEIGHT * overviewRef.current.y + 0.02, 0);
        look.lerp(anchor, ease);
        const want = view ? view.dist * Math.max(1, Math.pow(1.1 / camera.aspect, 0.75)) : fitDist() / overviewRef.current.zoom;
        dist += (want - dist) * ease;
        const bob = reduce ? 0 : Math.sin(t * 0.6) * 0.008;
        camera.position.set(look.x, look.y + dist * 0.1 + bob, look.z + dist);
        camera.lookAt(look);

        // Highlight
        const regions = new Set<string>(view?.regions ?? []);
        materials.forEach((m, tag) => {
          const target = regions.has(tag) ? 1 : 0;
          const prev = heat.get(tag) ?? 0;
          const h = prev + (target - prev) * ease;
          heat.set(tag, h);
          m.color.copy(base).lerp(hot, h * 0.85);
          m.emissive.copy(red).multiplyScalar(h * (0.35 + Math.sin(t * 3) * 0.08));
        });
        nerveMat.opacity += ((regions.has("nerve") ? 1 : 0) - nerveMat.opacity) * ease;

        // Pulse + label
        if (view) {
          pulse.position.copy(anchor);
          const phase = (t * 0.9) % 1;
          pulse.scale.setScalar((0.04 + phase * 0.08) * view.dist);
          pulseMat.opacity = 1 - phase;
          pulse.visible = true;
          if (label.current) {
            const p = anchor.clone().project(camera);
            const r = el.getBoundingClientRect();
            const x = ((p.x + 1) / 2) * r.width;
            const y = ((1 - p.y) / 2) * r.height;
            label.current.style.transform = `translate(${x}px, ${y}px)`;
            label.current.dataset.flip = x > r.width * 0.55 ? "1" : "";
            label.current.style.opacity = "1";
          }
        } else {
          pulse.visible = false;
          if (label.current) label.current.style.opacity = "0";
        }

        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        renderer.domElement.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onCancel);
        scene.traverse((o) => {
          const mesh = o as import("three").Mesh;
          mesh.geometry?.dispose();
        });
        materials.forEach((m) => m.dispose());
        nerveMat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={wrap} className={clsx("select-none", className ?? "relative")}>
      <div ref={ready} className="pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-700 data-[ready]:opacity-0">
        <span className="size-6 animate-spin rounded-full border-2 border-ink/10 border-t-red" />
      </div>
      <div
        ref={label}
        aria-hidden
        className="group/label pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-300"
      >
        <span className="absolute left-0 top-0 h-px w-14 origin-left -rotate-[30deg] bg-red/70 group-data-[flip=1]/label:-left-14 group-data-[flip=1]/label:origin-right group-data-[flip=1]/label:rotate-[30deg]" />
        <span className="absolute left-[3rem] -top-[2.15rem] whitespace-nowrap group-data-[flip=1]/label:left-auto group-data-[flip=1]/label:right-[3rem] rounded-full border border-red/20 bg-white/90 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-red backdrop-blur">
          {active && codes[active]}
        </span>
      </div>
    </div>
  );
}

// Small sync copy so the label text doesn't need the three.js chunk.
const codes: Record<string, string> = {
  headaches: "Cranium · C1–C2",
  "neck-pain": "Cervical spine · C1–C7",
  whiplash: "C2–T1 · Soft tissue",
  "shoulder-pain": "Glenohumeral joint",
  "back-pain": "Lumbar spine · L1–L5",
  "hip-pain": "Acetabulum · Femoral head",
  sciatica: "L4–S1 · Sciatic nerve",
  "knee-pain": "Tibiofemoral joint · Patella",
};
