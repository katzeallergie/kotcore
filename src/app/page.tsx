import { Arrow } from "@/components/Arrow";
import { Choreography } from "@/components/Choreography";
import { ItineraryPreview, RpcPreview, TabiwariPreview } from "@/components/Previews";
import { projects } from "@/data/projects";

const LETTERS = ["k", "o", "t", "c", "o", "r", "e", "."];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="logo-slot" href="#top" aria-label="kotcore. トップへ" data-logo-slot>
          <span className="logo-fallback">kotcore.</span>
        </a>
        <nav>
          <a className="nav-link" href="#projects">
            Projects
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" data-hero>
          <div className="hero-lines" aria-hidden>
            <i className="vl vl-a" />
            <i className="vl vl-b" />
            <i className="vl vl-c" />
            <i className="hl hl-ground" data-ground />
          </div>
          <p className="meta">
            <span>Independent software</span>
            <span>Tokyo, JP</span>
          </p>
          <div className="logo-spacer" data-logo-spacer />
          <h1 className="logo" data-logo aria-label="kotcore.">
            {LETTERS.map((c, i) => (
              <span className="lt" key={i} aria-hidden>
                <span className="g g2">{c}</span>
                <span className="g g1">{c}</span>
                <span className="f">{c}</span>
              </span>
            ))}
            <span className="bl" aria-hidden />
          </h1>
          <div className="hero-copy" data-hero-copy>
          <h2 className="tagline" data-fade>
            Built out of
            <br />
            curiosity<span className="dot">.</span>
          </h2>
          <p className="lead" data-fade>
            自分が使うために作った、個人開発のプロダクト。
          </p>
          </div>
        </section>

        <section id="projects" className="projects" aria-labelledby="projects-title">
          <div className="projects-head">
            <h2 id="projects-title">Projects</h2>
            <div className="progress" aria-hidden data-progress>
              <span data-p-a>01</span>
              <i>
                <b data-p-fill />
              </i>
              <span data-p-b>{String(projects.length).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="cards">
            {projects.map((p) => (
              <a
                key={p.id}
                className={`card card-${p.theme}`}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-card={p.id}
                data-perch={p.id}
              >
                <div className="card-head">
                  <p className="badge">{p.audience}</p>
                  <h3>
                    {p.title}
                    <small>{p.subtitle}</small>
                  </h3>
                  <p className="card-tag">{p.tagline}</p>
                  <p className="card-desc">{p.description}</p>
                  <p className="card-note">{p.audienceNote}</p>
                  <span className="card-go">
                    <span className="go-ico">
                      <Arrow />
                    </span>
                    <span className="go-host">{p.host}</span>
                  </span>
                </div>
                <div className="preview" data-preview-wrap>
                  <div className="pv-mask" data-mask>
                    {p.id === "tabiwari" ? <TabiwariPreview /> : p.id === "rpc" ? <RpcPreview /> : <ItineraryPreview />}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer" data-perch="footer">
        <p className="foot-logo">kotcore.</p>
        <p className="foot-line">Built out of curiosity.</p>
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.title}
              </a>
            </li>
          ))}
        </ul>
        <p className="copy">© 2026 kotcore.</p>
      </footer>

      <div className="cat-layer" aria-hidden={false}>
        <div className="cat" data-cat role="button" tabIndex={0} aria-label="コットと遊ぶ">
          {[
            ["idle", 4],
            ["run", 8],
            ["walk", 8],
            ["jump", 4],
            ["sleep", 4],
            ["peek", 4],
          ].map(([n, f]) => (
            <span key={n} className="sp" data-sp={n} data-frames={f} style={{ backgroundImage: `url(/kot/${n}.png)`, backgroundSize: `${(f as number) * 100}% 100%` }} />
          ))}
        </div>
      </div>

      <Choreography />
      <noscript>
        <style>{`.logo{position:static!important;transform:none!important}.logo-spacer{display:none}.lt .g{display:none}`}</style>
      </noscript>
    </>
  );
}
