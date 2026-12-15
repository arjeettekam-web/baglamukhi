"use client";

import { useEffect, useRef, useState } from "react";
import { PUJAS, T, rupees, type Lang, type Puja } from "@/lib/content";

/* Cards sit on an arc of a ring with 8 slots (45° apart), so neighbours show at the same angle whatever the card count. */
const SLOTS = 8;
const START = 1; // card shown in front first

/** Card face drawn on a 2D canvas, used as a texture on each 3D card. */
function drawCard(p: Puja, lang: Lang, fonts: { serif: string; sans: string; deva: string }) {
  const W = 512, H = 700;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    g.beginPath(); g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  };
  rr(8, 8, W - 16, H - 16, 40);
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#4a1019"); bg.addColorStop(1, "#16050b");
  g.fillStyle = bg; g.fill();
  const glow = g.createRadialGradient(W / 2, 210, 10, W / 2, 210, 260);
  glow.addColorStop(0, "#ffd23f55"); glow.addColorStop(1, "#ffd23f00");
  g.save(); g.clip(); g.fillStyle = glow; g.fillRect(0, 0, W, H); g.restore();
  const br = g.createLinearGradient(0, 0, W, H);
  br.addColorStop(0, "#ffd23f"); br.addColorStop(1, "#ff8a1f");
  g.lineWidth = 6; g.strokeStyle = br; rr(8, 8, W - 16, H - 16, 40); g.stroke();
  g.lineWidth = 1.5; g.globalAlpha = 0.4; rr(28, 28, W - 56, H - 56, 28); g.stroke(); g.globalAlpha = 1;

  g.textAlign = "center";
  g.font = "140px serif"; g.fillStyle = "#fff"; g.fillText(p.icon, W / 2, 225);

  const hi = lang === "hi";
  const main = hi ? p.hi : p.en, second = hi ? p.en : p.hi;
  g.fillStyle = "#ffd23f";
  g.font = hi ? `700 44px ${fonts.deva}` : `700 48px ${fonts.serif}`;
  const lines: string[] = [];
  let line = "";
  main.split(" ").forEach((w) => {
    const t = line ? line + " " + w : w;
    if (g.measureText(t).width > 400) { lines.push(line); line = w; } else line = t;
  });
  lines.push(line);
  let y = 330;
  lines.forEach((l) => { g.fillText(l, W / 2, y); y += 54; });
  g.fillStyle = "#f5b82e";
  g.font = hi ? `500 26px ${fonts.sans}` : `500 28px ${fonts.deva}`;
  g.fillText(second, W / 2, y + 4);

  // Price + duration
  const t = T[lang];
  const priceTxt = p.price ? rupees(p.price) : t.onCall;
  const pg = g.createLinearGradient(W / 2 - 120, 0, W / 2 + 120, 0);
  pg.addColorStop(0, "#ffd23f"); pg.addColorStop(1, "#ff8a1f");
  g.fillStyle = pg;
  // Cormorant uses old-style figures; the Devanagari face has lining digits.
  g.font = p.price ? `700 52px ${fonts.deva}` : `700 34px ${hi ? fonts.deva : fonts.serif}`;
  g.fillText(priceTxt, W / 2, y + 80);
  if (p.time) {
    g.fillStyle = "#c9b48a";
    g.font = `500 24px ${hi ? fonts.deva : fonts.sans}`;
    g.fillText(`${p.time[lang]}${p.receipt ? ` · ${t.receipt} ${rupees(p.receipt)}` : ""}`, W / 2, y + 120);
  }

  g.fillStyle = "#c9b48a";
  g.font = `500 24px ${hi ? fonts.deva : fonts.sans}`;
  g.fillText(t.tapBook, W / 2, H - 62);
  return c;
}

