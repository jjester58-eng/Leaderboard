import "./App.css";

const projects = [
  { name: "Arlington Office Complex", type: "Office" },
  { name: "Farless McPherson Place", type: "Project" },
  { name: "Forney ER", type: "Healthcare" },
  { name: "Heritage Glen Prototype", type: "Prototype" },
  { name: "iCare Van Alstyne", type: "Healthcare" },
  { name: "McPherson Retail", type: "Retail" },
  { name: "North Tarrant Parkway", type: "Project" },
  { name: "Northlake Building", type: "Commercial" },
  { name: "Southlake MOB", type: "Medical Office" },
  { name: "Granbury Garage", type: "Garage" },
  { name: "Cauble Simmons Azle Container Restaurant", type: "Restaurant" },
  { name: "Cunningham Residence", type: "Residential" },
  { name: "Freeform Heritage Glen", type: "Project" },
  { name: "Gasca MOB", type: "Medical Office" },
  { name: "Rhome Campus", type: "Campus" },
];

const skills = [
  "Revit",
  "AutoCAD",
  "SketchUp",
  "V-Ray",
  "Twinmotion",
  "Photoshop",
  "Civil 3D",
  "SolidWorks",
  "Inventor",
  "Unreal Engine",
  "AutoCAD Plant 3D",
];

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Weston Jester home">
          <span className="wordmark-mark">WJ</span>
          <span className="wordmark-name">WESTON JESTER</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#approach">Capabilities</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="mailto:wjester0@gmail.com">Email Weston <span>↗</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> ARCHITECTURAL DESIGN · BIM · VISUALIZATION</p>
            <h1>Ideas shaped<br />into <em>built form.</em></h1>
            <p className="hero-intro">
              Architectural drafting, Revit modeling, and visual storytelling —
              bringing design intent into clear, thoughtful documentation.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore the work <span>↓</span></a>
              <a className="text-link" href="#about">A little about me <span>↗</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract architectural line drawing">
            <div className="art-label art-label-top">DESIGN / 01</div>
            <div className="architecture-art">
              <div className="art-plane plane-back" />
              <div className="art-plane plane-front" />
              <div className="art-grid" />
              <div className="art-shadow" />
              <div className="art-caption">FORM FOLLOWS<br />INTENTION.</div>
            </div>
            <div className="art-label art-label-bottom"><span>32° 45' N</span><span>DESIGN PORTFOLIO — 2026</span></div>
          </div>
          <div className="hero-index"><span>01</span><span className="index-rule" /><span>PORTFOLIO</span></div>
        </section>

        <section className="intro-strip" id="approach">
          <p className="eyebrow">THE PRACTICE</p>
          <p className="intro-statement">A balance of <em>technical precision</em> and visual clarity — from the first model to the final sheet.</p>
          <div className="intro-note">Focused on the details that help ideas move from screen to site.</div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PROJECT PORTFOLIO</p>
              <h2>Selected <em>work.</em></h2>
            </div>
            <p className="section-aside">15 projects · 2023–2026<br />Project imagery will be added as it is gathered.</p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-card-${(index % 3) + 1}`} key={project.name}>
                <div className="project-visual">
                  <div className="visual-frame">
                    <span className="visual-number">{String(index + 1).padStart(2, "0")}</span>
                    <div className="placeholder-building" aria-hidden="true">
                      <div className="building-roof" />
                      <div className="building-body">
                        <span /><span /><span /><span /><span /><span />
                      </div>
                      <div className="building-base" />
                    </div>
                    <span className="visual-note">PROJECT IMAGE</span>
                    <span className="image-placeholder-label">IMAGE COMING SOON</span>
                  </div>
                </div>
                <div className="project-meta">
                  <div>
                    <span className="project-kicker">{project.type.toUpperCase()}</span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </div>
                <p className="project-description">Project images and selected views will be added here.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="capabilities-section">
          <div className="capabilities-title">
            <p className="eyebrow">TOOLS & METHODS</p>
            <h2>Designed with<br /><em>purpose.</em></h2>
          </div>
          <div className="capabilities-content">
            <p className="capabilities-copy">A versatile digital toolkit for developing architectural ideas, producing coordinated drawings, and communicating design through compelling imagery.</p>
            <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-number">02 / ABOUT</div>
          <div className="about-content">
            <p className="eyebrow">THE DESIGNER</p>
            <h2>Thoughtful design.<br /><em>Clear communication.</em></h2>
            <p>Weston Jester is an architectural drafter and renderer with professional experience supporting architectural and structural design work. His work brings together technical drawing, digital modeling, and visualization to help communicate how a project is imagined and how it comes together.</p>
            <div className="about-facts">
              <div><span>EDUCATION</span><strong>A.A.S. Architectural Design &<br />Engineering Graphics Technology</strong><small>Texas State Technical College · 2025</small></div>
              <div><span>PROFESSIONAL EXPERIENCE</span><strong>Architectural drafting<br />& 3D visualization</strong><small>Covenant Architecture · 2023–Present</small></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">NEXT STEPS</p>
          <h2>Let's make the<br /><em>next idea real.</em></h2>
          <p>For opportunities and professional inquiries, reach out directly.</p>
          <a className="button button-dark contact-email" href="mailto:wjester0@gmail.com?subject=Portfolio%20Inquiry">Email Weston <span>↗</span></a>
          <a className="contact-address" href="mailto:wjester0@gmail.com">wjester0@gmail.com</a>
          <span className="contact-note">WESTON JESTER · ARCHITECTURAL DESIGN PORTFOLIO</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">WJ<span> / </span>WESTON JESTER</a>
        <span>DESIGN PORTFOLIO · 2026</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
