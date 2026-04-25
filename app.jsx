/* global React, ReactDOM, CARAVAN_I18N */
const { useState, useEffect, useRef, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroLayout": "split",
  "headingStyle": "serif",
  "dark": false,
  "imageryDensity": "moderate",
  "accent": "warm"
}/*EDITMODE-END*/;

const LANG_ORDER = ["en","es","fr","de","pt","it","ru","ar","tr","ja","ko","zh","hi"];

function useLang() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("caravan_lang") || "en"; } catch { return "en"; }
  });
  useEffect(() => {
    try { localStorage.setItem("caravan_lang", lang); } catch {}
    const d = CARAVAN_I18N[lang] || CARAVAN_I18N.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = d._dir || "ltr";
  }, [lang]);
  const t = useMemo(() => {
    const d = CARAVAN_I18N[lang] || CARAVAN_I18N.en;
    return (k) => d[k] ?? CARAVAN_I18N.en[k] ?? k;
  }, [lang]);
  return { lang, setLang, t };
}

function BrandMark() {
  // Stylized camel silhouette-ish glyph, geometric, not copyrighted.
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 17 Q4 11 7 11 Q8 9 10 9 Q11 11 13 11 Q14 8 17 8 Q18 6 19 7 Q20 8 19 10 L19.5 17 L18 17 L18 13 L15 13 L15 17 L13 17 L13 13 L9 13 L9 17 L7 17 L7 13 Q5 13 4.5 17 Z"
        fill="currentColor"/>
    </svg>
  );
}