export default function PujaRing({ lang, onBook }: { lang: Lang; onBook: (i: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(START);
  const [noGL, setNoGL] = useState(false);
  const api = useRef<{ redraw: (l: Lang) => void; goTo: (i: number) => void } | null>(null);
  const langRef = useRef(lang);
  const onBookRef = useRef(onBook);
  useEffect(() => { onBookRef.current = onBook; }, [onBook]);

  useEffect(() => {
    langRef.current = lang;
    api.current?.redraw(lang);
  }, [lang]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};
    const ok = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();
    if (!ok) { queueMicrotask(() => setNoGL(true)); return; }

    const css = getComputedStyle(document.documentElement);
    const fonts = {
      serif: css.getPropertyValue("--f-serif").trim() || "serif",
      sans: css.getPropertyValue("--f-sans").trim() || "sans-serif",
      deva: css.getPropertyValue("--f-deva").trim() || "sans-serif",
    };
    const fontsReady = Promise.all([
      document.fonts.load(`700 48px ${fonts.serif}`, "Ab"),
      document.fonts.load(`700 52px ${fonts.deva}`, "₹1"),
      document.fonts.load(`700 44px ${fonts.deva}`, "अ"),
      document.fonts.load(`500 26px ${fonts.deva}`, "अ"),
      document.fonts.load(`500 26px ${fonts.sans}`, "Ab"),
    ]).catch(() => {}).then(() => document.fonts.ready);

    Promise.all([import("three"), fontsReady]).then(([THREE]) => {
      if (disposed) return;
      const isSmall = matchMedia("(max-width:600px)").matches;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isSmall, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x12040a, 9, 17);
      const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
      cam.position.set(0, 0.5, 9.6);
      cam.lookAt(0, 0, 0);
      const fit = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        // keep the front card fully visible on narrow screens
        cam.position.z = cam.aspect < 0.8 ? 10.2 / Math.max(cam.aspect / 0.8, 0.72) : 10.2;
        cam.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(fit);
      ro.observe(canvas);
      fit();

      const N = PUJAS.length, step = (Math.PI * 2) / SLOTS, R = 4.3;
      const minRot = -(N - 1) * step, maxRot = 0;
      const ring = new THREE.Group();
      scene.add(ring);
      const geo = new THREE.PlaneGeometry(2.6, 3.5);
      const tex = (p: Puja) => {
        const t = new THREE.CanvasTexture(drawCard(p, langRef.current, fonts));
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        return t;
      };
      const cards = PUJAS.map((p, i) => {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(p), transparent: true }));
        const a = i * step;
        m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
        m.rotation.y = a;
        m.userData.i = i;
        ring.add(m);
        return m;
      });
      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(5.6, 48),
        new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = -2.1;
      scene.add(disc);
      const sp = new Float32Array(150 * 3);
      for (let i = 0; i < 150; i++) { sp[i * 3] = (Math.random() - 0.5) * 14; sp[i * 3 + 1] = (Math.random() - 0.5) * 7; sp[i * 3 + 2] = (Math.random() - 0.5) * 14; }
      const sg = new THREE.BufferGeometry();
      sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
      const sparks = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffd34d, size: 0.06, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
      scene.add(sparks);

      let rot = -START * step, target = rot, vel = 0, drag = false, lx = 0, moved = 0, front = START;
      const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
      const frontIndex = () => clamp(Math.round(-rot / step), 0, N - 1);

      api.current = {
        redraw: () => cards.forEach((m, i) => { m.material.map?.dispose(); m.material.map = tex(PUJAS[i]); m.material.needsUpdate = true; }),
        goTo: (i) => { target = -clamp(i, 0, N - 1) * step; },
      };

      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
      const down = (e: PointerEvent) => { drag = true; lx = e.clientX; moved = 0; vel = 0; canvas.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!drag) return;
        const dx = e.clientX - lx;
        lx = e.clientX;
        moved += Math.abs(dx);
        vel = dx * 0.008;
        rot = clamp(rot + vel, minRot - 0.3, maxRot + 0.3);
        target = rot;
      };
      const end = (e: PointerEvent) => {
        if (!drag) return;
        drag = false;
        if (moved < 8) {
          const r = canvas.getBoundingClientRect();
          ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
          ray.setFromCamera(ndc, cam);
          const hit = ray.intersectObjects(cards)[0];
          if (hit) {
            const i = hit.object.userData.i as number;
            if (i === frontIndex()) onBookRef.current(i);
            else target = -i * step;
          }
        } else target = clamp(Math.round((rot + vel * 10) / step) * step, minRot, maxRot);
      };
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", end);
      canvas.addEventListener("pointercancel", end);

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
        if (!drag) rot += (target - rot) * 0.12;
        ring.rotation.y = rot;
        const f = frontIndex();
        if (f !== front) { front = f; setActive(f); }
        cards.forEach((m, i) => {
          const z = Math.cos(i * step + rot);
          m.scale.setScalar(1 + Math.max(0, z - 0.9) * 0.8);
          m.position.y = Math.sin(t * 1.1 + i) * 0.06;
          m.material.opacity = 0.35 + 0.65 * Math.max(0, (z + 1) / 2);
        });
        sparks.rotation.y = t * 0.03;
        renderer.render(scene, cam);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", end);
        canvas.removeEventListener("pointercancel", end);
        cards.forEach((m) => { m.material.map?.dispose(); m.material.dispose(); });
        geo.dispose(); disc.geometry.dispose(); disc.material.dispose(); sg.dispose(); sparks.material.dispose();
        renderer.dispose();
        api.current = null;
      };
    });

    return () => { disposed = true; cleanup(); };
  }, []);

  const t = T[lang];
  const p = PUJAS[active];
  return (
    <>
      {!noGL && <div className="ringWrap"><canvas id="ringCanvas" ref={ref} aria-label={t.pujaH} /></div>}
      <div className="ringInfo">
        <div className="dots">
          {PUJAS.map((x, i) => (
            <button key={x.id} className={i === active ? "on" : ""} aria-label={x[lang]} onClick={() => { setActive(i); api.current?.goTo(i); }} />
          ))}
        </div>
        <h3>{p[lang]}</h3>
        <p>{p.desc[lang]}</p>
        <div className="meta center-meta">
          {p.price ? <span>{t.dakshina} {rupees(p.price)}</span> : <span>📞 {t.onCall}</span>}
          {p.time && <span>⏱ {p.time[lang]}</span>}
          {p.receipt && <span>🧾 {t.receipt} {rupees(p.receipt)}</span>}
        </div>
        <button className="btn btn-gold" onClick={() => onBook(active)}>{t.bookThis}</button>
      </div>
    </>
  );
}
