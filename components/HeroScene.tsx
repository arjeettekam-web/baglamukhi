"use client";

import { useEffect, useRef } from "react";

/** Lotus + rotating yantra + rising embers. Drag to spin, tap to "awaken". Listens for window "pulse" events (from the mala). */
export default function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    const webglOK = () => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    };
    if (!webglOK()) return;

    import("three").then((THREE) => {
      if (disposed) return;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isSmall = matchMedia("(max-width:600px)").matches;

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isSmall, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      scene.add(new THREE.AmbientLight(0xffe2a0, 0.7));
      const core = new THREE.PointLight(0xffb020, 8, 22);
      core.position.set(0, 1, 0);
      scene.add(core);
      const group = new THREE.Group();
      scene.add(group);

      // Petals
      const sh = new THREE.Shape();
      sh.moveTo(0, 0);
      sh.bezierCurveTo(0.55, 0.5, 0.5, 1.5, 0, 2.1);
      sh.bezierCurveTo(-0.5, 1.5, -0.55, 0.5, 0, 0);
      const petalGeo = new THREE.ShapeGeometry(sh, 14);
      const layers = [
        { n: 12, a: 1.22, s: 1, c: 0xffc233, off: 0, y: 0 },
        { n: 12, a: 0.85, s: 0.82, c: 0xffa51f, off: Math.PI / 12, y: 0.1 },
        { n: 8, a: 0.45, s: 0.56, c: 0xfff0a0, off: 0, y: 0.2 },
      ];
      const petals: { m: InstanceType<typeof THREE.Mesh>; base: number; ph: number }[] = [];
      layers.forEach((L) => {
        const mat = new THREE.MeshStandardMaterial({ color: L.c, emissive: L.c, emissiveIntensity: 0.4, side: THREE.DoubleSide, metalness: 0.5, roughness: 0.4, transparent: true, opacity: 0.93 });
        for (let i = 0; i < L.n; i++) {
          const pivot = new THREE.Group();
          pivot.rotation.y = L.off + (i / L.n) * Math.PI * 2;
          pivot.position.y = L.y;
          const m = new THREE.Mesh(petalGeo, mat);
          m.scale.setScalar(L.s);
          m.rotation.x = L.a;
          pivot.add(m);
          group.add(pivot);
          petals.push({ m, base: L.a, ph: i * 0.7 });
        }
      });
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff2b0 }));
      orb.position.y = 0.55;
      group.add(orb);
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.9, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      halo.position.y = 0.55;
      group.add(halo);

      // Yantra rings + triangles
      const yantra = new THREE.Group();
      yantra.position.y = -0.1;
      group.add(yantra);
      const gold = new THREE.MeshBasicMaterial({ color: 0xf5b82e, transparent: true, opacity: 0.75 });
      [3.4, 3.9, 4.5].forEach((r, i) => {
        const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02 + (i === 1 ? 0.015 : 0), 6, 96), gold);
        t.rotation.x = Math.PI / 2;
        yantra.add(t);
      });
      const tri = [0, 1].map((k) => {
        const w = new THREE.Group();
        const t = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.028, 6, 3), gold);
        t.rotation.x = Math.PI / 2;
        w.add(t);
        w.rotation.y = (k * Math.PI) / 3;
        yantra.add(w);
        return w;
      });

      // Embers
      const N = isSmall ? 220 : 420;
      const pos = new Float32Array(N * 3);
      const spd = new Float32Array(N);
      const reset = (i: number, init: boolean) => {
        const a = Math.random() * 6.283, r = Math.random() * 3.4;
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = init ? Math.random() * 7 : -0.3;
        pos[i * 3 + 2] = Math.sin(a) * r;
        spd[i] = 0.4 + Math.random() * 0.9;
      };
      for (let i = 0; i < N; i++) reset(i, true);
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffd34d, size: 0.08, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })));

      // Fit camera to canvas
      const fit = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        const dist = Math.min(15, Math.max(8, 2.9 / (Math.tan(THREE.MathUtils.degToRad(22.5)) * cam.aspect)));
        cam.position.set(0, dist * 0.36, dist * 0.93);
        cam.lookAt(0, -dist * 0.1, 0);
        cam.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(fit);
      ro.observe(canvas);
      fit();

      // Interaction
      let pulse = 0, drag = false, lx = 0, ly = 0, moved = 0, vy = 0, tiltX = 0, tiltT = 0;
      const onPulse = (e: Event) => (pulse = Math.min(1.6, pulse + ((e as CustomEvent<number>).detail || 0.5)));
      const down = (e: PointerEvent) => { drag = true; lx = e.clientX; ly = e.clientY; moved = 0; canvas.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!drag) return;
        const dx = e.clientX - lx, dy = e.clientY - ly;
        lx = e.clientX; ly = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        vy = dx * 0.01;
        group.rotation.y += vy;
        tiltT = THREE.MathUtils.clamp(tiltT + dy * 0.004, -0.35, 0.35);
      };
      const up = () => { if (drag && moved < 8) pulse = 1.2; drag = false; };
      window.addEventListener("pulse", onPulse);
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);

      // Render loop, paused when offscreen
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(canvas);
      const timer = new THREE.Timer();
      let raf = 0;
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        timer.update(now);
        if (!visible || document.hidden) return;
        const t = timer.getElapsed();
        if (!drag) { vy *= 0.95; group.rotation.y += vy + (reduced ? 0 : 0.0025); }
        tiltX += (tiltT - tiltX) * 0.08;
        if (!drag) tiltT *= 0.98;
        group.rotation.x = tiltX;
        pulse *= 0.94;
        group.scale.setScalar(1 + pulse * 0.1);
        core.intensity = 8 + Math.sin(t * 2) * 1.5 + pulse * 20;
        orb.scale.setScalar(1 + Math.sin(t * 3) * 0.05 + pulse * 0.35);
        halo.scale.setScalar(1 + Math.sin(t * 2) * 0.08 + pulse * 0.6);
        petals.forEach((p) => (p.m.rotation.x = p.base + Math.sin(t * 1.2 + p.ph) * 0.03 - pulse * 0.08));
        yantra.rotation.y = -t * 0.12;
        tri[0].rotation.y = t * 0.2;
        tri[1].rotation.y = Math.PI / 3 - t * 0.2;
        const arr = pg.attributes.position.array as Float32Array;
        for (let i = 0; i < N; i++) {
          arr[i * 3 + 1] += spd[i] * 0.016 * (1 + pulse * 2);
          arr[i * 3] += Math.sin(t + i) * 0.002;
          if (arr[i * 3 + 1] > 7) reset(i, false);
        }
        pg.attributes.position.needsUpdate = true;
        renderer.render(scene, cam);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pulse", onPulse);
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up);
        canvas.removeEventListener("pointercancel", up);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          m.geometry?.dispose();
          const mat = m.material;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas id="heroCanvas" ref={ref} aria-hidden="true" />;
}
