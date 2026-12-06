"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const featuredProjects = [
  {
    number: "01",
    title: "HITMAN 360",
    category: "Sports analytics · Career intelligence",
    description:
      "A cricket career analytics platform built around historical ball-by-ball data. Explore batting performance, season trends, competitions and match history through an interactive dashboard.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
    live: "https://hitman-360-plum.vercel.app/",
    source: "https://github.com/yashshelke9129-droid/HITMAN360",
    visual: "hitman"
  },
  {
    number: "02",
    title: "LogiShield",
    category: "Predictive analytics · Supply chain",
    description:
      "A logistics intelligence system combining shipment-risk prediction, demand forecasting, route analysis, disruption monitoring and recovery planning.",
    stack: ["Python", "Machine Learning", "FastAPI", "PostgreSQL"],
    live: "https://logishield-eta.vercel.app/",
    source: "https://github.com/yashshelke9129-droid/Logishield",
    visual: "logishield"
  }
];

const otherProjects = [
  { title: "Digital India Dashboard", type: "Data analytics", tools: "Python · Pandas · Streamlit", url: "https://github.com/yashshelke9129-droid/Digital-India-Dashboard" },
  { title: "Student Result Analysis", type: "Exploratory data analysis", tools: "Python · Pandas · Seaborn", url: "https://github.com/yashshelke9129-droid/student-result-analysis" },
  { title: "Iris Flower Classification", type: "Machine learning", tools: "Scikit-learn · Classification", url: "https://github.com/yashshelke9129-droid/CodeAlpha_Iris_Flower_Classification" },
  { title: "Car Price Prediction", type: "Machine learning", tools: "Python · Regression", url: "https://github.com/yashshelke9129-droid/CodeAlpha_Car_Price_Prediction" },
  { title: "Sales Prediction", type: "Predictive analytics", tools: "Python · Pandas · Forecasting", url: "https://github.com/yashshelke9129-droid/CodeAlpha_Sales_Prediction" },
  { title: "IPL Legends Analytics", type: "Sports analytics", tools: "Python · Data visualization", url: "https://github.com/yashshelke9129-droid/IPL_Legends" }
];

const capabilities = [
  {
    index: "01",
    title: "Data analysis",
    description: "Preparing, exploring and interpreting data to uncover patterns and explain what is happening."
  },
  {
    index: "02",
    title: "Machine learning",
    description: "Developing and evaluating predictive models for classification, regression and forecasting."
  },
  {
    index: "03",
    title: "Data applications",
    description: "Turning analytical workflows into usable products with APIs, databases and clean interfaces."
  }
];

