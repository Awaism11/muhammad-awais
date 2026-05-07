/* global React */
const { useState, useEffect, useMemo, useRef } = React;

const D = window.PORTFOLIO_DATA;

function SpectralCube() {
  return (
    <div style={{ width: "100%", maxWidth: 580, marginLeft: "auto", aspectRatio: "540/258",
      overflow: "hidden", borderRadius: 4 }}>
      <img
        src={window.__resources ? window.__resources.heroGif : "uploads/undefined - Imgur.gif"}
        alt="Hyperspectral cube animation"
        style={{ width: "100%", display: "block", marginBottom: "-7%" }} />
      
    </div>);

}

function WoodSlice() {return <div className="wood-slice" />;}

function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand"><span className="dot" /><span>MA · HSI Lab</span></a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#research">Research</a>
          <a href="#projects">Projects</a><a href="#publications">Publications</a>
          <a href="#teaching">Teaching</a><a href="#awards">Awards</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Get in touch</a>
      </div>
    </nav>);

}

function Hero({ variant }) {
  return (
    <section id="top" className={`hero variant-${variant}`} data-screen-label="00 Hero">
      {variant === "indigo" && <div className="hero-bands" />}
      <div className="container hero-grid">
        <div>
          <div className="eyebrow" style={{ marginBottom: 28 }}>Postdoctoral researcher · Aalto University · 2026</div>
          <h1 className="hero-title">Muhammad<br />Awais, <em>PhD.</em></h1>
          <p className="tagline">{D.tagline}</p>
          <div className="hero-meta">
            <div>Based in<strong>{D.location}</strong></div>
            <div>Affiliation<strong>Aalto University — Bioproducts &amp; Biosystems</strong></div>
            <div>Focus<strong>Hyperspectral imaging · Chemometrics · Machine learning for spectral imaging</strong></div>
            <div>Scale<strong>Nanometers to kilometers. Cell walls to canopies.</strong></div>
          </div>
        </div>
        <div style={{ backgroundSize: "contain", backgroundPosition: "center top" }}>
          {variant === "forest" ? <WoodSlice /> : variant === "indigo" ? null : <SpectralCube />}
        </div>
      </div>
    </section>);

}

function Metrics() {
  return (
    <div className="container"><div className="metrics">
      {D.metrics.map((m, i) => <div className="metric" key={i}><div className="v">{m.value}</div><div className="l">{m.label}</div></div>)}
    </div></div>);

}

function About() {
  return (
    <section id="about" className="section" data-screen-label="01 About">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num">01 / About</div>
          <div><h2 className="sec-title" style={{ fontSize: 68, color: "rgb(198, 186, 225)" }}>Turning <em>molecular vibrations</em> into chemical maps, markers, and predictions.</h2></div>
        </div>
        <div className="about-grid">
          <div>{D.about.map((p, i) => <p key={i}>{p}</p>)}</div>
          <aside className="about-side">
            <div className="kv"><div className="k">Role</div><div className="vv">Postdoctoral Researcher</div></div>
            <div className="kv"><div className="k">Group</div><div className="vv">Wood Material Science, Aalto</div></div>
            <div className="kv"><div className="k">PhD</div><div className="vv">Aalto University, 2023 — Distinction (Top 20%)</div></div>
            <div className="kv"><div className="k">ORCID</div><div className="vv">{D.orcid}</div></div>
            <div className="kv"><div className="k">Residency</div><div className="vv">Finland (Permanent, P-EU)</div></div>
            <div className="kv"><div className="k">Collab.</div><div className="vv">NMBU · NIBIO · U. Copenhagen · Luke</div></div>
          </aside>
        </div>
      </div>
    </section>);

}

