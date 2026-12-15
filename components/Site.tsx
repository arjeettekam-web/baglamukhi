"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as RPointerEvent } from "react";
import HeroScene from "./HeroScene";
import PujaRing from "./PujaRing";
import { CONFIG, GALLERY, PUJAS, T, rupees, waLink, withBase, type Lang } from "@/lib/content";

/* ---------- Language store (localStorage, Hindi by default) ---------- */
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
const readLang = (): Lang => { try { return localStorage.getItem("lang") === "en" ? "en" : "hi"; } catch { return "hi"; } };
const writeLang = (l: Lang) => { try { localStorage.setItem("lang", l); } catch {} listeners.forEach((f) => f()); };

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.25.69-1.44 1.32-1.98 1.37-.51.05-1.15.07-1.86-.12a17 17 0 0 1-1.68-.62c-2.96-1.28-4.88-4.27-5.03-4.47-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.41z" /></svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
);

/* Pointer tilt for cards (mouse only) */
const tilt = (e: RPointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const t = e.currentTarget, r = t.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  t.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
};
const untilt = (e: RPointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };

export default function Site() {
  const lang = useSyncExternalStore(subscribe, readLang, () => "hi" as Lang);
  const t = T[lang];
  const other: Lang = lang === "hi" ? "en" : "hi";

  const [sheet, setSheet] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", date: "", mode: 0, note: "" });
  const [lb, setLb] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [hit, setHit] = useState(false);
  const [minDate, setMinDate] = useState<string>();
  const hitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const swipeX = useRef<number | null>(null);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  // Today's date is only known in the browser (the page is prerendered at build time).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMinDate(new Date().toISOString().slice(0, 10)), []);

  const lbStep = useCallback((d: number) => setLb((i) => (i === null ? i : (i + d + GALLERY.length) % GALLERY.length)), []);

  useEffect(() => {
    if (sheet === null && lb === null) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSheet(null); setLb(null); }
      if (lb !== null && e.key === "ArrowRight") lbStep(1);
      if (lb !== null && e.key === "ArrowLeft") lbStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [sheet, lb, lbStep]);

  const helloLink = waLink(t.waHello);
  const tel = `tel:${CONFIG.phoneTel}`;

  const send = () => {
    if (sheet === null) return;
    const p = PUJAS[sheet], m = t.msg;
    const msg = [
      lang === "hi" ? "जय माँ बगलामुखी 🙏" : "Jai Maa Baglamukhi 🙏",
      `${m.book}: *${p.hi} (${p.en})${p.price ? ` – ${rupees(p.price)}` : ""}*`,
      `${m.name}: ${form.name || "-"}`,
      `${m.date}: ${form.date || m.flexible}`,
      `${m.mode}: ${t.modes[form.mode]}`,
      form.note ? `${m.note}: ${form.note}` : "",
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  const chant = () => {
    const next = count + 1;
    setHit(true);
    clearTimeout(hitTimer.current);
    hitTimer.current = setTimeout(() => setHit(false), 140);
    if (next >= 108) {
      setCount(0);
      setRounds((r) => r + 1);
      window.dispatchEvent(new CustomEvent("pulse", { detail: 1.5 }));
      navigator.vibrate?.([60, 40, 60]);
    } else {
      setCount(next);
      window.dispatchEvent(new CustomEvent("pulse", { detail: 0.25 }));
      navigator.vibrate?.(12);
    }
  };

  const p = sheet === null ? null : PUJAS[sheet];
  const media = lb === null ? null : GALLERY[lb];

  return (
    <>
      <header>
        <div className="brand">
          {CONFIG.pandit[lang]}
          <small>{t.tag}</small>
        </div>
        <div className="hbtns">
          <button className="btn btn-ghost btn-sm" onClick={() => writeLang(other)} aria-label="Change language">
            {lang === "hi" ? "EN" : "हिं"}
          </button>
          <a className="btn btn-ghost btn-sm btn-ic" href={tel} aria-label={t.call}><PhoneIcon /></a>
          <a className="btn btn-wa btn-sm" href={helloLink} target="_blank" rel="noopener">{t.wa}</a>
        </div>
      </header>

      <main>
        <div className="hero">
          <HeroScene />
          <div className="hero-copy">
            <div className="mantra hi">॥ ॐ ह्लीं बगलामुखी देव्यै नमः ॥</div>
            <h1>{t.heroH}</h1>
            <p>{t.heroP}</p>
            <div className="cta">
              <a className="btn btn-gold" href="#havan">{t.explore}</a>
              <a className="btn btn-ghost" href={tel}><PhoneIcon />{t.callNow}</a>
            </div>
            <div className="hint">{t.hint}</div>
            <div className="strip">
              {PUJAS.map((x, i) => (
                <button key={x.id} className="chip" onClick={() => setSheet(i)}>
                  <b>{x.icon} {x[lang]}{x.price ? ` · ${rupees(x.price)}` : ""}</b>
                  {x.time ? `${x.time[lang]} · ` : ""}{x.tag[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section id="havan">
          <h2 className="reveal">{t.pujaH}</h2>
          <p className="sub reveal">{t.pujaSub}</p>
          <PujaRing lang={lang} onBook={setSheet} />
          <div className="list">
            {PUJAS.map((x, i) => (
              <div className="row reveal" key={x.id}>
                <div className="ic">{x.icon}</div>
                <div>
                  <b>{x[lang]} <em>{x.price ? rupees(x.price) : t.onCall}</em></b>
                  <span>
                    {x.time ? `${x.time[lang]} · ` : ""}
                    {x.receipt ? `${t.receipt} ${rupees(x.receipt)} · ` : ""}
                    {x.tag[lang]}
                  </span>
                </div>
                <button className="btn btn-gold btn-sm" onClick={() => setSheet(i)}>{t.book}</button>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="about">
          <h2 className="reveal">{t.aboutH}</h2>
          <p className="sub reveal">📍 {CONFIG.place[lang]}</p>
          <div className="about-body reveal">
            {t.aboutP.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
          </div>
        </section>

        <section id="pandit">
          <h2 className="reveal">{t.panditH}</h2>
          <p className="sub reveal">{t.panditSub}</p>
          <div className="pandit reveal" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="avatar" aria-hidden="true">🙏</div>
            <div className="pandit-body">
              <h3>{CONFIG.pandit[lang]}</h3>
              <div className="alt">{CONFIG.pandit[other]}</div>
              <p>{t.panditRole}<br />📍 {CONFIG.place[lang]}</p>
              <a className="phone" href={tel}>{CONFIG.phoneDisplay}</a>
              <div className="pandit-btns">
                <a className="btn btn-gold btn-sm" href={tel}><PhoneIcon />{t.call}</a>
                <a className="btn btn-wa btn-sm" href={helloLink} target="_blank" rel="noopener"><WaIcon />{t.wa}</a>
                <a className="btn btn-ghost btn-sm" href={CONFIG.mapsUrl} target="_blank" rel="noopener">📍 {t.directions}</a>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery">
          <h2 className="reveal">{t.galH}</h2>
          <p className="sub reveal">{t.galSub}</p>
          <div className="masonry">
            {GALLERY.map((g, i) => (
              <button className="tile reveal" key={g.src} onClick={() => setLb(i)} onPointerMove={tilt} onPointerLeave={untilt} aria-label={g[lang]}>
                {g.type === "video" ? (
                  <>
                    <video src={withBase(g.src) + (g.poster ? "" : "#t=0.1")} poster={g.poster && withBase(g.poster)} muted playsInline preload="metadata" />
                    <span className="play" aria-hidden="true">▶</span>
                  </>
                ) : (
                  <img src={withBase(g.src)} alt={g[lang]} loading="lazy" />
                )}
                <span className="cap">{g[lang]}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="reveal">{t.howH}</h2>
          <p className="sub reveal">{t.howSub}</p>
          <div className="steps">
            {([["s1h", "s1p"], ["s2h", "s2p"], ["s3h", "s3p"], ["s4h", "s4p"]] as const).map(([h, d], i) => (
              <div className="step reveal" key={h}>
                <div className="n">{i + 1}</div>
                <div><b>{t[h]}</b><p>{t[d]}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="mala">
          <h2 className="reveal">{t.malaH}</h2>
          <p className="sub reveal">{t.malaSub}</p>
          <button className={`malaBtn${hit ? " hit" : ""}`} onClick={chant} aria-label="Count one chant">
            <span>{count}</span>
            <small>ह्लीं · Hleem</small>
          </button>
          <div className="malaMeta">{t.rounds} <b>{rounds}</b> · {t.per}</div>
        </section>

        <section>
          <h2 className="reveal">{t.faqH}</h2>
          <p className="sub reveal">&nbsp;</p>
          {t.faq.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>
      </main>

      <footer>
        <div className="brand">{CONFIG.pandit[lang]}</div>
        <div>{CONFIG.temple[lang]}</div>
        <div>📍 {CONFIG.place[lang]}</div>
        <div><a href={tel}>{CONFIG.phoneDisplay}</a></div>
        <div className="notice">{t.notice}</div>
        <div className="hi" style={{ color: "var(--gold)", marginTop: 10 }}>॥ जय माता दी ॥</div>
      </footer>

      <a className="fab" href={helloLink} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><WaIcon /></a>

      {media && (
        <div
          id="lb"
          role="dialog"
          aria-modal="true"
          aria-label={media[lang]}
          onClick={(e) => e.target === e.currentTarget && setLb(null)}
          onPointerDown={(e) => (swipeX.current = e.clientX)}
          onPointerUp={(e) => {
            if (swipeX.current === null) return;
            const dx = e.clientX - swipeX.current;
            swipeX.current = null;
            if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
          }}
        >
          {media.type === "video" ? (
            <video key={media.src} src={withBase(media.src)} poster={media.poster && withBase(media.poster)} controls autoPlay playsInline />
          ) : (
            <img key={media.src} src={withBase(media.src)} alt={media[lang]} />
          )}
          <div className="lb-cap">{media[lang]} · {lb! + 1}/{GALLERY.length}</div>
          <button className="lb-btn lb-close" onClick={() => setLb(null)} aria-label="Close">×</button>
          {GALLERY.length > 1 && (
            <>
              <button className="lb-btn lb-prev" onClick={() => lbStep(-1)} aria-label="Previous">‹</button>
              <button className="lb-btn lb-next" onClick={() => lbStep(1)} aria-label="Next">›</button>
            </>
          )}
        </div>
      )}

      <div id="backdrop" className={sheet !== null ? "on" : ""} onClick={() => setSheet(null)} />
      <div id="sheet" className={sheet !== null ? "on" : ""} role="dialog" aria-modal="true" aria-labelledby="shTitle" aria-hidden={sheet === null}>
        <div className="grab" />
        <button className="close" onClick={() => setSheet(null)} aria-label="Close">×</button>
        {p && (
          <>
            <div className="big">{p.icon}</div>
            <h3 id="shTitle">{p[lang]}</h3>
            <div className="hi" style={{ color: "var(--gold)", fontSize: 14 }}>{p[other]}</div>
            <p style={{ marginTop: 8, color: "var(--muted)", fontSize: 14 }}>{p.desc[lang]}</p>
            <ul>{p.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="meta">
              {p.price ? <span>{t.dakshina} {rupees(p.price)}</span> : <span>📞 {t.onCall}</span>}
              {p.time && <span>⏱ {p.time[lang]}</span>}
              {p.receipt && <span>🧾 {t.receipt} {rupees(p.receipt)}</span>}
            </div>
            {!p.price && <a className="btn btn-gold" href={tel}><PhoneIcon />{t.callNow}</a>}
          </>
        )}
        <label htmlFor="fName">{t.fName}</label>
        <input id="fName" placeholder={t.fNameP} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label htmlFor="fDate">{t.fDate}</label>
        <input id="fDate" type="date" min={minDate} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <label htmlFor="fMode">{t.fMode}</label>
        <select id="fMode" value={form.mode} onChange={(e) => setForm({ ...form, mode: +e.target.value })}>
          {t.modes.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
        <label htmlFor="fMsg">{t.fNote}</label>
        <textarea id="fMsg" rows={2} placeholder={t.fNoteP} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        <button className="btn btn-wa" onClick={send}><WaIcon />{t.send}</button>
        {p?.price ? <a className="btn btn-ghost" href={tel}><PhoneIcon />{t.callNow}</a> : null}
      </div>
    </>
  );
}
