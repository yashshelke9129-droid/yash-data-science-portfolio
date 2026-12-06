import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const featuredProjects = [
  {
    number: "01",
    title: "HITMAN 360",
    discipline: "Sports analytics",
    summary: "A career analytics platform built around historical cricket data. Explore batting performance, year-wise trends, competition analysis and match history in one interactive experience.",
    tools: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    live: "https://hitman-360-plum.vercel.app/",
    github: "https://github.com/yashshelke9129-droid/HITMAN360",
    theme: "hitman"
  },
  {
    number: "02",
    title: "LogiShield",
    discipline: "Predictive analytics",
    summary: "A logistics intelligence system covering shipment-risk prediction, demand forecasting, route analysis, disruption monitoring and recovery planning.",
    tools: ["Python", "Machine Learning", "FastAPI", "PostgreSQL"],
    live: "https://logishield-eta.vercel.app/",
    github: "https://github.com/yashshelke9129-droid/Logishield",
    theme: "logishield"
  }
];

const moreProjects = [
  ["Digital India Dashboard", "Data analytics", "Python · Pandas · Streamlit", "https://github.com/yashshelke9129-droid/Digital-India-Dashboard"],
  ["Student Result Analysis", "Exploratory data analysis", "Python · Pandas · Seaborn", "https://github.com/yashshelke9129-droid/student-result-analysis"],
  ["Iris Flower Classification", "Machine learning", "Scikit-learn · Classification", "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification"],
  ["Car Price Prediction", "Machine learning", "Python · Regression", "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction"],
  ["Sales Prediction", "Predictive analytics", "Python · Forecasting", "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction"],
  ["IPL Legends Analytics", "Sports analytics", "Python · Data visualization", "https://github.com/yashshelke9129-droid/IPL_Legends"]
];

const capabilities = [
  {
    number: "01",
    title: "Data analysis",
    text: "Explore, clean and interpret datasets to understand patterns and communicate useful findings."
  },
  {
    number: "02",
    title: "Machine learning",
    text: "Build and evaluate predictive workflows for classification, regression and forecasting."
  },
  {
    number: "03",
    title: "Data applications",
    text: "Connect models, APIs and databases to turn analytical work into usable software."
  }
];

const toolkit = ["Python", "SQL", "R", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "FastAPI", "PostgreSQL", "Git", "Next.js"];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero page-container">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> DATA SCIENCE & ANALYTICS <span className="eyebrow-separator">/</span> MUMBAI, INDIA</p>
            <p className="hero-greeting">Hello, I&apos;m Yash Shelke.</p>
            <h1>Turning data into <span>clearer decisions.</span></h1>
            <p className="hero-description">
              I&apos;m a TY B.Sc. Computer Science student interested in Data Science,
              Machine Learning and analytics. I enjoy working across the full process —
              from exploring raw data to building applications that make insights useful.
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="button button-primary">Explore projects <span>↗</span></Link>
              <Link href="/resume" className="button button-outline">View résumé</Link>
            </div>
            <div className="hero-socials">
              <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="mailto:yashshelke9129@gmail.com">Email ↗</a>
            </div>
          </div>

          <aside className="hero-profile">
            <div className="portrait-frame">
              <img src="/profile.jpeg" alt="Portrait of Yash Shelke" />
              <span className="portrait-caption">YASH HARISH SHELKE</span>
            </div>
            <div className="profile-meta">
              <div>
                <span className="meta-label">EDUCATION</span>
                <strong>B.Sc. Computer Science</strong>
                <small>K. V. Pendharkar College · University of Mumbai</small>
              </div>
              <div className="profile-meta-side">
                <span className="meta-label">CURRENT YEAR</span>
                <strong>TY</strong>
              </div>
            </div>
          </aside>
        </section>

        <section className="proof-strip page-container" aria-label="Profile summary">
          <div><strong>08</strong><span>Projects showcased</span></div>
          <div><strong>08</strong><span>Available credentials</span></div>
          <div><strong>03</strong><span>Areas of focus</span></div>
          <div><strong>MUM</strong><span>Mumbai, India</span></div>
        </section>

        <section className="section page-container">
          <div className="section-heading">
            <div>
              <p className="section-kicker">01 — SELECTED WORK</p>
              <h2>Built to be <em>useful.</em></h2>
            </div>
            <Link href="/projects" className="text-link">All projects <span>↗</span></Link>
          </div>

          <div className="featured-project-grid">
            {featuredProjects.map((project) => (
              <article className="featured-project" key={project.title}>
                <div className={"project-cover " + project.theme}>
                  <div className="project-cover-top">
                    <span>FEATURED PROJECT / {project.number}</span>
                    <span>{project.discipline.toUpperCase()}</span>
                  </div>
                  <div className="project-cover-name">
                    <span>{project.discipline}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-cover-number">{project.number}</span>
                </div>
                <div className="featured-project-body">
                  <p>{project.summary}</p>
                  <div className="tag-row">
                    {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                  <div className="project-card-links">
                    <a href={project.live} target="_blank" rel="noreferrer">View live project <span>↗</span></a>
                    <a href={project.github} target="_blank" rel="noreferrer">Source code <span>↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="more-work">
            <div className="subsection-heading">
              <p className="section-kicker">MORE PROJECTS</p>
              <span>06 ENTRIES</span>
            </div>
            <div className="more-work-grid">
              {moreProjects.map(([title, category, tools, url], index) => (
                <a href={url} target="_blank" rel="noreferrer" className="work-row" key={title}>
                  <span className="work-index">{String(index + 3).padStart(2, "0")}</span>
                  <span className="work-details">
                    <strong>{title}</strong>
                    <small>{category} <i>·</i> {tools}</small>
                  </span>
                  <span className="work-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="capabilities-section">
          <div className="page-container section">
            <div className="section-heading">
              <div>
                <p className="section-kicker">02 — HOW I WORK</p>
                <h2>From the question to the <em>solution.</em></h2>
              </div>
              <p className="section-aside">A practical approach to understanding problems, working with data and building useful tools.</p>
            </div>
            <div className="capabilities-grid">
              {capabilities.map((item) => (
                <article className="capability" key={item.number}>
                  <span className="capability-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section page-container toolkit-section">
          <div className="section-heading">
            <div>
              <p className="section-kicker">03 — TECHNICAL TOOLKIT</p>
              <h2>The tools behind the <em>work.</em></h2>
            </div>
            <Link href="/about" className="text-link">About me <span>↗</span></Link>
          </div>
          <div className="toolkit-list">
            {toolkit.map((tool, index) => (
              <span className="toolkit-item" key={tool}><small>{String(index + 1).padStart(2, "0")}</small>{tool}</span>
            ))}
          </div>
        </section>

        <section className="contact-cta page-container">
          <div>
            <p className="section-kicker">04 — GET IN TOUCH</p>
            <h2>Let&apos;s make something <em>meaningful.</em></h2>
            <p>Open to Data Science opportunities, analytical projects and thoughtful collaboration.</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="button button-primary">Contact me <span>↗</span></Link>
            <a href="mailto:yashshelke9129@gmail.com">yashshelke9129@gmail.com</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