const tools = [
  "Python", "SQL", "R", "Pandas", "NumPy", "Scikit-learn",
  "Matplotlib", "Seaborn", "FastAPI", "PostgreSQL", "Git", "Next.js"
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="portfolio-home">
        <section className="home-hero home-container">
          <div className="home-hero-copy">
            <p className="home-eyebrow"><span /> DATA SCIENCE & ANALYTICS <b>·</b> MUMBAI, INDIA</p>
            <p className="home-intro">Hello, I&apos;m Yash Shelke.</p>
            <h1>
              I make data
              <span className="home-title-accent"> useful.</span>
            </h1>
            <p className="home-lede">
              I&apos;m a TY B.Sc. Computer Science student focused on Data Science,
              Machine Learning and analytics. I like taking a problem from raw
              data and experimentation to a working product people can use.
            </p>
            <div className="home-hero-actions">
              <Link href="/projects" className="home-button home-button-primary">Explore my work <span>↗</span></Link>
              <Link href="/resume" className="home-button home-button-secondary">View resume <span>↗</span></Link>
            </div>
            <div className="home-social-row" aria-label="Social links">
              <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:yashshelke9129@gmail.com">Email ↗</a>
            </div>
          </div>

          <aside className="home-profile" aria-label="Profile">
            <div className="home-profile-image-wrap">
              <img src="/profile.jpeg" alt="Yash Shelke" className="home-profile-image" />
              <span className="home-image-index">YS / 2026</span>
            </div>
            <div className="home-profile-caption">
              <div>
                <p className="home-small-label">CURRENT FOCUS</p>
                <h2>Data to decisions.</h2>
              </div>
              <span className="home-profile-mark">YS</span>
            </div>
            <div className="home-profile-foot">
              <span>Python</span><span>SQL</span><span>Machine Learning</span>
            </div>
          </aside>
        </section>

        <section className="home-facts home-container" aria-label="Profile highlights">
          <div className="home-fact">
            <strong>08</strong>
            <span>Projects across data and software</span>
          </div>
          <div className="home-fact">
            <strong>03</strong>
            <span>Core areas: analysis, ML and data products</span>
          </div>
          <div className="home-fact">
            <strong>TY</strong>
            <span>B.Sc. Computer Science</span>
          </div>
          <div className="home-fact home-fact-location">
            <strong>MUM</strong>
            <span>Based in Mumbai, India</span>
          </div>
        </section>

        <section className="home-section home-container" id="selected-work">
          <div className="home-section-heading">
            <div>
              <p className="home-section-kicker">01 / SELECTED WORK</p>
              <h2>Projects with a <em>purpose.</em></h2>
            </div>
            <Link href="/projects" className="home-inline-link">View all projects <span>↗</span></Link>
          </div>

          <div className="home-feature-grid">
            {featuredProjects.map((project) => (
              <article className="home-project-card" key={project.title}>
                <div className={"home-project-cover home-project-cover-" + project.visual}>
                  <div className="home-cover-top">
                    <span>{project.number} / SELECTED PROJECT</span>
                    <span>CASE STUDY</span>
                  </div>
                  <div className="home-cover-title">
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="home-cover-index">{project.number}</span>
                </div>
                <div className="home-project-content">
                  <p>{project.description}</p>
                  <div className="home-project-tags">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="home-project-actions">
                    <a href={project.live} target="_blank" rel="noreferrer">Open live project <span>↗</span></a>
                    <a href={project.source} target="_blank" rel="noreferrer">Source code <span>↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="home-other-work">
            <div className="home-other-heading">
              <p className="home-section-kicker">MORE FROM THE WORKBENCH</p>
              <span>06 PROJECTS</span>
            </div>
            <div className="home-other-grid">
              {otherProjects.map((project, index) => (
                <a href={project.url} target="_blank" rel="noreferrer" className="home-other-project" key={project.title}>
                  <span className="home-other-number">{String(index + 3).padStart(2, "0")}</span>
                  <span className="home-other-main">
                    <strong>{project.title}</strong>
                    <small>{project.type} <b>·</b> {project.tools}</small>
                  </span>
                  <span className="home-other-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-method-section">
          <div className="home-container">
            <div className="home-section-heading">
              <div>
                <p className="home-section-kicker">02 / WHAT I DO</p>
                <h2>Curiosity, backed by <em>method.</em></h2>
              </div>
              <p className="home-heading-note">
                I enjoy the full path from understanding a problem to building something that helps solve it.
              </p>
            </div>
            <div className="home-capability-grid">
              {capabilities.map((item) => (
                <article className="home-capability" key={item.index}>
                  <span>{item.index}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-container">
          <div className="home-section-heading home-tools-heading">
            <div>
              <p className="home-section-kicker">03 / TOOLKIT</p>
              <h2>Tools behind the <em>work.</em></h2>
            </div>
            <Link href="/about" className="home-inline-link">A little more about me <span>↗</span></Link>
          </div>
          <div className="home-tool-list">
            {tools.map((tool, index) => (
              <span className="home-tool" key={tool}><small>{String(index + 1).padStart(2, "0")}</small>{tool}</span>
            ))}
          </div>
        </section>

        <section className="home-contact home-container">
          <div>
            <p className="home-section-kicker">04 / GET IN TOUCH</p>
            <h2>Have a problem worth<br /><em>solving with data?</em></h2>
            <p>I&apos;m open to Data Science opportunities, meaningful projects and thoughtful collaboration.</p>
          </div>
          <div className="home-contact-actions">
            <Link href="/contact" className="home-button home-button-primary">Start a conversation <span>↗</span></Link>
            <a href="mailto:yashshelke9129@gmail.com" className="home-contact-email">yashshelke9129@gmail.com</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