function Nav({ page, setPage, lang, setLang, t, tweakSet, tweaks }) {
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const nav = [
    ["home", t("nav_home")],
    ["services", t("nav_services")],
    ["process", t("nav_process")],
    ["about", t("nav_about")],
    ["contact", t("nav_contact")],
  ];

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-row">
          <div className="brand" onClick={() => setPage("home")}>
            <div className="brand-mark"><BrandMark /></div>
            <div>
              <div className="brand-wordmark">Caravan</div>
              <div className="brand-sub">SOURCING · CO.</div>
            </div>
          </div>
          <div className="nav-links">
            {nav.map(([k, label]) => (
              <div key={k}
                   className={"nav-link " + (page === k ? "active" : "")}
                   onClick={() => setPage(k)}>
                {label}
              </div>
            ))}
          </div>
          <div className="nav-right" ref={ref}>
            <button className="lang-btn" onClick={() => setLangOpen(v => !v)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>
              {CARAVAN_I18N[lang]._name}
            </button>
            <button className="menu-btn" onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? "Close" : "Menu"}
            </button>
            <button className="btn btn-primary" onClick={() => setPage("contact")}>
              {t("cta_quote")}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
            {langOpen && (
              <div className="lang-menu">
                {LANG_ORDER.map(code => (
                  <button key={code}
                          className={code === lang ? "active" : ""}
                          onClick={() => { setLang(code); setLangOpen(false); }}>
                    <span>{CARAVAN_I18N[code]._name}</span>
                    <span className="code" style={{marginLeft:"auto"}}>{code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-menu show">
            {nav.map(([k, label]) => (
              <div key={k} className={"nav-link " + (page === k ? "active" : "")}
                onClick={() => { setPage(k); setMenuOpen(false); }}>{label}</div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

function CaravanLine() {
  return (
    <svg className="caravan-line" viewBox="0 0 800 60" width="100%" height="60">
      <line x1="0" y1="42" x2="800" y2="42" stroke="currentColor" strokeDasharray="2 6" opacity="0.35"/>
      {[80,180,300,440,600].map((x,i)=>(
        <g key={i} transform={`translate(${x},12)`}>
          <path d="M2 28 Q4 16 10 16 Q11 10 16 10 Q18 13 22 13 Q24 9 28 9 Q30 6 32 8 L32 28 Z"
            fill="currentColor" opacity={0.65 - i*0.07}/>
        </g>
      ))}
    </svg>
  );
}

function Home({ t, setPage, tweaks }) {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow-row">
                <span className="mono" style={{color:"var(--ink-500)"}}>{t("hero_eyebrow")}</span>
                <span className="dot"></span>
                <span className="mono" style={{color:"var(--ink-500)"}}>Ningbo · Yiwu</span>
              </div>
              <h1 className="h-display hero-title">
                {t("hero_title").split(" ").slice(0,-2).join(" ")}{" "}
                <span className="serif-italic" style={{fontStyle:"italic"}}>
                  {t("hero_title").split(" ").slice(-2).join(" ")}
                </span>
              </h1>
              <p className="hero-sub">{t("hero_sub")}</p>
              <div className="hero-ctas">
                <button className="btn btn-primary" onClick={() => setPage("contact")}>
                  {t("cta_start")}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>
                <button className="btn btn-ghost" onClick={() => setPage("process")}>
                  {t("cta_learn")}
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <img src="assets/caravan-hero.png" alt="Caravan in the desert" />
              <div className="hero-tag">
                <span>CARAVAN · EST. 2011</span>
                <span>N 30° · E 121°</span>
              </div>
            </div>
          </div>

          <div className="hero-stats">
            {[1,2,3,4].map(i => (
              <div className="hero-stat" key={i}>
                <div className="n">{t(`hero_stat${i}_n`)}</div>
                <div className="l">{t(`hero_stat${i}_l`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container">
          <div className="intro">
            <div>
              <div className="eyebrow" style={{marginBottom:18}}>— {t("intro_eyebrow")}</div>
              <h2 className="h-section">{t("intro_title")}</h2>
            </div>
            <div>
              <p>{t("intro_body")}</p>
              <div style={{marginTop:28,color:"var(--sand-500)"}}><CaravanLine /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">{t("services_eyebrow")}</div>
            <h2 className="h-section">{t("services_title")}</h2>
          </div>
        </div>
        <div className="container" style={{padding:0}}>
          <div className="pillars">
            {[1,2,3,4].map(i => (
              <div className="pillar" key={i}>
                <div>
                  <div className="num">0{i}</div>
                  <h3>{t(`service${i}_t`)}</h3>
                  <p>{t(`service${i}_d`)}</p>
                </div>
                <div className="mono" style={{color:"var(--sand-500)"}}>→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="proof">
        <div className="container">
          <div className="eyebrow">{t("proof_eyebrow")}</div>
          <div className="regions serif">{t("proof_body")}</div>
        </div>
      </section>

      {/* CTA band */}
      <section className="cta-band">
        <div className="container">
          <h2 className="h-section">{t("cta_band_title")}</h2>
          <div>
            <p>{t("cta_band_sub")}</p>
            <div style={{marginTop:24}}>
              <button className="btn btn-primary" onClick={() => setPage("contact")}>
                {t("cta_quote")}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Services({ t, setPage }) {
  const cats = [
    {n:1, k:"sv_cat1", c:""},{n:2, k:"sv_cat2", c:"blue"},{n:3, k:"sv_cat3", c:""},
    {n:4, k:"sv_cat4", c:"dark"},{n:5, k:"sv_cat5", c:""},{n:6, k:"sv_cat6", c:"blue"},
    {n:7, k:"sv_cat7", c:""},{n:8, k:"sv_cat8", c:"dark"},{n:9, k:"sv_cat9", c:"blue"},
  ];
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{marginBottom:20}}>— {t("sv_hero_eyebrow")}</div>
          <h1 className="h-hero">{t("sv_hero_title")}</h1>
          <p className="sub">{t("sv_hero_sub")}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Categories</div>
            <h2 className="h-section">{t("sv_cat_title")}</h2>
          </div>
          <div className="cats">
            {cats.map(c => (
              <div key={c.n} className={"cat " + c.c}>
                <div className="num">{String(c.n).padStart(2,"0")}</div>
                <h3>{t(c.k)}</h3>
                <div className="swatch" data-label="PRODUCT SHOT"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Pricing</div>
            <h2 className="h-section">{t("sv_pricing_title")}</h2>
          </div>
          <div className="plans">
            {[1,2,3].map(i => (
              <div key={i} className={"plan " + (i===2?"featured":"")}>
                <div>
                  <div className="plan-title">{t(`sv_plan${i}_t`)}</div>
                  <div className="plan-price" style={{marginTop:8}}>{t(`sv_plan${i}_p`)}</div>
                </div>
                <div className="plan-desc">{t(`sv_plan${i}_d`)}</div>
                <div>
                  <button className={"btn " + (i===2?"btn-primary":"btn-ghost")}
                          style={i===2?{background:"var(--sand-50)",color:"var(--ink-900)"}:{}}
                          onClick={() => setPage("contact")}>
                    {t("cta_quote")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Process({ t, setPage }) {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{marginBottom:20}}>— {t("pr_hero_eyebrow")}</div>
          <h1 className="h-hero">{t("pr_hero_title")}</h1>
          <p className="sub">{t("pr_hero_sub")}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="steps">
            {[1,2,3,4,5].map(i => (
              <div className="step" key={i}>
                <div className="num">0{i}</div>
                <h3>{t(`pr_s${i}_t`)}</h3>
                <p>{t(`pr_s${i}_d`)}</p>
              </div>
            ))}
          </div>
          <div className="path-visual">
            <div className="eyebrow" style={{marginBottom:20}}>— The route, start to delivery</div>
            <div style={{color:"var(--sand-500)"}}>
              <CaravanLine />
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:12,fontFamily:"var(--mono)",fontSize:10,letterSpacing:"0.14em",color:"var(--ink-500)",textTransform:"uppercase"}}>
              <span>Brief</span><span>Shortlist</span><span>Sample</span><span>Produce</span><span>Deliver</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2 className="h-section">{t("cta_band_title")}</h2>
          <div>
            <p>{t("cta_band_sub")}</p>
            <div style={{marginTop:24}}>
              <button className="btn btn-primary" onClick={() => setPage("contact")}>
                {t("cta_quote")}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function About({ t }) {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{marginBottom:20}}>— {t("ab_hero_eyebrow")}</div>
          <div className="about-split">
            <div>
              <h1 className="h-hero">{t("ab_hero_title")}</h1>
              <p className="sub">{t("ab_hero_sub")}</p>
            </div>
            <div className="about-img">
              <img src="assets/caravan-hero.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Values</div>
            <h2 className="h-section">{t("ab_values_title")}</h2>
          </div>
        </div>
        <div className="container" style={{padding:0}}>
          <div className="values">
            {[1,2,3].map(i => (
              <div className="value" key={i}>
                <div className="num">0{i}</div>
                <h3>{t(`ab_v${i}_t`)}</h3>
                <p>{t(`ab_v${i}_d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Team</div>
            <h2 className="h-section">{t("ab_team_title")}</h2>
          </div>
          <p style={{maxWidth:640,color:"var(--ink-700)",fontSize:17,marginTop:-32}}>{t("ab_team_sub")}</p>
          <div className="team">
            {[
              {c:"", n:"LIN WEI",    r:"HEAD OF SOURCING"},
              {c:"blue", n:"SARA AL-MANSOURI", r:"MENA ACCOUNTS"},
              {c:"sand", n:"JAMES PARK",    r:"QC ENGINEERING"},
              {c:"", n:"NADIA KOVAC", r:"LOGISTICS"}
            ].map((m,i) => (
              <div className={"team-card " + m.c} key={i}>
                <div className="ph"></div>
                <div className="meta">
                  <div>{m.n}</div>
                  <div className="role">{m.r}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Contact({ t }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{marginBottom:20}}>— {t("ct_hero_eyebrow")}</div>
          <h1 className="h-hero">{t("ct_hero_title")}</h1>
          <p className="sub">{t("ct_hero_sub")}</p>
        </div>
      </section>

      <section className="section" style={{paddingTop:60}}>
        <div className="container">
          <div className="contact-grid">
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              {sent ? (
                <div style={{padding:"40px 0"}}>
                  <div className="eyebrow" style={{marginBottom:12}}>— Thank you</div>
                  <h2 className="h-section">We'll be in touch within 24 hours.</h2>
                </div>
              ) : (
                <>
                  <div className="form-row">
                    <div className="field">
                      <label>{t("ct_f_name")}</label>
                      <input type="text" required />
                    </div>
                    <div className="field">
                      <label>{t("ct_f_company")}</label>
                      <input type="text" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="field">
                      <label>{t("ct_f_email")}</label>
                      <input type="email" required />
                    </div>
                    <div className="field">
                      <label>{t("ct_f_country")}</label>
                      <input type="text" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="field">
                      <label>{t("ct_f_product")}</label>
                      <input type="text" />
                    </div>
                    <div className="field">
                      <label>{t("ct_f_qty")}</label>
                      <input type="text" />
                    </div>
                  </div>
                  <div className="form-row" style={{gridTemplateColumns:"1fr"}}>
                    <div className="field">
                      <label>{t("ct_f_msg")}</label>
                      <textarea />
                    </div>
                  </div>
                  <div style={{marginTop:20}}>
                    <button type="submit" className="btn btn-primary">
                      {t("ct_submit")}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                    </button>
                  </div>
                </>
              )}
            </form>

            <aside className="contact-side">
              <div className="contact-block">
                <div className="lbl">{t("ct_office_t")}</div>
                <div className="val">{t("ct_office1")}<small>No. 88 Bund Road, Ningbo, China</small></div>
                <div className="val" style={{marginTop:14}}>{t("ct_office2")}<small>International Trade Market, Yiwu</small></div>
              </div>
              <div className="contact-block">
                <div className="lbl">{t("ct_hours_t")}</div>
                <div className="val" style={{fontSize:18}}>{t("ct_hours_d")}</div>
              </div>
              <div className="contact-block">
                <div className="lbl">{t("ct_email_t")} · {t("ct_phone_t")}</div>
                <div className="val" style={{fontSize:18}}>hello@caravan.co<small>WhatsApp · +86 138 0000 0000</small></div>
              </div>
              <div className="map-ph"></div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
            <div className="brand-mark"><BrandMark /></div>
            <div className="brand-wordmark serif">Caravan Sourcing Co.</div>
          </div>
          <div style={{fontSize:14,color:"var(--ink-700)",maxWidth:420}}>{t("footer_tag")}</div>
        </div>
        <div>
          <small>© 2011–2026 Caravan Sourcing Co. · {t("footer_rights")}</small>
        </div>
      </div>
    </footer>
  );
}

function TweaksPanel({ tweaks, setTweak, visible }) {
  if (!visible) return null;
  return (
    <div className={"tweaks-panel show"}>
      <h4>Tweaks</h4>
      <div className="tw-row">
        <label>Theme</label>
        <div className="tw-seg">
          <button className={!tweaks.dark?"active":""} onClick={() => setTweak("dark", false)}>Light</button>
          <button className={tweaks.dark?"active":""} onClick={() => setTweak("dark", true)}>Dark</button>
        </div>
      </div>
      <div className="tw-row">
        <label>Accent</label>
        <div className="tw-seg">
          <button className={tweaks.accent==="warm"?"active":""} onClick={() => setTweak("accent","warm")}>Warm</button>
          <button className={tweaks.accent==="cool"?"active":""} onClick={() => setTweak("accent","cool")}>Cool</button>
        </div>
      </div>
      <div className="tw-row">
        <label>Headings</label>
        <div className="tw-seg">
          <button className={tweaks.headingStyle==="serif"?"active":""} onClick={() => setTweak("headingStyle","serif")}>Serif</button>
          <button className={tweaks.headingStyle==="sans"?"active":""} onClick={() => setTweak("headingStyle","sans")}>Sans</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const { lang, setLang, t } = useLang();
  const [page, setPage] = useState(() => {
    try { return localStorage.getItem("caravan_page") || "home"; } catch { return "home"; }
  });
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const [tweaksVisible, setTweaksVisible] = useState(false);

  useEffect(() => {
    try { localStorage.setItem("caravan_page", page); } catch {}
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  // Apply tweaks
  useEffect(() => {
    document.body.classList.toggle("dark", !!tweaks.dark);
    if (tweaks.accent === "cool") {
      document.documentElement.style.setProperty("--sand-400", "#7FA3C4");
      document.documentElement.style.setProperty("--sand-500", "#4E718F");
    } else {
      document.documentElement.style.setProperty("--sand-400", "#B8875A");
      document.documentElement.style.setProperty("--sand-500", "#8B5A3C");
    }
    if (tweaks.headingStyle === "sans") {
      document.documentElement.style.setProperty("--serif", "'Manrope', system-ui, sans-serif");
    } else {
      document.documentElement.style.setProperty("--serif",
        "'Instrument Serif','Noto Naskh Arabic','Noto Sans JP','Noto Sans KR','Noto Sans SC','Noto Sans Devanagari',ui-serif,Georgia,serif");
    }
  }, [tweaks]);

  // Edit-mode protocol
  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data;
      if (!d || typeof d !== "object") return;
      if (d.type === "__activate_edit_mode") setTweaksVisible(true);
      if (d.type === "__deactivate_edit_mode") setTweaksVisible(false);
    };
    window.addEventListener("message", onMsg);
    try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch {}
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const setTweak = (k, v) => {
    setTweaks(prev => {
      const next = { ...prev, [k]: v };
      try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*"); } catch {}
      return next;
    });
  };

  const pageProps = { t, setPage, tweaks };

  return (
    <>
      <Nav page={page} setPage={setPage} lang={lang} setLang={setLang} t={t} tweaks={tweaks} />
      <main>
        {page === "home" && <Home {...pageProps} />}
        {page === "services" && <Services {...pageProps} />}
        {page === "process" && <Process {...pageProps} />}
        {page === "about" && <About {...pageProps} />}
        {page === "contact" && <Contact {...pageProps} />}
      </main>
      <Footer t={t} />
      <TweaksPanel tweaks={tweaks} setTweak={setTweak} visible={tweaksVisible} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
