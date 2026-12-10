"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";

const skills = [
  "Python",
  "SQL",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Statistics",
  "Matplotlib",
  "Seaborn",
  "FastAPI",
  "PostgreSQL",
  "Next.js"
];

const featuredProjects = [
  {
    number: "01",
    title: "HITMAN 360",
    category: "Cricket analytics · Career intelligence",
    description:
      "A data product that transforms Cricsheet ball-by-ball records into searchable career, format, competition and innings-level analysis.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    url: "https://hitman-360-plum.vercel.app/",
    repo: "https://github.com/yashshelke9129-droid/HITMAN360",
    caseStudy: "/case-studies#hitman-360",
    visual: "hitman"
  },
  {
    number: "02",
    title: "LogiShield",
    category: "Predictive analytics · Supply chain",
    description:
      "A logistics decision-support platform for shipment risk, disruption monitoring, demand forecasting, route analysis and scenario planning.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Machine Learning"],
    url: "https://logishield-eta.vercel.app/",
    repo: "https://github.com/yashshelke9129-droid/Logishield",
    caseStudy: "/case-studies#logishield",
    visual: "logishield"
  }
];

const focusAreas = [
  {
    number: "01",
    title: "Data analysis",
    text: "Inspect data quality, explore distributions and relationships, and translate patterns into defensible findings."
  },
  {
    number: "02",
    title: "Predictive modelling",
    text: "Build classification, regression and forecasting workflows, then evaluate their performance and limitations."
  },
  {
    number: "03",
    title: "Data applications",
    text: "Connect analytical workflows to APIs, databases and interfaces so results can be explored and used."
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
                DATA SCIENCE · APPLIED ANALYTICS · MUMBAI
              </div>

              <p className="hero-kicker">Yash Harish Shelke</p>
              <h1 className="hero-title">
                I build data products
                <br className="hidden md:block" />
                grounded in <span className="gradient-text">evidence.</span>
              </h1>

              <p className="hero-description">
                I&apos;m a third-year B.Sc. Computer Science student at K. V.
                Pendharkar College, University of Mumbai. I work across data
                analysis, machine learning and application development — from
                understanding a dataset to making the result useful in a
                working product.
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
                  <span>PROFILE</span>
                  <span className="profile-online">COMPUTER SCIENCE</span>
                </div>
                <div className="profile-photo-wrap">
                  <div className="profile-orbit profile-orbit-one" />
                  <div className="profile-orbit profile-orbit-two" />
                  <img
                    src="/profile.jpeg"
                    alt="Portrait of Yash Harish Shelke"
                    className="profile-photo"
                  />
                </div>
                <div className="profile-panel-bottom">
                  <div>
                    <h2>Yash Harish Shelke</h2>
                    <p>Data Science · Machine Learning · Analytics</p>
                  </div>
                  <span className="profile-monogram">YS</span>
                </div>
              </div>

              <div className="proof-panel">
                <p className="proof-panel-label">HOW I APPROACH A PROBLEM</p>
                <div className="proof-flow">
                  <span>Source</span>
                  <i>→</i>
                  <span>Explore</span>
                  <i>→</i>
                  <span>Evaluate</span>
                  <i>→</i>
                  <span>Deliver</span>
                </div>
                <p className="proof-panel-note">
                  Evidence first. Model choice second. Clear communication throughout.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="hero-bottomline">
            <span>DATA SCIENCE · MACHINE LEARNING · ANALYTICS ENGINEERING</span>
            <a href="#featured-work">SELECTED WORK ↓</a>
          </div>
        </section>

        <section className="stats-strip section-wrap" aria-label="Portfolio summary">
          <div className="stat-item">
            <strong>09</strong>
            <span>Projects in portfolio</span>
          </div>
          <div className="stat-item">
            <strong>02</strong>
            <span>Detailed case studies</span>
          </div>
          <div className="stat-item">
            <strong>08</strong>
            <span>Published credentials</span>
          </div>
          <div className="stat-item">
            <strong>TY</strong>
            <span>B.Sc. Computer Science</span>
          </div>
        </section>

        <section id="featured-work" className="section-wrap section-block">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">SELECTED WORK / 01</p>
              <h2>Two projects, examined in depth.</h2>
            </div>
            <Link href="/projects" className="text-link">All 9 projects <span>↗</span></Link>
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
                    <span>CASE STUDY / {project.number}</span>
                    <span>LIVE APPLICATION</span>
                  </div>
                  <div className="featured-art-content">
                    {project.visual === "hitman" ? (
                      <>
                        <span className="art-overline">CRICKET CAREER ANALYTICS</span>
                        <strong className="hitman-wordmark">HITMAN<span>360</span></strong>
                        <div className="art-data-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                        <span className="art-caption">BALL-BY-BALL DATA · CAREER INSIGHT</span>
                      </>
                    ) : (
                      <>
                        <span className="art-overline">LOGISTICS DECISION SUPPORT</span>
                        <strong className="logishield-wordmark">LOGI<span>SHIELD</span></strong>
                        <div className="route-map"><i /><i /><i /><i /><b /></div>
                        <span className="art-caption">PREDICT · MONITOR · PLAN</span>
                      </>
                    )}
                  </div>
                  <div className="featured-art-footer"><span>PROJECT DETAIL</span><span>↗</span></div>
                </div>

                <div className="featured-card-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-links">
                    <Link href={project.caseStudy} className="primary-button">Read case study ↗</Link>
                    <a href={project.url} target="_blank" rel="noreferrer" className="secondary-button">Live product</a>
                    <a href={project.repo} target="_blank" rel="noreferrer" className="secondary-button">Source code</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="section-note case-study-note">
            The case studies distinguish implemented application features from offline model experiments and document current limitations.
          </p>
        </section>

        <section className="section-wrap section-block airline-project-section" aria-labelledby="airline-spotlight-title">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">ADDITIONAL PROJECT / AVIATION ANALYTICS</p>
              <h2>Airline operations, made measurable.</h2>
            </div>
            <p className="section-note">A standalone analytics dashboard using published aviation data.</p>
          </div>

          <motion.article
            className="airline-spotlight-card"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.22 }}
          >
            <div className="airline-spotlight-visual">
              <div className="airline-spotlight-visual-top">
                <span>AIRLINE 360 / OPERATIONS INTELLIGENCE</span>
                <span className="airline-live-indicator"><i /> LIVE DASHBOARD</span>
              </div>

              <div className="airline-spotlight-brand">
                <span className="airline-spotlight-orbit" aria-hidden="true" />
                <strong>AIRLINE <em>360</em></strong>
                <p>PERFORMANCE · RELIABILITY · INSIGHT</p>
              </div>

              <div className="airline-spotlight-modules" aria-label="Dashboard modules">
                <span>ON-TIME TRENDS</span>
                <span>CARRIER BENCHMARK</span>
                <span>DELAY CAUSES</span>
                <span>CANCELLATIONS</span>
              </div>

              <div className="airline-spotlight-visual-bottom">
                <span>DATA BASIS / U.S. DOT · BTS</span>
                <span>DELTA AIR LINES</span>
              </div>
            </div>

            <div className="airline-spotlight-copy">
              <p className="project-category">AVIATION ANALYTICS · DATA VISUALIZATION</p>
              <h3 id="airline-spotlight-title">AIRLINE 360</h3>
              <p className="project-description">
                An independent airline operations dashboard centred on Delta Air Lines.
                It brings published U.S. Department of Transportation and Bureau of
                Transportation Statistics data into one place for monthly on-time
                performance, carrier comparisons, delay-cause analysis and cancellation
                monitoring.
              </p>
              <div className="tag-list">
                {["U.S. DOT / BTS", "JavaScript", "Canvas API", "HTML5", "CSS3"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <p className="airline-spotlight-note">
                Current views use published aggregate statistics; flight-level ingestion,
                predictive modelling and live flight tracking are not claimed as implemented.
              </p>
              <div className="project-links">
                <a
                  href="https://airline-360-yashshelke.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="primary-button"
                >
                  Open live dashboard ↗
                </a>
                <a
                  href="https://github.com/yashshelke9129-droid/AIRLINE-360"
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button"
                >
                  Source code ↗
                </a>
                <Link href="/projects" className="secondary-button">
                  Browse all projects ↗
                </Link>
              </div>
            </div>
          </motion.article>
        </section>

        <section className="section-wrap section-block">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">WORKING METHOD / 02</p>
              <h2>From question to usable result.</h2>
            </div>
            <p className="section-note">A practical workflow that values sound analysis over impressive-sounding claims.</p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((area) => (
              <article className="focus-card" key={area.number}>
                <span className="focus-number">{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block skills-section">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">TOOLKIT / 03</p>
              <h2>Tools used across my projects.</h2>
            </div>
            <Link href="/about" className="text-link">Skills and background <span>↗</span></Link>
          </div>
          <div className="skills-cloud">
            {skills.map((skill, index) => (
              <span key={skill} className={"skill-chip skill-chip-" + (index % 4)}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section-wrap contact-banner">
          <div>
            <p className="section-eyebrow">OPEN TO PROFESSIONAL OPPORTUNITIES</p>
            <h2>Let&apos;s solve a real problem<br />with data.</h2>
            <p>For Data Science roles, analytics work and technical collaboration.</p>
          </div>
          <div className="contact-banner-actions">
            <Link href="/contact" className="primary-button">Contact me ↗</Link>
            <a href="mailto:yashshelke9129@gmail.com" className="secondary-button">Send an email</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
