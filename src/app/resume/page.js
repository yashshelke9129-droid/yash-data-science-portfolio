"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <>
      <Navbar />
      <div className="mesh-bg" aria-hidden="true" />
      <main className="resume-page">
        <section className="resume-heading">
          <p className="section-eyebrow">CAREER PROFILE / DOCUMENT</p>
          <h1>My <span className="gradient-text">Resume.</span></h1>
          <p>A one-page overview of my education, technical skills, projects and certifications.</p>
          <div className="resume-actions">
            <a href="/resume.pdf" download="Yash_Harish_Shelke_Resume.pdf" className="primary-button">Download PDF ↓</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="secondary-button">Open in new tab ↗</a>
          </div>
        </section>
        <motion.section
          className="resume-preview"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          aria-label="Resume PDF preview"
        >
          <div className="resume-preview-bar">
            <span>YASH_HARISH_SHELKE_RESUME.PDF</span>
            <span>1 PAGE · PDF</span>
          </div>
          <iframe src="/resume.pdf#view=FitH" title="Yash Harish Shelke resume preview" />
        </motion.section>
      </main>
      <Footer />
    </>
  );
}