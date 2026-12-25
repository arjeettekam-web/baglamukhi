import Link from "next/link";
import { CONFIG, GALLERY, T, waLink, withBase, type Lang } from "@/lib/content";
import { GUIDES, type Guide as GuideData } from "@/lib/guides";
import { guideJsonLd, pagePath } from "@/lib/seo";
import JsonLd from "./JsonLd";

export default function Guide({ lang, guide }: { lang: Lang; guide: GuideData }) {
  const t = T[lang], g = guide[lang], img = GALLERY[guide.image];
  const other: Lang = lang === "hi" ? "en" : "hi";
  const tel = `tel:${CONFIG.phoneTel}`, wa = waLink(t.waHello);
  return (
    <>
      <JsonLd data={guideJsonLd(lang, guide)} />
      <header>
        <Link className="brand" href={pagePath(lang)} style={{ textDecoration: "none" }}>
          {CONFIG.pandit[lang]}
          <small>{t.tag}</small>
        </Link>
        <div className="hbtns">
          <Link className="btn btn-ghost btn-sm" href={pagePath(other, guide.slug)} hrefLang={other} lang={other}>
            {lang === "hi" ? "EN" : "हिं"}
          </Link>
          <a className="btn btn-wa btn-sm" href={wa} target="_blank" rel="noopener">{t.wa}</a>
        </div>
      </header>

      <main className="guide">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href={pagePath(lang)}>{t.heroH}</Link> › <span>{g.link}</span>
        </nav>
        <h1>{g.h1}</h1>
        <p className="intro">{g.intro}</p>
        <figure>
          <img src={withBase(img.src)} alt={img[lang]} />
          <figcaption>{img[lang]}</figcaption>
        </figure>
        {g.sections.map((s) => (
          <div key={s.h}>
            <h2>{s.h}</h2>
            {s.mantra && <p className="gmantra hi" lang="sa">{s.mantra}</p>}
            {s.p?.map((x) => <p key={x}>{x}</p>)}
            {s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          </div>
        ))}

        <h2>{t.faqH}</h2>
        {g.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}

        <div className="cta gcta">
          <Link className="btn btn-gold" href={pagePath(lang) + "#havan"}>{t.explore}</Link>
          <a className="btn btn-ghost" href={tel}>{t.callNow}</a>
          <a className="btn btn-ghost" href={CONFIG.mapsUrl} target="_blank" rel="noopener">📍 {t.directions}</a>
        </div>
        <GuideLinks lang={lang} except={guide.slug} />
      </main>

      <footer>
        <div className="brand">{CONFIG.pandit[lang]}</div>
        <div>📍 {CONFIG.place[lang]}</div>
        <div><a href={tel}>{CONFIG.phoneDisplay}</a></div>
        <div className="notice">{t.notice}</div>
      </footer>
    </>
  );
}

export function GuideLinks({ lang, except }: { lang: Lang; except?: string }) {
  return (
    <div className="glinks">
      {GUIDES.filter((x) => x.slug !== except).map((x) => (
        <Link key={x.slug} href={pagePath(lang, x.slug)}>{x[lang].link} ›</Link>
      ))}
    </div>
  );
}