function Research() {
  return (
    <section id="research" className="section" data-screen-label="02 Research">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num">02 / Research areas</div>
          <div><h2 className="sec-title">From the cell wall to the <em>façade.</em></h2>
            <p className="sec-lede">I build hyperspectral imaging workflows across four scales, joined by a common spine of chemometrics and machine learning.</p></div>
        </div>
        <div className="areas">
          {D.research_areas.map((a) =>
          <article className="area" key={a.id}>
              <div className="no">{a.no}</div><h3>{a.title}</h3><p>{a.summary}</p>
              <div className="tags">{a.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

function ProjectVisual({ idx }) {
  const gradients = [
  "repeating-linear-gradient(90deg, var(--grad-1) 0 9%, var(--grad-2) 9% 22%, var(--grad-3) 22% 40%, var(--grad-4) 40% 58%, var(--grad-1) 58% 76%, var(--grad-2) 76% 92%, var(--grad-3) 92% 100%)",
  "linear-gradient(135deg, var(--grad-4), var(--grad-3) 35%, var(--grad-2) 65%, var(--grad-1))",
  "radial-gradient(ellipse at 30% 30%, var(--grad-2), transparent 60%), radial-gradient(ellipse at 70% 70%, var(--grad-3), transparent 55%), linear-gradient(135deg, var(--grad-1), var(--grad-4))",
  "repeating-linear-gradient(0deg, var(--grad-1) 0 6%, transparent 6% 10%, var(--grad-2) 10% 15%, transparent 15% 22%, var(--grad-3) 22% 28%, transparent 28% 40%, var(--grad-4) 40% 46%, transparent 46% 60%)"];

  return (
    <div className="proj-visual">
      <div className="bands" style={{ background: gradients[idx % 4] }} />
      <div className="placeholder" style={{ background: "linear-gradient(0deg, rgba(0,0,0,.55), transparent 60%)" }}>Placeholder · add real figure</div>
    </div>);

}

function Projects() {
  return (
    <section id="projects" className="section" data-screen-label="03 Projects">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num">03 / Selected projects</div>
          <div><h2 className="sec-title">A few <em>case studies.</em></h2>
            <p className="sec-lede">Representative work — full bibliography below. Imagery is placeholder until real figures are added.</p></div>
        </div>
        {D.projects.map((p, i) =>
        <article className="project" key={i}>
            <div>
              <div className="venue">{p.venue}</div>
              <h3>{p.title}</h3>
              <p className="body">{p.body}</p>
              <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
            <ProjectVisual idx={p.accent} />
          </article>
        )}
      </div>
    </section>);

}

function Publications() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => D.publications.filter((p) => {
    if (filter === "featured" && !p.featured) return false;
    if (filter !== "all" && filter !== "featured" && p.type !== filter) return false;
    if (query) {const q = query.toLowerCase();return (p.title + " " + p.authors + " " + p.venue).toLowerCase().includes(q);}
    return true;
  }), [filter, query]);
  const grouped = useMemo(() => {
    const m = {};filtered.forEach((p) => {(m[p.year] ||= []).push(p);});
    return Object.entries(m).sort((a, b) => b[0] - a[0]);
  }, [filtered]);
  const chips = [["all", "All"], ["featured", "Featured"], ["journal", "Journals"], ["conference", "Conferences"], ["thesis", "Theses"]];
  return (
    <section id="publications" className="section" data-screen-label="04 Publications">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num">04 / Publications</div>
          <div><h2 className="sec-title">Bibliography, <em>by year.</em></h2>
            <p className="sec-lede">20 peer-reviewed articles · 8 conference papers · 2 theses · H-index 10 · 250+ citations (Scopus 2026).</p></div>
        </div>
        <div className="pubs-controls">
          {chips.map(([k, l]) => <button key={k} className={`chip ${filter === k ? "active" : ""}`} onClick={() => setFilter(k)}>{l}</button>)}
          <input className="pubs-search" placeholder="Search title, author, venue…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {grouped.map(([y, items]) =>
        <div className="year-row" key={y}>
            <div className="year-label">{y}<small>{items.length} {items.length === 1 ? "entry" : "entries"}</small></div>
            <div>{items.map((p, i) =>
            <div className="pub" key={i}>
                <div className={`kind ${p.featured ? "featured" : ""}`}>{p.type}</div>
                <div><div className="t">{p.title}</div><div className="a">{p.authors}</div><div className="v">{p.venue}</div></div>
                <div className="star">{p.featured ? "★ featured" : ""}</div>
              </div>
            )}</div>
          </div>
        )}
        {grouped.length === 0 && <div style={{ color: "var(--ink-3)", padding: "48px 0", textAlign: "center" }}>No publications match your filters.</div>}
      </div>
    </section>);

}

function Teaching() {
  return (
    <section id="teaching" className="section" data-screen-label="05 Teaching">
      <div className="container">
        <div className="sec-head"><div className="sec-num">05 / Teaching &amp; supervision</div>
          <div><h2 className="sec-title">Pedagogy, <em>practiced.</em></h2></div></div>
        <div className="grid-2">
          <div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Courses</h4>
            {D.teaching.map((t, i) =>
            <div className="row" key={i}>
                <div className="lbl">{t.role}</div>
                <div className="main">{t.course}<small>{t.level}</small></div>
                <div className="side">since {t.since}</div>
              </div>
            )}
          </div>
          <div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Supervision</h4>
            {D.supervision.map((s, i) =>
            <div className="row" key={i}><div className="lbl">{s.what}</div><div className="main">{s.count}</div><div className="side" /></div>
            )}
            <h4 className="eyebrow" style={{ margin: "32px 0 16px" }}>Experience</h4>
            {D.experience.slice(0, 5).map((e, i) =>
            <div className="row" key={i}>
                <div className="lbl">{e.period}</div>
                <div className="main">{e.role}<small>{e.where} · {e.loc}</small></div>
                <div className="side" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}

function Awards() {
  return (
    <section id="awards" className="section" data-screen-label="06 Awards">
      <div className="container">
        <div className="sec-head"><div className="sec-num">06 / Awards, grants &amp; capabilities</div>
          <div><h2 className="sec-title">Funded, <em>cited,</em> applied.</h2>
            <p className="sec-lede">Personal research funding to date: 104,000 €. Active grant-writer on national &amp; international calls (Research Council of Finland, ERC, Business Finland).</p></div></div>
        <div className="grid-2">
          <div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Awards &amp; grants</h4>
            {D.awards.map((a, i) =>
            <div className="row" key={i}><div className="lbl">{a.year}</div><div className="main">{a.title}<small>{a.where}</small></div><div className="side">{a.amount}</div></div>
            )}
            <h4 className="eyebrow" style={{ margin: "32px 0 16px" }}>Education</h4>
            {D.education.map((e, i) =>
            <div className="row" key={i}><div className="lbl">{e.year}</div><div className="main">{e.degree}<small>{e.where}</small></div><div className="side" /></div>
            )}
          </div>
          <div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Analytical techniques</h4>
            <div className="skill-cat"><div className="chips">{D.skills.analytical.map((s) => <span className="chip" key={s}>{s}</span>)}</div></div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Data analysis</h4>
            <div className="skill-cat"><div className="chips">{D.skills.data.map((s) => <span className="chip" key={s}>{s}</span>)}</div></div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Programming</h4>
            <div className="skill-cat"><div className="chips">{D.skills.coding.map((s) => <span className="chip" key={s}>{s}</span>)}</div></div>
            <h4 className="eyebrow" style={{ marginBottom: 16 }}>Languages</h4>
            <div className="skill-cat"><div className="chips">{D.skills.languages.map((s) => <span className="chip" key={s}>{s}</span>)}</div></div>
          </div>
        </div>
        <div style={{ marginTop: 56, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a className="nav-cta" href="uploads/CV_Awais%202.pdf" target="_blank" rel="noopener">Download research CV (PDF)</a>
          <a className="nav-cta" href="uploads/CV_Awais.docx" target="_blank" rel="noopener">Download industry CV (DOCX)</a>
          <a className="nav-cta" href="uploads/List%20of%20Publications%20.pdf" target="_blank" rel="noopener">Full publication list (PDF)</a>
        </div>
      </div>
    </section>);

}

function Contact() {
  return (
    <section id="contact" className="contact container" data-screen-label="07 Contact">
      <div className="eyebrow" style={{ marginBottom: 24 }}>07 / Contact</div>
      <h2>Let's talk about <em>spectra,</em><br />material science, and data analysis.</h2>
      <div className="contact-grid">
        <div className="contact-item"><div className="lbl">Email</div><a className="val" href={`mailto:${D.email}`}>{D.email}</a></div>
        <div className="contact-item"><div className="lbl">Phone</div><div className="val">{D.phone}</div></div>
        <div className="contact-item"><div className="lbl">ORCID</div><a className="val" target="_blank" rel="noopener" href={`https://orcid.org/${D.orcid}`}>{D.orcid}</a></div>
        <div className="contact-item"><div className="lbl">Based in</div><div className="val">{D.location}</div></div>
      </div>
      <footer><div>© 2026 Muhammad Awais</div><div>Updated · Jan 2026</div></footer>
    </section>);

}

function Tweaks({ open, state, setState }) {
  if (!open) return null;
  const variants = [["prism", "01 Prism · spectral"], ["indigo", "02 Indigo · typographic"], ["mono", "03 Mono · warm amber"], ["forest", "04 Forest · NIR"]];
  return (
    <div className="tweaks open">
      <div className="tweaks-head"><span>Tweaks</span><span style={{ color: "var(--ink-3)" }}>v1</span></div>
      <div className="tweaks-body">
        <div className="group"><label>Design variation</label><div style={{ display: "grid", gap: 6 }}>
          {variants.map(([k, l]) => <button key={k} className={`tweak-btn ${state.variant === k ? "active" : ""}`} onClick={() => setState({ ...state, variant: k })}>{l}</button>)}
        </div></div>
        <div className="group"><label>Density</label><div className="tweak-grid">
          {["comfortable", "compact"].map((d) => <button key={d} className={`tweak-btn ${state.density === d ? "active" : ""}`} onClick={() => setState({ ...state, density: d })}>{d}</button>)}
        </div></div>
      </div>
    </div>);

}

function App() {
  const [state, setState] = useState(window.TWEAK_DEFAULTS || { variant: "prism", pubFilter: "all", density: "comfortable" });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.setAttribute("data-variant", state.variant);
    document.documentElement.style.fontSize = state.density === "compact" ? "15px" : "16px";
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: state }, "*");
  }, [state]);
  useEffect(() => {
    const h = (e) => {if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setOpen(true);
      if (e.data.type === "__deactivate_edit_mode") setOpen(false);
    };
    window.addEventListener("message", h);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", h);
  }, []);
  return <>
    <Nav /><Hero variant={state.variant} /><Metrics /><About /><Research />
    <Projects /><Publications /><Teaching /><Awards /><Contact />
    <Tweaks open={open} state={state} setState={setState} />
  </>;
}
window.App = App;