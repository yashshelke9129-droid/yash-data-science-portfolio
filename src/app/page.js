"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";

const skills = [
  "Python", "SQL", "Pandas", "NumPy", "Scikit-learn",
  "Matplotlib", "Seaborn", "FastAPI", "PostgreSQL", "Next.js"
];

const featuredProjects = [
  {
    number: "01",
    title: "HITMAN 360",
    category: "Cricket analytics · Career intelligence",
    description:
      "An interactive career intelligence platform built around historical cricket data. Explore batting performance, yearly trends, competitions, standout innings and match history.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    url: "https://hitman-360-plum.vercel.app/",
    repo: "https://github.com/yashshelke9129-droid/HITMAN360",
    visual: "hitman"
  },
  {
    number: "02",
    title: "LogiShield",
    category: "Predictive analytics · Supply chain",
    description:
      "A logistics intelligence system combining shipment-risk prediction, demand forecasting, route analysis, disruption monitoring and recovery planning.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Machine Learning"],
    url: "https://logishield-eta.vercel.app/",
    repo: "https://github.com/yashshelke9129-droid/Logishield",
    visual: "logishield"
  }
];

const focusAreas = [
  {
    number: "01",
    title: "Data analysis",
    text: "Cleaning, exploring and understanding datasets before turning them into clear findings."
  },
  {
    number: "02",
    title: "Machine learning",
    text: "Building and evaluating predictive workflows for classification, regression and forecasting."
  },
  {
    number: "03",
    title: "Data products",
    text: "Connecting models, APIs, databases and interfaces to make analytical work usable."
  }
];

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="mesh-bg" aria-hidden="true" />

      <main className="relative z-10">
        <section className="hero-section matrix-grid">
          <div className="hero-shell">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="eyebrow">
                <span className="status-dot" />
                DATA SCIENCE & ANALYTICS · MUMBAI, INDIA
              </div>

              <p className="hero-kicker">Hello, I&apos;m Yash Shelke</p>
              <h1 className="hero-title">
                I turn <span className="gradient-text">data</span> into
                <br className="hidden md:block" /> useful decisions.
              </h1>

              <p className="hero-description">
                I&apos;m a TY B.Sc. Computer Science student interested in
                Data Science, Machine Learning and analytics engineering.
                I enjoy taking a problem from raw data and experiments to
                a working application people can explore.
              </p>

              <div className="hero-actions">
                <Link href="/projects" className="primary-button">
                  Explore projects <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/resume" className="secondary-button">
                  View resume
                </Link>
              </div>

              <div className="hero-socials">
                <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href="mailto:yashshelke9129@gmail.com">Email ↗</a>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12 }}
            >
              <div className="profile-panel">
                <div className="profile-panel-top">
                  <span>PROFILE / 001</span>
                  <span className="profile-online"><span className="status-dot" /> BUILDING</span>
                </div>
                <div className="profile-photo-wrap">
                  <div className="profile-orbit profile-orbit-one" />
                  <div className="profile-orbit profile-orbit-two" />
                  <img src="/profile.jpeg" alt="Portrait of Yash Shelke" className="profile-photo" />
                </div>
                <div className="profile-panel-bottom">
                  <div>
                    <h2>Yash Harish Shelke</h2>
                    <p>Computer Science · Data Science</p>
                  </div>
                  <span className="profile-monogram">YS</span>
                </div>
              </div>

              <div className="code-panel">
                <div className="code-panel-head">
                  <span className="code-dots"><i /><i /><i /></span>
                  <span>analysis.py</span>
                  <span>PY</span>
                </div>
                <div className="code-lines">
                  <p><span className="code-muted">01</span> <span className="code-purple">import</span> pandas <span className="code-purple">as</span> pd</p>
                  <p><span className="code-muted">02</span> data = pd.read_csv(<span className="code-green">&quot;dataset.csv&quot;</span>)</p>
                  <p><span className="code-muted">03</span> insights = explore(data)</p>
                  <p><span className="code-muted">04</span> <span className="code-blue">build</span>(insights)</p>
                  <p><span className="code-muted">05</span> <span className="code-comment"># make data useful</span></p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="hero-bottomline">
            <span>CURIOUS BY NATURE. ANALYTICAL BY DESIGN.</span>
            <a href="#featured-work">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        <section className="stats-strip section-wrap">
          <div className="stat-item">
            <strong>08</strong>
            <span>Featured projects</span>
          </div>
          <div className="stat-item">
            <strong>10</strong>
            <span>Learning credentials</span>
          </div>
          <div className="stat-item">
            <strong>TY</strong>
            <span>B.Sc. Computer Science</span>
          </div>
          <div className="stat-item">
            <strong>01</strong>
            <span>Data Science internship</span>
          </div>
        </section>

        <section id="featured-work" className="section-wrap section-block">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">SELECTED WORK / 01</p>
              <h2>Projects built to solve problems.</h2>
            </div>
            <Link href="/projects" className="text-link">All projects <span>↗</span></Link>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <motion.article
                key={project.title}
                className="featured-card"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className={"featured-art featured-art-" + project.visual}>
                  <div className="featured-art-top">
                    <span>PROJECT / {project.number}</span>
                    <span>LIVE BUILD</span>
                  </div>
                  <div className="featured-art-content">
                    {project.visual === "hitman" ? (
                      <>
                        <span className="art-overline">CAREER INTELLIGENCE</span>
                        <strong className="hitman-wordmark">HITMAN<span>360</span></strong>
                        <div className="art-data-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                        <span className="art-caption">CRICKET · PERFORMANCE · INSIGHT</span>
                      </>
                    ) : (
                      <>
                        <span className="art-overline">LOGISTICS INTELLIGENCE</span>
                        <strong className="logishield-wordmark">LOGI<span>SHIELD</span></strong>
                        <div className="route-map"><i /><i /><i /><i /><b /></div>
                        <span className="art-caption">PREDICT · MONITOR · RECOVER</span>
                      </>
                    )}
                  </div>
                  <div className="featured-art-footer"><span>DATA SYSTEMS</span><span>↗</span></div>
                </div>

                <div className="featured-card-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.url} target="_blank" rel="noreferrer" className="primary-button">Open project ↗</a>
                    <a href={project.repo} target="_blank" rel="noreferrer" className="secondary-button">Source code</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">WHAT I DO / 02</p>
              <h2>From analysis to application.</h2>
            </div>
            <p className="section-note">A practical approach to working with data, models and software.</p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((area) => (
              <article className="focus-card" key={area.number}>
                <span className="focus-number">{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <span className="focus-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block skills-section">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">TOOLKIT / 03</p>
              <h2>Tools I work with.</h2>
            </div>
            <Link href="/about" className="text-link">More about me <span>↗</span></Link>
          </div>
          <div className="skills-cloud">
            {skills.map((skill, index) => (
              <span key={skill} className={"skill-chip skill-chip-" + (index % 4)}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section-wrap contact-banner">
          <div>
            <p className="section-eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let&apos;s build something<br />meaningful with data.</h2>
            <p>For Data Science roles, analytics projects and collaboration.</p>
          </div>
          <div className="contact-banner-actions">
            <Link href="/contact" className="primary-button">Get in touch ↗</Link>
            <a href="mailto:yashshelke9129@gmail.com" className="secondary-button">Send an email</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}