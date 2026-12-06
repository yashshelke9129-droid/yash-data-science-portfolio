"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const credentials = [
  {
    number: "01",
    title: "Intro to Data Science",
    issuer: "Foundational Analytics Matrix",
    description: "Foundational introduction to data science concepts and analytical workflows.",
    pdfPath: "/certificates/intro-to-ds.pdf"
  },
  {
    number: "02",
    title: "Data Science Internship",
    issuer: "CodeAlpha Virtual Deployment Program",
    description: "Certificate for completion of the CodeAlpha virtual Data Science internship program.",
    pdfPath: "/certificates/internship.pdf"
  },
  {
    number: "03",
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group × Forage",
    description: "Job simulation focused on business scenarios, visualization choices, dashboards and communicating insights.",
    pdfPath: "/certificates/Tata-DV.pdf"
  },
  {
    number: "04",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group × Forage",
    description: "Job simulation covering exploratory analysis, risk profiling, predictive analysis and data storytelling.",
    pdfPath: "/certificates/Tata-GenAI.pdf"
  },
  {
    number: "05",
    title: "IBM Data Science 101",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    description: "Foundational learning in data science methods, data analysis, machine learning concepts and visualization.",
    pdfPath: "/certificates/IBM-DS101.pdf"
  },
  {
    number: "06",
    title: "Python 101 for Data Science",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    description: "Python programming foundations for data science, including core language concepts and practical workflows.",
    pdfPath: "/certificates/IBM-DS-for-Python.pdf"
  },
  {
    number: "07",
    title: "R for Data Science",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    description: "R programming foundations for statistical analysis, data visualization and analytical workflows.",
    pdfPath: "/certificates/IBM-DS-for-R.pdf"
  },
  {
    number: "08",
    title: "Associate Data Scientist",
    issuer: "DataCamp",
    description: "Associate Data Scientist credential. Open the certificate PDF to inspect the awarded credential.",
    pdfPath: "/certificates/DS-DataCamp.pdf"
  }
];

export default function Certificates() {
  return (
    <>
      <Navbar />
      <div className="mesh-bg" aria-hidden="true" />
      <main className="credentials-page">
        <header className="credentials-heading">
          <p className="section-eyebrow">LEARNING & CREDENTIALS</p>
          <h1>Credentials backed by <span className="gradient-text">evidence.</span></h1>
          <p>
            A record of completed courses, simulations and the internship
            credential. Each card opens its corresponding published PDF.
          </p>
        </header>

        <div className="credentials-grid">
          {credentials.map((credential, index) => (
            <motion.article
              key={credential.number}
              className="credential-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.32, delay: Math.min(index * 0.035, 0.18) }}
            >
              <div className="credential-topline">
                <span>{credential.number}</span>
                <span>PDF CREDENTIAL</span>
              </div>
              <div className="credential-mark">{credential.number}</div>
              <p className="credential-issuer">{credential.issuer}</p>
              <h2>{credential.title}</h2>
              <p className="credential-description">{credential.description}</p>
              <a
                href={credential.pdfPath}
                target="_blank"
                rel="noreferrer"
                className="primary-button credential-open"
              >
                Open certificate PDF ↗
              </a>
            </motion.article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
