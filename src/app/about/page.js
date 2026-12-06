"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming & data",
    description: "Working with data from ingestion to analysis.",
    items: ["Python", "SQL", "Pandas", "NumPy", "Statistics", "Data Cleaning", "EDA"]
  },
  {
    title: "Machine learning",
    description: "Building and evaluating predictive workflows.",
    items: ["Scikit-learn", "Regression", "Classification", "Feature Engineering", "Model Evaluation"]
  },
  {
    title: "Data products",
    description: "Turning analytical workflows into usable applications.",
    items: ["FastAPI", "PostgreSQL", "Next.js", "React", "Streamlit", "Git & GitHub"]
  }
];

export default function AboutSection() {
  return (
    <>
      <Navbar />
      <div className="mesh-bg" aria-hidden="true" />
      <main className="about-page">
        <section className="about-hero">
          <p className="section-eyebrow">ABOUT / THE PERSON BEHIND THE PROJECTS</p>
          <h1>Curiosity first.<br /><span className="gradient-text">Evidence always.</span></h1>
          <p>
            I&apos;m Yash Harish Shelke, a TY B.Sc. Computer Science student at
            K. V. Pendharkar College, University of Mumbai. I&apos;m focused on
            Data Science, Machine Learning and building practical applications
            around data.
          </p>
          <div className="about-facts">
            <div><span>EDUCATION</span><strong>B.Sc. Computer Science</strong></div>
            <div><span>COLLEGE</span><strong>K. V. Pendharkar College</strong></div>
            <div><span>LOCATION</span><strong>Mumbai, Maharashtra</strong></div>
          </div>
        </section>

        <section className="about-story-grid">
          <motion.article className="about-story-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="section-eyebrow">MY APPROACH</p>
            <h2>Understand the problem before choosing the model.</h2>
            <p>
              I like starting with the question a project needs to answer.
              From there, I explore the data, check its quality, build a
              reproducible workflow and evaluate whether the results are useful.
            </p>
            <p>
              I also enjoy bringing the work beyond a notebook by connecting
              Python workflows with APIs, databases and interactive interfaces.
            </p>
          </motion.article>
          <motion.article className="about-education-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="section-eyebrow">EDUCATION</p>
            <div className="education-mark">B.Sc.</div>
            <h2>Computer Science</h2>
            <p>K. V. Pendharkar College</p>
            <p>University of Mumbai · 2024–2027</p>
            <span className="education-current">THIRD YEAR / TYBSc</span>
          </motion.article>
        </section>

        <section className="about-skills-section">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">CAPABILITIES / TOOLKIT</p>
              <h2>Skills I&apos;m developing and applying.</h2>
            </div>
            <p className="section-note">A practical toolkit shaped through coursework, certifications and project work.</p>
          </div>
          <div className="about-skills-grid">
            {skillGroups.map((group, index) => (
              <article className="about-skill-card" key={group.title}>
                <span className="focus-number">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="project-detail-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-bottom">
          <div>
            <p className="section-eyebrow">CURRENT DIRECTION</p>
            <h2>Learning by building, improving with every iteration.</h2>
          </div>
          <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer" className="primary-button">Explore my GitHub ↗</a>
        </section>
      </main>
      <Footer />
    </>
  );
}